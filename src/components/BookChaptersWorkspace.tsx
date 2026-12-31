import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Edit3,
  Eye,
  Plus,
  Sparkles,
  FileText,
} from 'lucide-react';
import { BookChapter, BookChapterStatus, SubjectConfig } from '../types/campaign';
import { MathText } from './MathText';

interface BookChaptersWorkspaceProps {
  subject: SubjectConfig;
  selectedChapterId?: string;
  isChillMode?: boolean;
  onUpdateChapterStatus: (
    subjectId: string,
    chapterId: string,
    status: BookChapterStatus
  ) => { xpEarned: number };
  onUpdateChapterNotes: (
    subjectId: string,
    chapterId: string,
    notes: string
  ) => void;
  onAddChapter: (subjectId: string, title: string) => void;
}

const STATUS_META: Record<
  BookChapterStatus,
  { label: string; xpLabel: string; badgeClass: string }
> = {
  pending: {
    label: 'Pendiente',
    xpLabel: '0 XP',
    badgeClass: 'bg-[#1F232D] text-[#9CA3AF] border-[#262A34]',
  },
  read: {
    label: 'Leído',
    xpLabel: '+10 XP',
    badgeClass: 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/45',
  },
  summarized: {
    label: 'Resumido',
    xpLabel: '+20 XP',
    badgeClass: 'bg-[#10B981]/25 text-[#10B981] border-[#10B981]/60',
  },
  mastered: {
    label: 'Dominado',
    xpLabel: '+30 XP',
    badgeClass: 'bg-[#10B981] text-[#052E1F] border-[#10B981]',
  },
};

export const BookChaptersWorkspace: React.FC<BookChaptersWorkspaceProps> = ({
  subject,
  selectedChapterId,
  isChillMode = false,
  onUpdateChapterStatus,
  onUpdateChapterNotes,
  onAddChapter,
}) => {
  const chapters = [
    ...(subject.bookChapters || []),
    ...subject.topics.flatMap((t) => t.bookChapters || []),
  ];
  const [activeId, setActiveId] = useState<string>(
    selectedChapterId || chapters[0]?.id || ''
  );
  const [editMode, setEditMode] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    if (selectedChapterId && chapters.some((c) => c.id === selectedChapterId)) {
      setActiveId(selectedChapterId);
    } else if (!chapters.some((c) => c.id === activeId)) {
      setActiveId(chapters[0]?.id || '');
    }
  }, [selectedChapterId, chapters, activeId]);

  const activeChapter: BookChapter | undefined =
    chapters.find((c) => c.id === activeId) || chapters[0];

  const handleStatusClick = (chapterId: string, nextStatus: BookChapterStatus) => {
    const res = onUpdateChapterStatus(subject.subjectId, chapterId, nextStatus);
    if (res.xpEarned > 0) {
      setToastText(
        `+${res.xpEarned} XP · ${STATUS_META[nextStatus].label} (sincronizado en Calendario)`
      );
      setTimeout(() => setToastText(null), 2400);
    }
  };

  const handleAddNew = () => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddChapter(subject.subjectId, trimmed);
    setNewTitle('');
  };

  const completedCount = chapters.filter(
    (c) =>
      c.status === 'mastered' || c.status === 'summarized' || c.status === 'read'
  ).length;

  return (
    <div className="rounded-2xl border border-[#262A34] bg-[#181B22] p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262A34] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#10B981]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">
              {isChillMode
                ? 'Modo Chill Sereno · Lectura Comprensiva y Resúmenes'
                : 'Frente Teórico (Libro) · Capítulos y Apuntes LaTeX'}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#E6E8EC]">
            {subject.subjectName} — {completedCount}/{chapters.length} capítulos completados
          </h3>
        </div>

        {toastText && (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#10B981]/20 border border-[#10B981]/50 text-xs font-bold text-[#10B981] animate-slide-up">
            <Sparkles className="w-3.5 h-3.5" />
            {toastText}
          </div>
        )}
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Checklist Column */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {chapters.map((ch) => {
              const isSelected = ch.id === activeChapter?.id;
              const isDone = ch.status !== 'pending';
              const meta = STATUS_META[ch.status];
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveId(ch.id)}
                  className={`w-full p-4 rounded-xl border text-left transition space-y-2 ${
                    isSelected
                      ? 'bg-[#1F232D] border-[#10B981] ring-1 ring-[#10B981]/40'
                      : isDone
                      ? 'bg-[#10B981]/[0.07] border-[#10B981]/40 hover:border-[#10B981]'
                      : 'bg-[#14171E] border-[#262A34] hover:border-[#363C4A]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs sm:text-sm font-bold text-[#E6E8EC] leading-snug">
                      <MathText text={ch.title} inline />
                    </span>
                    <span
                      className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Add New Chapter Input */}
          <div className="flex gap-2.5 pt-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddNew();
              }}
              placeholder="Añadir tema o capítulo..."
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
            />
            <button
              onClick={handleAddNew}
              disabled={!newTitle.trim()}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] disabled:opacity-40"
            >
              <Plus className="w-3.5 h-3.5" />
              Añadir
            </button>
          </div>
        </div>

        {/* Summary & Progress Controls Column */}
        <div className="lg:col-span-7">
          {activeChapter ? (
            <div className="p-6 rounded-2xl bg-[#14171E] border border-[#262A34] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262A34] pb-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                    Cuaderno de Síntesis Activo
                  </span>
                  <h4 className="text-base sm:text-lg font-extrabold text-[#E6E8EC]">
                    <MathText text={activeChapter.title} inline />
                  </h4>
                </div>

                <button
                  onClick={() => setEditMode((p) => !p)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition ${
                    editMode
                      ? 'bg-[#E6E8EC] text-[#0F1115] border-[#E6E8EC]'
                      : 'bg-[#1F232D] border-[#262A34] text-[#C9CED8] hover:text-[#E6E8EC]'
                  }`}
                >
                  {editMode ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      Ver Renderizado
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-3.5 h-3.5" />
                      Editar Resumen
                    </>
                  )}
                </button>
              </div>

              {editMode ? (
                <div className="space-y-2.5">
                  <textarea
                    rows={11}
                    value={activeChapter.notes}
                    onChange={(e) =>
                      onUpdateChapterNotes(
                        subject.subjectId,
                        activeChapter.id,
                        e.target.value
                      )
                    }
                    placeholder="Escribe aquí tu resumen limpio con soporte Markdown y fórmulas LaTeX ($...$ o $$...$$)..."
                    className="w-full p-4 rounded-xl bg-[#12151B] border border-[#262A34] focus:border-[#10B981] text-sm text-[#E6E8EC] focus:outline-none leading-[1.7]"
                  />
                  <p className="text-xs text-[#9CA3AF]">
                    Autoguardado instantáneo en localStorage · Soporta Markdown y KaTeX.
                  </p>
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-[#181B22] border border-[#262A34] min-h-[200px] text-sm text-[#C9CED8] leading-[1.72]">
                  {activeChapter.notes.trim() ? (
                    <MathText text={activeChapter.notes} />
                  ) : (
                    <div className="text-xs text-[#9CA3AF] flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      <span>
                        Sin notas todavía. Pulsa «Editar Resumen» para redactar los puntos clave del capítulo.
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* 3 Progress Buttons */}
              <div className="pt-3 border-t border-[#262A34] space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                  Registrar Progreso (sincroniza en verde con el Calendario)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      {
                        st: 'read',
                        title: 'Leído',
                        xp: '+10 XP',
                        desc: 'Primera lectura comprensiva',
                      },
                      {
                        st: 'summarized',
                        title: 'Resumido',
                        xp: '+20 XP',
                        desc: 'Esquema propio destilado',
                      },
                      {
                        st: 'mastered',
                        title: 'Dominado',
                        xp: '+30 XP',
                        desc: 'Listo para examen oficial',
                      },
                    ] as const
                  ).map((btn) => {
                    const isCurrent = activeChapter.status === btn.st;
                    return (
                      <button
                        key={btn.st}
                        onClick={() => handleStatusClick(activeChapter.id, btn.st)}
                        className={`p-3.5 rounded-xl border text-left transition ${
                          isCurrent
                            ? 'bg-[#10B981] border-[#10B981] text-[#052E1F]'
                            : 'bg-[#181B22] border-[#262A34] text-[#E6E8EC] hover:border-[#10B981]/60 hover:bg-[#10B981]/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {btn.title}
                          </span>
                          <span className="text-[10px] font-bold">{btn.xp}</span>
                        </div>
                        <div
                          className={`text-[11px] mt-1 ${
                            isCurrent ? 'text-[#052E1F]/80 font-medium' : 'text-[#9CA3AF]'
                          }`}
                        >
                          {btn.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-[#14171E] border border-[#262A34] text-center text-xs text-[#9CA3AF]">
              Añade un capítulo o tema en la columna izquierda para comenzar tus resúmenes.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
