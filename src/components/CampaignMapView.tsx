import React, { useMemo, useState } from 'react';
import {
  Play,
  CheckCircle2,
  BookOpen,
  Edit3,
  Check,
  Plus,
  Trash2,
  Clock,
  X,
  Palette,
  ExternalLink,
} from 'lucide-react';
import {
  BlockTimeSlotConfig,
  CampaignState,
  CompletedActivityEvent,
  DailyHomeworkItem,
  DailyMissionBlock,
  DayLoadMode,
  ExamMilestone,
  SubjectConfig,
} from '../types/campaign';
import { buildGoogleCalendarUrl } from '../utils/calendarIcs';
import { QuickEventSheet } from './QuickEventSheet';
import {
  detectSubjectIdFromText,
  formatLocalDateKey,
  getAgendaCategoryMeta,
  getMilestoneAccentHex,
  isOfficialExamMilestone,
  parseDateKey,
} from '../utils/rankSystem';
import {
  CAMPAIGN_END_KEY,
  CAMPAIGN_START_KEY,
  getSubjectCampaignStatusLabel,
} from '../utils/scheduleGenerator';

interface CampaignMapViewProps {
  state: CampaignState;
  onLaunchMission: (block: DailyMissionBlock) => void;
  onChangeBlockSubject: (
    dateKey: string,
    slot: 1 | 2 | 3 | 4,
    newSubjectId: string
  ) => void;
  onToggleBlockEnabled: (dateKey: string, slot: 1 | 2 | 3 | 4) => void;
  onChangeBlockTime: (
    dateKey: string,
    slot: 1 | 2 | 3 | 4,
    timeLabel: string
  ) => void;
  onChangeDayLoadMode: (dateKey: string, mode: DayLoadMode) => void;
  onUpdateDayNote: (dateKey: string, note: string) => void;
  onToggleBlockCompletedQuick: (dateKey: string, slot: 1 | 2 | 3 | 4) => void;
  onToggleOrganicaReserve: () => void;
  onToggleAnaliticaSecondCall: () => void;
  onAddDailyHomework: (
    dateKey: string,
    title: string,
    subjectId?: string,
    estimatedMinutes?: number
  ) => void;
  onToggleDailyHomework: (dateKey: string, homeworkId: string) => void;
  onUpdateDailyHomework: (
    dateKey: string,
    homeworkId: string,
    title: string,
    subjectId?: string,
    estimatedMinutes?: number
  ) => void;
  onDeleteDailyHomework: (dateKey: string, homeworkId: string) => void;
  onAddManualDailyLog?: (dateKey: string, label: string, subjectId?: string) => void;
  onDeleteCompletedActivity?: (eventId: string) => void;
  onRecalculateSchedule: (resetManualOverrides: boolean) => void;
  onUpdateBlockTimes: (
    nextTimes: [
      BlockTimeSlotConfig,
      BlockTimeSlotConfig,
      BlockTimeSlotConfig,
      BlockTimeSlotConfig
    ]
  ) => void;
  onAddExamMilestone: (exam: ExamMilestone) => void;
  onUpdateExamMilestone: (exam: ExamMilestone) => void;
  onDeleteExamMilestone: (examId: string) => void;
  onUpdateSubjectColor: (subjectId: string, accentHex: string) => void;
  onInspectSubjectBriefing: (subjectId: string) => void;
}

interface MonthTabConfig {
  id: '2026-12' | '2027-01' | '2027-02';
  label: string;
  year: number;
  monthIndex: number;
}

const CAMPAIGN_MONTHS: MonthTabConfig[] = [
  { id: '2026-12', label: 'Diciembre 2026', year: 2026, monthIndex: 11 },
  { id: '2027-01', label: 'Enero 2027', year: 2027, monthIndex: 0 },
  { id: '2027-02', label: 'Febrero 2027', year: 2027, monthIndex: 1 },
];

const WEEKDAYS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];
const MONTH_NAMES_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

const PRESET_COLORS = [
  '#F97316', // Naranja (Termodinámica)
  '#3B82F6', // Azul (Matemáticas)
  '#FACC15', // Amarilla (Cristalografía)
  '#EC4899', // Rosa (Biología)
  '#16A34A', // Verde (Orgánica)
  '#DC2626', // Roja (Inorgánica)
  '#9333EA', // Morada (Analítica)
  '#9CA3AF', // Neutro
];

function formatVerboseDate(dateKey: string): string {
  const d = parseDateKey(dateKey);
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  return `${days[d.getDay()]} ${d.getDate()} de ${MONTH_NAMES_ES[d.getMonth()]} ${d.getFullYear()}`;
}

export const CampaignMapView: React.FC<CampaignMapViewProps> = ({
  state,
  onLaunchMission,
  onChangeBlockSubject,
  onToggleBlockEnabled,
  onChangeBlockTime,
  onChangeDayLoadMode,
  onUpdateDayNote,
  onToggleBlockCompletedQuick,
  onAddDailyHomework,
  onToggleDailyHomework,
  onUpdateDailyHomework,
  onDeleteDailyHomework,
  onUpdateBlockTimes,
  onAddExamMilestone,
  onUpdateExamMilestone,
  onDeleteExamMilestone,
  onUpdateSubjectColor,
  onInspectSubjectBriefing,
}) => {
  const realToday = formatLocalDateKey();
  const initialSelected =
    realToday >= CAMPAIGN_START_KEY && realToday <= CAMPAIGN_END_KEY
      ? realToday
      : CAMPAIGN_START_KEY;

  const [selectedDateKey, setSelectedDateKey] = useState<string>(initialSelected);
  const [activeMonthId, setActiveMonthId] = useState<MonthTabConfig['id']>(() => {
    if (initialSelected.startsWith('2027-01')) return '2027-01';
    if (initialSelected.startsWith('2027-02')) return '2027-02';
    return '2026-12';
  });

  const [editingNote, setEditingNote] = useState(false);
  const [draftNote, setDraftNote] = useState('');

  const [showGlobalTimes, setShowGlobalTimes] = useState(false);
  const [draftGlobalTimes, setDraftGlobalTimes] = useState(state.blockTimeConfigs);

  const [editingColorSubjId, setEditingColorSubjId] = useState<string | null>(null);

  const [editingBlockSlot, setEditingBlockSlot] = useState<number | null>(null);
  const [draftBlockTime, setDraftBlockTime] = useState('');

  // Homework state
  const [showHomeworkForm, setShowHomeworkForm] = useState(false);
  const [editingHomeworkId, setEditingHomeworkId] = useState<string | null>(null);
  const [hwTitle, setHwTitle] = useState('');
  const [hwSubjectId, setHwSubjectId] = useState('');
  const [hwMinutes, setHwMinutes] = useState('');

  const [showExamForm, setShowExamForm] = useState(false);
  const [editingEventObj, setEditingEventObj] = useState<ExamMilestone | null>(null);

  const subjectMap = useMemo(() => {
    const m = new Map<string, SubjectConfig>();
    for (const s of state.subjects) m.set(s.subjectId, s);
    return m;
  }, [state.subjects]);

  const examsByDate = useMemo(() => {
    const map = new Map<string, ExamMilestone[]>();
    for (const ex of state.examMilestones) {
      const arr = map.get(ex.dateKey) || [];
      arr.push(ex);
      map.set(ex.dateKey, arr);
    }
    return map;
  }, [state.examMilestones]);

  // Unified map of ALL completed tasks/events per date across Hoy, Focus, Temario, and Doctrina
  const completedEventsByDate = useMemo(() => {
    const map = new Map<string, CompletedActivityEvent[]>();
    for (const ev of state.completedActivities || []) {
      const arr = map.get(ev.dateKey) || [];
      arr.push(ev);
      map.set(ev.dateKey, arr);
    }
    return map;
  }, [state.completedActivities]);

  const activeMonth =
    CAMPAIGN_MONTHS.find((m) => m.id === activeMonthId) || CAMPAIGN_MONTHS[0];

  const monthGridCells = useMemo(() => {
    const firstDay = new Date(activeMonth.year, activeMonth.monthIndex, 1, 12, 0, 0);
    const daysInMonth = new Date(
      activeMonth.year,
      activeMonth.monthIndex + 1,
      0
    ).getDate();
    const leadingBlanks = (firstDay.getDay() + 6) % 7;

    const cells: (
      | { empty: true; key: string }
      | { empty: false; dateKey: string; dayNum: number }
    )[] = [];
    for (let i = 0; i < leadingBlanks; i++) {
      cells.push({ empty: true, key: `blank-start-${i}` });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(activeMonth.year, activeMonth.monthIndex, d, 12, 0, 0);
      cells.push({
        empty: false,
        dateKey: formatLocalDateKey(dateObj),
        dayNum: d,
      });
    }
    return cells;
  }, [activeMonth]);

  const subjectBlockTotals = useMemo(() => {
    const counts: Record<string, { total: number; done: number }> = {};
    for (const s of state.subjects) counts[s.subjectId] = { total: 0, done: 0 };

    Object.values(state.dayPlans).forEach((plan) => {
      plan.blocks.forEach((b) => {
        if (!b.enabled) return;
        if (!counts[b.subjectId]) counts[b.subjectId] = { total: 0, done: 0 };
        counts[b.subjectId].total += 1;
        if (b.status === 'completed') counts[b.subjectId].done += 1;
      });
    });
    return counts;
  }, [state.dayPlans, state.subjects]);

  const selectedPlan = state.dayPlans[selectedDateKey];
  const selectedExams = examsByDate.get(selectedDateKey) || [];
  const selectedDayCompletedEvents = completedEventsByDate.get(selectedDateKey) || [];
  const selectedDayHomework: DailyHomeworkItem[] =
    state.dailyHomework?.[selectedDateKey] || [];
  const selectedDayHwDone = selectedDayHomework.filter((h) => h.done).length;
  const isSelectedDoubleCombat =
    selectedExams.filter(
      (e) => isOfficialExamMilestone(e) && e.callType === 'first'
    ).length >= 2;

  const selectedDaySubjectIds = useMemo(() => {
    if (!selectedPlan || selectedPlan.loadMode === 'OFF') return new Set<string>();
    return new Set(
      selectedPlan.blocks.filter((b) => b.enabled).map((b) => b.subjectId)
    );
  }, [selectedPlan]);

  const orderedSubjectsForDay = useMemo(() => {
    return [...state.subjects].sort((a, b) => {
      const aToday = selectedDaySubjectIds.has(a.subjectId) ? 0 : 1;
      const bToday = selectedDaySubjectIds.has(b.subjectId) ? 0 : 1;
      return aToday - bToday;
    });
  }, [state.subjects, selectedDaySubjectIds]);

  const formatShortTime = (iso?: string): string => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return `${String(d.getHours()).padStart(2, '0')}:${String(
      d.getMinutes()
    ).padStart(2, '0')}`;
  };

  const handleSaveHomework = () => {
    const clean = hwTitle.trim();
    if (!clean) return;
    const mins = hwMinutes ? Number(hwMinutes) : undefined;
    const finalSubjId =
      hwSubjectId || detectSubjectIdFromText(clean, state.subjects) || undefined;
    if (editingHomeworkId) {
      onUpdateDailyHomework(
        selectedDateKey,
        editingHomeworkId,
        clean,
        finalSubjId,
        mins && Number.isFinite(mins) ? mins : undefined
      );
    } else {
      onAddDailyHomework(
        selectedDateKey,
        clean,
        finalSubjId,
        mins && Number.isFinite(mins) ? mins : undefined
      );
    }
    setHwTitle('');
    setHwSubjectId('');
    setHwMinutes('');
    setEditingHomeworkId(null);
    setShowHomeworkForm(false);
  };

  const handleSelectDate = (dateKey: string) => {
    setSelectedDateKey(dateKey);
    setEditingNote(false);
    setEditingBlockSlot(null);
    setShowExamForm(false);
    setEditingEventObj(null);
    setShowHomeworkForm(false);
    setEditingHomeworkId(null);
    if (dateKey.startsWith('2026-12')) setActiveMonthId('2026-12');
    else if (dateKey.startsWith('2027-01')) setActiveMonthId('2027-01');
    else if (dateKey.startsWith('2027-02')) setActiveMonthId('2027-02');
  };

  const openNewExamForm = () => {
    setEditingEventObj(null);
    setShowExamForm(true);
  };

  const openEditExamForm = (ex: ExamMilestone) => {
    setEditingEventObj(ex);
    setShowExamForm(true);
  };

  const handleSaveQuickEvent = (payload: ExamMilestone) => {
    if (editingEventObj) {
      onUpdateExamMilestone(payload);
    } else {
      onAddExamMilestone(payload);
    }
    setEditingEventObj(null);
    if (payload.dateKey !== selectedDateKey) {
      handleSelectDate(payload.dateKey);
    }
  };

  return (
    <div className="font-sans text-[#E6E8EC] space-y-8 animate-slide-up min-w-0">
      {/* Top Overview & Editable Controls Card */}
      <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
              16 Dic 2026 – 4 Feb 2027 · Jornada 8h / 4 Bloques
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#E6E8EC] tracking-tight leading-none">
              Calendario
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setDraftGlobalTimes(state.blockTimeConfigs);
                setShowGlobalTimes((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition ${
                showGlobalTimes
                  ? 'bg-[#E6E8EC] text-[#0F1115] border-[#E6E8EC]'
                  : 'bg-[#1F232D] text-[#E6E8EC] border-[#262A34] hover:border-[#363C4A]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Horarios
            </button>
          </div>
        </div>

        {/* Global Block Hours Editor */}
        {showGlobalTimes && (
          <div className="p-5 rounded-xl border border-[#262A34] bg-[#14171E] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E6E8EC]">
                Horarios globales de los 4 bloques diarios
              </span>
              <button
                onClick={() => setShowGlobalTimes(false)}
                className="text-[#9CA3AF] hover:text-[#E6E8EC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {draftGlobalTimes.map((bt, idx) => (
                <label key={bt.slot} className="space-y-1.5">
                  <span className="text-[11px] font-bold text-[#9CA3AF]">
                    Bloque {bt.slot}
                  </span>
                  <input
                    type="text"
                    value={bt.timeLabel}
                    onChange={(e) => {
                      const next = [...draftGlobalTimes] as typeof draftGlobalTimes;
                      next[idx] = { ...bt, timeLabel: e.target.value };
                      setDraftGlobalTimes(next);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs font-semibold text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                  />
                </label>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => {
                  onUpdateBlockTimes(draftGlobalTimes);
                  setShowGlobalTimes(false);
                }}
                className="px-5 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] transition"
              >
                Aplicar horarios
              </button>
            </div>
          </div>
        )}

        {/* 7 Subjects Compact Strip with Color Customization */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {state.subjects.map((s) => {
            const totals = subjectBlockTotals[s.subjectId] || { total: 0, done: 0 };
            const st = getSubjectCampaignStatusLabel(
              s,
              selectedDateKey,
              state.organicaReserveActive,
              Boolean(state.analiticaSecondCallActive)
            );
            const isColorOpen = editingColorSubjId === s.subjectId;
            const hasDone = totals.done > 0;

            return (
              <div
                key={s.subjectId}
                className={`relative p-3.5 rounded-xl border transition flex flex-col justify-between gap-2 ${
                  hasDone && totals.done === totals.total && totals.total > 0
                    ? 'bg-[#10B981]/[0.08] border-[#10B981]/50'
                    : 'bg-[#14171E] border-[#262A34] hover:border-[#363C4A]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <button
                    onClick={() => onInspectSubjectBriefing(s.subjectId)}
                    className="inline-flex items-center gap-1.5 font-bold text-xs text-[#E6E8EC] hover:underline"
                    title="Abrir temario"
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: s.accentHex }}
                    />
                    {s.shortCode}
                  </button>
                  <button
                    onClick={() =>
                      setEditingColorSubjId(isColorOpen ? null : s.subjectId)
                    }
                    className="p-1 text-[#9CA3AF] hover:text-[#E6E8EC] transition"
                    title="Cambiar color"
                  >
                    <Palette className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={() => onInspectSubjectBriefing(s.subjectId)}
                  className="text-left space-y-1"
                >
                  <div className="text-[11px] font-semibold text-[#C9CED8] truncate">
                    {s.subjectName}
                  </div>
                  <div className="text-[10px] font-semibold text-[#9CA3AF]">
                    {totals.total * 2}h ·{' '}
                    <span className={hasDone ? 'text-[#10B981] font-bold' : ''}>
                      {totals.done}/{totals.total}
                    </span>
                  </div>
                  <div
                    className={`text-[9px] font-bold uppercase tracking-wide truncate ${
                      st.tone === 'closed'
                        ? 'text-[#6B7280] line-through'
                        : 'text-[#9CA3AF]'
                    }`}
                  >
                    {st.label}
                  </div>
                </button>

                {isColorOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 z-30 p-3 rounded-xl bg-[#181B22] border border-[#363C4A] shadow-xl space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {PRESET_COLORS.map((hex) => (
                        <button
                          key={hex}
                          onClick={() => {
                            onUpdateSubjectColor(s.subjectId, hex);
                            setEditingColorSubjId(null);
                          }}
                          className={`w-5 h-5 rounded-full border transition hover:scale-110 ${
                            s.accentHex.toLowerCase() === hex.toLowerCase()
                              ? 'border-[#E6E8EC] ring-2 ring-[#E6E8EC]'
                              : 'border-[#262A34]'
                          }`}
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                    <input
                      type="color"
                      value={s.accentHex}
                      onChange={(e) => onUpdateSubjectColor(s.subjectId, e.target.value)}
                      className="w-full h-7 rounded bg-[#12151B] border border-[#262A34] cursor-pointer"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split: Monthly Grid Card (Left 8 cols) + Editable Daily Detail Panel (Right 4 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start min-w-0">
        {/* Monthly Calendar Grid Card */}
        <div className="xl:col-span-8 rounded-2xl bg-[#181B22] border border-[#262A34] p-5 sm:p-7 space-y-6 min-w-0">
          {/* Month Tabs & Legend */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#262A34]">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#12151B] p-1 border border-[#262A34]">
              {CAMPAIGN_MONTHS.map((m) => {
                const isActive = m.id === activeMonthId;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveMonthId(m.id)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition ${
                      isActive
                        ? 'bg-[#E6E8EC] text-[#0F1115]'
                        : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 text-[11px] font-semibold text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#10B981]/25 border border-[#10B981]" />
                Completado
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm border-2 border-[#E6E8EC] bg-[#14171E]" />
                1ª Conv
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm border-2 border-[#EF4444] bg-[#EF4444]/20" />
                2ª Conv Obj.
              </span>
              <button
                onClick={() => handleSelectDate(initialSelected)}
                className="px-3.5 py-1.5 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold hover:bg-[#F3F4F8] transition"
              >
                Hoy
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-2.5">
            {WEEKDAYS.map((wd) => (
              <div
                key={wd}
                className="text-center text-[11px] font-bold tracking-[0.14em] text-[#9CA3AF] py-1"
              >
                {wd}
              </div>
            ))}
          </div>

          {/* Monthly Cells Grid */}
          <div className="grid grid-cols-7 gap-2.5">
            {monthGridCells.map((cell) => {
              if (cell.empty) {
                return (
                  <div
                    key={cell.key}
                    className="min-h-[122px] rounded-xl bg-[#12151B]/55 border border-[#222630]/60"
                  />
                );
              }

              const { dateKey, dayNum } = cell;
              const plan = state.dayPlans[dateKey];
              const dayExams = examsByDate.get(dateKey) || [];
              const dayEvents = completedEventsByDate.get(dateKey) || [];
              const dayHw = state.dailyHomework?.[dateKey] || [];
              const dayHwDone = dayHw.filter((h) => h.done).length;
              const inCampaignWindow =
                dateKey >= CAMPAIGN_START_KEY && dateKey <= CAMPAIGN_END_KEY;
              const isSelected = dateKey === selectedDateKey;
              const isToday = dateKey === initialSelected;

              const dayOfficialExams = dayExams.filter(isOfficialExamMilestone);
              const hasSecondTarget = dayOfficialExams.some(
                (e) => e.callType === 'second_target'
              );
              const hasFirstCall = dayOfficialExams.some(
                (e) => e.callType === 'first'
              );
              const isDoubleCombat =
                dayOfficialExams.filter((e) => e.callType === 'first').length >= 2;

              const enabledBlocks = plan
                ? plan.blocks.filter((b) => b.enabled)
                : [];
              const doneBlocksCount = enabledBlocks.filter(
                (b) => b.status === 'completed'
              ).length;
              const allBlocksDone =
                enabledBlocks.length > 0 &&
                doneBlocksCount === enabledBlocks.length;
              const hasAnyCompletedActivity =
                doneBlocksCount > 0 || dayEvents.length > 0;

              let cellClasses = 'bg-[#13161D] border border-[#262A34] hover:border-[#3A4050]';
              if (hasSecondTarget) {
                cellClasses = 'bg-[#EF4444]/[0.07] border-2 border-[#EF4444]';
              } else if (hasFirstCall) {
                cellClasses = 'bg-[#1F232D] border-2 border-[#E6E8EC]';
              } else if (allBlocksDone) {
                cellClasses = 'bg-[#10B981]/[0.09] border border-[#10B981]/65';
              } else if (hasAnyCompletedActivity) {
                cellClasses = 'bg-[#10B981]/[0.04] border border-[#10B981]/40 hover:border-[#10B981]/70';
              } else if (isToday) {
                cellClasses = 'bg-[#1A1E27] border border-[#E6E8EC]/70';
              }

              if (isSelected) {
                cellClasses += ' ring-2 ring-[#10B981] ring-offset-2 ring-offset-[#181B22]';
              }

              return (
                <button
                  key={dateKey}
                  onClick={() => handleSelectDate(dateKey)}
                  className={`min-h-[124px] p-2.5 rounded-xl text-left flex flex-col justify-between transition relative ${
                    inCampaignWindow
                      ? cellClasses
                      : 'bg-[#12151B]/50 border border-[#20242D] opacity-45 hover:opacity-80'
                  }`}
                >
                  {/* Top Row: Day Number + Load / Emerald Completion Badge */}
                  <div className="flex items-center justify-between gap-1 w-full">
                    <div className="flex items-center gap-1">
                      <span
                        className={`text-xs sm:text-sm font-extrabold ${
                          plan?.loadMode === 'OFF'
                            ? 'line-through text-[#6B7280]'
                            : allBlocksDone
                            ? 'text-[#10B981]'
                            : 'text-[#E6E8EC]'
                        }`}
                      >
                        {dayNum}
                      </span>
                      {isToday && (
                        <span className="px-1.5 py-0.5 rounded-full text-[8px] font-extrabold bg-[#E6E8EC] text-[#0F1115] leading-none">
                          HOY
                        </span>
                      )}
                    </div>

                    {plan && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold leading-none ${
                          plan.loadMode === 'OFF'
                            ? 'text-[#EF4444] line-through border border-[#EF4444]/40'
                            : allBlocksDone
                            ? 'bg-[#10B981] text-[#052E1F]'
                            : doneBlocksCount > 0
                            ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/45'
                            : 'text-[#9CA3AF] border border-[#262A34]'
                        }`}
                      >
                        {allBlocksDone ? `✓ ${plan.loadMode}` : plan.loadMode}
                      </span>
                    )}
                  </div>

                  {/* Middle: Exams / Double Combat / Completed Tasks Sync Pill / Note */}
                  <div className="my-1.5 space-y-1 w-full">
                    {isDoubleCombat && (
                      <div className="px-1.5 py-0.5 rounded-full bg-[#EF4444] text-[#E6E8EC] text-[8px] font-extrabold uppercase text-center tracking-wider">
                        DOBLE
                      </div>
                    )}

                    {dayExams.map((ex) => {
                      const exSubj = subjectMap.get(ex.subjectId);
                      const official = isOfficialExamMilestone(ex);
                      const accent = getMilestoneAccentHex(ex, exSubj?.accentHex);
                      const chipText = official
                        ? `${ex.timeLabel} ${ex.shortCode}`
                        : ex.allDay
                        ? ex.callLabel
                        : `${ex.timeLabel} ${ex.callLabel}`;
                      return (
                        <div
                          key={ex.id}
                          style={{ borderColor: accent }}
                          className="px-1.5 py-0.5 rounded-md text-[9px] font-bold truncate bg-[#181B22] text-[#E6E8EC] border"
                          title={
                            official
                              ? `${ex.timeLabel} · ${ex.subjectName} (${ex.callLabel})`
                              : `${ex.timeLabel} · ${ex.callLabel}`
                          }
                        >
                          {chipText}
                        </div>
                      );
                    })}

                    {dayEvents.length > 0 && (
                      <div
                        className="px-1.5 py-0.5 rounded-md bg-[#10B981]/15 border border-[#10B981]/45 text-[9px] font-bold text-[#10B981] truncate flex items-center gap-1"
                        title={dayEvents
                          .slice(0, 5)
                          .map((e) => `✓ ${e.label}`)
                          .join('\n')}
                      >
                        <Check className="w-2.5 h-2.5 shrink-0 stroke-[3]" />
                        <span>
                          {dayEvents.length}{' '}
                          {dayEvents.length === 1 ? 'logro' : 'logros'}
                        </span>
                      </div>
                    )}

                    {dayHw.length > 0 && (
                      <div
                        className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold truncate flex items-center justify-between gap-1 border ${
                          dayHwDone === dayHw.length
                            ? 'bg-[#10B981]/20 border-[#10B981]/50 text-[#10B981]'
                            : 'bg-[#F59E0B]/10 border-[#F59E0B]/40 text-[#FBBF24]'
                        }`}
                        title={dayHw
                          .map((h) => {
                            const hs = h.subjectId ? subjectMap.get(h.subjectId) : undefined;
                            return `${h.done ? '✓' : '○'} ${hs ? `[${hs.shortCode}] ` : ''}${h.title}`;
                          })
                          .join('\n')}
                      >
                        <span>
                          {dayHwDone}/{dayHw.length} deb
                        </span>
                        <span className="inline-flex items-center gap-0.5 shrink-0">
                          {Array.from(
                            new Set(
                              dayHw
                                .map((h) => h.subjectId)
                                .filter((sid): sid is string => Boolean(sid))
                            )
                          )
                            .slice(0, 3)
                            .map((sid) => {
                              const hs = subjectMap.get(sid);
                              return hs ? (
                                <span
                                  key={sid}
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: hs.accentHex }}
                                />
                              ) : null;
                            })}
                        </span>
                      </div>
                    )}

                    {plan?.note && dayExams.length === 0 && dayEvents.length === 0 && dayHw.length === 0 && (
                      <div
                        className={`text-[9px] font-medium truncate ${
                          plan.loadMode === 'OFF'
                            ? 'text-[#6B7280] line-through'
                            : 'text-[#9CA3AF]'
                        }`}
                        title={plan.note}
                      >
                        {plan.note}
                      </div>
                    )}
                  </div>

                  {/* Bottom: Subject Mission Chips (Emerald when completed!) */}
                  {plan ? (
                    plan.loadMode === 'OFF' ? (
                      <div className="w-full text-center py-0.5 text-[9px] font-bold text-[#6B7280] line-through">
                        OFF
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-1 w-full">
                        {enabledBlocks.map((b) => {
                          const s = subjectMap.get(b.subjectId);
                          const isDone = b.status === 'completed';
                          return (
                            <span
                              key={b.id}
                              style={
                                isDone
                                  ? undefined
                                  : {
                                      borderColor: `${
                                        s?.accentHex || '#9CA3AF'
                                      }66`,
                                    }
                              }
                              className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold border leading-none inline-flex items-center gap-1 ${
                                isDone
                                  ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                                  : 'bg-[#181B22] text-[#E6E8EC]'
                              }`}
                            >
                              {isDone ? (
                                <Check className="w-2 h-2 shrink-0 stroke-[3]" />
                              ) : (
                                <span
                                  className="w-1.5 h-1.5 rounded-full shrink-0"
                                  style={{
                                    backgroundColor: s?.accentHex || '#E6E8EC',
                                  }}
                                />
                              )}
                              {s?.shortCode || 'MIS'}
                            </span>
                          );
                        })}
                      </div>
                    )
                  ) : (
                    <span className="text-[9px] text-[#6B7280]">—</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Right Column: Editable Daily Detail Panel + Synced Completed Feed */}
        <aside className="xl:col-span-4 min-w-0 overflow-hidden rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-7 space-y-6 xl:sticky xl:top-24">
          <div className="border-b border-[#262A34] pb-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
                Detalle del día
              </span>
              {isSelectedDoubleCombat && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#EF4444] text-[#E6E8EC]">
                  DOBLE COMBATE
                </span>
              )}
            </div>

            <h2 className="text-xl font-extrabold text-[#E6E8EC] tracking-tight">
              {formatVerboseDate(selectedDateKey)}
            </h2>

            {/* Load Mode Toggle */}
            {selectedPlan && (
              <div className="pt-1 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#9CA3AF]">Carga diaria</span>
                <div className="inline-flex rounded-full bg-[#12151B] p-1 border border-[#262A34]">
                  {(['8h', '4h', 'OFF'] as DayLoadMode[]).map((m) => {
                    const active = selectedPlan.loadMode === m;
                    return (
                      <button
                        key={m}
                        onClick={() => onChangeDayLoadMode(selectedDateKey, m)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                          active
                            ? m === 'OFF'
                              ? 'bg-[#EF4444] text-[#E6E8EC]'
                              : 'bg-[#E6E8EC] text-[#0F1115]'
                            : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                        }`}
                      >
                        {m}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Day Note Editor */}
            {selectedPlan && (
              <div className="pt-1">
                {!editingNote ? (
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#C9CED8] truncate">
                      {selectedPlan.note ? selectedPlan.note : 'Sin nota'}
                    </span>
                    <button
                      onClick={() => {
                        setDraftNote(selectedPlan.note || '');
                        setEditingNote(true);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9CA3AF] hover:text-[#E6E8EC] shrink-0"
                    >
                      <Edit3 className="w-3 h-3" />
                      Editar
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 pt-1">
                    <input
                      type="text"
                      autoFocus
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          onUpdateDayNote(selectedDateKey, draftNote.trim());
                          setEditingNote(false);
                        }
                      }}
                      placeholder="Nota del día (ej. Simulacro)"
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                    />
                    <button
                      onClick={() => {
                        onUpdateDayNote(selectedDateKey, draftNote.trim());
                        setEditingNote(false);
                      }}
                      className="p-2 rounded-full bg-[#E6E8EC] text-[#0F1115]"
                      title="Guardar nota"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        onUpdateDayNote(selectedDateKey, '');
                        setEditingNote(false);
                      }}
                      className="p-2 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#EF4444]"
                      title="Borrar nota"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Daily Homework / Tasks Section ("Deberes del día") */}
          <div className="space-y-3 pb-4 border-b border-[#262A34]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                  Deberes del día ({selectedDayHwDone}/{selectedDayHomework.length})
                </span>
              </div>
              <button
                onClick={() => {
                  const firstScheduledSubj =
                    selectedPlan?.loadMode !== 'OFF'
                      ? selectedPlan?.blocks.find((b) => b.enabled)?.subjectId || ''
                      : '';
                  setEditingHomeworkId(null);
                  setHwTitle('');
                  setHwSubjectId(firstScheduledSubj);
                  setHwMinutes('');
                  setShowHomeworkForm((p) => !p);
                }}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E6E8EC] text-[#0F1115] text-[11px] font-bold hover:bg-[#F3F4F8] transition shrink-0"
              >
                <Plus className="w-3 h-3" />
                Añadir deberes
              </button>
            </div>

            {selectedDayHomework.length > 0 && (
              <div className="h-1.5 w-full rounded-full bg-[#12151B] overflow-hidden border border-[#262A34]">
                <div
                  className="h-full bg-[#10B981] transition-all duration-300"
                  style={{
                    width: `${Math.round(
                      (selectedDayHwDone / selectedDayHomework.length) * 100
                    )}%`,
                  }}
                />
              </div>
            )}

            {showHomeworkForm && (
              <div className="p-3.5 rounded-xl border border-[#363C4A] bg-[#14171E] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E6E8EC]">
                    {editingHomeworkId ? 'Editar deber' : 'Nuevo deber para este día'}
                  </span>
                  <button
                    onClick={() => {
                      setShowHomeworkForm(false);
                      setEditingHomeworkId(null);
                    }}
                    className="text-[#9CA3AF] hover:text-[#E6E8EC]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  autoFocus
                  value={hwTitle}
                  onChange={(e) => setHwTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveHomework();
                  }}
                  placeholder="Ej. Ejercicios 1–5 Tema 6 de Mates"
                  className="w-full px-3 py-2 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
                />
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Asignatura del deber
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setHwSubjectId('')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                        hwSubjectId === ''
                          ? 'bg-[#E6E8EC] border-[#E6E8EC] text-[#0F1115]'
                          : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
                      }`}
                    >
                      General
                    </button>
                    {orderedSubjectsForDay.map((s) => {
                      const active = hwSubjectId === s.subjectId;
                      const isScheduledToday = selectedDaySubjectIds.has(s.subjectId);
                      return (
                        <button
                          key={s.subjectId}
                          type="button"
                          onClick={() => setHwSubjectId(s.subjectId)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${
                            active
                              ? 'bg-[#1F232D] text-[#E6E8EC]'
                              : isScheduledToday
                              ? 'bg-[#181B22] border-[#363C4A] text-[#E6E8EC]'
                              : 'bg-[#12151B] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
                          }`}
                          style={active ? { borderColor: s.accentHex } : undefined}
                          title={`${s.subjectName}${isScheduledToday ? ' (programada este día)' : ''}`}
                        >
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: s.accentHex }}
                          />
                          {s.shortCode}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={5}
                    max={480}
                    value={hwMinutes}
                    onChange={(e) => setHwMinutes(e.target.value)}
                    placeholder="Minutos est. (opcional)"
                    className="w-36 px-2.5 py-2 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
                  />
                  <button
                    onClick={handleSaveHomework}
                    className="flex-1 py-2 rounded-full bg-[#10B981] text-[#052E1F] text-xs font-extrabold hover:bg-[#34D399] transition"
                  >
                    {editingHomeworkId ? 'Guardar cambios' : 'Guardar deber'}
                  </button>
                </div>
              </div>
            )}

            {selectedDayHomework.length === 0 ? (
              <p className="text-xs text-[#6B7280]">
                Sin deberes anotados para este día. Pulsa «Añadir deberes» para planificar tareas concretas.
              </p>
            ) : (
              <ul className="space-y-2">
                {selectedDayHomework.map((hw) => {
                  const subj = hw.subjectId
                    ? subjectMap.get(hw.subjectId)
                    : undefined;
                  return (
                    <li
                      key={hw.id}
                      className={`p-3 rounded-xl border flex items-start gap-2.5 transition ${
                        hw.done
                          ? 'bg-[#10B981]/[0.09] border-[#10B981]/50'
                          : 'bg-[#14171E] border-[#262A34] hover:border-[#363C4A]'
                      }`}
                    >
                      <button
                        onClick={() =>
                          onToggleDailyHomework(selectedDateKey, hw.id)
                        }
                        className={`w-4 h-4 mt-0.5 rounded-full border flex items-center justify-center shrink-0 transition ${
                          hw.done
                            ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                            : 'border-[#4B5563] hover:border-[#10B981]'
                        }`}
                        title={
                          hw.done
                            ? 'Marcar como pendiente'
                            : 'Marcar como hecho'
                        }
                      >
                        {hw.done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </button>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div
                          className={`text-xs font-semibold leading-snug break-words ${
                            hw.done
                              ? 'text-[#10B981] line-through'
                              : 'text-[#E6E8EC]'
                          }`}
                        >
                          {hw.title}
                        </div>
                        {(subj || hw.estimatedMinutes) && (
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-[#9CA3AF]">
                            {subj && (
                              <span className="inline-flex items-center gap-1 font-bold">
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: subj.accentHex }}
                                />
                                {subj.shortCode}
                              </span>
                            )}
                            {hw.estimatedMinutes && (
                              <span>· {hw.estimatedMinutes} min</span>
                            )}
                            {hw.done && hw.completedAt && (
                              <span className="text-[#10B981]">
                                · ✓ {formatShortTime(hw.completedAt)}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => {
                            setEditingHomeworkId(hw.id);
                            setHwTitle(hw.title);
                            setHwSubjectId(hw.subjectId || '');
                            setHwMinutes(
                              hw.estimatedMinutes ? String(hw.estimatedMinutes) : ''
                            );
                            setShowHomeworkForm(true);
                          }}
                          className="p-1 text-[#6B7280] hover:text-[#E6E8EC]"
                          title="Editar deber"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() =>
                            onDeleteDailyHomework(selectedDateKey, hw.id)
                          }
                          className="p-1 text-[#6B7280] hover:text-[#EF4444]"
                          title="Eliminar deber"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Clean Auto-Synced Completed Activities Feed */}
          {selectedDayCompletedEvents.length > 0 && (
            <div className="rounded-xl bg-[#10B981]/[0.08] border border-[#10B981]/45 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#10B981]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Completado este día ({selectedDayCompletedEvents.length})
                </span>
              </div>
              <ul className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                {selectedDayCompletedEvents.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-start gap-2 text-xs text-[#E6E8EC]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5 stroke-[2.8]" />
                    <span className="leading-snug break-words">{ev.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Events / Exam Milestones Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                Eventos ({selectedExams.length})
              </span>
              <button
                onClick={openNewExamForm}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E6E8EC] text-[#0F1115] text-[11px] font-bold hover:bg-[#F3F4F8] transition"
              >
                <Plus className="w-3 h-3" />
                Añadir evento
              </button>
            </div>

            {selectedExams.map((ex) => {
              const subj = subjectMap.get(ex.subjectId);
              const official = isOfficialExamMilestone(ex);
              const catMeta = getAgendaCategoryMeta(ex.eventCategory);
              const accent = getMilestoneAccentHex(ex, subj?.accentHex);
              const headerTag = official
                ? `${ex.shortCode} · Examen`
                : subj
                ? `${catMeta.label} · ${subj.shortCode}`
                : catMeta.label;
              const subDetails = official
                ? ex.callLabel
                : [ex.location, ex.notes].filter(Boolean).join(' · ');

              return (
                <div
                  key={ex.id}
                  style={{ borderColor: accent }}
                  className="p-4 rounded-xl border bg-[#14171E] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#E6E8EC] inline-flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      {ex.timeLabel}
                      {ex.endTimeLabel ? `–${ex.endTimeLabel}` : ''} · {headerTag}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          window.open(buildGoogleCalendarUrl(ex), '_blank')
                        }
                        className="p-1 text-[#9CA3AF] hover:text-[#10B981]"
                        title="Abrir en Google Calendar"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openEditExamForm(ex)}
                        className="p-1 text-[#9CA3AF] hover:text-[#E6E8EC]"
                        title="Editar"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {!official && (
                        <button
                          onClick={() => onDeleteExamMilestone(ex.id)}
                          className="p-1 text-[#9CA3AF] hover:text-[#EF4444]"
                          title="Eliminar evento"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-[#E6E8EC]">
                    {official ? ex.subjectName : ex.callLabel}
                  </div>
                  {(subDetails || ex.specialBadge) && (
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold text-[#9CA3AF]">
                      {subDetails && <span>{subDetails}</span>}
                      {ex.specialBadge && (
                        <span className="px-2 py-0.5 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold">
                          {ex.specialBadge}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Selected Day's 4 Blocks */}
          {selectedPlan ? (
            <div className="space-y-3.5 pt-3 border-t border-[#262A34]">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                Bloques de estudio
              </span>

              {selectedPlan.blocks.map((block) => {
                const subj = subjectMap.get(block.subjectId) || state.subjects[0];
                const isDone = block.status === 'completed';

                if (!block.enabled) {
                  return (
                    <div
                      key={block.id}
                      className="p-3.5 rounded-xl bg-[#14171E] border border-[#222630] flex items-center justify-between text-xs opacity-70"
                    >
                      <span className="line-through text-[#6B7280] font-semibold">
                        B{block.slot} · {block.timeLabel}
                      </span>
                      <button
                        onClick={() =>
                          onToggleBlockEnabled(selectedDateKey, block.slot)
                        }
                        className="px-3 py-1 rounded-full bg-[#1F232D] border border-[#262A34] text-[11px] font-bold text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#363C4A] transition"
                      >
                        Activar
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={block.id}
                    className={`p-4 rounded-xl border space-y-3 min-w-0 transition ${
                      isDone
                        ? 'bg-[#10B981]/[0.08] border-[#10B981]/55'
                        : 'bg-[#14171E] border-[#262A34]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      {editingBlockSlot === block.slot ? (
                        <div className="flex items-center gap-1.5 flex-1 min-w-0">
                          <input
                            type="text"
                            autoFocus
                            value={draftBlockTime}
                            onChange={(e) => setDraftBlockTime(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                onChangeBlockTime(
                                  selectedDateKey,
                                  block.slot,
                                  draftBlockTime.trim() || block.timeLabel
                                );
                                setEditingBlockSlot(null);
                              }
                            }}
                            className="flex-1 min-w-0 px-2.5 py-1 rounded-lg bg-[#12151B] border border-[#363C4A] text-xs font-semibold text-[#E6E8EC]"
                          />
                          <button
                            onClick={() => {
                              onChangeBlockTime(
                                selectedDateKey,
                                block.slot,
                                draftBlockTime.trim() || block.timeLabel
                              );
                              setEditingBlockSlot(null);
                            }}
                            className="p-1.5 rounded-full bg-[#E6E8EC] text-[#0F1115]"
                          >
                            <Check className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setDraftBlockTime(block.timeLabel);
                            setEditingBlockSlot(block.slot);
                          }}
                          className={`text-xs font-bold inline-flex items-center gap-1 ${
                            isDone
                              ? 'text-[#10B981]'
                              : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                          }`}
                          title="Editar horario de este bloque"
                        >
                          B{block.slot} · {block.timeLabel}
                          <Edit3 className="w-3 h-3 opacity-60" />
                        </button>
                      )}

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            onToggleBlockCompletedQuick(selectedDateKey, block.slot)
                          }
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition ${
                            isDone
                              ? 'bg-[#10B981] text-[#052E1F]'
                              : 'bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#10B981] hover:border-[#10B981]/50'
                          }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {isDone ? 'Completado' : 'Completar'}
                        </button>
                        <button
                          onClick={() =>
                            onToggleBlockEnabled(selectedDateKey, block.slot)
                          }
                          className="p-1 text-[#6B7280] hover:text-[#EF4444] transition"
                          title="Desactivar este bloque"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: subj.accentHex }}
                      />
                      <select
                        aria-label={`Cambiar asignatura B${block.slot}`}
                        value={block.subjectId}
                        onChange={(e) =>
                          onChangeBlockSubject(
                            selectedDateKey,
                            block.slot,
                            e.target.value
                          )
                        }
                        className="w-0 flex-1 min-w-0 max-w-full truncate px-3 py-2 rounded-xl bg-[#12151B] border border-[#262A34] text-xs font-bold text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                      >
                        {state.subjects.map((s) => (
                          <option key={s.subjectId} value={s.subjectId}>
                            {s.shortCode} · {s.subjectName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => onLaunchMission(block)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full font-bold text-xs tracking-wide transition ${
                          isDone
                            ? 'bg-[#1F232D] text-[#10B981] border border-[#10B981]/45 hover:bg-[#10B981]/15'
                            : 'bg-[#E6E8EC] text-[#0F1115] hover:bg-[#F3F4F8]'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {isDone ? 'Repasar (2h)' : 'Lanzar (2h)'}
                      </button>
                      <button
                        onClick={() => onInspectSubjectBriefing(subj.subjectId)}
                        className="p-2.5 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#363C4A] transition"
                        title="Abrir Temario"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-[#14171E] border border-[#262A34] text-center text-xs text-[#9CA3AF]">
              Fecha fuera del rango activo (16 Dic 2026 – 4 Feb 2027).
            </div>
          )}
        </aside>
      </div>

      <QuickEventSheet
        isOpen={showExamForm}
        initialDateKey={selectedDateKey}
        editingEvent={editingEventObj}
        subjects={state.subjects}
        onClose={() => {
          setShowExamForm(false);
          setEditingEventObj(null);
        }}
        onSave={handleSaveQuickEvent}
        onDelete={onDeleteExamMilestone}
      />
    </div>
  );
};
