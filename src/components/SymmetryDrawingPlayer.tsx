import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { SymmetryAnimationStep } from '../services/geminiSolver';
import { MathText } from './MathText';

interface SymmetryDrawingPlayerProps {
  steps: SymmetryAnimationStep[];
  modelUsed: string;
}

export const SymmetryDrawingPlayer: React.FC<SymmetryDrawingPlayerProps> = ({
  steps,
  modelUsed,
}) => {
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!isPlaying || steps.length <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  if (!steps || steps.length === 0) {
    return null;
  }

  const safeIdx = Math.min(Math.max(0, currentStepIdx), steps.length - 1);
  const activeStep = steps[safeIdx];
  const visibleLayers = steps.slice(0, safeIdx + 1);

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (safeIdx >= steps.length - 1) {
      setCurrentStepIdx(0);
    }
    setIsPlaying(true);
  };

  return (
    <div className="rounded-2xl bg-[#181B22] border border-[#262A34] overflow-hidden animate-slide-up">
      <div className="px-6 py-4 bg-[#1F232D] border-b border-[#262A34] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#10B981]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#E6E8EC]">
            Construcción Paso a Paso de Simetría / Proyección
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#14171E] text-[#C9CED8] border border-[#262A34]">
          Modelo: {modelUsed} · Paso {safeIdx + 1}/{steps.length}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 items-start">
        {/* SVG Canvas */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-[380px] aspect-square rounded-xl bg-[#12151B] border border-[#262A34] p-3 relative">
            <svg
              viewBox="0 0 400 400"
              className="w-full h-full select-none"
              role="img"
              aria-label={`Proyección cristalográfica — ${activeStep.title}`}
            >
              <defs>
                <pattern
                  id="cryst-minor-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#1E2430"
                    strokeWidth="0.75"
                  />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#cryst-minor-grid)" />

              {visibleLayers.map((layer, idx) => (
                <g
                  key={idx}
                  opacity={idx === safeIdx ? 1 : 0.88}
                  dangerouslySetInnerHTML={{ __html: layer.svgElements }}
                />
              ))}
            </svg>
          </div>

          {/* Playback Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 w-full">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIdx(0);
              }}
              className="p-2.5 rounded-full bg-[#1F232D] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC] transition"
              title="Reiniciar al Paso 1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={safeIdx <= 0}
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIdx((p) => Math.max(0, p - 1));
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-semibold text-[#E6E8EC] hover:border-[#363C4A] disabled:opacity-35 transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Anterior
            </button>

            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold text-xs uppercase tracking-wider hover:bg-[#F3F4F8] transition"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  Pausar
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Animar
                </>
              )}
            </button>

            <button
              type="button"
              disabled={safeIdx >= steps.length - 1}
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIdx((p) => Math.min(steps.length - 1, p + 1));
              }}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#1F232D] border border-[#262A34] text-xs font-semibold text-[#E6E8EC] hover:border-[#363C4A] disabled:opacity-35 transition"
            >
              Siguiente
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step-by-Step Timeline List */}
        <div className="lg:col-span-6 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#10B981]" />
            Capas de trazado cristalográfico
          </div>

          <div className="space-y-2.5 max-h-[370px] overflow-y-auto pr-1">
            {steps.map((st, idx) => {
              const isActive = idx === safeIdx;
              const isDone = idx < safeIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStepIdx(idx);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition ${
                    isActive
                      ? 'bg-[#1F232D] border-[#10B981] text-[#E6E8EC]'
                      : isDone
                      ? 'bg-[#10B981]/[0.07] border-[#10B981]/40 text-[#E6E8EC]'
                      : 'bg-[#14171E] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#E6E8EC]">
                      {idx + 1}. {st.title}
                    </span>
                    {isActive && (
                      <span className="text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#10B981] text-[#052E1F] font-bold">
                        Visible
                      </span>
                    )}
                  </div>
                  {st.description && (
                    <div className="text-xs text-[#C9CED8] mt-1.5 leading-[1.68]">
                      <MathText text={st.description} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
