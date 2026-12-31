import React, { useMemo, useState } from 'react';
import {
  Play,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Check,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  ChessBlockSlot,
  ChessDailyBlock,
  ChessDayLoadMode,
  ChessPillarId,
  ChessWorldState,
  ChessWorldTab,
} from '../../types/chess';
import { getOrCreateChessDayPlan } from '../../utils/chessStorage';
import {
  ACADEMY_24_RULES,
  KASPAROV_THESIS,
  POSITION_TRAFFIC_LIGHT,
} from '../../data/chessDoctrineData';
import { parseDateKey } from '../../utils/rankSystem';

interface ChessTodayViewProps {
  chessState: ChessWorldState;
  activeDateKey: string;
  onLaunchBlock: (block: ChessDailyBlock) => void;
  onToggleBlockCompleted: (dateKey: string, slot: ChessBlockSlot) => void;
  onChangeBlockPillar: (
    dateKey: string,
    slot: ChessBlockSlot,
    pillarId: ChessPillarId
  ) => void;
  onChangeDayLoadMode: (dateKey: string, mode: ChessDayLoadMode) => void;
  onUpdateBlockTimeLabels: (labels: [string, string, string]) => void;
  onNavigateTab: (tab: ChessWorldTab, pillarId?: ChessPillarId) => void;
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

export const ChessTodayView: React.FC<ChessTodayViewProps> = ({
  chessState,
  activeDateKey,
  onLaunchBlock,
  onToggleBlockCompleted,
  onChangeBlockPillar,
  onChangeDayLoadMode,
  onUpdateBlockTimeLabels,
  onNavigateTab,
}) => {
  const [editingHours, setEditingHours] = useState(false);
  const [draftLabels, setDraftLabels] = useState<[string, string, string]>(
    chessState.blockTimeLabels
  );
  const [ruleOffset, setRuleOffset] = useState(0);

  const todayPlan = useMemo(
    () =>
      getOrCreateChessDayPlan(
        activeDateKey,
        chessState.calendarPlans,
        chessState.blockTimeLabels
      ),
    [activeDateKey, chessState.calendarPlans, chessState.blockTimeLabels]
  );

  const pillarMap = useMemo(
    () => new Map(chessState.pillars.map((p) => [p.id, p])),
    [chessState.pillars]
  );

  const defaultRuleIdx = useMemo(() => {
    const d = parseDateKey(activeDateKey);
    const seed = d.getFullYear() * 366 + (d.getMonth() + 1) * 31 + d.getDate();
    return seed % ACADEMY_24_RULES.length;
  }, [activeDateKey]);

  const activeRule =
    ACADEMY_24_RULES[
      (defaultRuleIdx + ruleOffset + ACADEMY_24_RULES.length * 10) %
        ACADEMY_24_RULES.length
    ];

  const enabledBlocks = todayPlan.blocks.filter((b) => b.enabled);
  const completedCount = enabledBlocks.filter(
    (b) => b.status === 'completed'
  ).length;
  const totalMinutesToday = enabledBlocks.reduce(
    (acc, b) => acc + b.durationMinutes,
    0
  );

  return (
    <div className="font-sans text-[#0F1115] space-y-10 animate-slide-up min-w-0">
      {/* 1. HERO HEADER (Inverted Light Mirror of Study TodayCommandView) */}
      <section className="rounded-2xl bg-white border border-[#E2E5EC] p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#6B7280]">
              <span>Hoy · {activeDateKey}</span>
              <span>·</span>
              <span className="text-[#0F1115]">{todayPlan.activityTitle}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F1115] tracking-tight leading-[1.12]">
              {formatSpanishFullDate(activeDateKey)}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-sm sm:text-base text-[#6B7280]">
                {totalMinutesToday} min programados ·{' '}
                <strong className="text-[#0F1115] font-bold">
                  {completedCount} de {enabledBlocks.length}
                </strong>{' '}
                bloques completados
              </span>
              {(completedCount > 0 || todayPlan.completed) && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-xs font-bold text-[#059669]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {completedCount === enabledBlocks.length &&
                  enabledBlocks.length > 0
                    ? 'Sesión diaria completada'
                    : `${completedCount} en verde`}
                </span>
              )}
            </div>
          </div>

          {/* Load Mode Switcher & Labels Capsule */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center rounded-full bg-[#F3F4F6] p-1 border border-[#E2E5EC]">
              {(['60m', '90m', '30m', 'OFF'] as ChessDayLoadMode[]).map((mode) => {
                const active = todayPlan.loadMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => onChangeDayLoadMode(activeDateKey, mode)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                      active
                        ? mode === 'OFF'
                          ? 'bg-[#EF4444] text-white'
                          : 'bg-[#0F1115] text-white'
                        : 'text-[#6B7280] hover:text-[#0F1115]'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setDraftLabels(chessState.blockTimeLabels);
                setEditingHours((p) => !p);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition ${
                editingHours
                  ? 'bg-[#0F1115] text-white border-[#0F1115]'
                  : 'bg-[#F6F7F9] text-[#0F1115] border-[#E2E5EC] hover:border-[#C5CAD6]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Estructura
            </button>
          </div>
        </div>

        {editingHours && (
          <div className="pt-6 border-t border-[#E2E5EC] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F1115]">
                Etiquetas de los 3 sub-bloques de la sesión de ajedrez
              </span>
              <button
                onClick={() => setEditingHours(false)}
                className="text-[#6B7280] hover:text-[#0F1115]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {draftLabels.map((lbl, idx) => (
                <label key={idx} className="space-y-1.5 block min-w-0">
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-semibold text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
                  />
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-2.5">
              <button
                onClick={() => setEditingHours(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-[#6B7280] hover:text-[#0F1115]"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  onUpdateBlockTimeLabels(draftLabels);
                  setEditingHours(false);
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0F1115] text-white font-bold text-xs hover:bg-[#222630] transition"
              >
                <Check className="w-3.5 h-3.5" />
                Guardar estructura
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 2. KASPAROV THESIS & SEMÁFORO COMPACT BANNER */}
      <section className="rounded-2xl bg-white border border-[#E2E5EC] p-6 sm:p-7 space-y-5 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
              {KASPAROV_THESIS.eyebrow}
            </div>
            <p className="text-sm sm:text-base font-semibold text-[#0F1115] leading-[1.6]">
              {KASPAROV_THESIS.quote}{' '}
              <span className="text-xs font-bold text-[#6B7280]">
                — {KASPAROV_THESIS.author}
              </span>
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('doctrina')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F1115] text-white text-xs font-bold hover:bg-[#222630] transition shrink-0 self-start lg:self-center"
          >
            <span>Abrir Código y 24 Reglas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Semáforo Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-[#E2E5EC]">
          {POSITION_TRAFFIC_LIGHT.map((st) => (
            <div
              key={st.id}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC]"
            >
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: st.dotHex }}
              />
              <div className="min-w-0 text-xs">
                <span className="font-bold text-[#0F1115]">{st.condition}:</span>{' '}
                <span className="text-[#4B5563]">{st.action}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BLOQUES DE ENTRENAMIENTO DE HOY */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between gap-4 px-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1115] tracking-tight">
            Bloques de Tablero Hoy
          </h2>
          <button
            onClick={() => onNavigateTab('calendario')}
            className="text-xs font-bold text-[#6B7280] hover:text-[#0F1115] transition"
          >
            Ver calendario completo →
          </button>
        </div>

        {todayPlan.loadMode === 'OFF' ? (
          <div className="p-12 rounded-2xl bg-white border border-[#E2E5EC] text-center space-y-2.5 shadow-sm">
            <div className="text-lg font-extrabold text-[#0F1115]">
              Día de Descanso de Tablero (0 min)
            </div>
            <p className="text-sm text-[#6B7280]">
              Pulsa «60m» o «30m» arriba si deseas entrenar hoy.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {todayPlan.blocks.map((block) => {
              const pillar =
                pillarMap.get(block.pillarId) || chessState.pillars[0];
              const isRunningNow =
                chessState.timer.activeBlockId === block.id &&
                chessState.timer.running;
              const isDone = block.status === 'completed';

              if (!block.enabled) {
                return (
                  <div
                    key={block.id}
                    className="p-6 rounded-2xl bg-[#F3F4F6]/80 border border-[#E2E5EC] flex flex-col justify-between gap-3 opacity-60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold line-through text-[#6B7280]">
                        B{block.slot} · {block.timeLabel}
                      </span>
                      <span className="text-[11px] font-semibold text-[#6B7280]">
                        Inactivo ({todayPlan.loadMode})
                      </span>
                    </div>
                    <p className="text-xs text-[#6B7280]">
                      Omitido en sesión corta de 30 min.
                    </p>
                  </div>
                );
              }

              return (
                <div
                  key={block.id}
                  className={`p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-6 shadow-sm ${
                    isDone
                      ? 'bg-[#10B981]/[0.08] border-[#10B981]/60'
                      : isRunningNow
                      ? 'bg-white border-[#0F1115] ring-2 ring-[#0F1115]/15'
                      : 'bg-white border-[#E2E5EC] hover:border-[#C5CAD6]'
                  }`}
                >
                  <div className="space-y-4 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider truncate ${
                          isDone ? 'text-[#059669]' : 'text-[#6B7280]'
                        }`}
                      >
                        B{block.slot} · {block.durationMinutes} min
                      </span>

                      <button
                        onClick={() =>
                          onToggleBlockCompleted(activeDateKey, block.slot)
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition shrink-0 ${
                          isDone
                            ? 'bg-[#10B981] text-[#052E1F] hover:bg-[#34D399]'
                            : 'bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#059669] hover:border-[#10B981]/60'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isDone ? 'Hecho' : 'Completar'}
                      </button>
                    </div>

                    <div className="space-y-3 min-w-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0"
                          style={{ backgroundColor: pillar.accentHex }}
                        />
                        <h3 className="text-lg font-extrabold text-[#0F1115] truncate">
                          {pillar.glyph} {pillar.name}
                        </h3>
                      </div>

                      <select
                        aria-label={`Cambiar pilar del bloque ${block.slot}`}
                        value={block.pillarId}
                        onChange={(e) =>
                          onChangeBlockPillar(
                            activeDateKey,
                            block.slot,
                            e.target.value as ChessPillarId
                          )
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-semibold text-[#374151] hover:border-[#C5CAD6] focus:outline-none focus:border-[#0F1115]"
                      >
                        {chessState.pillars.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.shortCode} · {p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      {pillar.roleSubtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 pt-4 border-t border-[#E2E5EC]">
                    <button
                      onClick={() => onLaunchBlock(block)}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-bold text-xs tracking-wide transition ${
                        isDone
                          ? 'bg-[#10B981]/15 text-[#059669] border border-[#10B981]/45 hover:bg-[#10B981]/25'
                          : 'bg-[#0F1115] text-white hover:bg-[#232730]'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {isDone
                        ? 'Repasar'
                        : isRunningNow
                        ? 'En Focus...'
                        : `Iniciar (${block.durationMinutes}m)`}
                    </button>

                    <button
                      onClick={() => onNavigateTab('temario', pillar.id)}
                      className="p-2.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115] hover:border-[#C5CAD6] transition shrink-0"
                      title="Abrir Temario del pilar"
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

      {/* 4. REGLA DEL DÍA DEL CÓDIGO DE LA ACADEMIA (24 REGLAS) */}
      <section className="rounded-2xl bg-white border border-[#E2E5EC] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B7280]">
            Código de la Academia · Regla {activeRule.num}/24 · {activeRule.category}
          </div>
          <p className="text-sm sm:text-base font-bold text-[#0F1115] leading-[1.6]">
            {activeRule.rule}
          </p>
          <p className="text-xs text-[#4B5563]">
            <strong className="text-[#0F1115]">Por qué:</strong> {activeRule.why}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setRuleOffset((p) => p - 1)}
            className="p-2.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115] transition"
            title="Regla anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setRuleOffset((p) => p + 1)}
            className="p-2.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115] transition"
            title="Siguiente regla"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
