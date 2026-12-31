import React from 'react';
import { Lock, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { DailyChessPadlockStatus } from '../../utils/chessPadlock';

interface ChessPadlockModalProps {
  isOpen: boolean;
  activeDateKey: string;
  status: DailyChessPadlockStatus;
  onClose: () => void;
  onGoToToday: () => void;
}

export const ChessPadlockModal: React.FC<ChessPadlockModalProps> = ({
  isOpen,
  activeDateKey,
  status,
  onClose,
  onGoToToday,
}) => {
  if (!isOpen) return null;

  const pct =
    status.totalBlocks > 0
      ? Math.round((status.completedCount / status.totalBlocks) * 100)
      : status.unlocked
      ? 100
      : 0;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-slide-up"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-[#181B22] border border-[#262A34] p-7 sm:p-8 space-y-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#12151B] border border-[#2E3442] flex items-center justify-center text-[#C8A96E] shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
                Candado diario · {activeDateKey}
              </div>
              <h2 className="text-xl font-extrabold text-[#E6E8EC] tracking-tight mt-0.5">
                Modo Ajedrez bloqueado
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#9CA3AF] hover:text-[#E6E8EC] hover:bg-[#1F232D] transition"
            aria-label="Cerrar aviso"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#C9CED8] leading-[1.65]">
          {status.reasonText}
        </p>

        {!status.isOffDay && status.totalBlocks > 0 && (
          <div className="space-y-2.5 p-4 rounded-2xl bg-[#12151B] border border-[#262A34]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#9CA3AF]">
                Progreso de estudio hoy
              </span>
              <span className="font-bold text-[#E6E8EC] tabular-nums">
                {status.completedCount} / {status.totalBlocks} bloques ({pct}%)
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#1F232D] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#10B981] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}

        {status.missingItemsLabels.length > 0 && (
          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
              Pendiente para abrir el candado
            </div>
            <ul className="space-y-2">
              {status.missingItemsLabels.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#12151B] border border-[#262A34] text-xs font-medium text-[#E6E8EC]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C8A96E] shrink-0" />
                  <span className="min-w-0 truncate">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#262A34]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-semibold text-[#C9CED8] hover:text-[#E6E8EC] transition"
          >
            Entendido
          </button>
          <button
            onClick={() => {
              onClose();
              onGoToToday();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E6E8EC] text-[#0F1115] text-xs font-bold hover:bg-[#F3F4F8] transition"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Ir a Misiones de Hoy
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
