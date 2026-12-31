import React, { useMemo, useState } from 'react';
import {
  Play,
  CheckCircle2,
  Clock,
  Lock,
  Unlock,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Check,
  X,
} from 'lucide-react';
import {
  BlockTimeSlotConfig,
  CampaignState,
  DailyMissionBlock,
  DayLoadMode,
  NavigationTab,
  PurposeAltarConfig,
} from '../types/campaign';
import { SUN_TZU_FIVE_FACTORS } from '../data/initialData';
import {
  formatLocalDateKey,
  getAgendaCategoryMeta,
  getMilestoneAccentHex,
  isOfficialExamMilestone,
  parseDateKey,
} from '../utils/rankSystem';
import { CAMPAIGN_END_KEY, CAMPAIGN_START_KEY } from '../utils/scheduleGenerator';
import { DailyChessPadlockStatus } from '../utils/chessPadlock';
import { PurposeAltarPanel } from './PurposeAltarPanel';

interface TodayCommandViewProps {
  state: CampaignState;
  chessPadlock: DailyChessPadlockStatus;
  onOpenChessWorld: () => void;
  onLaunchMission: (block: DailyMissionBlock) => void;
  onToggleBlockCompletedQuick: (dateKey: string, slot: 1 | 2 | 3 | 4) => void;
  onChangeBlockSubject: (
    dateKey: string,
    slot: 1 | 2 | 3 | 4,
    newSubjectId: string
  ) => void;
  onChangeDayLoadMode: (dateKey: string, mode: DayLoadMode) => void;
  onUpdateBlockTimes: (
    nextTimes: [
      BlockTimeSlotConfig,
      BlockTimeSlotConfig,
      BlockTimeSlotConfig,
      BlockTimeSlotConfig
    ]
  ) => void;
  onLogChessSession?: (minutes: number, note: string, unlockedByFullDay: boolean) => void;
  onUpdateAltar: (next: PurposeAltarConfig) => void;
  onNavigateTab: (tab: NavigationTab, subjectId?: string) => void;
}

const MONTH_NAMES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

function formatSpanishFullDate(dateKey: string): string {
  const d = parseDateKey(dateKey);
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  return `${days[d.getDay()]} ${d.getDate()} de ${MONTH_NAMES[d.getMonth()]} de ${d.getFullYear()}`;
}

export const TodayCommandView: React.FC<TodayCommandViewProps> = ({
  state,
  chessPadlock,
  onOpenChessWorld,
  onLaunchMission,
  onToggleBlockCompletedQuick,
  onChangeBlockSubject,
  onChangeDayLoadMode,
  onUpdateBlockTimes,
  onUpdateAltar,
  onNavigateTab,
}) => {
  const realTodayKey = formatLocalDateKey();
  const commandDateKey =
    realTodayKey < CAMPAIGN_START_KEY
      ? CAMPAIGN_START_KEY
      : realTodayKey > CAMPAIGN_END_KEY
      ? CAMPAIGN_END_KEY
      : realTodayKey;

  const defaultFactorIdx = useMemo(() => {
    const d = parseDateKey(commandDateKey);
    const daySeed = d.getFullYear() * 366 + (d.getMonth() + 1) * 31 + d.getDate();
    return daySeed % SUN_TZU_FIVE_FACTORS.length;
  }, [commandDateKey]);

  const [factorOffset, setFactorOffset] = useState(0);
  const activeFactor =
    SUN_TZU_FIVE_FACTORS[
      (defaultFactorIdx + factorOffset + SUN_TZU_FIVE_FACTORS.length * 10) %
        SUN_TZU_FIVE_FACTORS.length
    ];

  const [editingHours, setEditingHours] = useState(false);
  const [draftTimes, setDraftTimes] = useState(state.blockTimeConfigs);

  const todayPlan = state.dayPlans[commandDateKey];
  const subjectMap = useMemo(
    () => new Map(state.subjects.map((s) => [s.subjectId, s])),
    [state.subjects]
  );

  const todayExams = useMemo(
    () =>
      state.examMilestones.filter(
        (e) => e.dateKey === commandDateKey && isOfficialExamMilestone(e)
      ),
    [state.examMilestones, commandDateKey]
  );

  const todayAgendaEvents = useMemo(
    () =>
      state.examMilestones.filter(
        (e) => e.dateKey === commandDateKey && !isOfficialExamMilestone(e)
      ),
    [state.examMilestones, commandDateKey]
  );

  const enabledBlocks = todayPlan ? todayPlan.blocks.filter((b) => b.enabled) : [];
  const completedEnabledCount = enabledBlocks.filter(
    (b) => b.status === 'completed'
  ).length;
  const isChessUnlocked = chessPadlock.unlocked;

  const getModeShortBadge = (subjectId: string): string => {
    const s = subjectMap.get(subjectId);
    if (!s) return 'Focus 5-7-15';
    switch (s.studyMode) {
      case 'chill_reading':
        return 'Modo Chill · Lectura';
      case 'dual_theory_problems':
        return 'Modo Dual · Teoría + Problemas';
      case 'sprint_formula':
        return 'Sprint + Formulario';
      case 'pattern_factory':
        return 'Fábrica de Patrones';
      case 'problems_reactions':
        return 'Mecanismos y Síntesis';
      case 'problems_mandatory_briefing':
        return 'Focus + Briefing Base';
      default:
        return 'Problemas 5-7-15';
    }
  };

  return (
    <div className="font-sans text-[#E6E8EC] space-y-10 animate-slide-up min-w-0">
      {/* 1. SPACIOUS CHARCOAL HERO HEADER */}
      <section className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
              <span>Hoy · {commandDateKey}</span>
              {todayPlan?.note && (
                <>
                  <span>·</span>
                  <span className="text-[#E6E8EC]">{todayPlan.note}</span>
                </>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#E6E8EC] tracking-tight leading-[1.12]">
              {formatSpanishFullDate(commandDateKey)}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-sm sm:text-base text-[#9CA3AF]">
                {enabledBlocks.length * 2}h programadas ·{' '}
                <strong className="text-[#E6E8EC] font-bold">
                  {completedEnabledCount} de {enabledBlocks.length}
                </strong>{' '}
                bloques completados
              </span>
              {completedEnabledCount > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-xs font-bold text-[#10B981]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {completedEnabledCount === enabledBlocks.length &&
                  enabledBlocks.length > 0
                    ? 'Jornada completada'
                    : `${completedEnabledCount} en verde`}
                </span>
              )}
            </div>
          </div>

          {/* Load Mode Switcher & Hours Capsule */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center rounded-full bg-[#12151B] p-1 border border-[#262A34]">
              {(['8h', '4h', 'OFF'] as DayLoadMode[]).map((mode) => {
                const active = todayPlan?.loadMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => onChangeDayLoadMode(commandDateKey, mode)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                      active
                        ? mode === 'OFF'
                          ? 'bg-[#EF4444] text-[#E6E8EC]'
                          : 'bg-[#E6E8EC] text-[#0F1115]'
                        : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setDraftTimes(state.blockTimeConfigs);
                setEditingHours((p) => !p);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition ${
                editingHours
                  ? 'bg-[#E6E8EC] text-[#0F1115] border-[#E6E8EC]'
                  : 'bg-[#1F232D] text-[#E6E8EC] border-[#262A34] hover:border-[#363C4A]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Horarios
            </button>
          </div>
        </div>

        {/* Exam Alert ONLY if Today has an Official Exam */}
        {todayExams.length > 0 && (
          <div className="p-5 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/50 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#EF4444]">
                {todayExams.length > 1 ? 'Doble Examen Oficial Hoy' : 'Día de Examen Oficial'}
              </div>
              <div className="text-base font-bold text-[#E6E8EC]">
                {todayExams
                  .map((e) => `${e.timeLabel} · ${e.subjectName} (${e.callLabel})`)
                  .join('  |  ')}
              </div>
            </div>
          </div>
        )}

        {/* Calm Agenda Banner for Normal Events (Classes, Trips, Reminders) */}
        {todayAgendaEvents.length > 0 && (
          <div className="p-4 rounded-xl bg-[#14171E] border border-[#2B3240] space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
              Agenda de hoy ({todayAgendaEvents.length})
            </div>
            <div className="flex flex-wrap gap-2.5">
              {todayAgendaEvents.map((ev) => {
                const subj = subjectMap.get(ev.subjectId);
                const catMeta = getAgendaCategoryMeta(ev.eventCategory);
                const accent = getMilestoneAccentHex(ev, subj?.accentHex);
                return (
                  <div
                    key={ev.id}
                    className="px-3.5 py-2 rounded-xl bg-[#181B22] border border-[#262A34] flex items-center gap-2.5"
                    style={{ borderLeftWidth: 3, borderLeftColor: accent }}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#E6E8EC]">
                        {ev.callLabel}
                      </div>
                      <div className="text-[11px] text-[#9CA3AF]">
                        {ev.timeLabel}
                        {ev.endTimeLabel ? `–${ev.endTimeLabel}` : ''}
                        {' · '}
                        {catMeta.label}
                        {subj ? ` · ${subj.shortCode}` : ''}
                        {ev.location ? ` · ${ev.location}` : ''}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Editable 4 Block Time Labels Drawer */}
        {editingHours && (
          <div className="pt-6 border-t border-[#262A34] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E6E8EC]">
                Franjas horarias de los 4 bloques (2h cada uno)
              </span>
              <button
                onClick={() => setEditingHours(false)}
                className="text-[#9CA3AF] hover:text-[#E6E8EC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {draftTimes.map((cfg, idx) => (
                <label key={cfg.slot} className="space-y-1.5 block min-w-0">
                  <span className="text-[11px] font-bold text-[#9CA3AF]">
                    Bloque {cfg.slot}
                  </span>
                  <input
                    type="text"
                    value={cfg.timeLabel}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDraftTimes(
                        draftTimes.map((item, i) =>
                          i === idx ? { ...item, timeLabel: val } : item
                        ) as typeof draftTimes
                      );
                    }}
                    className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs font-semibold text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                  />
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setEditingHours(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-[#9CA3AF] hover:text-[#E6E8EC]"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  onUpdateBlockTimes(draftTimes);
                  setEditingHours(false);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold text-xs hover:bg-[#F3F4F8] transition"
              >
                <Check className="w-3.5 h-3.5" />
                Guardar franjas
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 2. PROPÓSITO Y HORIZONTE CARD */}
      <PurposeAltarPanel
        altar={state.altar}
        compactCollapsible={true}
        onUpdateAltar={onUpdateAltar}
        onOpenDoctrine={() => onNavigateTab('doctrina')}
      />

      {/* 3. LOS 4 BLOQUES DEL DÍA */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between gap-4 px-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#E6E8EC] tracking-tight">
            Misiones de Hoy
          </h2>
          <button
            onClick={() => onNavigateTab('mapa')}
            className="text-xs font-bold text-[#9CA3AF] hover:text-[#E6E8EC] transition"
          >
            Ver calendario completo →
          </button>
        </div>

        {todayPlan?.loadMode === 'OFF' ? (
          <div className="p-12 rounded-2xl bg-[#181B22] border border-[#262A34] text-center space-y-2.5">
            <div className="text-lg font-extrabold text-[#E6E8EC]">
              Día de Descanso (0 horas)
            </div>
            <p className="text-sm text-[#9CA3AF]">
              Recuperación programada. Pulsa «8h» o «4h» arriba si deseas activar bloques hoy.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {todayPlan?.blocks.map((block) => {
              const subj = subjectMap.get(block.subjectId) || state.subjects[0];
              const isRunningNow =
                state.activeSession?.missionBlockId === block.id;
              const isDone = block.status === 'completed';

              if (!block.enabled) {
                return (
                  <div
                    key={block.id}
                    className="p-7 rounded-2xl bg-[#14171D] border border-[#222630] flex flex-col justify-between gap-3 min-w-0 opacity-65"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold line-through text-[#6B7280]">
                        Bloque {block.slot} · {block.timeLabel}
                      </span>
                      <span className="text-[11px] font-semibold text-[#6B7280]">
                        Inactivo (4h)
                      </span>
                    </div>
                    <p className="text-xs text-[#9CA3AF]">
                      Bloque desactivado en jornada de medio día.
                    </p>
                  </div>
                );
              }

              return (
                <div
                  key={block.id}
                  className={`p-7 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-6 min-w-0 ${
                    isDone
                      ? 'bg-[#10B981]/[0.08] border-[#10B981]/55'
                      : isRunningNow
                      ? 'bg-[#181B22] border-[#10B981] ring-1 ring-[#10B981]/40'
                      : 'bg-[#181B22] border-[#262A34] hover:border-[#363C4A]'
                  }`}
                >
                  <div className="space-y-4 min-w-0">
                    {/* Top row: slot + time + vibrant emerald completion button */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isDone ? 'text-[#10B981]' : 'text-[#9CA3AF]'
                        }`}
                      >
                        Bloque {block.slot} · {block.timeLabel}
                      </span>

                      <button
                        onClick={() =>
                          onToggleBlockCompletedQuick(commandDateKey, block.slot)
                        }
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                          isDone
                            ? 'bg-[#10B981] text-[#052E1F] hover:bg-[#34D399]'
                            : 'bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#10B981] hover:border-[#10B981]/50'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isDone ? 'Completado' : 'Completar'}
                      </button>
                    </div>

                    {/* Subject title + color dot */}
                    <div className="space-y-3.5 min-w-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: subj.accentHex }}
                        />
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#E6E8EC] truncate">
                          {subj.subjectName}
                        </h3>
                      </div>

                      {/* Subject switcher */}
                      <div className="flex items-center justify-between gap-3 min-w-0">
                        <select
                          aria-label={`Reasignar bloque ${block.slot}`}
                          value={block.subjectId}
                          onChange={(e) =>
                            onChangeBlockSubject(
                              commandDateKey,
                              block.slot,
                              e.target.value
                            )
                          }
                          className="w-full min-w-0 max-w-full truncate px-3.5 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs font-semibold text-[#C9CED8] hover:border-[#363C4A] focus:outline-none focus:border-[#10B981]"
                        >
                          {state.subjects.map((s) => (
                            <option key={s.subjectId} value={s.subjectId}>
                              Cambiar asignatura: {s.shortCode} · {s.subjectName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9CA3AF] pt-1">
                      <span className="font-medium">{getModeShortBadge(subj.subjectId)}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isDone ? 'text-[#10B981]' : ''
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {isDone
                          ? '2h registradas'
                          : `${Math.ceil(block.remainingSeconds / 60)} min`}
                      </span>
                    </div>
                  </div>

                  {/* Capsule Action Row */}
                  <div className="flex items-center gap-3 pt-4 border-t border-[#262A34]/80">
                    <button
                      onClick={() => onLaunchMission(block)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold text-xs tracking-wide transition ${
                        isDone
                          ? 'bg-[#1F232D] text-[#10B981] border border-[#10B981]/45 hover:bg-[#10B981]/15'
                          : 'bg-[#E6E8EC] text-[#0F1115] hover:bg-[#F3F4F8]'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {subj.studyMode === 'chill_reading'
                        ? 'Abrir Modo Chill (2h)'
                        : isDone
                        ? 'Repasar bloque'
                        : isRunningNow
                        ? 'Reanudar Focus (2h)'
                        : 'Iniciar bloque (2h)'}
                    </button>

                    <button
                      onClick={() => onNavigateTab('briefing', subj.subjectId)}
                      className="p-3 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#363C4A] transition shrink-0"
                      title="Abrir Temario"
                    >
                      <BookOpen className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. DOCTRINA DEL DÍA CARD */}
      <section className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
            Factor {activeFactor.numberLabel} · {activeFactor.title} ({activeFactor.subtitle})
          </div>
          <p className="text-sm sm:text-[15px] text-[#C9CED8] leading-[1.7]">
            {activeFactor.exactQuote}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setFactorOffset((p) => p - 1)}
            className="p-2.5 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#363C4A] transition"
            title="Factor anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setFactorOffset((p) => p + 1)}
            className="p-2.5 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#363C4A] transition"
            title="Siguiente factor"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. ACCESO AL MODO AJEDREZ (CANDADO DIARIO) */}
      <section
        className={`p-7 sm:p-8 rounded-2xl border transition flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
          isChessUnlocked
            ? 'bg-[#10B981]/[0.08] border-[#10B981]/55'
            : 'bg-[#181B22] border-[#262A34]'
        }`}
      >
        <div className="flex items-start sm:items-center gap-5 min-w-0">
          <div
            className={`w-14 h-14 rounded-2xl border flex flex-col items-center justify-center shrink-0 ${
              isChessUnlocked
                ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                : 'bg-[#1F232D] border-[#262A34] text-[#9CA3AF]'
            }`}
          >
            <span className="text-2xl leading-none select-none">♞</span>
            {isChessUnlocked ? (
              <Unlock className="w-3.5 h-3.5 mt-0.5" />
            ) : (
              <Lock className="w-3.5 h-3.5 mt-0.5" />
            )}
          </div>

          <div className="space-y-1.5 min-w-0">
            <div
              className={`text-xs font-bold uppercase tracking-[0.16em] ${
                isChessUnlocked ? 'text-[#10B981]' : 'text-[#9CA3AF]'
              }`}
            >
              Modo Ajedrez · {chessPadlock.summaryLabel}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-[#E6E8EC]">
              {isChessUnlocked
                ? 'Estudio de hoy cumplido. Puedes entrar al Modo Ajedrez (1h).'
                : 'Completa tus bloques de estudio de hoy para abrir el candado'}
            </h3>
            <p className="text-xs text-[#9CA3AF]">
              {isChessUnlocked
                ? 'Temporizador propio de 60 min, calendario independiente, 6 pilares y dogmas propios.'
                : chessPadlock.missingItemsLabels.length > 0
                ? `Pendiente: ${chessPadlock.missingItemsLabels.slice(0, 2).join(' · ')}${
                    chessPadlock.missingItemsLabels.length > 2
                      ? ` (+${chessPadlock.missingItemsLabels.length - 2} más)`
                      : ''
                  }`
                : 'Cada día empieza bloqueado hasta completar tus objetivos de estudio.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          {isChessUnlocked ? (
            <button
              onClick={onOpenChessWorld}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#10B981] text-[#052E1F] font-bold text-xs hover:bg-[#34D399] transition"
            >
              <Unlock className="w-3.5 h-3.5" />
              Entrar al Modo Ajedrez (1h) →
            </button>
          ) : (
            <button
              onClick={onOpenChessWorld}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-bold text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#363C4A] transition"
            >
              <Lock className="w-3.5 h-3.5" />
              Ver qué falta para desbloquear
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
