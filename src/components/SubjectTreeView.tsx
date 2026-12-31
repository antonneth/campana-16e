import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  FileText,
  Sigma,
  Edit3,
  Check,
  ExternalLink,
  Play,
  CheckCircle2,
} from 'lucide-react';
import {
  ActiveCombatFront,
  BookChapter,
  BookChapterStatus,
  CampaignState,
} from '../types/campaign';
import { MathText } from './MathText';
import { FormulaSheetContent, FormulaSheetModal } from './FormulaSheetModal';

interface SubjectTreeViewProps {
  state: CampaignState;
  initialSubjectId?: string;
  onSelectSubject?: (subjectId: string) => void;
  onDeployExercise: (
    subjectId: string,
    topicId: string,
    exerciseId: string,
    onlyKeyFilter?: boolean,
    isReviewMode?: boolean
  ) => void;
  onDeployReadingFront: (subjectId: string, frontMode: ActiveCombatFront) => void;
  onUpdateTopicChapterStatus: (
    subjectId: string,
    topicId: string | null,
    chapterId: string,
    nextStatus: BookChapterStatus
  ) => void;
  onUpdateTopicChapterNotes: (
    subjectId: string,
    topicId: string | null,
    chapterId: string,
    notes: string
  ) => void;
  onUpdateSubjectGeneralInfo: (subjectId: string, generalInfo: string) => void;
  onUpdateFormulas: (subjectId: string, nextFormulas: string[]) => void;
}

type TreeFilterMode = 'all' | 'key' | 'pending_review';

const NEXT_CHAPTER_STATUS: Record<BookChapterStatus, BookChapterStatus> = {
  pending: 'read',
  read: 'mastered',
  summarized: 'mastered',
  mastered: 'pending',
};

export const SubjectTreeView: React.FC<SubjectTreeViewProps> = ({
  state,
  initialSubjectId,
  onSelectSubject,
  onDeployExercise,
  onDeployReadingFront,
  onUpdateTopicChapterStatus,
  onUpdateTopicChapterNotes,
  onUpdateSubjectGeneralInfo,
  onUpdateFormulas,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    initialSubjectId || 'termodinamica'
  );
  const [filterMode, setFilterMode] = useState<TreeFilterMode>('all');

  const [generalOpen, setGeneralOpen] = useState<boolean>(false);
  const [formulaOpen, setFormulaOpen] = useState<boolean>(false);
  const [formulaModalOpen, setFormulaModalOpen] = useState<boolean>(false);
  const [openTopicIds, setOpenTopicIds] = useState<Record<string, boolean>>({
    't01-funciones-g-a': true,
  });
  const [openChapterIds, setOpenChapterIds] = useState<Record<string, boolean>>({});
  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);

  const [editingGeneral, setEditingGeneral] = useState<boolean>(false);
  const [generalDraft, setGeneralDraft] = useState<string>('');

  useEffect(() => {
    if (
      initialSubjectId &&
      state.subjects.some((s) => s.subjectId === initialSubjectId)
    ) {
      setSelectedSubjectId(initialSubjectId);
    }
  }, [initialSubjectId, state.subjects]);

  const currentSubject =
    state.subjects.find((s) => s.subjectId === selectedSubjectId) ||
    state.subjects[0];

  useEffect(() => {
    if (!currentSubject) return;
    const firstTopicId = currentSubject.topics[0]?.id;
    if (firstTopicId) {
      setOpenTopicIds((prev) =>
        Object.keys(prev).some((k) =>
          currentSubject.topics.some((t) => t.id === k && prev[k])
        )
          ? prev
          : { ...prev, [firstTopicId]: true }
      );
    }
    setEditingGeneral(false);
  }, [currentSubject]);

  const subjectCounters = useMemo(() => {
    const map: Record<
      string,
      { total: number; done: number; pendingReview: number }
    > = {};
    for (const s of state.subjects) {
      let total = 0;
      let done = 0;
      let pendingReview = 0;

      if (s.studyMode === 'chill_reading') {
        const chs = s.bookChapters || [];
        total = chs.length;
        done = chs.filter(
          (c) =>
            c.status === 'mastered' ||
            c.status === 'read' ||
            c.status === 'summarized'
        ).length;
      } else {
        for (const t of s.topics) {
          for (const ex of t.exercises) {
            total++;
            const p = state.exerciseProgress[ex.id];
            if (p?.inPendingEnemies) pendingReview++;
            else if (p?.bestOutcome === 'solo' || p?.bestOutcome === 'hint') done++;
          }
        }
      }
      map[s.subjectId] = { total, done, pendingReview };
    }
    return map;
  }, [state.subjects, state.exerciseProgress]);

  if (!currentSubject) return null;

  const curStats = subjectCounters[currentSubject.subjectId] || {
    total: 0,
    done: 0,
    pendingReview: 0,
  };

  const toggleTopic = (topicId: string) => {
    setOpenTopicIds((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const toggleChapter = (chapterId: string) => {
    setOpenChapterIds((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const renderChapterNode = (ch: BookChapter, topicId: string | null) => {
    const isOpen = Boolean(openChapterIds[ch.id]);
    const isEditing = editingChapterId === ch.id;
    const isCompleted =
      ch.status === 'mastered' || ch.status === 'read' || ch.status === 'summarized';

    return (
      <div
        key={ch.id}
        className={`rounded-xl border transition ${
          isCompleted
            ? 'bg-[#10B981]/[0.07] border-[#10B981]/40'
            : 'bg-[#14171E] border-[#262A34] hover:border-[#363C4A]'
        }`}
      >
        <div className="flex items-center justify-between gap-3 py-3 px-4 min-w-0">
          <button
            onClick={() => toggleChapter(ch.id)}
            className="flex items-center gap-3 text-left flex-1 min-w-0"
          >
            {isOpen ? (
              <ChevronDown className="w-4 h-4 text-[#9CA3AF] shrink-0" />
            ) : (
              <ChevronRight className="w-4 h-4 text-[#9CA3AF] shrink-0" />
            )}
            <FileText
              className={`w-4 h-4 shrink-0 ${
                isCompleted ? 'text-[#10B981]' : 'text-[#9CA3AF]'
              }`}
            />
            <span
              className={`text-sm font-semibold truncate ${
                isCompleted ? 'text-[#E6E8EC]' : 'text-[#C9CED8]'
              }`}
            >
              <MathText text={ch.title} inline />
            </span>
          </button>

          <button
            onClick={() =>
              onUpdateTopicChapterStatus(
                currentSubject.subjectId,
                topicId,
                ch.id,
                NEXT_CHAPTER_STATUS[ch.status]
              )
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition shrink-0 ${
              ch.status === 'mastered'
                ? 'bg-[#10B981] text-[#052E1F]'
                : isCompleted
                ? 'bg-[#10B981]/20 border border-[#10B981]/50 text-[#10B981]'
                : 'bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#10B981] hover:border-[#10B981]/45'
            }`}
            title="Cambiar estado (Pendiente → Leído → Dominado)"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {ch.status === 'mastered'
                ? 'Dominado'
                : isCompleted
                ? 'Leído'
                : 'Pendiente'}
            </span>
          </button>
        </div>

        {isOpen && (
          <div className="px-5 pb-5 pt-2 border-t border-[#262A34]/70 space-y-3">
            {isEditing ? (
              <div className="space-y-3 pt-2">
                <textarea
                  rows={8}
                  value={ch.notes}
                  onChange={(e) =>
                    onUpdateTopicChapterNotes(
                      currentSubject.subjectId,
                      topicId,
                      ch.id,
                      e.target.value
                    )
                  }
                  className="w-full p-4 rounded-xl bg-[#12151B] border border-[#262A34] text-sm text-[#E6E8EC] focus:outline-none focus:border-[#10B981] leading-[1.7]"
                />
                <button
                  onClick={() => setEditingChapterId(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold"
                >
                  <Check className="w-3.5 h-3.5" />
                  Guardar apuntes
                </button>
              </div>
            ) : (
              <div className="space-y-3 pt-2">
                <div className="text-sm text-[#C9CED8] leading-[1.7] max-w-3xl">
                  <MathText text={ch.notes || '*Sin notas.*'} />
                </div>
                <button
                  onClick={() => setEditingChapterId(ch.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9CA3AF] hover:text-[#E6E8EC] transition"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Editar apuntes
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const hasFormulas =
    (currentSubject.formulaSections && currentSubject.formulaSections.length > 0) ||
    (currentSubject.formulaSheet && currentSubject.formulaSheet.length > 0);

  return (
    <div className="font-sans text-[#E6E8EC] grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start animate-slide-up min-w-0">
      {/* Left Subject Rail Card */}
      <aside className="md:col-span-3 rounded-2xl bg-[#181B22] border border-[#262A34] p-4 space-y-3 min-w-0 md:sticky md:top-24">
        <div className="px-2.5 pt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
          Asignaturas
        </div>
        <div className="flex md:flex-col gap-2 overflow-x-auto pb-1 md:pb-0">
          {state.subjects.map((subj) => {
            const isSelected = subj.subjectId === currentSubject.subjectId;
            const st = subjectCounters[subj.subjectId] || {
              total: 0,
              done: 0,
              pendingReview: 0,
            };
            const isSubjectFullyDone = st.total > 0 && st.done >= st.total;

            return (
              <button
                key={subj.subjectId}
                onClick={() => {
                  setSelectedSubjectId(subj.subjectId);
                  onSelectSubject?.(subj.subjectId);
                  setFilterMode('all');
                }}
                className={`w-full px-4 py-3 rounded-xl text-left transition flex items-center justify-between gap-2.5 shrink-0 md:shrink min-w-0 border ${
                  isSelected
                    ? 'bg-[#E6E8EC] text-[#0F1115] border-[#E6E8EC] font-bold'
                    : isSubjectFullyDone
                    ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/40 font-semibold'
                    : 'bg-[#14171E] text-[#C9CED8] font-medium border-transparent hover:bg-[#1F232D] hover:border-[#262A34]'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate text-xs sm:text-[13px] min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: subj.accentHex }}
                  />
                  <span className="truncate">{subj.subjectName}</span>
                </span>
                <span
                  className={`text-[11px] font-bold shrink-0 ${
                    isSelected
                      ? 'text-[#0F1115]/75'
                      : st.done > 0
                      ? 'text-[#10B981]'
                      : 'text-[#9CA3AF]'
                  }`}
                >
                  {st.done}/{st.total}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Main Editorial Tree Outline */}
      <section className="md:col-span-9 space-y-6 min-w-0">
        {/* Elevated Charcoal Subject Header */}
        <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-8 flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: currentSubject.accentHex }}
              />
              <span>{currentSubject.shortCode}</span>
              {currentSubject.firstExamDate && (
                <span>· 1ª Conv {currentSubject.firstExamDate}</span>
              )}
              {currentSubject.secondExamDate && (
                <span>· 2ª Conv {currentSubject.secondExamDate}</span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#E6E8EC] tracking-tight leading-tight">
              {currentSubject.subjectName}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <p className="text-sm text-[#9CA3AF]">
                <strong className="text-[#E6E8EC] font-bold">{curStats.done}</strong> de{' '}
                {curStats.total} completados
              </p>
              {curStats.done > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-xs font-bold text-[#10B981]">
                  <CheckCircle2 className="w-3 h-3" />
                  {Math.round((curStats.done / Math.max(1, curStats.total)) * 100)}%
                </span>
              )}
            </div>
          </div>

          {/* Capsule Filter Pills or Chill CTA */}
          {currentSubject.studyMode !== 'chill_reading' ? (
            <div className="inline-flex items-center gap-1 rounded-full bg-[#12151B] p-1.5 border border-[#262A34] text-xs shrink-0">
              <button
                onClick={() => setFilterMode('all')}
                className={`px-4 py-1.5 rounded-full font-bold transition ${
                  filterMode === 'all'
                    ? 'bg-[#E6E8EC] text-[#0F1115]'
                    : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setFilterMode('key')}
                className={`px-4 py-1.5 rounded-full font-bold transition ${
                  filterMode === 'key'
                    ? 'bg-[#E6E8EC] text-[#0F1115]'
                    : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                }`}
              >
                Clave
              </button>
              <button
                onClick={() => setFilterMode('pending_review')}
                className={`px-4 py-1.5 rounded-full font-bold transition ${
                  filterMode === 'pending_review'
                    ? 'bg-[#EF4444] text-[#E6E8EC]'
                    : 'text-[#9CA3AF] hover:text-[#E6E8EC]'
                }`}
              >
                Repasar ({curStats.pendingReview})
              </button>
            </div>
          ) : (
            <button
              onClick={() =>
                onDeployReadingFront(currentSubject.subjectId, 'chill_reading')
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] transition shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Modo Chill (2h)
            </button>
          )}
        </div>

        {/* SPACIOUS TREE SECTIONS */}
        <div className="space-y-4">
          {/* NODE 1: General information */}
          <div className="rounded-2xl bg-[#181B22] border border-[#262A34] px-6 py-4">
            <button
              onClick={() => setGeneralOpen((p) => !p)}
              className="w-full py-1 flex items-center justify-between text-left group"
            >
              <span className="flex items-center gap-3 text-sm font-bold text-[#E6E8EC]">
                {generalOpen ? (
                  <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
                )}
                <span>Información general</span>
              </span>
              <span className="text-xs font-semibold text-[#9CA3AF] group-hover:text-[#E6E8EC] transition">
                {generalOpen ? 'Ocultar' : 'Ver'}
              </span>
            </button>

            {generalOpen && (
              <div className="pl-7 pr-2 pb-2 pt-4 mt-3 border-t border-[#262A34] space-y-3 text-sm text-[#C9CED8] leading-[1.7]">
                {editingGeneral ? (
                  <div className="space-y-3">
                    <textarea
                      rows={4}
                      value={generalDraft}
                      onChange={(e) => setGeneralDraft(e.target.value)}
                      className="w-full p-3.5 rounded-xl bg-[#12151B] border border-[#262A34] text-sm text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                    />
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => {
                          onUpdateSubjectGeneralInfo(
                            currentSubject.subjectId,
                            generalDraft
                          );
                          setEditingGeneral(false);
                        }}
                        className="px-4 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={() => setEditingGeneral(false)}
                        className="px-3 py-2 text-xs font-semibold text-[#9CA3AF] hover:text-[#E6E8EC]"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <MathText text={currentSubject.generalInfo} />
                    </div>
                    <button
                      onClick={() => {
                        setGeneralDraft(currentSubject.generalInfo);
                        setEditingGeneral(true);
                      }}
                      className="p-2 rounded-full bg-[#1F232D] text-[#9CA3AF] hover:text-[#E6E8EC] shrink-0"
                      title="Editar información general"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* NODE 2: Exam Formula Sheet */}
          {hasFormulas && (
            <div className="rounded-2xl bg-[#181B22] border border-[#262A34] px-6 py-4">
              <div className="py-1 flex items-center justify-between gap-3">
                <button
                  onClick={() => setFormulaOpen((p) => !p)}
                  className="flex items-center gap-3 text-left flex-1 text-sm font-bold text-[#E6E8EC]"
                >
                  {formulaOpen ? (
                    <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
                  )}
                  <Sigma className="w-4 h-4 text-[#10B981]" />
                  <span>Formulario Oficial de Examen</span>
                </button>

                <button
                  onClick={() => setFormulaModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-bold text-[#E6E8EC] hover:border-[#363C4A] transition shrink-0"
                >
                  <span>Ventana</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              {formulaOpen && (
                <div className="pt-4 mt-3 border-t border-[#262A34]">
                  <FormulaSheetContent
                    subject={currentSubject}
                    onUpdateFormulas={onUpdateFormulas}
                  />
                </div>
              )}
            </div>
          )}

          {/* Root Subject BookChapters (Biology Chill Mode chapters) */}
          {currentSubject.bookChapters &&
            currentSubject.bookChapters.length > 0 && (
              <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 space-y-3">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9CA3AF] pb-1">
                  Temas y Capítulos ({currentSubject.bookChapters.length})
                </div>
                {currentSubject.bookChapters.map((ch) =>
                  renderChapterNode(ch, null)
                )}
              </div>
            )}

          {/* NODES 3..N: Numbered Syllabus Topics Cards */}
          {currentSubject.studyMode !== 'chill_reading' &&
            currentSubject.topics.map((topic) => {
              const isOpen = Boolean(openTopicIds[topic.id]);
              const topicChapters = topic.bookChapters || [];

              const visibleExercises = topic.exercises.filter((ex) => {
                if (filterMode === 'key') return Boolean(ex.isKeyExercise);
                if (filterMode === 'pending_review') {
                  return Boolean(
                    state.exerciseProgress[ex.id]?.inPendingEnemies
                  );
                }
                return true;
              });

              if (filterMode !== 'all' && visibleExercises.length === 0) {
                return null;
              }

              const solvedInTopic = topic.exercises.filter((ex) => {
                const p = state.exerciseProgress[ex.id];
                return p && (p.bestOutcome === 'solo' || p.bestOutcome === 'hint');
              }).length;

              const isTopicCompleted =
                topic.exercises.length > 0 &&
                solvedInTopic >= topic.exercises.length;

              return (
                <div
                  key={topic.id}
                  className={`rounded-2xl border transition min-w-0 ${
                    isTopicCompleted
                      ? 'bg-[#10B981]/[0.06] border-[#10B981]/45'
                      : 'bg-[#181B22] border-[#262A34]'
                  }`}
                >
                  <button
                    onClick={() => toggleTopic(topic.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left group min-w-0"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                      )}
                      <span className="text-base font-bold text-[#E6E8EC] group-hover:text-[#10B981] transition truncate">
                        {topic.title}
                      </span>
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                        isTopicCompleted
                          ? 'bg-[#10B981] text-[#052E1F]'
                          : solvedInTopic > 0
                          ? 'bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981]'
                          : 'bg-[#1F232D] text-[#9CA3AF]'
                      }`}
                    >
                      {solvedInTopic}/{topic.exercises.length}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-4 border-t border-[#262A34] space-y-6 min-w-0">
                      <p className="text-sm text-[#9CA3AF] leading-[1.7] max-w-3xl">
                        <MathText text={topic.briefing.whatIs} inline />
                      </p>

                      {/* Sub-branch A: Teoría y Apuntes */}
                      {topicChapters.length > 0 && (
                        <div className="space-y-2.5">
                          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                            Apuntes
                          </div>
                          {topicChapters.map((ch) =>
                            renderChapterNode(ch, topic.id)
                          )}
                        </div>
                      )}

                      {/* Sub-branch B: Problemas */}
                      {visibleExercises.length > 0 && (
                        <div className="space-y-2.5">
                          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                            Problemas ({visibleExercises.length})
                          </div>

                          <div className="space-y-2">
                            {visibleExercises.map((ex, idx) => {
                              const prog = state.exerciseProgress[ex.id];
                              const isPending = prog?.inPendingEnemies;
                              const best = prog?.bestOutcome;
                              const isSolved = best === 'solo' || best === 'hint';

                              return (
                                <button
                                  key={ex.id}
                                  onClick={() =>
                                    onDeployExercise(
                                      currentSubject.subjectId,
                                      topic.id,
                                      ex.id,
                                      filterMode === 'key',
                                      filterMode === 'pending_review'
                                    )
                                  }
                                  className={`w-full py-3.5 px-4 rounded-xl border text-left transition flex items-center justify-between gap-4 group min-w-0 ${
                                    isPending
                                      ? 'bg-[#EF4444]/[0.07] border-[#EF4444]/40 hover:border-[#EF4444]'
                                      : isSolved
                                      ? 'bg-[#10B981]/[0.08] border-[#10B981]/40 hover:border-[#10B981]'
                                      : 'bg-[#14171E] border-[#262A34] hover:bg-[#1F232D] hover:border-[#363C4A]'
                                  }`}
                                >
                                  <div className="flex items-center gap-3.5 min-w-0">
                                    {isSolved ? (
                                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                                    ) : (
                                      <span
                                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                          isPending
                                            ? 'bg-[#EF4444]'
                                            : 'border border-[#6B7280] bg-transparent'
                                        }`}
                                      />
                                    )}
                                    <span className="text-xs font-bold text-[#9CA3AF] tabular-nums shrink-0">
                                      {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <span
                                      className={`text-sm font-medium truncate ${
                                        isSolved
                                          ? 'text-[#E6E8EC]'
                                          : 'text-[#C9CED8] group-hover:text-[#E6E8EC]'
                                      }`}
                                    >
                                      <MathText text={ex.title} inline />
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-3 shrink-0 text-xs font-bold">
                                    {isSolved && (
                                      <span className="px-2.5 py-0.5 rounded-full bg-[#10B981]/20 text-[#10B981] text-[10px]">
                                        Completado
                                      </span>
                                    )}
                                    {ex.isKeyExercise && (
                                      <span className="px-2.5 py-0.5 rounded-full bg-[#1F232D] border border-[#363C4A] text-[10px] text-[#E6E8EC]">
                                        Clave
                                      </span>
                                    )}
                                    <span className="text-[#9CA3AF] group-hover:text-[#E6E8EC]">
                                      {ex.timeLimitMinutes}m
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </section>

      <FormulaSheetModal
        isOpen={formulaModalOpen}
        subject={currentSubject}
        onClose={() => setFormulaModalOpen(false)}
        onUpdateFormulas={onUpdateFormulas}
      />
    </div>
  );
};
