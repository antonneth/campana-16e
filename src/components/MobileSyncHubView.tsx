import React, { useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  List,
  Maximize2,
  Monitor,
  Plus,
  RefreshCw,
  Smartphone,
  Tablet,
  Trash2,
  Upload,
  Wifi,
  CheckCircle2,
  Cloud,
  CloudOff,
  Github,
  Globe,
  LogOut,
  ShieldCheck,
  ArrowLeft,
  X,
} from 'lucide-react';
import { CampaignState, ExamMilestone } from '../types/campaign';
import { ChessWorldState } from '../types/chess';
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  parseIcsIntoEvents,
} from '../utils/calendarIcs';
import {
  CloudSyncStatusInfo,
  SUPABASE_OAUTH_CALLBACK_URL,
} from '../utils/supabaseCloudSync';
import { parseProgressBackupFile } from '../utils/syncSafety';
import {
  detectSubjectIdFromText,
  formatLocalDateKey,
  getAgendaCategoryMeta,
  getMilestoneAccentHex,
  isOfficialExamMilestone,
  parseDateKey,
} from '../utils/rankSystem';
import { QuickEventSheet } from './QuickEventSheet';

export interface SyncStatusInfo {
  connected: boolean;
  serverRev: number;
  lastSyncedAt: number | null;
  lanUrls: string[];
  tailscaleUrl?: string | null;
  wifiUrl?: string | null;
}

const GITHUB_PAGES_MOBILE_URL = 'https://antonneth.github.io/campana-16e/#/movil';
const GITHUB_OAUTH_CREATE_URL = 'https://github.com/settings/applications/new';
const SUPABASE_PROVIDERS_URL =
  'https://supabase.com/dashboard/project/bcpftnjfdkeiogpbsfxl/auth/providers';

interface MobileSyncHubViewProps {
  state: CampaignState;
  standaloneMobileMode: boolean;
  syncInfo: SyncStatusInfo;
  cloudSync: CloudSyncStatusInfo;
  onCloudGitHubSignIn: () => Promise<void>;
  onCloudSignIn: (email: string, password: string) => Promise<void>;
  onCloudSignUp: (email: string, password: string) => Promise<void>;
  onCloudSignOut: () => Promise<void>;
  onDownloadBackup: () => void;
  onRestoreBackup: (
    study: Partial<CampaignState> | null,
    chess: Partial<ChessWorldState> | null
  ) => Promise<void>;
  onForceSync: () => Promise<void>;
  onAddOrUpdateEvent: (event: ExamMilestone) => void;
  onImportEventsBulk: (events: ExamMilestone[]) => number;
  onDeleteEvent: (eventId: string) => void;
  onAddHomework: (
    dateKey: string,
    title: string,
    subjectId?: string,
    estimatedMinutes?: number
  ) => void;
  onToggleHomework: (dateKey: string, homeworkId: string) => void;
  onDeleteHomework: (dateKey: string, homeworkId: string) => void;
  onToggleBlockCompleted: (dateKey: string, slot: 1 | 2 | 3 | 4) => void;
  onBackToDesktop?: () => void;
}

const WEEKDAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

function formatShortDateEs(dateKey: string): string {
  const d = parseDateKey(dateKey);
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  return `${days[d.getDay()]} ${d.getDate()} ${MONTHS_ES[d.getMonth()].slice(0, 3)}`;
}

export const MobileSyncHubView: React.FC<MobileSyncHubViewProps> = ({
  state,
  standaloneMobileMode,
  syncInfo,
  cloudSync,
  onCloudGitHubSignIn,
  onCloudSignIn,
  onCloudSignUp,
  onCloudSignOut,
  onDownloadBackup,
  onRestoreBackup,
  onForceSync,
  onAddOrUpdateEvent,
  onImportEventsBulk,
  onDeleteEvent,
  onAddHomework,
  onToggleHomework,
  onDeleteHomework,
  onToggleBlockCompleted,
  onBackToDesktop,
}) => {
  const todayKey = formatLocalDateKey();
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);
  const [viewYear, setViewYear] = useState<number>(() => {
    const y = Number(todayKey.split('-')[0]);
    return Number.isFinite(y) ? y : 2026;
  });
  const [viewMonth0, setViewMonth0] = useState<number>(() => {
    const m = Number(todayKey.split('-')[1]) - 1;
    return Number.isFinite(m) ? m : 11;
  });
  const [mobileTab, setMobileTab] = useState<'mes' | 'agenda' | 'deberes'>('mes');
  const [previewFrame, setPreviewFrame] = useState<'mobile' | 'tablet' | 'full'>(
    'mobile'
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ExamMilestone | null>(null);
  const [hwDraft, setHwDraft] = useState('');
  const [hwSubj, setHwSubj] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [cloudEmail, setCloudEmail] = useState<string>('');
  const [cloudPassword, setCloudPassword] = useState<string>('');
  const [cloudSheetOpen, setCloudSheetOpen] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);

  const subjectMap = useMemo(
    () => new Map(state.subjects.map((s) => [s.subjectId, s])),
    [state.subjects]
  );

  const eventsByDate = useMemo(() => {
    const map = new Map<string, ExamMilestone[]>();
    for (const ev of state.examMilestones) {
      const arr = map.get(ev.dateKey) || [];
      arr.push(ev);
      map.set(ev.dateKey, arr);
    }
    for (const [, arr] of map) {
      arr.sort((a, b) => (a.timeLabel || '').localeCompare(b.timeLabel || ''));
    }
    return map;
  }, [state.examMilestones]);

  const monthCells = useMemo(() => {
    const first = new Date(viewYear, viewMonth0, 1, 12, 0, 0);
    const days = new Date(viewYear, viewMonth0 + 1, 0).getDate();
    const offset = (first.getDay() + 6) % 7;
    const out: (string | null)[] = [];
    for (let i = 0; i < offset; i++) out.push(null);
    for (let d = 1; d <= days; d++) {
      out.push(formatLocalDateKey(new Date(viewYear, viewMonth0, d, 12, 0, 0)));
    }
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [viewYear, viewMonth0]);

  const upcomingEvents = useMemo(() => {
    return [...state.examMilestones]
      .filter((e) => e.dateKey >= todayKey)
      .sort((a, b) =>
        `${a.dateKey} ${a.timeLabel}`.localeCompare(`${b.dateKey} ${b.timeLabel}`)
      );
  }, [state.examMilestones, todayKey]);

  const selectedDayEvents = eventsByDate.get(selectedDateKey) || [];
  const selectedDayPlan = state.dayPlans[selectedDateKey];
  const selectedDayHw = state.dailyHomework?.[selectedDateKey] || [];
  const selectedDayCompletedCount = (state.completedActivities || []).filter(
    (a) => a.dateKey === selectedDateKey
  ).length;

  const selectedDaySubjectIds = useMemo(() => {
    if (!selectedDayPlan || selectedDayPlan.loadMode === 'OFF') {
      return new Set<string>();
    }
    return new Set(
      selectedDayPlan.blocks.filter((b) => b.enabled).map((b) => b.subjectId)
    );
  }, [selectedDayPlan]);

  const orderedSubjectsForDay = useMemo(() => {
    return [...state.subjects].sort((a, b) => {
      const aToday = selectedDaySubjectIds.has(a.subjectId) ? 0 : 1;
      const bToday = selectedDaySubjectIds.has(b.subjectId) ? 0 : 1;
      return aToday - bToday;
    });
  }, [state.subjects, selectedDaySubjectIds]);

  const submitQuickMobileHomework = () => {
    const clean = hwDraft.trim();
    if (!clean) return;
    const autoSubj =
      hwSubj || detectSubjectIdFromText(clean, state.subjects) || undefined;
    onAddHomework(selectedDateKey, clean, autoSubj);
    setHwDraft('');
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const handleManualSync = async () => {
    setSyncing(true);
    try {
      await onForceSync();
    } finally {
      window.setTimeout(() => setSyncing(false), 300);
    }
  };

  const handleIcsImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const parsed = parseIcsIntoEvents(txt, state.subjects);
      if (parsed.length === 0) {
        setImportFeedback('No se encontraron eventos válidos en el archivo .ics.');
      } else {
        const added = onImportEventsBulk(parsed);
        setImportFeedback(`✓ ${added} evento(s) importado(s) desde ${file.name}.`);
      }
    } catch {
      setImportFeedback('Error al leer el archivo .ics.');
    } finally {
      e.target.value = '';
    }
  };

  const handleBackupRestoreFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await file.text();
      const parsed = parseProgressBackupFile(txt);
      if (!parsed) {
        setImportFeedback('Ese archivo no es una copia válida de Campaña 16E.');
      } else {
        await onRestoreBackup(parsed.studyState, parsed.chessState);
        setImportFeedback(`✓ Copia restaurada y fusionada desde ${file.name}.`);
      }
    } catch {
      setImportFeedback('Error al leer la copia de seguridad.');
    } finally {
      e.target.value = '';
    }
  };

  const tailscaleMobileUrl = syncInfo.tailscaleUrl
    ? `${syncInfo.tailscaleUrl}/#/movil`
    : 'http://100.75.212.88:4173/#/movil';
  const wifiMobileUrl = syncInfo.wifiUrl
    ? `${syncInfo.wifiUrl}/#/movil`
    : 'http://192.168.1.26:4173/#/movil';
  const icsSubUrl = syncInfo.tailscaleUrl
    ? `${syncInfo.tailscaleUrl}/__calendar.ics`
    : `${window.location.origin}/__calendar.ics`;

  const todayDateObj = useMemo(() => parseDateKey(todayKey), [todayKey]);
  const todayWeekdayShort = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'][
    todayDateObj.getDay()
  ];
  const todayDayNumber = todayDateObj.getDate();

  const identityLabel = cloudSync.handle
    ? `@${cloudSync.handle}`
    : cloudSync.email || 'Conectado';
  const anyConnected = cloudSync.connected || syncInfo.connected;
  const syncLabel = cloudSync.connected
    ? `${identityLabel} · Sincronizado`
    : syncInfo.connected
    ? 'Solo PC local'
    : cloudSync.signedIn
    ? 'Reconectando...'
    : 'Sin sesión';

  const renderCloudSyncCard = (compact = false) => (
    <div
      className={`rounded-2xl bg-[#181B22] border border-[#262A34] ${
        compact ? 'p-4' : 'p-6'
      } space-y-4`}
    >
      <div className="flex items-center justify-between gap-2">
        <div
          className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] ${
            cloudSync.connected ? 'text-[#10B981]' : 'text-[#E6E8EC]'
          }`}
        >
          {cloudSync.connected ? (
            <Cloud className="w-4 h-4" />
          ) : (
            <CloudOff className="w-4 h-4 text-[#9CA3AF]" />
          )}
          Sincronizar PC ↔ iPad
        </div>
        {cloudSync.signedIn && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 text-[10px] font-bold text-[#10B981]">
            <ShieldCheck className="w-3 h-3" />
            Protegido
          </span>
        )}
      </div>

      {!cloudSync.signedIn ? (
        <div className="space-y-3">
          <p className="text-xs text-[#9CA3AF] leading-relaxed">
            Entra con tu cuenta de GitHub en el PC y en el iPad. Nadie más puede leer ni descargar tu progreso y tus datos se <strong className="text-[#E6E8EC]">fusionan sin borrar nada</strong>.
          </p>

          <button
            disabled={cloudSync.busy}
            onClick={onCloudGitHubSignIn}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#FFFFFF] text-[#0F1115] text-xs font-extrabold hover:bg-[#E6E8EC] transition disabled:opacity-50"
          >
            <Github className="w-4 h-4" />
            {cloudSync.busy ? 'Conectando...' : 'Continuar con GitHub'}
          </button>

          {cloudSync.githubEnabled === false && (
            <div className="p-3.5 rounded-xl bg-[#12151B] border border-[#F59E0B]/40 space-y-2 text-[11px] text-[#D1D5DB]">
              <div className="font-bold text-[#FBBF24]">
                Activar GitHub Login (solo 1 vez · 1 min)
              </div>
              <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
                <li>
                  Crea una app OAuth en{' '}
                  <a
                    href={GITHUB_OAUTH_CREATE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#60A5FA] underline"
                  >
                    GitHub Developer Settings
                  </a>{' '}
                  y pega esta Callback URL:
                  <div className="mt-1 flex items-center gap-1.5">
                    <code className="flex-1 bg-[#181B22] px-2 py-1 rounded text-[10px] text-[#E6E8EC] truncate">
                      {SUPABASE_OAUTH_CALLBACK_URL}
                    </code>
                    <button
                      onClick={() => copyText('cb', SUPABASE_OAUTH_CALLBACK_URL)}
                      className="px-2 py-1 rounded bg-[#1F232D] border border-[#363C4A] text-[10px] font-bold text-[#E6E8EC] shrink-0"
                    >
                      {copiedKey === 'cb' ? '✓' : 'Copiar'}
                    </button>
                  </div>
                </li>
                <li>
                  Pega el Client ID y Client Secret en{' '}
                  <a
                    href={SUPABASE_PROVIDERS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#60A5FA] underline"
                  >
                    Supabase → Providers → GitHub
                  </a>{' '}
                  y pulsa Save.
                </li>
              </ol>
            </div>
          )}

          <details className="pt-2 border-t border-[#262A34]">
            <summary className="cursor-pointer text-[11px] font-semibold text-[#9CA3AF] hover:text-[#E6E8EC] select-none">
              Alternativa rápida: entrar con correo y contraseña
            </summary>
            <div className="mt-3 space-y-2.5">
              <input
                type="email"
                value={cloudEmail}
                onChange={(e) => setCloudEmail(e.target.value)}
                placeholder="tu-correo@gmail.com"
                autoComplete="email"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
              />
              <input
                type="password"
                value={cloudPassword}
                onChange={(e) => setCloudPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && cloudEmail.trim() && cloudPassword) {
                    onCloudSignIn(cloudEmail, cloudPassword);
                  }
                }}
                placeholder="Contraseña (mín. 6 caracteres)"
                autoComplete="current-password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  disabled={cloudSync.busy}
                  onClick={() => onCloudSignIn(cloudEmail, cloudPassword)}
                  className="px-3 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold disabled:opacity-50"
                >
                  Entrar
                </button>
                <button
                  disabled={cloudSync.busy}
                  onClick={() => onCloudSignUp(cloudEmail, cloudPassword)}
                  className="px-3 py-2 rounded-full bg-[#1F232D] border border-[#363C4A] text-[#E6E8EC] text-xs font-bold disabled:opacity-50"
                >
                  Crear cuenta
                </button>
              </div>
            </div>
          </details>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-[#12151B] border border-[#262A34] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#E6E8EC] truncate flex items-center gap-1.5">
                {cloudSync.provider === 'github' && (
                  <Github className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{identityLabel}</span>
              </div>
              <div className="text-[10px] text-[#9CA3AF]">
                {cloudSync.lastSyncedAt
                  ? `Al día · ${new Date(
                      cloudSync.lastSyncedAt
                    ).toLocaleTimeString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}`
                  : 'Sincronizado'}
              </div>
            </div>
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                cloudSync.connected ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              disabled={cloudSync.busy}
              onClick={handleManualSync}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#10B981] text-[#052E1F] text-xs font-extrabold disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${
                  syncing || cloudSync.busy ? 'animate-spin' : ''
                }`}
              />
              {cloudSync.overwriteBlocked ? 'Fusionar seguro' : 'Sincronizar'}
            </button>
            <button
              disabled={cloudSync.busy}
              onClick={onCloudSignOut}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#1F232D] border border-[#363C4A] text-xs font-bold text-[#9CA3AF] hover:text-[#E6E8EC] disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              Salir
            </button>
          </div>
        </div>
      )}

      {/* Always-available safety backup buttons */}
      <div className="pt-2 border-t border-[#262A34] flex items-center gap-2">
        <button
          onClick={onDownloadBackup}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-[11px] font-bold text-[#C9CED8] hover:border-[#10B981] transition"
        >
          <Download className="w-3 h-3" />
          Guardar copia
        </button>
        <button
          onClick={() => backupInputRef.current?.click()}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-[11px] font-bold text-[#C9CED8] hover:border-[#10B981] transition"
        >
          <Upload className="w-3 h-3" />
          Restaurar copia
        </button>
        <input
          ref={backupInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleBackupRestoreFile}
          className="hidden"
        />
      </div>

      {cloudSync.error && (
        <div className="text-[11px] font-semibold text-[#FCA5A5] bg-[#EF4444]/10 border border-[#EF4444]/40 rounded-xl px-3 py-2 leading-relaxed">
          {cloudSync.error}
        </div>
      )}
      {cloudSync.infoMessage && (
        <div className="text-[11px] font-semibold text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/40 rounded-xl px-3 py-2 leading-relaxed">
          {cloudSync.infoMessage}
        </div>
      )}
    </div>
  );

  const openNewEvent = (dk?: string) => {
    if (dk) setSelectedDateKey(dk);
    setEditingEvent(null);
    setSheetOpen(true);
  };

  const openEditEvent = (ev: ExamMilestone) => {
    setEditingEvent(ev);
    setSheetOpen(true);
  };

  // --- Shared Mobile/Tablet Interactive Calendar UI ---
  const renderMobileCalendarContent = (compact: boolean) => (
    <div
      className={`flex flex-col bg-[#0F1115] text-[#E6E8EC] ${
        standaloneMobileMode ? 'min-h-screen' : 'h-full'
      } relative`}
    >
      {/* Mobile Top Bar */}
      <div
        className={`sticky top-0 z-20 px-4 pb-3 border-b border-[#262A34] flex items-center justify-between gap-2 ${
          standaloneMobileMode
            ? 'pwa-safe-top bg-[#14171E]'
            : 'pt-3 bg-[#14171E]/95 backdrop-blur'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {standaloneMobileMode && onBackToDesktop && (
            <button
              onClick={onBackToDesktop}
              className="p-1.5 rounded-full bg-[#1F232D] text-[#9CA3AF] hover:text-[#E6E8EC]"
              title="Vista PC completa"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          {/* Epic iPad / Apple Calendar Dynamic Day Icon */}
          <div
            className="w-9 h-9 rounded-[10px] overflow-hidden bg-white shadow-sm flex flex-col items-center shrink-0 select-none border border-black/15"
            aria-hidden="true"
            title={`Hoy · ${todayWeekdayShort} ${todayDayNumber}`}
          >
            <div className="w-full h-[13px] bg-[#E11D48] flex items-center justify-center">
              <span className="text-[7px] font-extrabold tracking-[0.08em] text-white leading-none">
                {todayWeekdayShort}
              </span>
            </div>
            <div className="flex-1 w-full flex items-center justify-center bg-white">
              <span className="text-[15px] font-extrabold text-[#111827] leading-none tabular-nums">
                {todayDayNumber}
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#E6E8EC] truncate">
              Calendario 16E
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-[#9CA3AF]">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  anyConnected ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                }`}
              />
              <span className="truncate">{syncLabel}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setCloudSheetOpen(true)}
            className={`p-2 rounded-full border transition ${
              cloudSync.connected
                ? 'bg-[#10B981]/15 border-[#10B981]/50 text-[#10B981]'
                : 'bg-[#1F232D] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
            }`}
            title="Sync en la nube (Supabase)"
          >
            <Cloud className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleManualSync}
            className="p-2 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]"
            title="Sincronizar ahora"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => openNewEvent(selectedDateKey)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#10B981] text-[#052E1F] text-xs font-extrabold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Evento</span>
          </button>
        </div>
      </div>

      {/* Scrollable Main Content */}
      <div
        className={`flex-1 overflow-y-auto p-4 ${
          compact ? 'pb-20' : 'pb-28'
        } space-y-5`}
      >
        {mobileTab === 'mes' && (
          <>
            {/* Month Switcher */}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#E6E8EC]">
                {MONTHS_ES[viewMonth0]} {viewYear}
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    const [ty, tm] = todayKey.split('-').map(Number);
                    setViewYear(ty);
                    setViewMonth0(tm - 1);
                    setSelectedDateKey(todayKey);
                  }}
                  className="px-3 py-1 rounded-full bg-[#1F232D] border border-[#262A34] text-[11px] font-bold text-[#E6E8EC]"
                >
                  Hoy
                </button>
                <button
                  onClick={() => {
                    const dt = new Date(viewYear, viewMonth0 - 1, 1);
                    setViewYear(dt.getFullYear());
                    setViewMonth0(dt.getMonth());
                  }}
                  className="p-1.5 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    const dt = new Date(viewYear, viewMonth0 + 1, 1);
                    setViewYear(dt.getFullYear());
                    setViewMonth0(dt.getMonth());
                  }}
                  className="p-1.5 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Compact iPad-Style Month Grid */}
            <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-3 space-y-2">
              <div className="grid grid-cols-7 text-center text-[10px] font-bold text-[#9CA3AF]">
                {WEEKDAYS.map((w) => (
                  <div key={w} className="py-1">
                    {w}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {monthCells.map((dk, idx) => {
                  if (!dk) return <div key={`e-${idx}`} className="h-12" />;
                  const dayNum = Number(dk.split('-')[2]);
                  const evs = eventsByDate.get(dk) || [];
                  const hws = state.dailyHomework?.[dk] || [];
                  const isSel = dk === selectedDateKey;
                  const isT = dk === todayKey;
                  const pl = state.dayPlans[dk];
                  const en = pl ? pl.blocks.filter((b) => b.enabled) : [];
                  const allDone =
                    en.length > 0 && en.every((b) => b.status === 'completed');

                  return (
                    <button
                      key={dk}
                      onClick={() => setSelectedDateKey(dk)}
                      className={`h-12 rounded-xl flex flex-col items-center justify-center gap-1 transition border ${
                        isSel
                          ? 'bg-[#E6E8EC] border-[#E6E8EC] text-[#0F1115]'
                          : allDone
                          ? 'bg-[#10B981]/15 border-[#10B981]/50 text-[#10B981]'
                          : isT
                          ? 'bg-[#1F232D] border-[#10B981]/70 text-[#E6E8EC]'
                          : 'bg-[#12151B] border-transparent text-[#C9CED8]'
                      }`}
                    >
                      <span className="text-xs font-extrabold leading-none tabular-nums">
                        {dayNum}
                      </span>
                      <div className="flex items-center gap-0.5 h-1.5">
                        {evs.slice(0, 3).map((ev) => {
                          const s = subjectMap.get(ev.subjectId);
                          return (
                            <span
                              key={ev.id}
                              className="w-1.5 h-1.5 rounded-full"
                              style={{
                                backgroundColor: getMilestoneAccentHex(
                                  ev,
                                  s?.accentHex
                                ),
                              }}
                            />
                          );
                        })}
                        {hws.length > 0 && evs.length < 3 && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Day Card */}
            <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-4 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    {selectedDateKey === todayKey ? 'Hoy' : 'Día seleccionado'}
                  </div>
                  <div className="text-base font-extrabold text-[#E6E8EC]">
                    {formatShortDateEs(selectedDateKey)}
                  </div>
                </div>
                {selectedDayCompletedCount > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-[10px] font-bold text-[#10B981]">
                    ✓ {selectedDayCompletedCount}
                  </span>
                )}
              </div>

              {/* Events for selected day */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                  <span>Eventos ({selectedDayEvents.length})</span>
                  <button
                    onClick={() => openNewEvent(selectedDateKey)}
                    className="text-[#10B981] font-extrabold"
                  >
                    + Añadir evento
                  </button>
                </div>
                {selectedDayEvents.length === 0 ? (
                  <div className="text-xs text-[#6B7280] py-1">
                    Sin eventos este día.
                  </div>
                ) : (
                  selectedDayEvents.map((ev) => {
                    const subj = subjectMap.get(ev.subjectId);
                    const official = isOfficialExamMilestone(ev);
                    const catMeta = getAgendaCategoryMeta(ev.eventCategory);
                    const accent = getMilestoneAccentHex(ev, subj?.accentHex);
                    const tagText = official
                      ? 'Examen'
                      : subj
                      ? `${catMeta.label} · ${subj.shortCode}`
                      : catMeta.label;
                    return (
                      <div
                        key={ev.id}
                        className="p-3 rounded-xl bg-[#12151B] border border-[#262A34] flex items-center justify-between gap-3"
                        style={{
                          borderLeftWidth: 4,
                          borderLeftColor: accent,
                        }}
                      >
                        <button
                          onClick={() => openEditEvent(ev)}
                          className="text-left flex-1 min-w-0"
                        >
                          <div className="text-xs font-bold text-[#E6E8EC] truncate">
                            {official
                              ? `${ev.shortCode} · ${ev.subjectName}`
                              : ev.callLabel}
                          </div>
                          <div className="text-[11px] text-[#9CA3AF] truncate">
                            {ev.timeLabel}
                            {ev.endTimeLabel ? `–${ev.endTimeLabel}` : ''}
                            {` · ${tagText}`}
                            {ev.location ? ` · ${ev.location}` : ''}
                          </div>
                        </button>
                        <button
                          onClick={() =>
                            window.open(buildGoogleCalendarUrl(ev), '_blank')
                          }
                          className="p-1.5 rounded-full bg-[#1F232D] text-[#10B981] shrink-0"
                          title="Abrir en Google Calendar"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Study Blocks for selected day */}
              {selectedDayPlan && selectedDayPlan.loadMode !== 'OFF' && (
                <div className="space-y-2 pt-3 border-t border-[#262A34]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Bloques ({selectedDayPlan.loadMode})
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedDayPlan.blocks
                      .filter((b) => b.enabled)
                      .map((b) => {
                        const subj = subjectMap.get(b.subjectId);
                        const done = b.status === 'completed';
                        return (
                          <button
                            key={b.id}
                            onClick={() =>
                              onToggleBlockCompleted(selectedDateKey, b.slot)
                            }
                            className={`p-2.5 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                              done
                                ? 'bg-[#10B981]/15 border-[#10B981]/60 text-[#10B981]'
                                : 'bg-[#12151B] border-[#262A34] text-[#E6E8EC]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-extrabold truncate">
                                {subj?.shortCode || 'MIS'}
                              </div>
                              <div className="text-[9px] text-[#9CA3AF] truncate">
                                {b.timeLabel}
                              </div>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                done
                                  ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                                  : 'border-[#4B5563]'
                              }`}
                            >
                              {done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* Quick Homework inside selected day */}
              {selectedDayHw.length > 0 && (
                <div className="space-y-1.5 pt-3 border-t border-[#262A34]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Deberes ({selectedDayHw.filter((h) => h.done).length}/
                    {selectedDayHw.length})
                  </div>
                  {selectedDayHw.map((hw) => {
                    const hs = hw.subjectId ? subjectMap.get(hw.subjectId) : undefined;
                    return (
                      <button
                        key={hw.id}
                        onClick={() => onToggleHomework(selectedDateKey, hw.id)}
                        className={`w-full p-2.5 rounded-xl border flex items-center gap-2.5 text-left text-xs ${
                          hw.done
                            ? 'bg-[#10B981]/10 border-[#10B981]/45 text-[#10B981] line-through'
                            : 'bg-[#12151B] border-[#262A34] text-[#E6E8EC]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            hw.done
                              ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                              : 'border-[#4B5563]'
                          }`}
                        >
                          {hw.done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        <span className="truncate flex-1">{hw.title}</span>
                        {hs && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#181B22] border border-[#262A34] text-[10px] font-bold text-[#E6E8EC] shrink-0 no-underline">
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: hs.accentHex }}
                            />
                            {hs.shortCode}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {mobileTab === 'agenda' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#E6E8EC]">
                Próximos eventos
              </h2>
              <span className="text-xs text-[#9CA3AF]">{upcomingEvents.length}</span>
            </div>

            {upcomingEvents.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#181B22] border border-[#262A34] text-center text-xs text-[#9CA3AF]">
                No hay eventos próximos. Pulsa «+ Evento» para añadir uno.
              </div>
            ) : (
              upcomingEvents.map((ev) => {
                const subj = subjectMap.get(ev.subjectId);
                const official = isOfficialExamMilestone(ev);
                const catMeta = getAgendaCategoryMeta(ev.eventCategory);
                const accent = getMilestoneAccentHex(ev, subj?.accentHex);
                const tagText = official
                  ? ev.callLabel
                  : [
                      subj ? `${catMeta.label} · ${subj.shortCode}` : catMeta.label,
                      ev.location || ev.notes || '',
                    ]
                      .filter(Boolean)
                      .join(' · ');
                return (
                  <div
                    key={ev.id}
                    className="p-4 rounded-2xl bg-[#181B22] border border-[#262A34] flex items-center justify-between gap-3"
                    style={{
                      borderLeftWidth: 4,
                      borderLeftColor: accent,
                    }}
                  >
                    <button
                      onClick={() => openEditEvent(ev)}
                      className="text-left flex-1 min-w-0 space-y-0.5"
                    >
                      <div className="text-[11px] font-bold text-[#9CA3AF]">
                        {formatShortDateEs(ev.dateKey)} · {ev.timeLabel}
                        {ev.endTimeLabel ? `–${ev.endTimeLabel}` : ''}
                      </div>
                      <div className="text-sm font-extrabold text-[#E6E8EC] truncate">
                        {official
                          ? `${ev.shortCode} · ${ev.subjectName}`
                          : ev.callLabel}
                      </div>
                      <div className="text-xs text-[#9CA3AF] truncate">
                        {tagText}
                      </div>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() =>
                          window.open(buildGoogleCalendarUrl(ev), '_blank')
                        }
                        className="p-2 rounded-full bg-[#12151B] text-[#10B981]"
                        title="Google Calendar"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      {!official && (
                        <button
                          onClick={() => onDeleteEvent(ev.id)}
                          className="p-2 rounded-full bg-[#12151B] text-[#6B7280] hover:text-[#EF4444]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {mobileTab === 'deberes' && (
          <div className="space-y-4">
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                {formatShortDateEs(selectedDateKey)}
              </div>
              <h2 className="text-lg font-extrabold text-[#E6E8EC]">
                Deberes del día
              </h2>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#181B22] border border-[#262A34] space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={hwDraft}
                  onChange={(e) => setHwDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && hwDraft.trim()) {
                      submitQuickMobileHomework();
                    }
                  }}
                  placeholder="Añadir deber (ej. Problemas tema 4)..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                />
                <button
                  onClick={submitQuickMobileHomework}
                  className="px-4 py-2.5 rounded-full bg-[#10B981] text-[#052E1F] text-xs font-extrabold shrink-0"
                >
                  Añadir
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setHwSubj('')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                    hwSubj === ''
                      ? 'bg-[#E6E8EC] border-[#E6E8EC] text-[#0F1115]'
                      : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF]'
                  }`}
                >
                  General
                </button>
                {orderedSubjectsForDay.map((s) => {
                  const active = hwSubj === s.subjectId;
                  const isTodaySubj = selectedDaySubjectIds.has(s.subjectId);
                  return (
                    <button
                      key={s.subjectId}
                      type="button"
                      onClick={() => setHwSubj(s.subjectId)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                        active
                          ? 'bg-[#1F232D] text-[#E6E8EC]'
                          : isTodaySubj
                          ? 'bg-[#14171E] border-[#363C4A] text-[#E6E8EC]'
                          : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF]'
                      }`}
                      style={active ? { borderColor: s.accentHex } : undefined}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: s.accentHex }}
                      />
                      {s.shortCode}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              {selectedDayHw.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#181B22] border border-[#262A34] text-center text-xs text-[#9CA3AF]">
                  Sin deberes pendientes hoy.
                </div>
              ) : (
                selectedDayHw.map((hw) => {
                  const s = hw.subjectId ? subjectMap.get(hw.subjectId) : undefined;
                  return (
                    <div
                      key={hw.id}
                      className={`p-3.5 rounded-2xl border flex items-center gap-3 ${
                        hw.done
                          ? 'bg-[#10B981]/10 border-[#10B981]/45'
                          : 'bg-[#181B22] border-[#262A34]'
                      }`}
                    >
                      <button
                        onClick={() => onToggleHomework(selectedDateKey, hw.id)}
                        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                          hw.done
                            ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                            : 'border-[#4B5563]'
                        }`}
                      >
                        {hw.done && <Check className="w-3 h-3 stroke-[3]" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-xs font-bold truncate ${
                            hw.done
                              ? 'text-[#10B981] line-through'
                              : 'text-[#E6E8EC]'
                          }`}
                        >
                          {hw.title}
                        </div>
                        {s && (
                          <div className="text-[10px] text-[#9CA3AF]">
                            {s.shortCode} · {s.subjectName}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => onDeleteHomework(selectedDateKey, hw.id)}
                        className="p-1.5 text-[#6B7280] hover:text-[#EF4444]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {cloudSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 pwa-safe-modal-pad"
          onClick={() => setCloudSheetOpen(false)}
        >
          <div
            className="w-full max-w-sm relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setCloudSheetOpen(false)}
              className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-[#1F232D] text-[#9CA3AF] hover:text-[#E6E8EC]"
              aria-label="Cerrar"
            >
              <X className="w-4 h-4" />
            </button>
            {renderCloudSyncCard(true)}
          </div>
        </div>
      )}

      {/* Bottom Native-Like Tab Bar */}
      <nav
        className={`${
          standaloneMobileMode
            ? 'fixed bottom-0 left-0 right-0 bg-[#14171E] pwa-safe-bottom'
            : 'sticky bottom-0 bg-[#14171E]/95 backdrop-blur pb-2'
        } z-20 border-t border-[#262A34] px-3 pt-2 grid grid-cols-3 gap-1`}
      >
        {(
          [
            ['mes', Calendar, 'Calendario'],
            ['agenda', List, 'Eventos'],
            ['deberes', CheckCircle2, 'Deberes'],
          ] as const
        ).map(([id, Icon, lbl]) => {
          const active = mobileTab === id;
          return (
            <button
              key={id}
              onClick={() => setMobileTab(id)}
              className={`py-2 rounded-xl flex flex-col items-center gap-1 text-[10px] font-bold transition ${
                active ? 'text-[#10B981] bg-[#10B981]/10' : 'text-[#9CA3AF]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{lbl}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  // If opened directly on Mobile/Tablet (#/movil) or fullscreen preview toggled
  if (standaloneMobileMode || previewFrame === 'full') {
    return (
      <>
        {!standaloneMobileMode && (
          <button
            onClick={() => setPreviewFrame('mobile')}
            className="fixed top-4 right-4 z-50 px-3.5 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold shadow-lg"
          >
            Salir de pantalla completa
          </button>
        )}
        {renderMobileCalendarContent(false)}
        <QuickEventSheet
          isOpen={sheetOpen}
          initialDateKey={selectedDateKey}
          editingEvent={editingEvent}
          subjects={state.subjects}
          onClose={() => setSheetOpen(false)}
          onSave={onAddOrUpdateEvent}
          onDelete={onDeleteEvent}
        />
      </>
    );
  }

  // --- SPECTACULAR PC SYNC HUB + LIVE DEVICE PREVIEW ---
  return (
    <div className="font-sans text-[#E6E8EC] space-y-8 animate-slide-up min-w-0">
      {/* Minimal Hero */}
      <section className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
            <span>Móvil &amp; iPad</span>
            <span>·</span>
            <span
              className={`inline-flex items-center gap-1.5 ${
                anyConnected ? 'text-[#10B981]' : 'text-[#F59E0B]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  anyConnected ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                }`}
              />
              {syncLabel}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#E6E8EC]">
            Sincronización con iPad y Móvil
          </h1>
        </div>
      </section>

      {/* Main Split: Interactive Device Preview (Left) + Connection & External Calendar Sync (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: Live Synced Mobile/Tablet Frame */}
        <section className="xl:col-span-7 rounded-2xl bg-[#181B22] border border-[#262A34] p-5 sm:p-7 space-y-5 flex flex-col items-center">
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
              Vista sincronizada en vivo
            </span>
            <div className="inline-flex items-center gap-1 rounded-full bg-[#12151B] p-1 border border-[#262A34]">
              <button
                onClick={() => setPreviewFrame('mobile')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition ${
                  previewFrame === 'mobile'
                    ? 'bg-[#E6E8EC] text-[#0F1115]'
                    : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Móvil
              </button>
              <button
                onClick={() => setPreviewFrame('tablet')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition ${
                  previewFrame === 'tablet'
                    ? 'bg-[#E6E8EC] text-[#0F1115]'
                    : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                }`}
              >
                <Tablet className="w-3.5 h-3.5" />
                iPad
              </button>
              <button
                onClick={() => setPreviewFrame('full')}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#9CA3AF] hover:text-[#E6E8EC] transition"
                title="Pantalla completa"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            className={`w-full rounded-[32px] border-[6px] border-[#2B3140] overflow-hidden shadow-2xl bg-[#0F1115] transition-all duration-300 ${
              previewFrame === 'mobile' ? 'max-w-[390px] h-[680px]' : 'max-w-[740px] h-[680px]'
            }`}
          >
            {renderMobileCalendarContent(true)}
          </div>
        </section>

        {/* Right: Clean 2-Card Layout (GitHub Sync + iPad/Calendar) */}
        <div className="xl:col-span-5 space-y-6">
          {/* 1. GitHub Cloud Sync + Safety Backups */}
          {renderCloudSyncCard(false)}

          {/* 2. iPad / Mobile Link + Google/Apple Calendar .ics */}
          <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E6E8EC]">
              <Globe className="w-4 h-4 text-[#10B981]" />
              Enlace iPad &amp; Calendarios (.ics)
            </div>

            <div className="p-3.5 rounded-xl bg-[#12151B] border border-[#262A34] space-y-2">
              <div className="text-[11px] font-bold text-[#9CA3AF]">
                Abrir en Safari (iPad / móvil) y añadir a inicio
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={GITHUB_PAGES_MOBILE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-xs font-mono text-[#E6E8EC] hover:text-[#10B981] truncate"
                >
                  {GITHUB_PAGES_MOBILE_URL}
                </a>
                <button
                  onClick={() => copyText('gh-mob', GITHUB_PAGES_MOBILE_URL)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1F232D] border border-[#363C4A] text-[11px] font-bold text-[#E6E8EC] hover:border-[#10B981] shrink-0"
                >
                  {copiedKey === 'gh-mob' ? (
                    <>
                      <Check className="w-3 h-3 text-[#10B981]" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                onClick={() =>
                  downloadIcsFile(state.examMilestones, 'campana-16e.ics')
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] transition"
              >
                <Download className="w-3.5 h-3.5" />
                Exportar .ics
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#1F232D] border border-[#363C4A] text-[#E6E8EC] text-xs font-bold hover:border-[#10B981] transition"
              >
                <Upload className="w-3.5 h-3.5" />
                Importar .ics
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".ics,text/calendar"
                onChange={handleIcsImportFile}
                className="hidden"
              />
            </div>

            {importFeedback && (
              <div className="text-xs font-semibold text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/40 rounded-xl px-3.5 py-2">
                {importFeedback}
              </div>
            )}

            <details className="pt-2 border-t border-[#262A34]">
              <summary className="cursor-pointer text-[11px] font-semibold text-[#9CA3AF] hover:text-[#E6E8EC] flex items-center gap-1.5 select-none">
                <Wifi className="w-3.5 h-3.5" />
                Avanzado: red local PC y suscripción .ics
              </summary>
              <div className="mt-3 space-y-2.5">
                {[
                  { key: 'tailscale', label: 'Tailscale', url: tailscaleMobileUrl, icon: Globe },
                  { key: 'wifi', label: 'Wi-Fi casa', url: wifiMobileUrl, icon: Monitor },
                  { key: 'ics', label: 'Feed .ics iPad', url: icsSubUrl, icon: Calendar },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.key}
                      className="p-2.5 rounded-xl bg-[#12151B] border border-[#262A34] flex items-center gap-2"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-bold text-[#9CA3AF]">
                          {item.label}
                        </div>
                        <code className="block text-[10px] font-mono text-[#E6E8EC] truncate">
                          {item.url}
                        </code>
                      </div>
                      <button
                        onClick={() => copyText(item.key, item.url)}
                        className="px-2.5 py-1 rounded-full bg-[#1F232D] border border-[#363C4A] text-[10px] font-bold text-[#E6E8EC] shrink-0"
                      >
                        {copiedKey === item.key ? '✓' : 'Copiar'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </details>
          </div>
        </div>
      </div>

      <QuickEventSheet
        isOpen={sheetOpen}
        initialDateKey={selectedDateKey}
        editingEvent={editingEvent}
        subjects={state.subjects}
        onClose={() => setSheetOpen(false)}
        onSave={onAddOrUpdateEvent}
        onDelete={onDeleteEvent}
      />
    </div>
  );
};
