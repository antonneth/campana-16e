import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CampaignState,
  NavigationTab,
  PurposeAltarConfig,
} from '../types/campaign';
import { SUN_TZU_FIVE_FACTORS } from '../data/initialData';

interface DoctrineSunTzuViewProps {
  state: CampaignState;
  activeDateKey: string;
  onUpdateAltar: (next: PurposeAltarConfig) => void;
  onAddDoctrineNote: (factorId: string, text: string) => void;
  onDeleteDoctrineNote: (factorId: string, noteId: string) => void;
  onToggleDoctrineCheck: (
    sourceKey: string,
    label: string,
    kind: 'dogma' | 'sun_tzu'
  ) => void;
  onAddLaterItem: (text: string) => void;
  onToggleLaterItem: (id: string) => void;
  onDeleteLaterItem: (id: string) => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

interface ResearchCenterTile {
  id: string;
  acronym: string;
  name: string;
  subtitle: string;
  logoPath: string;
  tileBg: string;
  invertToWhite?: boolean;
}

const RESEARCH_CENTER_TILES: ResearchCenterTile[] = [
  {
    id: 'iciq',
    acronym: 'ICIQ',
    name: 'ICIQ',
    subtitle: 'Summer Fellowships',
    logoPath: './assets/logo-iciq.png',
    tileBg: '#0F1115',
    invertToWhite: true,
  },
  {
    id: 'cimus',
    acronym: 'CiMUS',
    name: 'CiMUS',
    subtitle: 'Santiago de Compostela',
    logoPath: './assets/logo-cimus.png',
    tileBg: '#0F1115',
  },
  {
    id: 'ciqus',
    acronym: 'CiQUS',
    name: 'CiQUS',
    subtitle: 'Investigación Química',
    logoPath: './assets/logo-ciqus.png',
    tileBg: '#0F1115',
  },
  {
    id: 'cambridge',
    acronym: 'CAMBRIDGE',
    name: 'University of Cambridge',
    subtitle: 'Estancias Internacionales',
    logoPath: './assets/logo-cambridge.png',
    tileBg: '#0F1115',
  },
];

const SIX_COMBAT_DOGMAS = [
  {
    num: '01',
    title: 'PC solo con motivo (Sin medias tintas)',
    body: 'No encender el ordenador sin un propósito concreto. O se estudia o se descansa, pero nunca las dos cosas a la vez.',
  },
  {
    num: '02',
    title: 'Reprocrastinar los pensamientos',
    body: 'Al estudiar vendrán mil ideas e impulsos a la cabeza. La regla es procrastinar lo que pensabas procrastinar: anótalo rápido en la lista de "para después" y vuelve al tema sin romper el foco.',
  },
  {
    num: '03',
    title: 'Acción antes que ganas',
    body: 'Estudiar conscientemente y con amor. Si no hay ganas, se empieza igual; las ganas no son el requisito previo, son la consecuencia de ponerse a ello.',
  },
  {
    num: '04',
    title: 'Constancia diaria',
    body: 'Estudiar todos los días. Prohibido dejar nada para el último momento.',
  },
  {
    num: '05',
    title: 'Móvil OUT',
    body: 'El teléfono fuera de la vista; si puede estar físicamente fuera de la habitación, mejor.',
  },
  {
    num: '06',
    title: 'Tener un motivo real',
    body: 'Recordar siempre para qué es este esfuerzo (las becas, el laboratorio, el medicamento, el prójimo). Sin motivo, la disciplina se rompe.',
  },
];

export const DoctrineSunTzuView: React.FC<DoctrineSunTzuViewProps> = ({
  state,
  activeDateKey,
  onAddDoctrineNote,
  onDeleteDoctrineNote,
  onToggleDoctrineCheck,
  onAddLaterItem,
  onToggleLaterItem,
  onDeleteLaterItem,
  onNavigateTab,
}) => {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [openNoteFactor, setOpenNoteFactor] = useState<string | null>(null);
  const [laterDraft, setLaterDraft] = useState<string>('');

  const laterItems = state.doctrineLaterItems || [];
  const completedKeys = state.doctrineCompletedKeys || {};

  const handleAddLater = () => {
    const text = laterDraft.trim();
    if (!text) return;
    onAddLaterItem(text);
    setLaterDraft('');
  };

  const handleSubmitNote = (factorId: string) => {
    const txt = (noteDrafts[factorId] || '').trim();
    if (!txt) return;
    onAddDoctrineNote(factorId, txt);
    setNoteDrafts((prev) => ({ ...prev, [factorId]: '' }));
  };

  const completedDogmasToday = SIX_COMBAT_DOGMAS.filter(
    (d) => completedKeys[`dogma::${activeDateKey}::${d.num}`]
  ).length;

  return (
    <div className="text-[#C9CED8] py-4 sm:py-8 space-y-20 sm:space-y-24 animate-slide-up">
      {/* =====================================================================
          BLOQUE 1: Grid 2x2 de logos redondeados (Izquierda) + Propósito (Derecha)
         ===================================================================== */}
      <section className="rounded-3xl bg-[#181B22] border border-[#262A34] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left: 2x2 Rounded Square Showcase Grid */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {RESEARCH_CENTER_TILES.map((center) => {
              const showFallback = Boolean(failedLogos[center.id]);
              return (
                <div
                  key={center.id}
                  style={{ backgroundColor: center.tileBg }}
                  className="aspect-square rounded-[20px] p-5 sm:p-6 flex flex-col items-center justify-center text-center overflow-hidden border border-[#2C313E] hover:border-[#4B5563] transition"
                  title={center.name}
                >
                  {!showFallback ? (
                    <img
                      src={center.logoPath}
                      alt={center.name}
                      onError={() =>
                        setFailedLogos((prev) => ({ ...prev, [center.id]: true }))
                      }
                      className={`w-full h-full object-contain ${
                        center.invertToWhite ? 'brightness-0 invert' : ''
                      }`}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-1.5 select-none">
                      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#E6E8EC]">
                        {center.acronym}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                        {center.subtitle}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Principio Rector y Objetivos */}
        <div className="lg:col-span-7 space-y-7 max-w-2xl">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
              Principio Rector · Objetivo Media 9–10
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#E6E8EC] tracking-tight leading-[1.12]">
              Propósito y Horizonte
            </h1>
          </div>

          <div className="space-y-4 text-[15px] sm:text-base text-[#C9CED8] leading-[1.72]">
            <p>
              <strong className="text-[#E6E8EC] font-bold">El Porqué:</strong> No se sufre
              innecesariamente ni se estudia por inercia. El objetivo último es llegar
              a ser Investigador Principal, descubrir algún día un medicamento y poner
              el conocimiento al servicio de los demás. Vivir y trabajar para el prójimo.
            </p>
            <p>
              <strong className="text-[#E6E8EC] font-bold">Objetivo Táctico (Media 9–10):</strong>{' '}
              Conseguir un expediente excelente para entrar como becario en centros de
              investigación de primer nivel y construir currículo real:
            </p>
          </div>

          <ul className="space-y-3 text-sm sm:text-[15px] text-[#C9CED8] border-l-2 border-[#10B981]/60 pl-5">
            <li>
              <strong className="text-[#E6E8EC] font-bold">ICIQ</strong> — Summer Fellowships
            </li>
            <li>
              <strong className="text-[#E6E8EC] font-bold">CiMUS</strong> (Santiago de Compostela) — Becas de verano / Estancias
            </li>
            <li>
              <strong className="text-[#E6E8EC] font-bold">CiQUS</strong> (Santiago de Compostela) — Investigación química y molecular
            </li>
            <li>
              <strong className="text-[#E6E8EC] font-bold">University of Cambridge &amp; Europa</strong> — Estancias internacionales de investigación
            </li>
          </ul>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <button
              onClick={() => onNavigateTab('batalla')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs sm:text-sm font-bold tracking-wide hover:bg-[#F3F4F8] transition"
            >
              <span>Entrar en Focus</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigateTab('briefing')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1F232D] border border-[#262A34] text-[#E6E8EC] text-xs sm:text-sm font-semibold hover:border-[#363C4A] transition"
            >
              <span>Ver Temario</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BLOQUE 2 (Z-Pattern): Los 6 Dogmas (Izquierda) + Lista "Para después" (Derecha)
         ===================================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Los 6 Dogmas de Combate (Checkable Daily + Synced to Calendar) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
                Reglas de Ejecución · {activeDateKey}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#E6E8EC] tracking-tight leading-[1.12]">
                Los 6 Dogmas de Combate
              </h2>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                completedDogmasToday === SIX_COMBAT_DOGMAS.length
                  ? 'bg-[#10B981] text-[#052E1F] border-[#10B981]'
                  : completedDogmasToday > 0
                  ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/45'
                  : 'bg-[#181B22] text-[#9CA3AF] border-[#262A34]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completedDogmasToday}/6 cumplidos hoy
            </span>
          </div>

          <div className="space-y-4">
            {SIX_COMBAT_DOGMAS.map((dogma) => {
              const sourceKey = `dogma::${activeDateKey}::${dogma.num}`;
              const isChecked = Boolean(completedKeys[sourceKey]);

              return (
                <div
                  key={dogma.num}
                  onClick={() =>
                    onToggleDoctrineCheck(
                      sourceKey,
                      `Dogma ${dogma.num} · ${dogma.title}`,
                      'dogma'
                    )
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onToggleDoctrineCheck(
                        sourceKey,
                        `Dogma ${dogma.num} · ${dogma.title}`,
                        'dogma'
                      );
                    }
                  }}
                  className={`p-6 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start justify-between gap-5 ${
                    isChecked
                      ? 'bg-[#10B981]/[0.08] border-[#10B981]/55'
                      : 'bg-[#181B22] border-[#262A34] hover:border-[#363C4A]'
                  }`}
                >
                  <div className="flex gap-5 min-w-0">
                    <span
                      className={`text-xl sm:text-2xl font-extrabold tabular-nums shrink-0 leading-snug ${
                        isChecked ? 'text-[#10B981]' : 'text-[#6B7280]'
                      }`}
                    >
                      {dogma.num}
                    </span>
                    <div className="space-y-1.5 max-w-xl">
                      <h3 className="text-base sm:text-lg font-bold text-[#E6E8EC] leading-snug">
                        {dogma.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#C9CED8] leading-[1.7]">
                        {dogma.body}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition ${
                      isChecked
                        ? 'bg-[#10B981] text-[#052E1F]'
                        : 'bg-[#1F232D] border border-[#262A34] text-[#9CA3AF]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      {isChecked ? 'Cumplido' : 'Marcar'}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive "Para después" Reprocrastination List (Dogma 2) */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
              Dogma 02 · Sincronizado con Calendario
            </p>
            <h3 className="text-2xl font-extrabold text-[#E6E8EC] tracking-tight">
              Lista «Para después»
            </h3>
            <p className="text-sm text-[#9CA3AF] leading-[1.68]">
              Aparca cualquier idea o impulso que aparezca mientras estudias. Al completarlo después, se registra en verde en tu calendario.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <input
              type="text"
              value={laterDraft}
              onChange={(e) => setLaterDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddLater();
              }}
              placeholder="Ej. revisar fechas becas ICIQ..."
              className="flex-1 min-w-0 bg-[#12151B] border border-[#262A34] focus:border-[#10B981] rounded-xl px-4 py-2.5 text-sm text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none transition"
            />
            <button
              type="button"
              onClick={handleAddLater}
              disabled={!laterDraft.trim()}
              className="px-5 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] disabled:opacity-35 transition shrink-0"
            >
              Aparcar
            </button>
          </div>

          <div className="space-y-2.5">
            {laterItems.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#14171E] border border-[#262A34] text-center text-sm text-[#9CA3AF]">
                Mente despejada. Nada aparcado todavía.
              </div>
            ) : (
              laterItems.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition group ${
                    item.done
                      ? 'bg-[#10B981]/[0.09] border-[#10B981]/50'
                      : 'bg-[#14171E] border-[#262A34] hover:border-[#363C4A]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleLaterItem(item.id)}
                    className="flex items-center gap-3 text-left flex-1 min-w-0"
                  >
                    <span
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition ${
                        item.done
                          ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                          : 'border-[#6B7280] group-hover:border-[#10B981]'
                      }`}
                    >
                      {item.done && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-sm leading-snug break-words ${
                        item.done
                          ? 'text-[#10B981] font-medium line-through'
                          : 'text-[#E6E8EC]'
                      }`}
                    >
                      {item.text}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteLaterItem(item.id)}
                    className="p-1.5 text-[#6B7280] hover:text-[#EF4444] transition shrink-0"
                    title="Eliminar"
                    aria-label="Eliminar de la lista"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </aside>
      </section>

      {/* =====================================================================
          BLOQUE 3: Doctrina Operativa — Los 5 Factores de Sun Tzu
         ===================================================================== */}
      <section className="space-y-8">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
            Doctrina Operativa
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#E6E8EC] tracking-tight leading-[1.12]">
            Los 5 Factores de Sun Tzu
          </h2>
        </div>

        <div className="space-y-4">
          {SUN_TZU_FIVE_FACTORS.map((factor) => {
            const userNotes = state.doctrineUserNotes[factor.id] || [];
            const draft = noteDrafts[factor.id] || '';
            const isNoteInputOpen = openNoteFactor === factor.id;
            const factorSourceKey = `suntzu::${activeDateKey}::${factor.id}`;
            const isFactorDone = Boolean(completedKeys[factorSourceKey]);

            return (
              <article
                key={factor.id}
                className={`rounded-2xl border p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start transition ${
                  isFactorDone
                    ? 'bg-[#10B981]/[0.07] border-[#10B981]/50'
                    : 'bg-[#181B22] border-[#262A34]'
                }`}
              >
                {/* Roman Numeral + Title */}
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span
                    className={`text-3xl sm:text-4xl font-extrabold w-12 shrink-0 leading-none ${
                      isFactorDone ? 'text-[#10B981]' : 'text-[#E6E8EC]'
                    }`}
                  >
                    {factor.numberLabel}.
                  </span>
                  <div className="space-y-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#E6E8EC] leading-snug">
                        {factor.title}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mt-1">
                        {factor.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleDoctrineCheck(
                          factorSourceKey,
                          `Sun Tzu ${factor.numberLabel} · ${factor.title} aplicado`,
                          'sun_tzu'
                        )
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition ${
                        isFactorDone
                          ? 'bg-[#10B981] text-[#052E1F]'
                          : 'bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#10B981] hover:border-[#10B981]/45'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isFactorDone ? 'Aplicado hoy' : 'Marcar aplicado'}
                    </button>
                  </div>
                </div>

                {/* Body + Personal Notes */}
                <div className="md:col-span-8 space-y-5 max-w-2xl">
                  <p className="text-[15px] sm:text-base text-[#C9CED8] leading-[1.72]">
                    {factor.exactQuote}
                  </p>

                  {userNotes.length > 0 && (
                    <div className="space-y-2.5 pt-1">
                      {userNotes.map((note) => (
                        <div
                          key={note.id}
                          className="flex items-start justify-between gap-4 rounded-xl bg-[#14171E] border border-[#262A34] px-4 py-3 text-sm text-[#C9CED8]"
                        >
                          <p className="leading-relaxed">{note.text}</p>
                          <button
                            type="button"
                            onClick={() => onDeleteDoctrineNote(factor.id, note.id)}
                            className="p-1 text-[#6B7280] hover:text-[#EF4444] shrink-0 transition"
                            title="Eliminar nota"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {isNoteInputOpen ? (
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                      <input
                        type="text"
                        autoFocus
                        value={draft}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({
                            ...prev,
                            [factor.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSubmitNote(factor.id);
                          if (e.key === 'Escape') setOpenNoteFactor(null);
                        }}
                        placeholder={`Añadir nota personal en ${factor.title}...`}
                        className="flex-1 bg-[#12151B] border border-[#262A34] focus:border-[#10B981] rounded-xl px-4 py-2.5 text-sm text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none transition"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSubmitNote(factor.id)}
                          disabled={!draft.trim()}
                          className="px-4 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] disabled:opacity-35 transition"
                        >
                          Guardar
                        </button>
                        <button
                          type="button"
                          onClick={() => setOpenNoteFactor(null)}
                          className="px-3 py-2 text-xs font-medium text-[#9CA3AF] hover:text-[#E6E8EC] transition"
                        >
                          Cerrar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setOpenNoteFactor(factor.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9CA3AF] hover:text-[#E6E8EC] transition"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Añadir nota personal</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
