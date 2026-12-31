import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  ChessDogmaItem,
  ChessWorldState,
  ChessWorldTab,
} from '../../types/chess';
import {
  ACADEMY_24_RULES,
  KASPAROV_THESIS,
  PHILOSOPHY_7_PRINCIPLES,
  POSITION_TRAFFIC_LIGHT,
  THINKING_LADDER_7_STEPS,
} from '../../data/chessDoctrineData';

interface ChessDogmasViewProps {
  chessState: ChessWorldState;
  activeDateKey: string;
  onToggleDoctrineDailyCheck: (key: string, label: string) => void;
  onToggleRuleMastered: (ruleNum: number, ruleTitle: string) => void;
  onUpdateRuleNote: (ruleNum: number, note: string) => void;
  onUpdatePrincipleNote: (principleNum: number, note: string) => void;
  onToggleDogmaCheck: (dogmaId: string) => void;
  onAddDogma: (title: string, body: string) => void;
  onUpdateDogma: (id: string, title: string, body: string) => void;
  onDeleteDogma: (id: string) => void;
  onAddLaterItem: (text: string) => void;
  onToggleLaterItem: (id: string) => void;
  onDeleteLaterItem: (id: string) => void;
  onNavigateTab: (tab: ChessWorldTab) => void;
}

export const ChessDogmasView: React.FC<ChessDogmasViewProps> = ({
  chessState,
  activeDateKey,
  onToggleDoctrineDailyCheck,
  onToggleRuleMastered,
  onUpdateRuleNote,
  onUpdatePrincipleNote,
  onToggleDogmaCheck,
  onAddDogma,
  onUpdateDogma,
  onDeleteDogma,
  onAddLaterItem,
  onToggleLaterItem,
  onDeleteLaterItem,
  onNavigateTab,
}) => {
  const [openStep, setOpenStep] = useState<number | null>(1);
  const [openPrinciple, setOpenPrinciple] = useState<number | null>(1);
  const [openRule, setOpenRule] = useState<number | null>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [onlyUnmasteredRules, setOnlyUnmasteredRules] = useState<boolean>(false);

  const [showPersonalDogmas, setShowPersonalDogmas] = useState<boolean>(false);
  const [showAddDogma, setShowAddDogma] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');

  const [laterDraft, setLaterDraft] = useState('');

  const ruleCategories = useMemo(() => {
    const unique = Array.from(new Set(ACADEMY_24_RULES.map((r) => r.category)));
    return ['Todas', ...unique];
  }, []);

  const filteredRules = useMemo(() => {
    return ACADEMY_24_RULES.filter((r) => {
      if (selectedCategory !== 'Todas' && r.category !== selectedCategory) {
        return false;
      }
      if (onlyUnmasteredRules && chessState.ruleMastered[r.num]) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, onlyUnmasteredRules, chessState.ruleMastered]);

  const masteredRulesCount = ACADEMY_24_RULES.filter(
    (r) => chessState.ruleMastered[r.num]
  ).length;

  const startEdit = (d: ChessDogmaItem) => {
    setEditingId(d.id);
    setEditTitle(d.title);
    setEditBody(d.body);
  };

  const saveEdit = () => {
    if (editingId && editTitle.trim() && editBody.trim()) {
      onUpdateDogma(editingId, editTitle.trim(), editBody.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="font-sans text-[#0F1115] py-2 sm:py-6 space-y-16 sm:space-y-20 animate-slide-up">
      {/* =====================================================================
          BLOQUE 1: PRINCIPIO DE KASPAROV + EL «SEMÁFORO» UNIVERSAL
         ===================================================================== */}
      <section className="rounded-3xl bg-white border border-[#E2E5EC] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6B7280]">
              {KASPAROV_THESIS.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F1115] tracking-tight leading-[1.1]">
              {KASPAROV_THESIS.headline}
            </h1>
          </div>

          <blockquote className="border-l-2 border-[#0F1115] pl-5 py-1 space-y-1.5">
            <p className="text-base sm:text-lg font-bold text-[#0F1115] leading-[1.55]">
              {KASPAROV_THESIS.quote}
            </p>
            <footer className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              — {KASPAROV_THESIS.author}
            </footer>
          </blockquote>

          <p className="text-sm sm:text-[15px] text-[#374151] leading-[1.7]">
            {KASPAROV_THESIS.body}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigateTab('batalla')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0F1115] text-white text-xs sm:text-sm font-bold tracking-wide hover:bg-[#232730] transition"
            >
              <span>Entrar en Focus (1h)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigateTab('temario')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-[#0F1115] text-xs sm:text-sm font-bold hover:border-[#C5CAD6] transition"
            >
              <span>Ver los 6 Pilares</span>
            </button>
          </div>
        </div>

        {/* Right: Minimalist Traffic Light ("Semáforo para cualquier posición") */}
        <div className="lg:col-span-5 rounded-2xl bg-[#F6F7F9] border border-[#E2E5EC] p-6 sm:p-7 space-y-4">
          <div className="space-y-1">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#6B7280]">
              Brújula instantánea
            </div>
            <h2 className="text-lg font-extrabold text-[#0F1115]">
              «Semáforo» para cualquier posición
            </h2>
          </div>

          <div className="space-y-3">
            {POSITION_TRAFFIC_LIGHT.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white border border-[#E2E5EC] flex items-start gap-3.5"
              >
                <span
                  className="w-3.5 h-3.5 rounded-full mt-1 shrink-0"
                  style={{ backgroundColor: item.dotHex }}
                />
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F1115]">
                    {item.condition}
                  </div>
                  <div className="text-sm font-semibold text-[#374151]">
                    → {item.action}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BLOQUE 2 (Z-PATTERN): ESCALERA DEL PENSAMIENTO (7 PELDAÑOS) + BANDEJA
         ===================================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Antes de jugar · 7 Peldaños (Collapsible Minimalist Steps) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B7280]">
              Protocolo antes de jugar · Escalera del pensamiento
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1115] tracking-tight">
              Los 7 Peldaños antes de mover
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280]">
              Pulsa cada peldaño para desplegar su criterio exacto o márcalo al aplicarlo hoy.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E5EC] divide-y divide-[#ECEEF2] overflow-hidden shadow-sm">
            {THINKING_LADDER_7_STEPS.map((s) => {
              const isOpen = openStep === s.step;
              const checkKey = `step::${activeDateKey}::${s.step}`;
              const isDone = Boolean(chessState.doctrineDailyChecks[checkKey]);

              return (
                <div
                  key={s.step}
                  className={isDone ? 'bg-[#10B981]/[0.06]' : 'bg-white'}
                >
                  <div className="px-5 py-4 flex items-center justify-between gap-3">
                    <button
                      onClick={() => setOpenStep(isOpen ? null : s.step)}
                      className="flex items-center gap-4 text-left flex-1 min-w-0"
                    >
                      <span
                        className={`text-base font-extrabold tabular-nums w-6 shrink-0 ${
                          isDone ? 'text-[#059669]' : 'text-[#0F1115]'
                        }`}
                      >
                        0{s.step}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm sm:text-base font-extrabold ${
                              isDone ? 'text-[#059669]' : 'text-[#0F1115]'
                            }`}
                          >
                            {s.title}
                          </span>
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-[#6B7280]" />
                          )}
                        </div>
                        {!isOpen && (
                          <div className="text-xs text-[#6B7280] truncate">
                            {s.shortAction}
                          </div>
                        )}
                      </div>
                    </button>

                    <button
                      onClick={() =>
                        onToggleDoctrineDailyCheck(
                          checkKey,
                          `Peldaño ${s.step} aplicado: ${s.title}`
                        )
                      }
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition shrink-0 ${
                        isDone
                          ? 'bg-[#10B981] text-[#052E1F]'
                          : 'bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#059669]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isDone ? 'Aplicado' : 'Marcar'}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="px-5 pb-5 pl-14 text-xs sm:text-sm text-[#374151] leading-[1.68]">
                      {s.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Bandeja "Posiciones / Ideas para después" */}
        <aside className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E5EC] p-6 sm:p-7 space-y-5 shadow-sm">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
              Reprocrastinar dudas en partida
            </div>
            <h3 className="text-xl font-extrabold text-[#0F1115]">
              Posiciones para revisar después
            </h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Anota rápido aperturas, finales o jugadas dudosas para analizar al cerrar el bloque sin romper la concentración.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={laterDraft}
              onChange={(e) => setLaterDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && laterDraft.trim()) {
                  onAddLaterItem(laterDraft.trim());
                  setLaterDraft('');
                }
              }}
              placeholder="Ej. Revisar jugada 18 contra Maia (clavada)"
              className="flex-1 px-4 py-2.5 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
            />
            <button
              onClick={() => {
                if (!laterDraft.trim()) return;
                onAddLaterItem(laterDraft.trim());
                setLaterDraft('');
              }}
              className="p-2.5 rounded-full bg-[#0F1115] text-white hover:bg-[#232730] shrink-0"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {chessState.laterItems.length === 0 ? (
            <p className="text-xs text-[#9CA3AF] py-2">
              Bandeja limpia. Ninguna posición pendiente.
            </p>
          ) : (
            <ul className="space-y-2">
              {chessState.laterItems.map((item) => (
                <li
                  key={item.id}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition ${
                    item.done
                      ? 'bg-[#10B981]/[0.08] border-[#10B981]/50'
                      : 'bg-[#F8F9FB] border-[#E2E5EC]'
                  }`}
                >
                  <button
                    onClick={() => onToggleLaterItem(item.id)}
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      item.done
                        ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                        : 'border-[#C5CAD6] bg-white'
                    }`}
                  >
                    {item.done && <Check className="w-3 h-3" />}
                  </button>
                  <span
                    className={`flex-1 text-xs min-w-0 break-words ${
                      item.done
                        ? 'text-[#059669] line-through font-medium'
                        : 'text-[#0F1115]'
                    }`}
                  >
                    {item.text}
                  </span>
                  <button
                    onClick={() => onDeleteLaterItem(item.id)}
                    className="text-[#9CA3AF] hover:text-[#EF4444]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </section>

      {/* =====================================================================
          BLOQUE 3: FILOSOFÍA · LOS 7 PRINCIPIOS (NUMERACIÓN ROMANA EDITORIAL)
         ===================================================================== */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B7280]">
            Filosofía de comprensión
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1115] tracking-tight">
            Los 7 Principios
          </h2>
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E5EC] divide-y divide-[#ECEEF2] overflow-hidden shadow-sm">
          {PHILOSOPHY_7_PRINCIPLES.map((p) => {
            const isOpen = openPrinciple === p.num;
            const checkKey = `principle::${activeDateKey}::${p.num}`;
            const isDone = Boolean(chessState.doctrineDailyChecks[checkKey]);
            const note = chessState.principleNotes[p.num] || '';

            return (
              <div
                key={p.num}
                className={isDone ? 'bg-[#10B981]/[0.06]' : 'bg-white'}
              >
                <div className="px-6 py-4 flex items-center justify-between gap-4">
                  <button
                    onClick={() => setOpenPrinciple(isOpen ? null : p.num)}
                    className="flex items-center gap-5 text-left flex-1 min-w-0"
                  >
                    <span
                      className={`text-lg font-extrabold w-8 shrink-0 ${
                        isDone ? 'text-[#059669]' : 'text-[#0F1115]'
                      }`}
                    >
                      {p.roman}.
                    </span>
                    <span
                      className={`text-sm sm:text-base font-extrabold truncate ${
                        isDone ? 'text-[#059669]' : 'text-[#0F1115]'
                      }`}
                    >
                      {p.title}
                    </span>
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#6B7280] shrink-0" />
                    )}
                  </button>

                  <button
                    onClick={() =>
                      onToggleDoctrineDailyCheck(
                        checkKey,
                        `Principio ${p.roman} asimilado: ${p.title}`
                      )
                    }
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition shrink-0 ${
                      isDone
                        ? 'bg-[#10B981] text-[#052E1F]'
                        : 'bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#059669]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isDone ? 'Asimilado' : 'Presente'}
                  </button>
                </div>

                {isOpen && (
                  <div className="px-6 pb-6 pl-16 sm:pl-19 space-y-3">
                    <p className="text-sm text-[#374151] leading-[1.7] max-w-3xl">
                      {p.body}
                    </p>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) =>
                        onUpdatePrincipleNote(p.num, e.target.value)
                      }
                      placeholder="Añadir ejemplo o reflexión propia sobre este principio..."
                      className="w-full max-w-2xl px-3.5 py-2 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] text-xs text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          BLOQUE 4: CÓDIGO DE LA ACADEMIA · 24 REGLAS (REGLA → POR QUÉ → EXCEPCIÓN)
         ===================================================================== */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B7280]">
              Estudio en 3 pasos: Regla → Por qué → Excepción
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1115] tracking-tight">
              Código de la Academia · 24 Reglas
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-xs font-extrabold text-[#059669]">
              {masteredRulesCount} / 24 dominadas
            </span>
            <button
              onClick={() => setOnlyUnmasteredRules((p) => !p)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                onlyUnmasteredRules
                  ? 'bg-[#0F1115] text-white border-[#0F1115]'
                  : 'bg-white text-[#4B5563] border-[#E2E5EC] hover:text-[#0F1115]'
              }`}
            >
              {onlyUnmasteredRules ? 'Viendo pendientes' : 'Filtrar pendientes'}
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {ruleCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  active
                    ? 'bg-[#0F1115] text-white'
                    : 'bg-white border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115]'
                }`}
              >
                {cat === 'Todas' ? 'Todas (24)' : cat}
              </button>
            );
          })}
        </div>

        {/* 24 Rules Minimalist Collapsible List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRules.map((item) => {
            const isOpen = openRule === item.num;
            const isMastered = Boolean(chessState.ruleMastered[item.num]);
            const userNote = chessState.ruleNotes[item.num] || '';

            return (
              <div
                key={item.num}
                className={`rounded-2xl border transition overflow-hidden self-start shadow-sm ${
                  isMastered
                    ? 'bg-[#10B981]/[0.07] border-[#10B981]/55'
                    : 'bg-white border-[#E2E5EC] hover:border-[#C5CAD6]'
                }`}
              >
                <div className="p-5 flex items-start justify-between gap-3">
                  <button
                    onClick={() => setOpenRule(isOpen ? null : item.num)}
                    className="text-left flex-1 min-w-0 space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-[#0F1115] text-white text-[10px] font-extrabold tabular-nums">
                        Regla {item.num}
                      </span>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                        {item.category}
                      </span>
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" />
                      )}
                    </div>
                    <p
                      className={`text-xs sm:text-sm font-bold leading-[1.55] ${
                        isMastered ? 'text-[#059669]' : 'text-[#0F1115]'
                      }`}
                    >
                      {item.rule}
                    </p>
                  </button>

                  <button
                    onClick={() =>
                      onToggleRuleMastered(
                        item.num,
                        `Regla ${item.num} (${item.category})`
                      )
                    }
                    className={`p-2 rounded-full transition shrink-0 ${
                      isMastered
                        ? 'bg-[#10B981] text-[#052E1F]'
                        : 'bg-[#F6F7F9] border border-[#E2E5EC] text-[#6B7280] hover:text-[#059669]'
                    }`}
                    title={isMastered ? 'Regla dominada' : 'Marcar como dominada'}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>

                {isOpen && (
                  <div className="px-5 pb-5 pt-3 border-t border-[#ECEEF2] bg-[#FAFBFD] space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-white border border-[#E2E5EC] space-y-1">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0F1115]">
                        1 · Por qué funciona (el 90%)
                      </div>
                      <p className="text-[#374151] leading-relaxed">{item.why}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#E2E5EC] space-y-1">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#D97706]">
                        2 · Excepción del maestro (el 10%)
                      </div>
                      <p className="text-[#374151] leading-relaxed">
                        {item.exception}
                      </p>
                    </div>
                    <input
                      type="text"
                      value={userNote}
                      onChange={(e) =>
                        onUpdateRuleNote(item.num, e.target.value)
                      }
                      placeholder="Partida propia donde vi esta regla o su excepción..."
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#E2E5EC] text-xs text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          BLOQUE 5: MIS DOGMAS PERSONALES DE ENTRENAMIENTO (DESPLEGABLE / EDITABLE)
         ===================================================================== */}
      <section className="rounded-2xl bg-white border border-[#E2E5EC] overflow-hidden shadow-sm">
        <div className="p-6 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setShowPersonalDogmas((p) => !p)}
            className="flex items-center gap-3 text-left"
          >
            {showPersonalDogmas ? (
              <ChevronDown className="w-5 h-5 text-[#0F1115]" />
            ) : (
              <ChevronRight className="w-5 h-5 text-[#0F1115]" />
            )}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
                Disciplina personal editable
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F1115]">
                Mis Dogmas de Hábito Diario ({chessState.dogmas.length})
              </h3>
            </div>
          </button>

          <button
            onClick={() => {
              setShowPersonalDogmas(true);
              setShowAddDogma((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F1115] text-white text-xs font-bold hover:bg-[#232730]"
          >
            <Plus className="w-3.5 h-3.5" />
            Añadir dogma propio
          </button>
        </div>

        {showPersonalDogmas && (
          <div className="px-6 pb-6 pt-2 border-t border-[#ECEEF2] space-y-4">
            {showAddDogma && (
              <div className="p-4 rounded-xl bg-[#F6F7F9] border border-[#E2E5EC] space-y-3">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Título del dogma..."
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E2E5EC] text-xs font-bold text-[#0F1115]"
                />
                <textarea
                  rows={2}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Descripción..."
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115] resize-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowAddDogma(false)}
                    className="text-xs text-[#6B7280]"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      if (!newTitle.trim() || !newBody.trim()) return;
                      onAddDogma(newTitle.trim(), newBody.trim());
                      setNewTitle('');
                      setNewBody('');
                      setShowAddDogma(false);
                    }}
                    className="px-4 py-1.5 rounded-full bg-[#0F1115] text-white text-xs font-bold"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            )}

            <div className="divide-y divide-[#ECEEF2]">
              {chessState.dogmas.map((dogma, idx) => {
                const checkKey = `${activeDateKey}::${dogma.id}`;
                const isChecked = Boolean(chessState.dogmaDailyChecks[checkKey]);
                const isEditing = editingId === dogma.id;

                return (
                  <div key={dogma.id} className="py-4 first:pt-1">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-[#F6F7F9] border border-[#E2E5EC] text-xs font-bold"
                        />
                        <textarea
                          rows={2}
                          value={editBody}
                          onChange={(e) => setEditBody(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-[#F6F7F9] border border-[#E2E5EC] text-xs resize-none"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1 text-xs text-[#6B7280]"
                          >
                            <X className="w-3 h-3" /> Cancelar
                          </button>
                          <button
                            onClick={saveEdit}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#10B981] text-[#052E1F] text-xs font-bold"
                          >
                            <Check className="w-3 h-3" /> Guardar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span className="text-xs font-extrabold text-[#6B7280] tabular-nums mt-0.5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="space-y-1">
                            <div
                              className={`text-sm font-bold ${
                                isChecked ? 'text-[#059669]' : 'text-[#0F1115]'
                              }`}
                            >
                              {dogma.title}
                            </div>
                            <p className="text-xs text-[#4B5563] leading-relaxed">
                              {dogma.body}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => onToggleDogmaCheck(dogma.id)}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition ${
                              isChecked
                                ? 'bg-[#10B981] text-[#052E1F]'
                                : 'bg-[#F6F7F9] border border-[#E2E5EC] text-[#4B5563] hover:text-[#059669]'
                            }`}
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            {isChecked ? 'Cumplido' : 'Hoy'}
                          </button>
                          <button
                            onClick={() => startEdit(dogma)}
                            className="p-1.5 text-[#9CA3AF] hover:text-[#0F1115]"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteDogma(dogma.id)}
                            className="p-1.5 text-[#9CA3AF] hover:text-[#EF4444]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
