import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from 'lucide-react';
import { TacticalBriefing } from '../types/campaign';
import { MathText } from './MathText';

interface TacticalBriefingCardsProps {
  topicTitle: string;
  briefing: TacticalBriefing;
  isMandatory?: boolean;
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
  defaultOpen?: boolean;
}

export const TacticalBriefingCards: React.FC<TacticalBriefingCardsProps> = ({
  topicTitle,
  briefing,
  isMandatory = false,
  isCompleted = false,
  onMarkCompleted,
  defaultOpen = true,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={`font-sans rounded-2xl border overflow-hidden min-w-0 transition ${
        isCompleted
          ? 'bg-[#181B22] border-[#10B981]/50'
          : 'bg-[#181B22] border-[#262A34]'
      }`}
    >
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
        className="w-full flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#1F232D]/70 hover:bg-[#1F232D] transition cursor-pointer select-none border-b border-[#262A34]"
      >
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
            Briefing
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-[#E6E8EC] truncate">
            {topicTitle}
          </h3>
          {isMandatory && !isCompleted && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F59E0B]/15 border border-[#F59E0B]/45 text-[#F59E0B]">
              Obligatorio
            </span>
          )}
          {isCompleted && (
            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-bold bg-[#10B981] text-[#052E1F]">
              <CheckCircle2 className="w-3 h-3" />
              Asimilado
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-bold text-[#9CA3AF]">
          <span>{isOpen ? 'Ocultar' : 'Abrir'}</span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </div>
      </div>

      {isOpen && (
        <div className="p-6 sm:p-7 space-y-6 bg-[#181B22]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[#14171E] border border-[#262A34] space-y-2 min-w-0">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                01 · Qué es
              </div>
              <div className="text-sm text-[#C9CED8] leading-[1.7]">
                <MathText text={briefing.whatIs} />
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#14171E] border border-[#262A34] space-y-2 min-w-0">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                02 · En la práctica
              </div>
              <div className="text-sm text-[#C9CED8] leading-[1.7]">
                <MathText text={briefing.meaning} />
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#14171E] border border-[#262A34] space-y-2 min-w-0">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                03 · Para qué se usa
              </div>
              <div className="text-sm text-[#C9CED8] leading-[1.7]">
                <MathText text={briefing.usedFor} />
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#14171E] border border-[#262A34] space-y-2.5 min-w-0">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">
                04 · Fórmulas clave
              </div>
              <ul className="space-y-2 text-sm text-[#E6E8EC]">
                {briefing.examples.map((ex, idx) => (
                  <li
                    key={idx}
                    className="py-1.5 border-b border-[#262A34] last:border-b-0 overflow-x-auto"
                  >
                    <MathText text={ex} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {briefing.keyReactions && briefing.keyReactions.length > 0 && (
            <div className="pt-4 border-t border-[#262A34] space-y-3">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
                Reacciones Clave
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {briefing.keyReactions.map((rxn, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-[#14171E] border border-[#262A34] text-xs sm:text-sm text-[#C9CED8]"
                  >
                    <MathText text={rxn} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {onMarkCompleted && !isCompleted && (
            <div className="flex justify-end pt-2">
              <button
                onClick={onMarkCompleted}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#10B981] text-[#052E1F] font-bold text-xs tracking-wide hover:bg-[#34D399] transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                Briefing asimilado · Ir a ejercicios
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
