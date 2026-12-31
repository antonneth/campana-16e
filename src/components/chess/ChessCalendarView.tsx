import React, { useMemo, useState } from 'react';
import {
  Play,
  CheckCircle2,
  RotateCcw,
  BookOpen,
  Edit3,
  Check,
  Plus,
  Trash2,
  Clock,
  X,
  Palette,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  ChessBlockSlot,
  ChessCompletedEvent,
  ChessDailyBlock,
  ChessDayLoadMode,
  ChessDayPlan,
  ChessEventMilestone,
  ChessPillarId,
  ChessWorldState,
} from '../../types/chess';
import { getOrCreateChessDayPlan } from '../../utils/chessStorage';
import { formatLocalDateKey, parseDateKey } from '../../utils/rankSystem';

interface ChessCalendarViewProps {
  chessState: ChessWorldState;
  activeDateKey: string;
  onLaunchBlock: (block: ChessDailyBlock) => void;
  onChangeBlockPillar: (
    dateKey: string,
    slot: ChessBlockSlot,
    pillarId: ChessPillarId
  ) => void;
  onToggleBlockCompleted: (dateKey: string, slot: ChessBlockSlot) => void;
  onChangeDayLoadMode: (dateKey: string, mode: ChessDayLoadMode) => void;
  onSaveDayPlan: (plan: ChessDayPlan) => void;
  onUpdateBlockTimeLabels: (labels: [string, string, string]) => void;
  onResetRoutineOverrides: () => void;
  onUpdatePillarColor: (pillarId: ChessPillarId, hex: string) => void;
  onAddEventMilestone: (ev: Omit<ChessEventMilestone, 'id'>) => void;
  onDeleteEventMilestone: (id: string) => void;
  onInspectPillarTemario: (pillarId: ChessPillarId) => void;
}

const WEEKDAYS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];
const MONTH_NAMES_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

const PRESET_COLORS = [
  '#D97706',
  '#2563EB',
  '#7C3AED',
  '#059669',
  '#DC2626',
  '#334155',
  '#DB2777',
  '#0891B2',
];

function formatVerboseDate(dateKey: string): string {
  const d = parseDateKey(dateKey);
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  return `${days[d.getDay()]} ${d.getDate()} de ${MONTH_NAMES_ES[d.getMonth()]} ${d.getFullYear()}`;
}

export const ChessCalendarView: React.FC<ChessCalendarViewProps> = ({
  chessState,
  activeDateKey,
  onLaunchBlock,
  onChangeBlockPillar,
  onToggleBlockCompleted,
  onChangeDayLoadMode,
  onSaveDayPlan,
  onUpdateBlockTimeLabels,
  onResetRoutineOverrides,
  onUpdatePillarColor,
  onAddEventMilestone,
  onDeleteEventMilestone,
  onInspectPillarTemario,
}) => {
  const [initY, initM] = activeDateKey.split('-').map(Number);
  const [viewYear, setViewYear] = useState(initY || 2026);
  const [viewMonth0, setViewMonth0] = useState((initM || 12) - 1);
  const [selectedDateKey, setSelectedDateKey] = useState(activeDateKey);

  const [showGlobalTimes, setShowGlobalTimes] = useState(false);
  const [draftLabels, setDraftLabels] = useState<[string, string, string]>(
    chessState.blockTimeLabels
  );
  const [editingColorId, setEditingColorId] = useState<ChessPillarId | null>(null);
  const [editingNote, setEditingNote] = useState(false);
  const [draftNote, setDraftNote] = useState('');

  const [showMilestoneForm, setShowMilestoneForm] = useState(false);
  const [msTitle, setMsTitle] = useState('');
  const [msTime, setMsTime] = useState('19:00');
  const [msPillar, setMsPillar] = useState<ChessPillarId>('maia');
  const [msKind, setMsKind] = useState<'primary' | 'target'>('primary');

  const pillarMap = useMemo(
    () => new Map(chessState.pillars.map((p) => [p.id, p])),
    [chessState.pillars]
  );

  const monthCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth0, 1, 12, 0, 0);
    const daysInMonth = new Date(viewYear, viewMonth0 + 1, 0).getDate();
    const leadingBlanks = (firstDay.getDay() + 6) % 7;

    const cells: (
      | { empty: true; key: string }
      | { empty: false; dateKey: string; dayNum: number }
    )[] = [];
    for (let i = 0; i < leadingBlanks; i++) {
      cells.push({ empty: true, key: `blank-${i}` });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewYear, viewMonth0, d, 12, 0, 0);
      cells.push({
        empty: false,
        dateKey: formatLocalDateKey(dt),
        dayNum: d,
      });
    }
    return cells;
  }, [viewYear, viewMonth0]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, ChessCompletedEvent[]>();
    for (const ev of chessState.completedActivities || []) {
      const arr = map.get(ev.dateKey) || [];
      arr.push(ev);
      map.set(ev.dateKey, arr);
    }
    return map;
  }, [chessState.completedActivities]);

  const milestonesByDate = useMemo(() => {
    const map = new Map<string, ChessEventMilestone[]>();
    for (const m of chessState.eventMilestones || []) {
      const arr = map.get(m.dateKey) || [];
      arr.push(m);
      map.set(m.dateKey, arr);
    }
    return map;
  }, [chessState.eventMilestones]);

  // Compute monthly block totals per pillar
  const pillarMonthTotals = useMemo(() => {
    const counts: Record<string, { total: number; done: number; minutes: number }> = {};
    for (const p of chessState.pillars) {
      counts[p.id] = { total: 0, done: 0, minutes: 0 };
    }
    for (const cell of monthCells) {
      if (cell.empty) continue;
      const plan = getOrCreateChessDayPlan(
        cell.dateKey,
        chessState.calendarPlans,
        chessState.blockTimeLabels
      );
      for (const b of plan.blocks) {
        if (!b.enabled) continue;
        if (!counts[b.pillarId]) counts[b.pillarId] = { total: 0, done: 0, minutes: 0 };
        counts[b.pillarId].total += 1;
        counts[b.pillarId].minutes += b.durationMinutes;
        if (b.status === 'completed') counts[b.pillarId].done += 1;
      }
    }
    return counts;
  }, [monthCells, chessState.calendarPlans, chessState.blockTimeLabels, chessState.pillars]);

  const selectedPlan = useMemo(
    () =>
      getOrCreateChessDayPlan(
        selectedDateKey,
        chessState.calendarPlans,
        chessState.blockTimeLabels
      ),
    [selectedDateKey, chessState.calendarPlans, chessState.blockTimeLabels]
  );

  const selectedDayEvents = eventsByDate.get(selectedDateKey) || [];
  const selectedDayMilestones = milestonesByDate.get(selectedDateKey) || [];

  const quickMonths = [
    { label: 'Diciembre 2026', year: 2026, month0: 11 },
    { label: 'Enero 2027', year: 2027, month0: 0 },
    { label: 'Febrero 2027', year: 2027, month0: 1 },
  ];

  const handleSelectDate = (dk: string) => {
    setSelectedDateKey(dk);
    setEditingNote(false);
    setShowMilestoneForm(false);
  };

  return (
    <div className="font-sans text-[#0F1115] space-y-8 animate-slide-up min-w-0">
      {/* TOP CARD: Same architecture as Study CampaignMapView, inverted in White Mode */}
      <div className="rounded-2xl bg-white border border-[#E2E5EC] p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B7280]">
              PLANIFICADOR INDEPENDIENTE · SESIÓN DIARIA ACOTADA 1H · 3 SUB-BLOQUES
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F1115] tracking-tight">
              Calendario de Ajedrez
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setDraftLabels(chessState.blockTimeLabels);
                setShowGlobalTimes((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-bold text-[#0F1115] hover:border-[#C5CAD6] transition"
            >
              <Clock className="w-3.5 h-3.5" />
              Estructura
            </button>
            <button
              onClick={onResetRoutineOverrides}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-bold text-[#0F1115] hover:border-[#C5CAD6] transition"
              title="Restaurar rutina semanal respetando días ya completados"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reoptimizar
            </button>
          </div>
        </div>

        {showGlobalTimes && (
          <div className="p-5 rounded-xl border border-[#E2E5EC] bg-[#F6F7F9] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F1115]">
                Nombres de los 3 sub-bloques diarios
              </span>
              <button
                onClick={() => setShowGlobalTimes(false)}
                className="text-[#6B7280] hover:text-[#0F1115]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {draftLabels.map((lbl, idx) => (
                <label key={idx} className="space-y-1.5">
                  <span className="text-[11px] font-bold text-[#6B7280]">
                    Sub-bloque {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={lbl}
                    onChange={(e) => {
                      const next = [...draftLabels] as [string, string, string];
                      next[idx] = e.target.value;
                      setDraftLabels(next);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E5EC] text-xs font-semibold text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
                  />
                </label>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  onUpdateBlockTimeLabels(draftLabels);
                  setShowGlobalTimes(false);
                }}
                className="px-5 py-2 rounded-full bg-[#0F1115] text-white text-xs font-bold hover:bg-[#232730] transition"
              >
                Aplicar estructura
              </button>
            </div>
          </div>
        )}

        {/* 6 Chess Pillars Compact Strip with Color Customization (exact mirror of Study's 7 subject cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {chessState.pillars.map((p) => {
            const totals = pillarMonthTotals[p.id] || { total: 0, done: 0, minutes: 0 };
            const isColorOpen = editingColorId === p.id;
            const hasDone = totals.done > 0;

            return (
              <div
                key={p.id}
                className={`relative p-3.5 rounded-xl border transition flex flex-col justify-between gap-2 ${
                  hasDone && totals.done === totals.total && totals.total > 0
                    ? 'bg-[#10B981]/[0.08] border-[#10B981]/60'
                    : 'bg-[#F8F9FB] border-[#E2E5EC] hover:border-[#C5CAD6]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <button
                    onClick={() => onInspectPillarTemario(p.id)}
                    className="inline-flex items-center gap-1.5 font-bold text-xs text-[#0F1115] hover:underline"
                    title="Abrir temario del pilar"
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: p.accentHex }}
                    />
                    {p.shortCode}
                  </button>
                  <button
                    onClick={() => setEditingColorId(isColorOpen ? null : p.id)}
                    className="p-1 text-[#6B7280] hover:text-[#0F1115] transition"
                    title="Cambiar color"
                  >
                    <Palette className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={() => onInspectPillarTemario(p.id)}
                  className="text-left space-y-1"
                >
                  <div className="text-[11px] font-semibold text-[#1F2937] truncate">
                    {p.name}
                  </div>
                  <div className="text-[10px] font-semibold text-[#6B7280]">
                    {(totals.minutes / 60).toFixed(1)}h mes ·{' '}
                    <span className={hasDone ? 'text-[#059669] font-bold' : ''}>
                      {totals.done}/{totals.total}
                    </span>
                  </div>
                  <div className="text-[9px] font-bold uppercase tracking-wide text-[#6B7280] truncate">
                    {p.priorityLabel}
                  </div>
                </button>

                {isColorOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 z-30 p-3 rounded-xl bg-white border border-[#D1D5DB] shadow-xl space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {PRESET_COLORS.map((hex) => (
                        <button
                          key={hex}
                          onClick={() => {
                            onUpdatePillarColor(p.id, hex);
                            setEditingColorId(null);
                          }}
                          className={`w-5 h-5 rounded-full border transition hover:scale-110 ${
                            p.accentHex.toLowerCase() === hex.toLowerCase()
                              ? 'border-[#0F1115] ring-2 ring-[#0F1115]'
                              : 'border-[#E2E5EC]'
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <input
                      type="color"
                      value={p.accentHex}
                      onChange={(e) => onUpdatePillarColor(p.id, e.target.value)}
                      className="w-full h-7 rounded bg-[#F6F7F9] border border-[#E2E5EC] cursor-pointer"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* MAIN SPLIT: Monthly Grid (8 cols) + Editable Daily Detail Panel (4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start min-w-0">
        <div className="xl:col-span-8 rounded-2xl bg-white border border-[#E2E5EC] p-5 sm:p-7 space-y-6 min-w-0 shadow-sm">
          {/* Month Tabs & Legend */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2E5EC]">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] p-1 border border-[#E2E5EC]">
                {quickMonths.map((qm) => {
                  const isActive =
                    viewYear === qm.year && viewMonth0 === qm.month0;
                  return (
                    <button
                      key={qm.label}
                      onClick={() => {
                        setViewYear(qm.year);
                        setViewMonth0(qm.month0);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition ${
                        isActive
                          ? 'bg-[#0F1115] text-white'
                          : 'text-[#6B7280] hover:text-[#0F1115]'
                      }`}
                    >
                      {qm.label}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex items-center gap-1">
                <button
                  onClick={() => {
                    const dt = new Date(viewYear, viewMonth0 - 1, 1);
                    setViewYear(dt.getFullYear());
                    setViewMonth0(dt.getMonth());
                  }}
                  className="p-1.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115]"
                  title="Mes anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    const dt = new Date(viewYear, viewMonth0 + 1, 1);
                    setViewYear(dt.getFullYear());
                    setViewMonth0(dt.getMonth());
                  }}
                  className="p-1.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115]"
                  title="Mes siguiente"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 text-[11px] font-semibold text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#10B981]/25 border border-[#10B981]" />
                Completado
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm border-2 border-[#0F1115] bg-white" />
                Partida / Test
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm border-2 border-[#EF4444] bg-[#EF4444]/15" />
                Torneo / Meta
              </span>
              <button
                onClick={() => {
                  const [ty, tm] = activeDateKey.split('-').map(Number);
                  setViewYear(ty);
                  setViewMonth0(tm - 1);
                  handleSelectDate(activeDateKey);
                }}
                className="px-3.5 py-1.5 rounded-full bg-[#0F1115] text-white font-bold hover:bg-[#232730] transition"
              >
                Hoy
              </button>
            </div>
          </div>

          {/* Current Month Title if outside Dec-Feb */}
          {!quickMonths.some(
            (m) => m.year === viewYear && m.month0 === viewMonth0
          ) && (
            <div className="text-sm font-extrabold text-[#0F1115]">
              {MONTH_NAMES_ES[viewMonth0]} {viewYear}
            </div>
          )}

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-2.5">
            {WEEKDAYS.map((wd) => (
              <div
                key={wd}
                className="text-center text-[11px] font-bold tracking-[0.14em] text-[#6B7280] py-1"
              >
                {wd}
              </div>
            ))}
          </div>

          {/* Monthly Cells Grid */}
          <div className="grid grid-cols-7 gap-2.5">
            {monthCells.map((cell) => {
              if (cell.empty) {
                return (
                  <div
                    key={cell.key}
                    className="min-h-[122px] rounded-xl bg-[#F6F7F9]/70 border border-[#ECEEF2]"
                  />
                );
              }

              const { dateKey, dayNum } = cell;
              const plan = getOrCreateChessDayPlan(
                dateKey,
                chessState.calendarPlans,
                chessState.blockTimeLabels
              );
              const dayEvents = eventsByDate.get(dateKey) || [];
              const dayMilestones = milestonesByDate.get(dateKey) || [];
              const isSelected = dateKey === selectedDateKey;
              const isToday = dateKey === activeDateKey;

              const hasTargetMilestone = dayMilestones.some(
                (m) => m.kind === 'target'
              );
              const hasPrimaryMilestone = dayMilestones.some(
                (m) => m.kind === 'primary'
              );

              const enabledBlocks = plan.blocks.filter((b) => b.enabled);
              const doneBlocksCount = enabledBlocks.filter(
                (b) => b.status === 'completed'
              ).length;
              const allBlocksDone =
                (enabledBlocks.length > 0 &&
                  doneBlocksCount === enabledBlocks.length) ||
                plan.completed;
              const hasAnyDone =
                doneBlocksCount > 0 || dayEvents.length > 0 || plan.completed;

              let cellClasses =
                'bg-[#F9FAFB] border border-[#E2E5EC] hover:border-[#BFC6D4]';
              if (hasTargetMilestone) {
                cellClasses = 'bg-[#EF4444]/[0.06] border-2 border-[#EF4444]';
              } else if (hasPrimaryMilestone) {
                cellClasses = 'bg-white border-2 border-[#0F1115]';
              } else if (allBlocksDone) {
                cellClasses = 'bg-[#10B981]/[0.11] border border-[#10B981]/70';
              } else if (hasAnyDone) {
                cellClasses = 'bg-[#10B981]/[0.05] border border-[#10B981]/45';
              } else if (isToday) {
                cellClasses = 'bg-white border border-[#0F1115]/70';
              }

              if (isSelected) {
                cellClasses += ' ring-2 ring-[#10B981] ring-offset-2 ring-offset-white';
              }

              return (
                <button
                  key={dateKey}
                  onClick={() => handleSelectDate(dateKey)}
                  className={`min-h-[124px] p-2.5 rounded-xl text-left flex flex-col justify-between transition relative ${cellClasses}`}
                >
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-1 w-full">
                    <div className="flex items-center gap-1">
                      <span
                        className={`text-xs sm:text-sm font-extrabold ${
                          plan.loadMode === 'OFF'
                            ? 'line-through text-[#9CA3AF]'
                            : allBlocksDone
                            ? 'text-[#059669]'
                            : 'text-[#0F1115]'
                        }`}
                      >
                        {dayNum}
                      </span>
                      {isToday && (
                        <span className="px-1.5 py-0.5 rounded-full text-[8px] font-extrabold bg-[#0F1115] text-white leading-none">
                          HOY
                        </span>
                      )}
                    </div>

                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                        plan.loadMode === 'OFF'
                          ? 'bg-[#EF4444]/10 text-[#EF4444]'
                          : allBlocksDone
                          ? 'bg-[#10B981] text-[#052E1F]'
                          : 'bg-[#EEF0F4] text-[#4B5563]'
                      }`}
                    >
                      {allBlocksDone ? `✓ ${plan.loadMode}` : plan.loadMode}
                    </span>
                  </div>

                  {/* Milestones / Note */}
                  {dayMilestones.length > 0 && (
                    <div className="my-1 space-y-0.5">
                      {dayMilestones.slice(0, 1).map((ms) => (
                        <div
                          key={ms.id}
                          className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold truncate ${
                            ms.kind === 'target'
                              ? 'bg-[#EF4444] text-white'
                              : 'bg-[#0F1115] text-white'
                          }`}
                        >
                          {ms.title}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Pillar Chips */}
                  <div className="space-y-1 w-full mt-1">
                    {hasAnyDone && (
                      <div className="px-1.5 py-0.5 rounded bg-[#10B981]/20 text-[9px] font-bold text-[#059669] truncate">
                        ✓ {Math.max(doneBlocksCount, dayEvents.length, 1)} logros
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {enabledBlocks.map((b) => {
                        const pil = pillarMap.get(b.pillarId);
                        if (!pil) return null;
                        const bDone = b.status === 'completed';
                        return (
                          <span
                            key={b.id}
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold border ${
                              bDone
                                ? 'bg-[#10B981]/20 border-[#10B981]/50 text-[#059669]'
                                : 'bg-white border-[#E2E5EC] text-[#1F2937]'
                            }`}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: pil.accentHex }}
                            />
                            {pil.shortCode}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT DETAIL PANEL: Exact mirror of Study CampaignMapView's DETALLE DEL DÍA */}
        <aside className="xl:col-span-4 rounded-2xl bg-white border border-[#E2E5EC] p-6 space-y-6 shadow-sm min-w-0">
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
              DETALLE DEL DÍA
            </div>
            <h2 className="text-2xl font-extrabold text-[#0F1115] leading-snug">
              {formatVerboseDate(selectedDateKey)}
            </h2>
          </div>

          {/* Daily Load Switcher */}
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#6B7280]">
              Carga de tablero
            </span>
            <div className="inline-flex items-center rounded-full bg-[#F3F4F6] p-1 border border-[#E2E5EC]">
              {(['60m', '90m', '30m', 'OFF'] as ChessDayLoadMode[]).map((m) => {
                const active = selectedPlan.loadMode === m;
                return (
                  <button
                    key={m}
                    onClick={() => onChangeDayLoadMode(selectedDateKey, m)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                      active
                        ? m === 'OFF'
                          ? 'bg-[#EF4444] text-white'
                          : 'bg-[#0F1115] text-white'
                        : 'text-[#6B7280] hover:text-[#0F1115]'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editable Day Note */}
          <div className="space-y-2 pb-4 border-b border-[#E2E5EC]">
            {!editingNote ? (
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#6B7280] truncate">
                  {selectedPlan.note || 'Sin nota'}
                </span>
                <button
                  onClick={() => {
                    setDraftNote(selectedPlan.note || '');
                    setEditingNote(true);
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#4B5563] hover:text-[#0F1115] shrink-0"
                >
                  <Edit3 className="w-3 h-3" />
                  Editar
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder="Nota del día (ej. Revisar partida del martes)..."
                  className="flex-1 px-3 py-1.5 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] text-xs text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
                />
                <button
                  onClick={() => {
                    onSaveDayPlan({
                      ...selectedPlan,
                      note: draftNote.trim(),
                      isManualOverride: true,
                    });
                    setEditingNote(false);
                  }}
                  className="p-1.5 rounded-full bg-[#0F1115] text-white"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Completed Events Today (Emerald Box matching Study Calendar) */}
          {selectedDayEvents.length > 0 && (
            <div className="p-4 rounded-xl bg-[#10B981]/[0.09] border border-[#10B981]/50 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#059669]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                COMPLETADO ESTE DÍA ({selectedDayEvents.length})
              </div>
              <ul className="max-h-36 overflow-y-auto space-y-1.5 pr-1 text-xs text-[#1F2937]">
                {selectedDayEvents.map((ev) => (
                  <li key={ev.id} className="flex items-start gap-2">
                    <span className="text-[#059669] font-bold">✓</span>
                    <span>{ev.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Chess Milestones / Tests */}
          <div className="space-y-3 pb-4 border-b border-[#E2E5EC]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                HITOS / TESTS ({selectedDayMilestones.length})
              </span>
              <button
                onClick={() => setShowMilestoneForm((p) => !p)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0F1115] text-white text-[11px] font-bold hover:bg-[#232730] transition"
              >
                <Plus className="w-3 h-3" />
                Añadir
              </button>
            </div>

            {showMilestoneForm && (
              <div className="p-3.5 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] space-y-2.5">
                <input
                  type="text"
                  value={msTitle}
                  onChange={(e) => setMsTitle(e.target.value)}
                  placeholder="Ej. Match 2 partidas vs Maia 1600"
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115]"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={msTime}
                    onChange={(e) => setMsTime(e.target.value)}
                    placeholder="19:00"
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115]"
                  />
                  <select
                    value={msPillar}
                    onChange={(e) => setMsPillar(e.target.value as ChessPillarId)}
                    className="px-2 py-1.5 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115]"
                  >
                    {chessState.pillars.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.shortCode}
                      </option>
                    ))}
                  </select>
                  <select
                    value={msKind}
                    onChange={(e) =>
                      setMsKind(e.target.value as 'primary' | 'target')
                    }
                    className="px-2 py-1.5 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115]"
                  >
                    <option value="primary">Test</option>
                    <option value="target">Objetivo</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowMilestoneForm(false)}
                    className="text-xs text-[#6B7280]"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      if (!msTitle.trim()) return;
                      onAddEventMilestone({
                        dateKey: selectedDateKey,
                        timeLabel: msTime.trim() || '19:00',
                        pillarId: msPillar,
                        title: msTitle.trim(),
                        kind: msKind,
                      });
                      setMsTitle('');
                      setShowMilestoneForm(false);
                    }}
                    className="px-3 py-1 rounded-full bg-[#0F1115] text-white text-xs font-bold"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            )}

            {selectedDayMilestones.map((ms) => (
              <div
                key={ms.id}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] text-xs"
              >
                <div className="min-w-0">
                  <span className="font-bold text-[#0F1115]">
                    {ms.timeLabel} · {ms.title}
                  </span>
                </div>
                <button
                  onClick={() => onDeleteEventMilestone(ms.id)}
                  className="text-[#9CA3AF] hover:text-[#EF4444]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Daily Chess Blocks */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              BLOQUES DE AJEDREZ
            </div>

            {selectedPlan.blocks.map((block) => {
              const pil = pillarMap.get(block.pillarId) || chessState.pillars[0];
              const isDone = block.status === 'completed';

              if (!block.enabled) {
                return (
                  <div
                    key={block.id}
                    className="p-3.5 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] text-xs text-[#9CA3AF] flex items-center justify-between"
                  >
                    <span className="line-through">
                      B{block.slot} · {block.timeLabel}
                    </span>
                    <span>OFF</span>
                  </div>
                );
              }

              return (
                <div
                  key={block.id}
                  className={`p-4 rounded-2xl border space-y-3 transition ${
                    isDone
                      ? 'bg-[#10B981]/[0.08] border-[#10B981]/60'
                      : 'bg-[#F8F9FB] border-[#E2E5EC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#4B5563]">
                      B{block.slot} · {block.durationMinutes} min
                    </span>
                    <button
                      onClick={() =>
                        onToggleBlockCompleted(selectedDateKey, block.slot)
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                        isDone
                          ? 'bg-[#10B981] text-[#052E1F]'
                          : 'bg-white border border-[#D1D5DB] text-[#4B5563] hover:text-[#059669]'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {isDone ? 'Hecho' : 'Marcar'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: pil.accentHex }}
                    />
                    <select
                      value={block.pillarId}
                      onChange={(e) =>
                        onChangeBlockPillar(
                          selectedDateKey,
                          block.slot,
                          e.target.value as ChessPillarId
                        )
                      }
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-[#E2E5EC] text-xs font-bold text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
                    >
                      {chessState.pillars.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.shortCode} · {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onLaunchBlock(block)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0F1115] text-white text-xs font-bold hover:bg-[#232730] transition"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Lanzar ({block.durationMinutes}m)
                    </button>
                    <button
                      onClick={() => onInspectPillarTemario(pil.id)}
                      className="p-2.5 rounded-full bg-white border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115]"
                      title="Abrir temario"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
