import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Maximize2,
  Minimize2,
  PanelTopClose,
  PanelTopOpen,
  SlidersHorizontal,
  BookOpen,
  Check,
  AlertCircle,
} from 'lucide-react';
import {
  ChessPillarId,
  ChessTimerState,
  ChessWorldState,
} from '../../types/chess';
import {
  POSITION_TRAFFIC_LIGHT,
  THINKING_LADDER_7_STEPS,
} from '../../data/chessDoctrineData';

interface ChessTimerViewProps {
  chessState: ChessWorldState;
  activeDateKey: string;
  minimalZen: boolean;
  onToggleMinimalZen: () => void;
  onUpdateTimer: (updater: (prev: ChessTimerState) => ChessTimerState) => void;
  onCompleteSession: (
    pillarId: ChessPillarId,
    durationMinutes: number,
    note: string,
    outcome?: 'solid' | 'review_needed',
    reflectionLesson?: string
  ) => void;
  onOpenPillar: (pillarId: ChessPillarId) => void;
}

const PRESET_MINUTES = [25, 30, 45, 60, 90];

function formatTimerClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ChessTimerView: React.FC<ChessTimerViewProps> = ({
  chessState,
  activeDateKey,
  minimalZen,
  onToggleMinimalZen,
  onUpdateTimer,
  onCompleteSession,
  onOpenPillar,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(
    String(chessState.timer.durationMinutes)
  );
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [lessonDraft, setLessonDraft] = useState('');

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore
    }
  };

  const selectedPillar =
    chessState.pillars.find((p) => p.id === chessState.timer.selectedPillarId) ||
    chessState.pillars[0];

  const totalSeconds = Math.max(60, chessState.timer.durationMinutes * 60);
  const elapsedSeconds = Math.max(
    0,
    totalSeconds - chessState.timer.remainingSeconds
  );
  const progressPct = Math.min(
    100,
    Math.round((elapsedSeconds / totalSeconds) * 100)
  );

  const applyDuration = (mins: number) => {
    const clamped = Math.min(180, Math.max(5, Math.round(mins)));
    setCustomMinutes(String(clamped));
    onUpdateTimer((prev) => ({
      ...prev,
      activeBlockId: null,
      durationMinutes: clamped,
      remainingSeconds: clamped * 60,
      running: false,
      lastSyncedAt: null,
    }));
  };

  const registerOutcome = (outcome: 'solid' | 'review_needed') => {
    const actualMins =
      elapsedSeconds >= 60
        ? Math.round(elapsedSeconds / 60)
        : chessState.timer.durationMinutes;
    onCompleteSession(
      chessState.timer.selectedPillarId,
      Math.max(1, actualMins),
      chessState.timer.sessionNote.trim() || `Sesión de ${selectedPillar.name}`,
      outcome,
      lessonDraft.trim() || undefined
    );
    setLessonDraft('');
    setCheckedSteps({});
  };

  const stepsCheckedCount = Object.values(checkedSteps).filter(Boolean).length;

  return (
    <div className="font-sans text-[#0F1115] space-y-7 animate-slide-up">
      {/* Top Focus Control Bar (Mirror of Study BattlefieldView) */}
      <section className="rounded-2xl bg-white border border-[#E2E5EC] p-5 sm:p-6 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: selectedPillar.accentHex }}
            />
            <select
              value={chessState.timer.selectedPillarId}
              onChange={(e) =>
                onUpdateTimer((prev) => ({
                  ...prev,
                  selectedPillarId: e.target.value as ChessPillarId,
                }))
              }
              className="px-3.5 py-1.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-extrabold text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
            >
              {chessState.pillars.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.glyph} {p.shortCode} · {p.name}
                </option>
              ))}
            </select>
            <span className="text-xs text-[#6B7280] hidden sm:inline">
              {selectedPillar.roleSubtitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenPillar(selectedPillar.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-bold text-[#4B5563] hover:text-[#0F1115]"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Apuntes</span>
            </button>
            <button
              onClick={onToggleMinimalZen}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                minimalZen
                  ? 'bg-[#0F1115] text-white border-[#0F1115]'
                  : 'bg-[#F6F7F9] text-[#4B5563] border-[#E2E5EC] hover:text-[#0F1115]'
              }`}
            >
              {minimalZen ? (
                <PanelTopOpen className="w-3.5 h-3.5" />
              ) : (
                <PanelTopClose className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {minimalZen ? 'Salir Zen' : 'Modo Zen'}
              </span>
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115]"
              title="Pantalla completa"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Main 1-Hour Chess Clock */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F8F9FB] border border-[#E2E5EC] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#6B7280]">
              Cronómetro acotado de Ajedrez · {activeDateKey}
            </div>
            <div className="text-5xl sm:text-6xl font-extrabold tracking-tight text-[#0F1115] tabular-nums leading-none">
              {formatTimerClock(chessState.timer.remainingSeconds)}
            </div>
            <div className="w-full max-w-xs space-y-1 pt-1">
              <div className="h-1.5 w-full rounded-full bg-[#E2E5EC] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F1115] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="text-[11px] text-[#6B7280] tabular-nums">
                {Math.floor(elapsedSeconds / 60)} min transcurridos de{' '}
                {chessState.timer.durationMinutes} min
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() =>
                  onUpdateTimer((prev) => ({
                    ...prev,
                    running: !prev.running,
                    remainingSeconds:
                      prev.remainingSeconds === 0
                        ? prev.durationMinutes * 60
                        : prev.remainingSeconds,
                    lastSyncedAt: !prev.running ? Date.now() : null,
                  }))
                }
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition ${
                  chessState.timer.running
                    ? 'bg-white border border-[#0F1115] text-[#0F1115]'
                    : 'bg-[#0F1115] text-white hover:bg-[#232730]'
                }`}
              >
                {chessState.timer.running ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pausar reloj
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    {chessState.timer.remainingSeconds < totalSeconds &&
                    chessState.timer.remainingSeconds > 0
                      ? 'Reanudar'
                      : `Iniciar (${chessState.timer.durationMinutes}m)`}
                  </>
                )}
              </button>

              <button
                onClick={() =>
                  onUpdateTimer((prev) => ({
                    ...prev,
                    running: false,
                    remainingSeconds: prev.durationMinutes * 60,
                    lastSyncedAt: null,
                  }))
                }
                className="p-3 rounded-full bg-white border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115]"
                title="Reiniciar"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PRESET_MINUTES.map((m) => (
                <button
                  key={m}
                  onClick={() => applyDuration(m)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border transition ${
                    chessState.timer.durationMinutes === m
                      ? 'bg-[#0F1115] text-white border-[#0F1115]'
                      : 'bg-white text-[#6B7280] border-[#E2E5EC] hover:text-[#0F1115]'
                  }`}
                >
                  {m === 60 ? '60m · Estándar' : `${m}m`}
                </button>
              ))}
              <button
                onClick={() => setShowCustom((p) => !p)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white border border-[#E2E5EC] text-[#6B7280] hover:text-[#0F1115]"
              >
                <SlidersHorizontal className="w-3 h-3" />
                Otro
              </button>
            </div>

            {showCustom && (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={5}
                  max={180}
                  value={customMinutes}
                  onChange={(e) => setCustomMinutes(e.target.value)}
                  className="w-20 px-2.5 py-1 rounded-full bg-white border border-[#E2E5EC] text-xs font-bold text-center"
                />
                <button
                  onClick={() => {
                    const n = Number(customMinutes);
                    if (Number.isFinite(n) && n >= 5) applyDuration(n);
                    setShowCustom(false);
                  }}
                  className="px-3 py-1 rounded-full bg-[#0F1115] text-white text-xs font-bold"
                >
                  OK
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Session Focus Goal Input */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <span className="text-xs font-bold text-[#6B7280] shrink-0">
            Objetivo activo:
          </span>
          <input
            type="text"
            value={chessState.timer.sessionNote}
            onChange={(e) =>
              onUpdateTimer((prev) => ({ ...prev, sessionNote: e.target.value }))
            }
            placeholder="Ej. Calcular sin mover hasta ver toda la línea + 1 partida Maia 15+10"
            className="flex-1 px-4 py-2 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-medium text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
          />
        </div>
      </section>

      {/* INTERACTIVE BOARD COMPANION: Semáforo + 7 Peldaños "Antes de jugar" */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E5EC] p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B7280]">
                Checklist interactivo por jugada ({stepsCheckedCount}/7)
              </div>
              <h2 className="text-lg font-extrabold text-[#0F1115]">
                Escalera del Pensamiento en Vivo
              </h2>
            </div>
            <button
              onClick={() => setCheckedSteps({})}
              className="px-3.5 py-1.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-bold text-[#4B5563] hover:text-[#0F1115]"
            >
              Nueva jugada (reiniciar 7)
            </button>
          </div>

          {/* Traffic light mini bar */}
          <div className="grid grid-cols-3 gap-2">
            {POSITION_TRAFFIC_LIGHT.map((tl) => (
              <div
                key={tl.id}
                className="px-3 py-2 rounded-xl bg-[#F8F9FB] border border-[#E2E5EC] flex items-center gap-2 text-[11px]"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: tl.dotHex }}
                />
                <span className="font-bold text-[#0F1115] truncate">
                  {tl.action}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {THINKING_LADDER_7_STEPS.map((s) => {
              const checked = Boolean(checkedSteps[s.step]);
              return (
                <button
                  key={s.step}
                  onClick={() =>
                    setCheckedSteps((p) => ({ ...p, [s.step]: !p[s.step] }))
                  }
                  className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition ${
                    checked
                      ? 'bg-[#10B981]/[0.09] border-[#10B981]/55'
                      : 'bg-[#F8F9FB] border-[#E2E5EC] hover:border-[#C5CAD6]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      checked
                        ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                        : 'bg-white border-[#C5CAD6]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-xs sm:text-sm font-extrabold ${
                        checked ? 'text-[#059669]' : 'text-[#0F1115]'
                      }`}
                    >
                      {s.step}. {s.title}
                    </div>
                    <div className="text-xs text-[#4B5563] mt-0.5">
                      {s.detail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Conclusion Capture + Rapid Session Completion (Mirror of Study 3 Outcome Buttons) */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E5EC] p-6 space-y-5 shadow-sm">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B7280]">
              Principio 7 · De cada sesión queda un recurso
            </div>
            <h3 className="text-lg font-extrabold text-[#0F1115]">
              Cerrar y registrar bloque
            </h3>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#4B5563] block">
              Conclusión («Ahora conozco este recurso...»)
            </label>
            <textarea
              rows={4}
              value={lessonDraft}
              onChange={(e) => setLessonDraft(e.target.value)}
              placeholder="Si escribes una conclusión aquí, se guardará automáticamente en la bitácora del pilar y en Reflexiones..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E5EC] text-xs text-[#0F1115] leading-relaxed focus:outline-none focus:border-[#0F1115] resize-none"
            />
          </div>

          <div className="space-y-3 pt-1">
            <button
              onClick={() => registerOutcome('solid')}
              className="w-full p-4 rounded-xl bg-[#10B981]/[0.1] border border-[#10B981]/60 hover:bg-[#10B981]/[0.18] text-left transition space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#059669]">
                  <CheckCircle2 className="w-4 h-4" />
                  Comprensión sólida · Registrar en verde
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#10B981] text-[#052E1F] text-[10px] font-extrabold">
                  Calendario ✓
                </span>
              </div>
              <p className="text-xs text-[#374151]">
                Apliqué la Escalera y cierro el bloque cumplido en el Calendario de Ajedrez.
              </p>
            </button>

            <button
              onClick={() => registerOutcome('review_needed')}
              className="w-full p-4 rounded-xl bg-[#F8F9FB] border border-[#E2E5EC] hover:border-[#0F1115] text-left transition space-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#0F1115]">
                  <AlertCircle className="w-4 h-4 text-[#D97706]" />
                  Hubo puntos ciegos · Guardar en Reflexiones
                </span>
              </div>
              <p className="text-xs text-[#4B5563]">
                Registra la sesión y envía automáticamente la nota a Reflexiones y a la bandeja de revisión.
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
