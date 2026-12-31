import React, { useState } from 'react';
import { X, Plus, Trash2, Edit3, Check } from 'lucide-react';
import { SubjectConfig } from '../types/campaign';
import { MathText } from './MathText';

interface FormulaSheetModalProps {
  isOpen: boolean;
  subject: SubjectConfig;
  onClose: () => void;
  onUpdateFormulas: (subjectId: string, nextFormulas: string[]) => void;
}

export const FormulaSheetContent: React.FC<{
  subject: SubjectConfig;
  onUpdateFormulas: (subjectId: string, nextFormulas: string[]) => void;
}> = ({ subject, onUpdateFormulas }) => {
  const [newFormula, setNewFormula] = useState('');
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState('');

  const sections = subject.formulaSections || [];
  const sectionedFormulasSet = new Set(sections.flatMap((s) => s.formulas));
  const extraFormulas = (subject.formulaSheet || []).filter(
    (f) => !sectionedFormulasSet.has(f)
  );

  const allFlat = subject.formulaSheet || [];

  const handleAdd = () => {
    const trimmed = newFormula.trim();
    if (!trimmed) return;
    onUpdateFormulas(subject.subjectId, [...allFlat, trimmed]);
    setNewFormula('');
  };

  const handleSaveExtraEdit = (originalFormula: string) => {
    const trimmed = editDraft.trim();
    if (!trimmed) return;
    onUpdateFormulas(
      subject.subjectId,
      allFlat.map((f) => (f === originalFormula ? trimmed : f))
    );
    setEditingIdx(null);
  };

  const handleDeleteExtra = (targetFormula: string) => {
    onUpdateFormulas(
      subject.subjectId,
      allFlat.filter((f) => f !== targetFormula)
    );
  };

  return (
    <div className="space-y-6">
      {sections.length > 0 && (
        <div className="space-y-5">
          {sections.map((sec) => (
            <div key={sec.id} className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#E6E8EC] border-b border-[#262A34] pb-1.5">
                {sec.title}
              </h4>
              <div className="space-y-2">
                {sec.formulas.map((f, i) => (
                  <div
                    key={`${sec.id}-${i}`}
                    className="py-2.5 px-3.5 rounded-xl bg-[#14171E] border border-[#262A34] text-sm text-[#E6E8EC] overflow-x-auto"
                  >
                    <MathText text={f} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {(sections.length === 0 || extraFormulas.length > 0) && (
        <div className="space-y-2.5">
          {sections.length > 0 && (
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#E6E8EC] border-b border-[#262A34] pb-1.5">
              Fórmulas adicionales
            </h4>
          )}
          {(sections.length === 0 ? allFlat : extraFormulas).map((formula, idx) => (
            <div
              key={idx}
              className="py-3 px-4 rounded-xl bg-[#14171E] border border-[#262A34] flex items-start justify-between gap-3"
            >
              {editingIdx === idx ? (
                <div className="w-full space-y-2.5">
                  <textarea
                    rows={2}
                    value={editDraft}
                    onChange={(e) => setEditDraft(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] focus:outline-none focus:border-[#10B981]"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setEditingIdx(null)}
                      className="text-xs font-semibold text-[#9CA3AF] hover:text-[#E6E8EC]"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={() => handleSaveExtraEdit(formula)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold text-xs"
                    >
                      <Check className="w-3 h-3" />
                      Guardar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="text-sm overflow-x-auto flex-1 text-[#E6E8EC]">
                    <MathText text={formula} />
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        setEditingIdx(idx);
                        setEditDraft(formula);
                      }}
                      className="p-1.5 text-[#9CA3AF] hover:text-[#E6E8EC]"
                      title="Editar"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteExtra(formula)}
                      className="p-1.5 text-[#9CA3AF] hover:text-[#EF4444]"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2.5 pt-3 border-t border-[#262A34]">
        <input
          type="text"
          value={newFormula}
          onChange={(e) => setNewFormula(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAdd();
          }}
          placeholder="Añadir fórmula en LaTeX, ej. $\Delta G = \Delta H - T\Delta S$"
          className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-[#12151B] border border-[#262A34] text-xs text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
        />
        <button
          onClick={handleAdd}
          disabled={!newFormula.trim()}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] disabled:opacity-35 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Añadir
        </button>
      </div>
    </div>
  );
};

export const FormulaSheetModal: React.FC<FormulaSheetModalProps> = ({
  isOpen,
  subject,
  onClose,
  onUpdateFormulas,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0A0C10]/85">
      <div className="w-full max-w-3xl bg-[#181B22] border border-[#262A34] rounded-2xl overflow-hidden flex flex-col max-h-[86vh] shadow-2xl">
        <div className="px-6 py-4 border-b border-[#262A34] bg-[#1F232D] flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-base font-extrabold text-[#E6E8EC]">
              Formulario Oficial · {subject.subjectName}
            </h2>
            <p className="text-xs text-[#9CA3AF]">
              Referencia rápida de examen (KaTeX)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#181B22] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto flex-1">
          <FormulaSheetContent
            subject={subject}
            onUpdateFormulas={onUpdateFormulas}
          />
        </div>
      </div>
    </div>
  );
};
