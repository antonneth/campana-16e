import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Play,
  Plus,
  Trash2,
  BookOpen,
  FileText,
} from 'lucide-react';
import {
  ChessBriefing,
  ChessJournalEntry,
  ChessMilestoneStatus,
  ChessPillarId,
  ChessWorldState,
} from '../../types/chess';

interface ChessPillarsViewProps {
  chessState: ChessWorldState;
  activeDateKey: string;
  initialPillarId?: ChessPillarId;
  onUpdatePillarNotes: (pillarId: ChessPillarId, notes: string) => void;
  onCycleMilestoneStatus: (pillarId: ChessPillarId, milestoneId: string) => void;
  onAddMilestone: (pillarId: ChessPillarId, title: string, topicId?: string) => void;
  onDeleteMilestone: (pillarId: ChessPillarId, milestoneId: string) => void;
  onAddJournalEntry: (
    pillarId: ChessPillarId,
    entry: Omit<ChessJournalEntry, 'id' | 'timestamp'>
  ) => void;
  onDeleteJournalEntry: (pillarId: ChessPillarId, entryId: string) => void;
  onTrainPillarNow: (
    pillarId: ChessPillarId,
    minutes?: number,
    note?: string
  ) => void;
}

const STATUS_LABEL: Record<ChessMilestoneStatus, string> = {
  pending: 'Pendiente',
  in_progress: 'En curso',
  mastered: 'Dominado',
};

const BriefingGrid: React.FC<{ briefing: ChessBriefing }> = ({ briefing }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 p-4 rounded-2xl bg-[#F8F9FB] border border-[#E2E5EC]">
    <div className="p-3.5 rounded-xl bg-white border border-[#E2E5EC] space-y-1">
      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280]">
        1. Qué es
      </div>
      <p className="text-xs text-[#1F2937] leading-relaxed">{briefing.whatIs}</p>
    </div>
    <div className="p-3.5 rounded-xl bg-white border border-[#E2E5EC] space-y-1">
      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280]">
        2. Qué significa en el tablero
      </div>
      <p className="text-xs text-[#1F2937] leading-relaxed">{briefing.meaning}</p>
    </div>
    <div className="p-3.5 rounded-xl bg-white border border-[#E2E5EC] space-y-1">
      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280]">
        3. Para qué se usa
      </div>
      <p className="text-xs text-[#1F2937] leading-relaxed">{briefing.usedFor}</p>
    </div>
    <div className="p-3.5 rounded-xl bg-white border border-[#E2E5EC] space-y-1">
      <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280]">
        4. Reglas y patrones clave
      </div>
      <ul className="space-y-1 text-xs text-[#1F2937]">
        {briefing.examples.map((ex, i) => (
          <li key={i}>• {ex}</li>
        ))}
      </ul>
    </div>
  </div>
);

export const ChessPillarsView: React.FC<ChessPillarsViewProps> = ({
  chessState,
  activeDateKey,
  initialPillarId,
  onUpdatePillarNotes,
  onCycleMilestoneStatus,
  onAddMilestone,
  onDeleteMilestone,
  onAddJournalEntry,
  onDeleteJournalEntry,
  onTrainPillarNow,
}) => {
  const [selectedId, setSelectedId] = useState<ChessPillarId>(
    initialPillarId || 'tactica'
  );
  const [openBriefing, setOpenBriefing] = useState<boolean>(false);
  const [openTopicIds, setOpenTopicIds] = useState<Record<string, boolean>>({});
  const [openTopicBriefing, setOpenTopicBriefing] = useState<
    Record<string, boolean>
  >({});

  const [milestoneDraft, setMilestoneDraft] = useState('');
  const [entryTitle, setEntryTitle] = useState('');
  const [entryTag, setEntryTag] = useState('');
  const [entryContent, setEntryContent] = useState('');

  useEffect(() => {
    if (initialPillarId) setSelectedId(initialPillarId);
  }, [initialPillarId]);

  const activePillar =
    chessState.pillars.find((p) => p.id === selectedId) || chessState.pillars[0];

  useEffect(() => {
    const firstId = activePillar.topics[0]?.id;
    if (firstId) {
      setOpenTopicIds((prev) =>
        Object.keys(prev).some((k) =>
          activePillar.topics.some((t) => t.id === k && prev[k])
        )
          ? prev
          : { ...prev, [firstId]: true }
      );
    }
  }, [activePillar]);

  const allTopicItems = activePillar.topics.flatMap((t) => t.items);
  const itemsForStats =
    allTopicItems.length > 0 ? allTopicItems : activePillar.milestones;
  const masteredCount = itemsForStats.filter(
    (m) => m.status === 'mastered'
  ).length;

  const handleAddItem = (topicId?: string) => {
    const clean = milestoneDraft.trim();
    if (!clean) return;
    onAddMilestone(activePillar.id, clean, topicId);
    setMilestoneDraft('');
  };

  const handleAddEntry = () => {
    const title = entryTitle.trim();
    const content = entryContent.trim();
    if (!title && !content) return;
    onAddJournalEntry(activePillar.id, {
      dateKey: activeDateKey,
      title: title || `Análisis · ${activeDateKey}`,
      tag: entryTag.trim() || undefined,
      content: content || title,
    });
    setEntryTitle('');
    setEntryTag('');
    setEntryContent('');
  };

  return (
    <div className="font-sans text-[#0F1115] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-slide-up">
      {/* LEFT SIDEBAR: 6 Chess Pillars (Mirror of Study SubjectTreeView sidebar) */}
      <aside className="lg:col-span-3 rounded-2xl bg-white border border-[#E2E5EC] p-4 space-y-2 shadow-sm">
        <div className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
          Asignaturas · Ajedrez
        </div>
        {chessState.pillars.map((p) => {
          const isSelected = p.id === activePillar.id;
          const tItems = p.topics.flatMap((t) => t.items);
          const list = tItems.length > 0 ? tItems : p.milestones;
          const done = list.filter((m) => m.status === 'mastered').length;

          return (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className={`w-full px-3.5 py-3 rounded-xl border text-left transition flex items-center justify-between gap-2.5 ${
                isSelected
                  ? 'bg-[#0F1115] text-white border-[#0F1115]'
                  : 'bg-[#F8F9FB] text-[#1F2937] border-[#E2E5EC] hover:border-[#C5CAD6]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: p.accentHex }}
                />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">
                    {p.shortCode} · {p.name}
                  </div>
                  <div
                    className={`text-[10px] truncate ${
                      isSelected ? 'text-white/70' : 'text-[#6B7280]'
                    }`}
                  >
                    {p.sessionsCompleted} ses · {(p.totalMinutes / 60).toFixed(1)}h
                  </div>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums shrink-0 ${
                  done === list.length && list.length > 0
                    ? 'bg-[#10B981] text-[#052E1F]'
                    : isSelected
                    ? 'bg-white/15 text-white'
                    : 'bg-white border border-[#E2E5EC] text-[#4B5563]'
                }`}
              >
                {done}/{list.length}
              </span>
            </button>
          );
        })}
      </aside>

      {/* RIGHT CONTENT: Tree of Topics + Briefing + Objectives + Notes & Reflections Journal */}
      <div className="lg:col-span-9 space-y-6 min-w-0">
        {/* Pillar Header Card */}
        <section className="rounded-2xl bg-white border border-[#E2E5EC] p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6B7280]">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: activePillar.accentHex }}
                />
                <span>{activePillar.priorityLabel}</span>
                <span>·</span>
                <span>
                  {masteredCount}/{itemsForStats.length} dominados
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F1115] tracking-tight">
                {activePillar.glyph} {activePillar.name}
              </h1>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                {activePillar.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => setOpenBriefing((p) => !p)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold border transition ${
                  openBriefing
                    ? 'bg-[#0F1115] text-white border-[#0F1115]'
                    : 'bg-[#F6F7F9] text-[#0F1115] border-[#E2E5EC] hover:border-[#C5CAD6]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Briefing Táctico
              </button>
              <button
                onClick={() =>
                  onTrainPillarNow(
                    activePillar.id,
                    60,
                    `Sesión de 1h · ${activePillar.name}`
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F1115] text-white text-xs font-bold hover:bg-[#232730] transition"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Iniciar Focus (1h)
              </button>
            </div>
          </div>

          {openBriefing && <BriefingGrid briefing={activePillar.briefing} />}
        </section>

        {/* Topics Tree */}
        <section className="space-y-4">
          {activePillar.topics.map((topic) => {
            const isOpen = Boolean(openTopicIds[topic.id]);
            const showTopicBrief = Boolean(openTopicBriefing[topic.id]);
            const tDone = topic.items.filter((i) => i.status === 'mastered').length;

            return (
              <div
                key={topic.id}
                className="rounded-2xl bg-white border border-[#E2E5EC] overflow-hidden shadow-sm"
              >
                <div className="px-5 py-4 flex items-center justify-between gap-3 bg-[#FAFBFD] border-b border-[#ECEEF2]">
                  <button
                    onClick={() =>
                      setOpenTopicIds((p) => ({ ...p, [topic.id]: !p[topic.id] }))
                    }
                    className="flex items-center gap-2.5 text-left flex-1 min-w-0"
                  >
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#6B7280] shrink-0" />
                    )}
                    <span className="text-sm sm:text-base font-extrabold text-[#0F1115] truncate">
                      {topic.title}
                    </span>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() =>
                        setOpenTopicBriefing((p) => ({
                          ...p,
                          [topic.id]: !p[topic.id],
                        }))
                      }
                      className="px-3 py-1 rounded-full bg-white border border-[#E2E5EC] text-[11px] font-semibold text-[#4B5563] hover:text-[#0F1115]"
                    >
                      Briefing
                    </button>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        tDone === topic.items.length && topic.items.length > 0
                          ? 'bg-[#10B981] text-[#052E1F]'
                          : 'bg-[#EEF0F4] text-[#4B5563]'
                      }`}
                    >
                      {tDone}/{topic.items.length}
                    </span>
                  </div>
                </div>

                {showTopicBrief && (
                  <div className="p-4 border-b border-[#ECEEF2]">
                    <BriefingGrid briefing={topic.briefing} />
                  </div>
                )}

                {isOpen && (
                  <div className="p-4 sm:p-5 space-y-2.5">
                    {topic.items.map((item) => {
                      const isMastered = item.status === 'mastered';
                      const isInProg = item.status === 'in_progress';
                      return (
                        <div
                          key={item.id}
                          className={`flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border transition ${
                            isMastered
                              ? 'bg-[#10B981]/[0.09] border-[#10B981]/50'
                              : isInProg
                              ? 'bg-[#FEF3C7]/45 border-[#F59E0B]/40'
                              : 'bg-[#F8F9FB] border-[#E2E5EC] hover:border-[#C5CAD6]'
                          }`}
                        >
                          <button
                            onClick={() =>
                              onCycleMilestoneStatus(activePillar.id, item.id)
                            }
                            className="flex items-center gap-3 text-left flex-1 min-w-0"
                          >
                            {isMastered ? (
                              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                            ) : isInProg ? (
                              <Clock className="w-4 h-4 text-[#D97706] shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                            )}
                            <div className="min-w-0">
                              <div
                                className={`text-xs sm:text-sm font-semibold ${
                                  isMastered ? 'text-[#059669]' : 'text-[#0F1115]'
                                }`}
                              >
                                {item.title}
                              </div>
                              <div className="text-[11px] text-[#6B7280]">
                                {STATUS_LABEL[item.status]}
                                {item.minutesTarget
                                  ? ` · Bloque sugerido ${item.minutesTarget}m`
                                  : ''}
                              </div>
                            </div>
                          </button>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() =>
                                onTrainPillarNow(
                                  activePillar.id,
                                  item.minutesTarget || 25,
                                  item.title
                                )
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0F1115] text-white text-[11px] font-bold hover:bg-[#232730] transition"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              Entrenar
                            </button>
                            <button
                              onClick={() =>
                                onDeleteMilestone(activePillar.id, item.id)
                              }
                              className="p-1.5 text-[#9CA3AF] hover:text-[#EF4444]"
                              title="Eliminar"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="text"
                        value={milestoneDraft}
                        onChange={(e) => setMilestoneDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddItem(topic.id);
                        }}
                        placeholder="Añadir ejercicio u objetivo a este bloque..."
                        className="flex-1 px-3.5 py-2 rounded-full bg-[#F6F7F9] border border-[#E2E5EC] text-xs text-[#0F1115] focus:outline-none focus:border-[#0F1115]"
                      />
                      <button
                        onClick={() => handleAddItem(topic.id)}
                        className="p-2 rounded-full bg-[#0F1115] text-white hover:bg-[#232730]"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Persistent Notes + Game Reflections Journal */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-5 rounded-2xl bg-white border border-[#E2E5EC] p-6 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#0F1115] inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Apuntes · {activePillar.name}
              </h3>
              <span className="text-[10px] font-bold text-[#059669]">
                Autoguardado
              </span>
            </div>
            <textarea
              rows={9}
              value={activePillar.notes}
              onChange={(e) => onUpdatePillarNotes(activePillar.id, e.target.value)}
              placeholder={`Apuntes, patrones y recursos propios de ${activePillar.name}...`}
              className="w-full px-4 py-3 rounded-xl bg-[#F8F9FB] border border-[#E2E5EC] text-xs sm:text-sm text-[#0F1115] leading-relaxed focus:outline-none focus:border-[#0F1115] resize-y"
            />
          </div>

          <div className="xl:col-span-7 rounded-2xl bg-white border border-[#E2E5EC] p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#0F1115]">
                Bitácora de partidas y conclusiones («Ahora conozco este recurso»)
              </h3>
              <span className="text-xs text-[#6B7280] tabular-nums">
                {activePillar.entries.length}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#F8F9FB] border border-[#E2E5EC] space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={entryTitle}
                  onChange={(e) => setEntryTitle(e.target.value)}
                  placeholder="Partida / Posición (ej. vs Maia 1500)"
                  className="sm:col-span-2 px-3 py-2 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115]"
                />
                <input
                  type="text"
                  value={entryTag}
                  onChange={(e) => setEntryTag(e.target.value)}
                  placeholder="Regla / Tag (ej. Regla 10)"
                  className="px-3 py-2 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115]"
                />
              </div>
              <textarea
                rows={3}
                value={entryContent}
                onChange={(e) => setEntryContent(e.target.value)}
                placeholder="Decisión crítica, qué idea del rival pasé por alto y qué recurso concreto me llevo..."
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#E2E5EC] text-xs text-[#0F1115] resize-none"
              />
              <div className="flex justify-end">
                <button
                  onClick={handleAddEntry}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F1115] text-white text-xs font-bold hover:bg-[#232730]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Registrar conclusión
                </button>
              </div>
            </div>

            {activePillar.entries.length > 0 && (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {activePillar.entries.map((entry) => (
                  <article
                    key={entry.id}
                    className="p-4 rounded-xl bg-[#F8F9FB] border border-[#E2E5EC] space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-[#0F1115]">
                          {entry.title}
                        </h4>
                        {entry.tag && (
                          <span className="px-2 py-0.5 rounded-full bg-[#0F1115] text-white text-[10px] font-bold">
                            {entry.tag}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] text-[#6B7280]">
                          {entry.dateKey}
                        </span>
                        <button
                          onClick={() =>
                            onDeleteJournalEntry(activePillar.id, entry.id)
                          }
                          className="text-[#9CA3AF] hover:text-[#EF4444]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[#374151] leading-relaxed whitespace-pre-wrap">
                      {entry.content}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
