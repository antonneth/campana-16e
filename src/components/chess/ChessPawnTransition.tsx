import React, { useEffect, useState } from 'react';

interface ChessPawnTransitionProps {
  direction: 'to-chess' | 'to-study';
  onMidpointSwitch: () => void;
  onComplete: () => void;
}

const StauntonPawnSvg: React.FC<{ fill: string; stroke: string }> = ({
  fill,
  stroke,
}) => (
  <svg
    viewBox="0 0 120 140"
    className="w-24 h-28 sm:w-28 sm:h-32 drop-shadow-sm"
    aria-hidden="true"
  >
    {/* Head */}
    <circle cx="60" cy="30" r="16" fill={fill} stroke={stroke} strokeWidth="3" />
    {/* Collar */}
    <path
      d="M41 51 C41 47, 79 47, 79 51 C79 55, 41 55, 41 51 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="2.5"
    />
    {/* Stem / Body */}
    <path
      d="M48 55 C47 73, 41 88, 33 101 L87 101 C79 88, 73 73, 72 55 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Plinth */}
    <rect
      x="28"
      y="103"
      width="64"
      height="9"
      rx="4.5"
      fill={fill}
      stroke={stroke}
      strokeWidth="2.8"
    />
    {/* Base */}
    <path
      d="M21 124 C21 116, 30 113, 60 113 C90 113, 99 116, 99 124 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChessPawnTransition: React.FC<ChessPawnTransitionProps> = ({
  direction,
  onMidpointSwitch,
  onComplete,
}) => {
  const [stage, setStage] = useState<'rise' | 'invert' | 'fade'>('rise');

  useEffect(() => {
    const isToChess = direction === 'to-chess';
    const invertAt = isToChess ? 320 : 120;
    const switchAt = isToChess ? 760 : 420;
    const fadeAt = isToChess ? 820 : 460;
    const doneAt = isToChess ? 1100 : 680;

    const t1 = window.setTimeout(() => setStage('invert'), invertAt);
    const t2 = window.setTimeout(() => onMidpointSwitch(), switchAt);
    const t3 = window.setTimeout(() => setStage('fade'), fadeAt);
    const t4 = window.setTimeout(() => onComplete(), doneAt);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
    // Run once per transition trigger
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direction]);

  const toChess = direction === 'to-chess';
  const baseBg = toChess ? '#0F1115' : '#F6F7F9';
  const waveBg = toChess ? '#F6F7F9' : '#0F1115';

  return (
    <div
      className={`fixed inset-0 z-[120] pointer-events-auto select-none transition-opacity duration-300 ${
        stage === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Layer 1: Origin World Surface */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ backgroundColor: baseBg }}
      >
        <div
          className={`flex flex-col items-center gap-5 transition-all duration-500 ease-out ${
            stage === 'rise'
              ? 'translate-y-0 scale-100 opacity-100'
              : '-translate-y-2 scale-105 opacity-100'
          }`}
        >
          <div className="relative flex items-center justify-center">
            <div
              className={`absolute w-36 h-36 rounded-full border transition-transform duration-500 ${
                toChess ? 'border-white/20' : 'border-black/15'
              } ${stage !== 'rise' ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`}
            />
            <StauntonPawnSvg
              fill={toChess ? '#FFFFFF' : '#0F1115'}
              stroke={toChess ? '#FFFFFF' : '#0F1115'}
            />
          </div>
          <div
            className={`text-[11px] font-extrabold uppercase tracking-[0.28em] ${
              toChess ? 'text-[#E6E8EC]' : 'text-[#0F1115]'
            }`}
          >
            {toChess ? 'Coronación · Modo Ajedrez' : 'Modo Estudio'}
          </div>
        </div>
      </div>

      {/* Layer 2: Expanding Circular Color-Inversion Wave */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{
          backgroundColor: waveBg,
          clipPath:
            stage === 'rise'
              ? 'circle(0% at 50% 47%)'
              : 'circle(150% at 50% 47%)',
          transition: toChess
            ? 'clip-path 540ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'clip-path 380ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          className={`flex flex-col items-center gap-5 transition-transform duration-500 ease-out ${
            stage === 'rise' ? 'translate-y-2 scale-95' : '-translate-y-2 scale-105'
          }`}
        >
          <StauntonPawnSvg
            fill={toChess ? '#0F1115' : '#FFFFFF'}
            stroke={toChess ? '#0F1115' : '#FFFFFF'}
          />
          <div
            className={`text-[11px] font-extrabold uppercase tracking-[0.28em] ${
              toChess ? 'text-[#0F1115]' : 'text-[#E6E8EC]'
            }`}
          >
            {toChess ? 'Juegan Blancas · Comprensión' : 'Regreso a Campaña'}
          </div>
        </div>
      </div>
    </div>
  );
};
