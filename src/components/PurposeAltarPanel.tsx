import React from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { PurposeAltarConfig } from '../types/campaign';

interface PurposeAltarPanelProps {
  altar: PurposeAltarConfig;
  compactCollapsible?: boolean;
  onUpdateAltar: (next: PurposeAltarConfig) => void;
  onOpenDoctrine?: () => void;
}

/**
 * Elevated charcoal card for Propósito y Horizonte inside the Today view.
 */
export const PurposeAltarPanel: React.FC<PurposeAltarPanelProps> = ({
  altar,
  compactCollapsible = true,
  onUpdateAltar,
  onOpenDoctrine,
}) => {
  const isCollapsed = compactCollapsible && altar.collapsedInToday;

  const toggleCollapsed = () => {
    onUpdateAltar({ ...altar, collapsedInToday: !altar.collapsedInToday });
  };

  return (
    <section className="rounded-2xl bg-[#181B22] border border-[#262A34] p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9CA3AF]">
            Propósito y Horizonte · Media 9–10
          </div>
          <p className="text-sm sm:text-base font-bold text-[#E6E8EC]">
            Investigador Principal · Descubrir un medicamento · Vivir y trabajar para el prójimo
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onOpenDoctrine && (
            <button
              onClick={onOpenDoctrine}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] transition"
            >
              <span>Doctrina</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {compactCollapsible && (
            <button
              onClick={toggleCollapsed}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-medium text-[#9CA3AF] hover:text-[#E6E8EC] transition"
            >
              {isCollapsed ? (
                <>
                  <span>Expandir</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Ocultar</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {!isCollapsed && (
        <div className="mt-6 pt-6 border-t border-[#262A34] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-sm text-[#C9CED8] leading-[1.7] max-w-2xl">
            No se sufre innecesariamente ni se estudia por inercia. Conseguir un expediente excelente para entrar como becario en centros de investigación de primer nivel y construir currículo real.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {['ICIQ', 'CiMUS', 'CiQUS', 'Europa'].map((center) => (
              <span
                key={center}
                className="px-4 py-1.5 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-bold text-[#E6E8EC]"
              >
                {center}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
