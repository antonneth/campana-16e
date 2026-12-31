import React, { useCallback, useEffect, useState } from 'react';
import {
  Shield,
  ShieldAlert,
  Coffee,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  Power,
  Clock,
  Download,
  WifiOff,
  Sparkles,
} from 'lucide-react';
import { CampaignState } from '../types/campaign';
import { exportBackupDownload } from '../utils/storage';

const FG_BASE = 'http://127.0.0.1:48721';
export const FG_AUTO_FOCUS_KEY = 'campana_fg_auto_focus_on_mission';

export function getAutoFocusGuardEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const raw = window.localStorage.getItem(FG_AUTO_FOCUS_KEY);
  return raw === null ? true : raw === 'true';
}

export async function triggerFocusGuardFocusModeSilently(): Promise<boolean> {
  try {
    const res = await fetch(`${FG_BASE}/api/set-mode`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'focus' }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

interface FocusGuardAppItem {
  name: string;
  url: string;
  domains?: string[];
  enabled?: boolean;
}

interface FocusGuardLogItem {
  timestamp: string;
  minutes: number;
  intention: string;
}

interface FocusGuardStatusPayload {
  mode: 'focus' | 'total_block' | 'entertainment';
  entertainment_until: number;
  intention: string;
  strict_no_extra_tabs: boolean;
  allow_local_files: boolean;
  allowed_apps: FocusGuardAppItem[];
}

interface FocusGuardViewProps {
  state: CampaignState;
  onModeActivated: (label: string) => void;
}

function formatRemaining(untilMs: number): string {
  const diff = Math.max(0, Math.floor((untilMs - Date.now()) / 1000));
  const m = Math.floor(diff / 60);
  const s = diff % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const FocusGuardView: React.FC<FocusGuardViewProps> = ({
  state,
  onModeActivated,
}) => {
  const [connected, setConnected] = useState<boolean>(false);
  const [status, setStatus] = useState<FocusGuardStatusPayload | null>(null);
  const [apps, setApps] = useState<FocusGuardAppItem[]>([]);
  const [logs, setLogs] = useState<FocusGuardLogItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<boolean>(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [needsDaemonRestart, setNeedsDaemonRestart] = useState<boolean>(false);

  const [autoFocusOnBlock, setAutoFocusOnBlock] = useState<boolean>(() =>
    getAutoFocusGuardEnabled()
  );

  // Entertainment conscious break form
  const [breakMinutes, setBreakMinutes] = useState<number>(15);
  const [breakIntention, setBreakIntention] = useState<string>('');
  const [, setTick] = useState<number>(0);

  const fetchFocusGuardState = useCallback(async () => {
    try {
      const res = await fetch(`${FG_BASE}/api/apps`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setStatus(data.status || null);
        setApps(Array.isArray(data.apps) ? data.apps : []);
        setLogs(Array.isArray(data.logs) ? data.logs : []);
        setConnected(true);
        setNeedsDaemonRestart(false);
        setLoading(false);
        return;
      }
      // Fallback if an older FocusGuard daemon instance is still running (has /api/status only)
      const fallback = await fetch(`${FG_BASE}/api/status?source=launcher`, {
        cache: 'no-store',
      });
      if (fallback.ok) {
        const st = await fallback.json();
        setStatus(st);
        setApps(
          Array.isArray(st.allowed_apps)
            ? st.allowed_apps.map((a: FocusGuardAppItem) => ({
                ...a,
                enabled: true,
              }))
            : []
        );
        setConnected(true);
        setNeedsDaemonRestart(true);
        setLoading(false);
        return;
      }
      setConnected(false);
    } catch {
      setConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchFocusGuardState();
    const poll = window.setInterval(() => {
      void fetchFocusGuardState();
    }, 3500);
    return () => window.clearInterval(poll);
  }, [fetchFocusGuardState]);

  // 1s countdown refresh when entertainment mode is active
  useEffect(() => {
    if (status?.mode !== 'entertainment') return;
    const t = window.setInterval(() => setTick((n) => n + 1), 1000);
    return () => window.clearInterval(t);
  }, [status?.mode]);

  const handleToggleAutoFocus = () => {
    const next = !autoFocusOnBlock;
    setAutoFocusOnBlock(next);
    try {
      window.localStorage.setItem(FG_AUTO_FOCUS_KEY, String(next));
    } catch {
      // ignore
    }
  };

  const handleSetMode = async (
    mode: 'focus' | 'total_block' | 'entertainment'
  ) => {
    if (mode === 'entertainment' && !breakIntention.trim()) {
      setFeedbackMsg('Escribe primero tu intención consciente para el descanso.');
      return;
    }
    setBusyAction(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch(`${FG_BASE}/api/set-mode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          mode === 'entertainment'
            ? { mode, minutes: breakMinutes, intention: breakIntention.trim() }
            : { mode }
        ),
      });
      if (!res.ok) {
        setNeedsDaemonRestart(true);
        setFeedbackMsg(
          'Reinicia FocusGuard una vez para activar el control remoto desde la web.'
        );
        return;
      }
      const data = await res.json();
      if (data.status) setStatus(data.status);
      if (mode === 'focus') {
        onModeActivated('FocusGuard · Modo Enfoque activado');
        setFeedbackMsg('Modo Enfoque activado: solo webs de estudio permitidas.');
      } else if (mode === 'total_block') {
        onModeActivated('FocusGuard · Bloqueo Total activado');
        setFeedbackMsg('Bloqueo Total activado: concentración profunda sin navegación.');
      } else {
        setBreakIntention('');
        setFeedbackMsg(
          `Descanso consciente iniciado (${breakMinutes} min). Volverá a Enfoque automáticamente.`
        );
      }
      void fetchFocusGuardState();
    } catch {
      setConnected(false);
      setFeedbackMsg('No se pudo conectar con FocusGuard (127.0.0.1:48721).');
    } finally {
      setBusyAction(false);
    }
  };

  const handleToggleApp = async (app: FocusGuardAppItem) => {
    const nextEnabled = !app.enabled;
    setBusyAction(true);
    try {
      const res = await fetch(`${FG_BASE}/api/toggle-app`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: app.url, enabled: nextEnabled }),
      });
      if (res.ok) {
        setApps((prev) =>
          prev.map((a) =>
            a.url === app.url ? { ...a, enabled: nextEnabled } : a
          )
        );
      } else {
        setNeedsDaemonRestart(true);
      }
    } catch {
      setConnected(false);
    } finally {
      setBusyAction(false);
    }
  };

  const handleOpenDesktopPanel = async () => {
    try {
      await fetch(`${FG_BASE}/api/show-ui`, { method: 'POST' });
    } catch {
      setFeedbackMsg('FocusGuard no está respondiendo. Ábrelo desde C:\\Users\\Admin\\FocusGuard.');
    }
  };

  const isProtected =
    status?.mode === 'focus' || status?.mode === 'total_block';

  return (
    <div className="font-sans text-[#E6E8EC] space-y-8 animate-slide-up min-w-0">
      {/* Header Card */}
      <section className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em]">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                connected
                  ? 'bg-[#10B981]/15 border-[#10B981]/50 text-[#10B981]'
                  : 'bg-[#EF4444]/15 border-[#EF4444]/45 text-[#EF4444]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  connected ? 'bg-[#10B981] animate-pulse' : 'bg-[#EF4444]'
                }`}
              />
              {loading
                ? 'Conectando...'
                : connected
                ? 'FocusGuard Conectado'
                : 'FocusGuard Desconectado'}
            </span>
            <span className="text-[#9CA3AF]">C:\Users\Admin\FocusGuard</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#E6E8EC] tracking-tight">
            Integración FocusGuard
          </h1>
          <p className="text-sm text-[#9CA3AF] max-w-2xl leading-[1.68]">
            Controla en tiempo real el bloqueo de internet, tus webs permitidas (Wikipedia, URV, RAE...) y los descansos conscientes sin salir de tu entorno de estudio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => void fetchFocusGuardState()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-bold text-[#E6E8EC] hover:border-[#363C4A] transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Sincronizar
          </button>
          <button
            onClick={() => void handleOpenDesktopPanel()}
            disabled={!connected}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] disabled:opacity-40 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Abrir ventana FocusGuard
          </button>
        </div>
      </section>

      {feedbackMsg && (
        <div className="p-4 rounded-xl bg-[#10B981]/[0.1] border border-[#10B981]/50 text-sm text-[#E6E8EC] flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-[#10B981] shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {!connected && !loading && (
        <div className="p-6 rounded-2xl bg-[#181B22] border border-[#EF4444]/45 flex items-start gap-4">
          <WifiOff className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#E6E8EC]">
              El servicio local de FocusGuard (puerto 48721) no está activo
            </h3>
            <p className="text-xs text-[#9CA3AF] leading-[1.68]">
              Al abrir la app desde el acceso directo <strong className="text-[#E6E8EC]">Campaña 16E</strong> en tu Escritorio, FocusGuard arranca automáticamente en segundo plano. Si ya lo tenías abierto antes de esta actualización, ciérralo y vuelve a abrirlo una vez.
            </p>
          </div>
        </div>
      )}

      {needsDaemonRestart && connected && (
        <div className="p-5 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/45 text-xs text-[#E6E8EC] leading-relaxed">
          <strong className="text-[#F59E0B]">Nota:</strong> FocusGuard estaba abierto con la versión anterior en memoria. Ciérralo desde su bandeja/ventana y vuelve a abrirlo para habilitar los botones de cambio de modo desde aquí.
        </div>
      )}

      {/* Mode Controls Grid (3 Modes) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Mode 1: Focus */}
        <button
          type="button"
          disabled={!connected || busyAction}
          onClick={() => void handleSetMode('focus')}
          className={`p-6 rounded-2xl border text-left transition flex flex-col justify-between gap-5 disabled:opacity-45 ${
            status?.mode === 'focus'
              ? 'bg-[#10B981]/[0.1] border-[#10B981] ring-1 ring-[#10B981]/40'
              : 'bg-[#181B22] border-[#262A34] hover:border-[#363C4A]'
          }`}
        >
          <div className="flex items-center justify-between w-full">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                status?.mode === 'focus'
                  ? 'bg-[#10B981] text-[#052E1F]'
                  : 'bg-[#1F232D] text-[#E6E8EC]'
              }`}
            >
              <Shield className="w-5 h-5" />
            </div>
            {status?.mode === 'focus' && (
              <span className="px-3 py-1 rounded-full bg-[#10B981] text-[#052E1F] text-[11px] font-bold">
                ACTIVO
              </span>
            )}
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-extrabold text-[#E6E8EC]">
              Modo Enfoque
            </h2>
            <p className="text-xs text-[#9CA3AF] leading-[1.68]">
              Solo permite tus webs de estudio del Escritorio (Wikipedia, URV, RAE). Bloquea distracciones y pestañas extra.
            </p>
          </div>
        </button>

        {/* Mode 2: Total Block */}
        <button
          type="button"
          disabled={!connected || busyAction}
          onClick={() => void handleSetMode('total_block')}
          className={`p-6 rounded-2xl border text-left transition flex flex-col justify-between gap-5 disabled:opacity-45 ${
            status?.mode === 'total_block'
              ? 'bg-[#10B981]/[0.1] border-[#10B981] ring-1 ring-[#10B981]/40'
              : 'bg-[#181B22] border-[#262A34] hover:border-[#363C4A]'
          }`}
        >
          <div className="flex items-center justify-between w-full">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                status?.mode === 'total_block'
                  ? 'bg-[#10B981] text-[#052E1F]'
                  : 'bg-[#1F232D] text-[#EF4444]'
              }`}
            >
              <ShieldAlert className="w-5 h-5" />
            </div>
            {status?.mode === 'total_block' && (
              <span className="px-3 py-1 rounded-full bg-[#10B981] text-[#052E1F] text-[11px] font-bold">
                ACTIVO
              </span>
            )}
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-extrabold text-[#E6E8EC]">
              Bloqueo Total
            </h2>
            <p className="text-xs text-[#9CA3AF] leading-[1.68]">
              Cero navegación web externa. Ideal para resolver problemas cronometrados 5-7-15 sin ninguna tentación.
            </p>
          </div>
        </button>

        {/* Mode 3: Conscious Break */}
        <div
          className={`p-6 rounded-2xl border flex flex-col justify-between gap-4 ${
            status?.mode === 'entertainment'
              ? 'bg-[#F59E0B]/[0.08] border-[#F59E0B]/60'
              : 'bg-[#181B22] border-[#262A34]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="w-11 h-11 rounded-xl bg-[#1F232D] text-[#F59E0B] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            {status?.mode === 'entertainment' && status.entertainment_until > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/20 border border-[#F59E0B]/50 text-[#F59E0B] text-xs font-bold tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {formatRemaining(status.entertainment_until)}
              </span>
            )}
          </div>

          <div className="space-y-2.5">
            <h2 className="text-lg font-extrabold text-[#E6E8EC]">
              Descanso Consciente
            </h2>
            <input
              type="text"
              value={breakIntention}
              onChange={(e) => setBreakIntention(e.target.value)}
              placeholder="Intención (ej. ver 1 partida de ajedrez)..."
              className="w-full px-3.5 py-2 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#F59E0B]"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1">
                {[10, 15, 20, 30].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setBreakMinutes(m)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                      breakMinutes === m
                        ? 'bg-[#E6E8EC] text-[#0F1115]'
                        : 'bg-[#1F232D] text-[#9CA3AF] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!connected || busyAction || !breakIntention.trim()}
                onClick={() => void handleSetMode('entertainment')}
                className="px-4 py-1.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] disabled:opacity-35 transition"
              >
                Iniciar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Auto-Protect Toggle Banner */}
      <section className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-bold text-[#E6E8EC] flex items-center gap-2">
            <CheckCircle2
              className={`w-4 h-4 ${
                autoFocusOnBlock ? 'text-[#10B981]' : 'text-[#9CA3AF]'
              }`}
            />
            Activar Modo Enfoque automáticamente al iniciar un bloque de 2h
          </div>
          <p className="text-xs text-[#9CA3AF]">
            Cada vez que pulses «Iniciar bloque (2h)» en Hoy o Calendario, FocusGuard bloqueará distracciones automáticamente.
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleAutoFocus}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition ${
            autoFocusOnBlock
              ? 'bg-[#10B981] text-[#052E1F] border-[#10B981]'
              : 'bg-[#1F232D] text-[#9CA3AF] border-[#262A34]'
          }`}
        >
          <Power className="w-3.5 h-3.5" />
          {autoFocusOnBlock ? 'Activado' : 'Desactivado'}
        </button>
      </section>

      {/* Bottom Split: Allowed Web Apps + Conscious Break Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Allowed Apps */}
        <section className="lg:col-span-7 rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-[#E6E8EC]">
                Webs Permitidas en Modo Enfoque
              </h3>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                Sincronizadas directamente con <code className="text-[#E6E8EC]">FocusGuard/config.json</code>
              </p>
            </div>
            {isProtected && (
              <span className="px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-[11px] font-bold text-[#10B981]">
                Escudo activo
              </span>
            )}
          </div>

          {apps.length === 0 ? (
            <div className="p-6 rounded-xl bg-[#14171E] border border-[#262A34] text-center text-xs text-[#9CA3AF]">
              No hay webs cargadas todavía o FocusGuard está desconectado.
            </div>
          ) : (
            <div className="space-y-2.5">
              {apps.map((app) => {
                const enabled = app.enabled !== false;
                return (
                  <div
                    key={app.url}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition ${
                      enabled
                        ? 'bg-[#10B981]/[0.06] border-[#10B981]/40'
                        : 'bg-[#14171E] border-[#262A34] opacity-70'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-sm font-bold text-[#E6E8EC] truncate">
                        {app.name}
                      </div>
                      <div className="text-xs text-[#9CA3AF] truncate">
                        {app.url}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={app.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]"
                        title="Abrir web"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        disabled={!connected || busyAction}
                        onClick={() => void handleToggleApp(app)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                          enabled
                            ? 'bg-[#10B981] text-[#052E1F]'
                            : 'bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
                        }`}
                      >
                        {enabled ? 'Permitida' : 'Bloqueada'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Conscious Break Log + Discrete Backup Button */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-7 space-y-4">
            <h3 className="text-lg font-extrabold text-[#E6E8EC]">
              Historial de Descansos Conscientes
            </h3>
            {logs.length === 0 ? (
              <p className="text-xs text-[#9CA3AF]">
                Sin registros recientes en conscious_log.json.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {logs.map((entry, idx) => (
                  <div
                    key={`${entry.timestamp}-${idx}`}
                    className="p-3.5 rounded-xl bg-[#14171E] border border-[#262A34] space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#9CA3AF]">
                      <span>{entry.timestamp.replace('T', ' ')}</span>
                      <span className="text-[#E6E8EC]">{entry.minutes} min</span>
                    </div>
                    <p className="text-xs text-[#C9CED8] leading-relaxed">
                      «{entry.intention}»
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-5 flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[#E6E8EC]">
                Copia de seguridad local
              </div>
              <div className="text-[11px] text-[#9CA3AF]">
                Descarga tu progreso actual en 1 clic.
              </div>
            </div>
            <button
              type="button"
              onClick={() => exportBackupDownload(state)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-bold text-[#E6E8EC] hover:border-[#363C4A] transition shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Backup
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
