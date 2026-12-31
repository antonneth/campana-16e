import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Lightbulb,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Maximize2,
  Minimize2,
  BookOpen,
  Award,
  ChevronLeft,
  ChevronRight,
  FastForward,
  Flag,
  Sparkles,
  PanelTopClose,
  PanelTopOpen,
  Sigma,
  Star,
  Swords,
  Loader2,
  KeyRound,
  Compass,
  Wand2,
} from 'lucide-react';
import {
  ActiveBattleSession,
  BookChapterStatus,
  CampaignState,
  ExerciseOutcome,
} from '../types/campaign';
import { MathText } from './MathText';
import { TacticalBriefingCards } from './TacticalBriefingCards';
import { BookChaptersWorkspace } from './BookChaptersWorkspace';
import { FormulaSheetModal } from './FormulaSheetModal';
import { SymmetryDrawingPlayer } from './SymmetryDrawingPlayer';
import {
  DEFAULT_MODEL,
  DynamicResolutionResult,
  STRONG_MODEL,
  getStoredGeminiApiKey,
  solveExerciseWithGemini,
} from '../services/geminiSolver';

interface BattlefieldViewProps {
  state: CampaignState;
  savedApiKey: string;
  onSaveApiKey: (key: string) => void;
  onClearApiKey: () => void;
  geminiCache: Record<string, DynamicResolutionResult>;
  onCacheGeminiResult: (exerciseId: string, result: DynamicResolutionResult) => void;
  focusGuardMinimal: boolean;
  onToggleFocusGuardMinimal: () => void;
  onUpdateSession: (
    updater: (prev: ActiveBattleSession) => ActiveBattleSession
  ) => void;
  onStartStandaloneSession: (
    subjectId: string,
    topicId: string,
    exerciseId: string,
    startTwoHourTimer: boolean
  ) => void;
  onRecordOutcome: (outcome: ExerciseOutcome) => {
    xpEarned: number;
    promotedToRank?: string;
    nextExerciseTitle?: string;
  };
  onCompleteMissionBlock: () => void;
  onMarkBriefingCompleted: (subjectId: string, topicId: string) => void;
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
  onUpdateFormulas: (subjectId: string, nextFormulas: string[]) => void;
}

function formatHms(totalSeconds: number): string {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(
    s
  ).padStart(2, '0')}`;
}

function formatSignedMs(remainingSeconds: number): string {
  const isNegative = remainingSeconds < 0;
  const abs = Math.abs(Math.floor(remainingSeconds));
  const m = Math.floor(abs / 60);
  const s = abs % 60;
  return `${isNegative ? '-' : ''}${String(m).padStart(2, '0')}:${String(
    s
  ).padStart(2, '0')}`;
}

export const BattlefieldView: React.FC<BattlefieldViewProps> = ({
  state,
  savedApiKey,
  onSaveApiKey,
  onClearApiKey,
  geminiCache,
  onCacheGeminiResult,
  focusGuardMinimal,
  onToggleFocusGuardMinimal,
  onUpdateSession,
  onStartStandaloneSession,
  onRecordOutcome,
  onCompleteMissionBlock,
  onMarkBriefingCompleted,
  onUpdateChapterStatus,
  onUpdateChapterNotes,
  onAddChapter,
  onUpdateFormulas,
}) => {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showBriefingDrawer, setShowBriefingDrawer] = useState<boolean>(false);
  const [showFormulaModal, setShowFormulaModal] = useState<boolean>(false);
  const [isSolvingGemini, setIsSolvingGemini] = useState<boolean>(false);
  const [geminiError, setGeminiError] = useState<string | null>(null);
  const [showApiKeyPrompt, setShowApiKeyPrompt] = useState<boolean>(false);
  const [showApiKeyText, setShowApiKeyText] = useState<boolean>(false);
  const [apiKeyDraft, setApiKeyDraft] = useState<string>(
    () => savedApiKey || getStoredGeminiApiKey()
  );
  const [apiKeySavedToast, setApiKeySavedToast] = useState<boolean>(false);

  const effectiveStoredKey = (savedApiKey || getStoredGeminiApiKey()).trim();
  const hasSavedApiKey = effectiveStoredKey.length > 0;
  const maskedApiKey =
    effectiveStoredKey.length > 6
      ? `••••${effectiveStoredKey.slice(-4)}`
      : '••••';

  useEffect(() => {
    const key = (savedApiKey || getStoredGeminiApiKey()).trim();
    if (key) {
      setApiKeyDraft((prev) => (prev.trim() ? prev : key));
    }
  }, [savedApiKey]);

  useEffect(() => {
    if (showApiKeyPrompt) {
      const key = (savedApiKey || getStoredGeminiApiKey()).trim();
      if (key) {
        setApiKeyDraft(key);
      }
    }
  }, [showApiKeyPrompt, savedApiKey]);
  const [xpFeedback, setXpFeedback] = useState<{
    id: number;
    xp: number;
    label: string;
    tone: 'solo' | 'hint' | 'blocked' | 'mission';
    promotedTo?: string;
  } | null>(null);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Graceful fallback
    }
  };

  const session = state.activeSession;

  const activeSubject = useMemo(() => {
    if (session) {
      return (
        state.subjects.find((s) => s.subjectId === session.subjectId) ||
        state.subjects[0]
      );
    }
    return state.subjects[0];
  }, [session, state.subjects]);

  const activeTopic = useMemo(() => {
    if (!activeSubject) return undefined;
    if (session) {
      return (
        activeSubject.topics.find((t) => t.id === session.topicId) ||
        activeSubject.topics[0]
      );
    }
    return activeSubject.topics[0];
  }, [activeSubject, session]);

  const filteredExercises = useMemo(() => {
    if (!activeTopic) return [];
    if (session?.onlyKeyExercisesFilter) {
      const keys = activeTopic.exercises.filter((e) => e.isKeyExercise);
      return keys.length > 0 ? keys : activeTopic.exercises;
    }
    return activeTopic.exercises;
  }, [activeTopic, session?.onlyKeyExercisesFilter]);

  const activeExercise = useMemo(() => {
    if (!activeTopic) return undefined;
    if (session) {
      return (
        filteredExercises.find((e) => e.id === session.exerciseId) ||
        activeTopic.exercises.find((e) => e.id === session.exerciseId) ||
        filteredExercises[0] ||
        activeTopic.exercises[0]
      );
    }
    return activeTopic.exercises[0];
  }, [activeTopic, filteredExercises, session]);

  useEffect(() => {
    if (!session && activeSubject && activeTopic) {
      onStartStandaloneSession(
        activeSubject.subjectId,
        activeTopic.id,
        activeTopic.exercises[0]?.id || '',
        false
      );
    }
  }, [session, activeSubject, activeTopic, onStartStandaloneSession]);

  if (!activeSubject || !session) {
    return null;
  }

  const isChillReadingMode =
    activeSubject.studyMode === 'chill_reading' ||
    session.frontMode === 'chill_reading';
  const isDualTheoryMode =
    activeSubject.studyMode === 'dual_theory_problems' &&
    session.frontMode === 'dual_theory';
  const isReadingWithout15mTimer = isChillReadingMode || isDualTheoryMode;

  const briefingKey = activeTopic
    ? `${activeSubject.subjectId}::${activeTopic.id}`
    : '';
  const isBriefingCompleted = Boolean(state.completedBriefings[briefingKey]);
  const requiresGate =
    !isReadingWithout15mTimer &&
    activeSubject.requiresMandatoryBriefing &&
    !isBriefingCompleted;

  const limitSeconds = session.exerciseLimitMinutes * 60;
  const elapsedSeconds = session.exerciseElapsedSeconds;
  const remainingExerciseSeconds = limitSeconds - elapsedSeconds;

  const isMinute5Warning =
    !isReadingWithout15mTimer &&
    elapsedSeconds >= 300 &&
    remainingExerciseSeconds > 0;
  const isMinute5Peak = elapsedSeconds >= 300 && elapsedSeconds <= 450;
  const isTimeExpired =
    !isReadingWithout15mTimer && remainingExerciseSeconds <= 0;

  const progressRatio = Math.min(
    100,
    Math.round((elapsedSeconds / Math.max(1, limitSeconds)) * 100)
  );

  const exerciseIndex = activeExercise
    ? filteredExercises.findIndex((e) => e.id === activeExercise.id)
    : -1;

  const switchToSubjectOrExercise = (
    newSubjectId: string,
    newTopicId?: string,
    newExerciseId?: string
  ) => {
    const subj = state.subjects.find((s) => s.subjectId === newSubjectId);
    if (!subj) return;

    if (subj.studyMode === 'chill_reading') {
      onUpdateSession((prev) => ({
        ...prev,
        subjectId: subj.subjectId,
        topicId: subj.topics[0]?.id || '',
        exerciseId: '',
        frontMode: 'chill_reading',
        exerciseRunning: false,
        exerciseElapsedSeconds: 0,
        lastSyncedAt: Date.now(),
      }));
      return;
    }

    const top =
      subj.topics.find((t) => t.id === newTopicId) || subj.topics[0];
    const ex =
      top?.exercises.find((e) => e.id === newExerciseId) ||
      top?.exercises[0];
    if (!top) return;

    onUpdateSession((prev) => ({
      ...prev,
      subjectId: subj.subjectId,
      topicId: top.id,
      exerciseId: ex?.id || '',
      frontMode: 'problems',
      onlyKeyExercisesFilter: subj.studyMode === 'sprint_formula',
      exerciseLimitMinutes: Math.min(45, Math.max(3, ex?.timeLimitMinutes || 15)),
      exerciseElapsedSeconds: 0,
      exerciseRunning: Boolean(
        ex &&
          !(
            subj.requiresMandatoryBriefing &&
            !state.completedBriefings[`${subj.subjectId}::${top.id}`]
          )
      ),
      hintRevealed: false,
      solutionRevealed: false,
      warnedMin5: false,
      warnedLimit: false,
      lastSyncedAt: Date.now(),
    }));
  };

  const handleOutcomeClick = (outcome: ExerciseOutcome) => {
    const res = onRecordOutcome(outcome);
    const labelMap: Record<ExerciseOutcome, string> = {
      solo: '¡Objetivo Conquistado Solo!',
      hint: 'Conquistado con Pista Táctica',
      blocked: 'Doctrina Aplicada · Enviado a Enemigos Pendientes',
    };
    setXpFeedback({
      id: Date.now(),
      xp: res.xpEarned,
      label: labelMap[outcome],
      tone: outcome,
      promotedTo: res.promotedToRank,
    });
  };

  const handlePersistDraftKey = (rawKey?: string): string => {
    const candidate = (rawKey ?? apiKeyDraft).trim();
    if (candidate) {
      onSaveApiKey(candidate);
      setApiKeyDraft(candidate);
      setApiKeySavedToast(true);
      window.setTimeout(() => setApiKeySavedToast(false), 2200);
    }
    return candidate;
  };

  const handleSolveStepByStep = async (overrideKey?: string) => {
    if (!activeExercise || !activeTopic) return;
    setGeminiError(null);

    const storedNow = getStoredGeminiApiKey();
    const effectiveKey = (
      overrideKey?.trim() ||
      savedApiKey.trim() ||
      storedNow ||
      apiKeyDraft.trim()
    ).trim();

    if (!effectiveKey) {
      setShowApiKeyPrompt(true);
      return;
    }

    if (effectiveKey !== storedNow || effectiveKey !== savedApiKey) {
      onSaveApiKey(effectiveKey);
      setApiKeyDraft(effectiveKey);
    }

    if (geminiCache[activeExercise.id] && !overrideKey) {
      onUpdateSession((prev) => ({
        ...prev,
        solutionRevealed: true,
        exerciseRunning: false,
      }));
      return;
    }

    setIsSolvingGemini(true);
    try {
      const result = await solveExerciseWithGemini(
        activeExercise,
        activeSubject.subjectName,
        activeTopic.title,
        effectiveKey
      );
      onCacheGeminiResult(activeExercise.id, result);
      setShowApiKeyPrompt(false);
      onUpdateSession((prev) => ({
        ...prev,
        solutionRevealed: true,
        exerciseRunning: false,
      }));
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Error al conectar con Gemini API.';
      if (msg === 'MISSING_API_KEY') {
        setShowApiKeyPrompt(true);
      } else {
        setGeminiError(msg);
      }
    } finally {
      setIsSolvingGemini(false);
    }
  };

  const handleFinishMissionBlock = () => {
    onCompleteMissionBlock();
    setXpFeedback({
      id: Date.now(),
      xp: 50,
      label: '¡Misión de 2 Horas Completada! Bloque Registrado',
      tone: 'mission',
    });
  };

  const linkedBlock = useMemo(() => {
    if (!session.missionBlockId) return null;
    for (const plan of Object.values(state.dayPlans)) {
      const found = plan.blocks.find((b) => b.id === session.missionBlockId);
      if (found) return found;
    }
    return null;
  }, [session.missionBlockId, state.dayPlans]);

  return (
    <div className="space-y-7 animate-slide-up relative pb-14">
      {/* Floating Dopaminergic XP Toast */}
      {xpFeedback && (
        <div
          key={xpFeedback.id}
          onAnimationEnd={() => setXpFeedback(null)}
          className="fixed bottom-6 right-6 z-50 pointer-events-none animate-xp-pop"
        >
          <div
            className={`px-5 py-3.5 rounded-lg border shadow-2xl flex items-center gap-3 ${
              xpFeedback.tone === 'solo' || xpFeedback.tone === 'mission'
                ? 'bg-tactical-panel border-tactical-gold text-tactical-gold'
                : xpFeedback.tone === 'hint'
                ? 'bg-tactical-panel border-tactical-amber text-tactical-amber'
                : 'bg-tactical-panel border-tactical-crimson text-tactical-ivory'
            }`}
          >
            <Sparkles className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-sm font-mono font-bold">
                +{xpFeedback.xp} XP · {xpFeedback.label}
              </div>
              {xpFeedback.promotedTo && (
                <div className="text-xs font-bold text-tactical-ivory mt-0.5 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-tactical-gold" />
                  ¡ASCENSO DE RANGO: {xpFeedback.promotedTo.toUpperCase()}!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Top Focus Guard Command & Timer Bar */}
      <div className="rounded-2xl bg-[#181B22] border border-[#262A34] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3.5 border-b border-[#262A34] pb-4">
          {/* Subject & Dual Front Switcher */}
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <span
              className="w-3.5 h-3.5 rounded-full shrink-0"
              style={{ backgroundColor: activeSubject.accentHex }}
            />
            <select
              aria-label="Seleccionar asignatura en combate"
              value={activeSubject.subjectId}
              onChange={(e) => switchToSubjectOrExercise(e.target.value)}
              className="px-4 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-xs font-bold text-[#E6E8EC] focus:outline-none focus:border-[#10B981] cursor-pointer max-w-[230px] sm:max-w-[270px] truncate"
            >
              {state.subjects.map((s) => (
                <option key={s.subjectId} value={s.subjectId}>
                  {s.shortCode} · {s.subjectName}
                </option>
              ))}
            </select>

            {/* Topic Selector when Subject has multiple topics */}
          {activeSubject.topics.length > 1 && !isChillReadingMode && (
            <select
              aria-label="Seleccionar tema"
              value={activeTopic?.id || ''}
              onChange={(e) =>
                switchToSubjectOrExercise(activeSubject.subjectId, e.target.value)
              }
              className="px-4 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-xs font-semibold text-[#C9CED8] focus:outline-none focus:border-[#10B981] max-w-[220px] sm:max-w-[260px] truncate"
            >
              {activeSubject.topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          )}

          {/* Dual Mode Switcher for Termodinámica right inside Battlefield */}
            {activeSubject.studyMode === 'dual_theory_problems' && (
              <div className="inline-flex rounded-md bg-tactical-bg p-0.5 border border-tactical-gold/40">
                <button
                  onClick={() =>
                    onUpdateSession((prev) => ({
                      ...prev,
                      frontMode: 'dual_theory',
                      exerciseRunning: false,
                    }))
                  }
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition ${
                    isDualTheoryMode
                      ? 'bg-tactical-gold text-tactical-bg'
                      : 'text-tactical-muted hover:text-tactical-ivory'
                  }`}
                >
                  Libro Teórico
                </button>
                <button
                  onClick={() =>
                    onUpdateSession((prev) => ({
                      ...prev,
                      frontMode: 'problems',
                      exerciseRunning: true,
                      lastSyncedAt: Date.now(),
                    }))
                  }
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition ${
                    !isDualTheoryMode
                      ? 'bg-tactical-gold text-tactical-bg'
                      : 'text-tactical-muted hover:text-tactical-ivory'
                  }`}
                >
                  Problemas 5-7-15
                </button>
              </div>
            )}

            {/* Sprint Mode Key Exercise Filter Toggle for Analítica */}
            {activeSubject.studyMode === 'sprint_formula' && (
              <button
                onClick={() =>
                  onUpdateSession((prev) => ({
                    ...prev,
                    onlyKeyExercisesFilter: !prev.onlyKeyExercisesFilter,
                  }))
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono border transition ${
                  session.onlyKeyExercisesFilter
                    ? 'bg-tactical-gold/15 border-tactical-gold text-tactical-gold font-bold'
                    : 'bg-tactical-bg border-tactical-border text-tactical-muted'
                }`}
              >
                <Star className="w-3 h-3" />
                Solo Clave
              </button>
            )}

            {linkedBlock && (
              <span className="px-2.5 py-1 rounded text-[11px] font-mono bg-tactical-gold/15 text-tactical-gold border border-tactical-gold/30">
                B{linkedBlock.slot} ({linkedBlock.timeLabel})
              </span>
            )}
          </div>

          {/* Environment Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {activeSubject.formulaSheet.length > 0 && (
              <button
                onClick={() => setShowFormulaModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono bg-tactical-bg border border-tactical-gold/40 text-tactical-gold hover:bg-tactical-gold/10 transition"
              >
                <Sigma className="w-3.5 h-3.5" />
                Formulario
              </button>
            )}

            {activeTopic && (
              <button
                onClick={() => setShowBriefingDrawer((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono border transition ${
                  showBriefingDrawer
                    ? 'bg-tactical-gold/15 border-tactical-gold text-tactical-gold'
                    : 'bg-tactical-bg border-tactical-border text-tactical-muted hover:text-tactical-ivory'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Briefing
              </button>
            )}

            <button
              onClick={onToggleFocusGuardMinimal}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-mono border transition ${
                focusGuardMinimal
                  ? 'bg-tactical-gold text-tactical-bg border-tactical-gold font-bold'
                  : 'bg-tactical-bg border-tactical-border text-tactical-muted hover:text-tactical-ivory'
              }`}
            >
              {focusGuardMinimal ? (
                <PanelTopOpen className="w-3.5 h-3.5" />
              ) : (
                <PanelTopClose className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {focusGuardMinimal ? 'Salir Zen' : 'Focus Guard'}
              </span>
            </button>

            <button
              onClick={() => setShowApiKeyPrompt((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                showApiKeyPrompt
                  ? 'bg-[#1F232D] border-[#E6E8EC]/50 text-[#E6E8EC]'
                  : hasSavedApiKey
                  ? 'bg-[#10B981]/10 border-[#10B981]/40 text-[#10B981] hover:bg-[#10B981]/20'
                  : 'bg-[#181B22] border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC]'
              }`}
              title={
                hasSavedApiKey
                  ? `API Key guardada (${maskedApiKey})`
                  : 'Configurar API Key de Gemini'
              }
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {hasSavedApiKey ? 'API Key ✓' : 'API Key'}
              </span>
            </button>

            <button
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-tactical-bg border border-tactical-border text-xs font-mono text-tactical-muted hover:text-tactical-ivory transition"
              title="Alternar pantalla completa"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* TIMERS ROW: Single Serene 2h Timer in Chill/Book Mode OR Dual Timer (2h + 15m) in Combat Mode */}
        <div
          className={`grid grid-cols-1 ${
            isReadingWithout15mTimer ? '' : 'md:grid-cols-2'
          } gap-4`}
        >
          {/* Timer 1: Global 2-Hour Mission Countdown */}
          <div className="p-3.5 rounded-md bg-tactical-bg border border-tactical-border flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-tactical-muted flex items-center gap-2">
                <span>
                  {isChillReadingMode
                    ? 'Cronómetro Sereno de Bloque Modo Chill (2 Horas)'
                    : '1. Cronómetro Global de Misión (2 Horas)'}
                </span>
                {session.exercisesSolvedInSession > 0 && (
                  <span className="text-tactical-emerald">
                    · {session.exercisesSolvedInSession} completado(s)
                  </span>
                )}
              </div>
              <div className="text-2xl sm:text-3xl font-mono font-bold tracking-tight text-tactical-ivory mt-0.5">
                {formatHms(session.missionRemainingSeconds)}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  onUpdateSession((prev) => {
                    const nextRun = !prev.missionRunning;
                    return {
                      ...prev,
                      missionRunning: nextRun,
                      exerciseRunning:
                        nextRun && !requiresGate && !isReadingWithout15mTimer
                          ? true
                          : prev.exerciseRunning,
                      lastSyncedAt: Date.now(),
                    };
                  })
                }
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs tracking-wide transition ${
                  session.missionRunning
                    ? 'bg-[#1F232D] border border-[#363C4A] text-[#E6E8EC] hover:border-[#10B981]'
                    : 'bg-[#E6E8EC] text-[#0F1115] hover:bg-[#F3F4F8]'
                }`}
              >
                {session.missionRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pausar 2h
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {session.missionRemainingSeconds < 7200
                      ? 'Reanudar 2h'
                      : 'Iniciar Misión (2h)'}
                  </>
                )}
              </button>

              <button
                onClick={handleFinishMissionBlock}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#10B981]/15 border border-[#10B981]/50 text-[#10B981] hover:bg-[#10B981] hover:text-[#052E1F] text-xs font-bold transition"
                title="Cerrar y registrar bloque de 2 horas"
              >
                <Flag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cerrar Bloque</span>
              </button>
            </div>
          </div>

          {/* Timer 2: Exercise 10–20 min Countdown (Hidden in Biology Chill Mode / Book Front) */}
          {!isReadingWithout15mTimer && (
            <div
              className={`p-3.5 rounded-md border flex flex-wrap items-center justify-between gap-3 transition ${
                isTimeExpired
                  ? 'bg-tactical-crimson/10 border-tactical-crimson'
                  : isMinute5Warning
                  ? 'bg-tactical-amber/10 border-tactical-amber/70'
                  : 'bg-tactical-bg border-tactical-border'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-tactical-muted">
                  <span>2. Cronómetro 5-7-15</span>
                  <select
                    aria-label="Configurar límite de minutos por ejercicio"
                    value={session.exerciseLimitMinutes}
                    onChange={(e) => {
                      const mins = Number(e.target.value);
                      onUpdateSession((prev) => ({
                        ...prev,
                        exerciseLimitMinutes: mins,
                        warnedLimit: prev.exerciseElapsedSeconds >= mins * 60,
                      }));
                    }}
                    className="px-1.5 py-0.5 rounded bg-tactical-panel border border-tactical-border text-[11px] font-mono text-tactical-gold focus:outline-none cursor-pointer"
                  >
                    {Array.from(
                      new Set([5, 7, 8, 10, 12, 15, 18, 20, session.exerciseLimitMinutes])
                    )
                      .sort((a, b) => a - b)
                      .map((m) => (
                        <option key={m} value={m}>
                          Límite {m}:00
                        </option>
                      ))}
                  </select>
                </div>

                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span
                    className={`text-2xl sm:text-3xl font-mono font-bold tracking-tight ${
                      isTimeExpired
                        ? 'text-tactical-crimson animate-pulse-subtle'
                        : isMinute5Warning
                        ? 'text-tactical-amber'
                        : 'text-tactical-ivory'
                    }`}
                  >
                    {formatSignedMs(remainingExerciseSeconds)}
                  </span>
                  <span className="text-xs font-mono text-tactical-muted">
                    ({Math.floor(elapsedSeconds / 60)}m{' '}
                    {String(elapsedSeconds % 60).padStart(2, '0')}s)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  disabled={requiresGate}
                  onClick={() =>
                    onUpdateSession((prev) => ({
                      ...prev,
                      exerciseRunning: !prev.exerciseRunning,
                      lastSyncedAt: Date.now(),
                    }))
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-xs tracking-wide transition disabled:opacity-40 ${
                    session.exerciseRunning
                      ? 'bg-[#1F232D] border border-[#363C4A] text-[#E6E8EC]'
                      : 'bg-[#E6E8EC] text-[#0F1115] hover:bg-[#F3F4F8]'
                  }`}
                >
                  {session.exerciseRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Ejecutar
                    </>
                  )}
                </button>

                <button
                  disabled={requiresGate}
                  onClick={() =>
                    onUpdateSession((prev) => ({
                      ...prev,
                      exerciseElapsedSeconds: prev.exerciseElapsedSeconds + 300,
                      lastSyncedAt: Date.now(),
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2 py-2 rounded bg-tactical-panel border border-tactical-border text-xs font-mono text-tactical-muted hover:text-tactical-ivory hover:border-tactical-amber/50 transition disabled:opacity-40"
                  title="Sumar +5 min transcurridos"
                >
                  <FastForward className="w-3.5 h-3.5" />
                  <span>+5m</span>
                </button>

                <button
                  onClick={() =>
                    onUpdateSession((prev) => ({
                      ...prev,
                      exerciseElapsedSeconds: 0,
                      warnedMin5: false,
                      warnedLimit: false,
                      lastSyncedAt: Date.now(),
                    }))
                  }
                  className="p-2 rounded bg-tactical-panel border border-tactical-border text-tactical-muted hover:text-tactical-ivory transition"
                  title="Reiniciar cronómetro del ejercicio"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Persistent Gemini API Key Configuration Bar */}
      {showApiKeyPrompt && (
        <div className="p-5 rounded-2xl bg-[#181B22] border border-[#262A34] flex flex-col lg:flex-row lg:items-center justify-between gap-4 animate-slide-up">
          <div className="flex items-start gap-3 text-xs text-[#E6E8EC] min-w-0">
            <KeyRound
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                hasSavedApiKey ? 'text-[#10B981]' : 'text-[#9CA3AF]'
              }`}
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-bold uppercase tracking-wider text-[#E6E8EC]">
                <span>Clave Gemini API (Persistencia local)</span>
                {hasSavedApiKey && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 text-[10px] font-bold text-[#10B981]">
                    Clave guardada en localStorage ({maskedApiKey})
                  </span>
                )}
                {apiKeySavedToast && (
                  <span className="text-[10px] font-semibold text-[#10B981]">
                    Guardada ✓
                  </span>
                )}
              </div>
              <div className="text-[#9CA3AF]">
                Estándar: <code className="text-[#E6E8EC]">{DEFAULT_MODEL}</code> · Simetrías Cristalografía:{' '}
                <code className="text-[#E6E8EC]">{STRONG_MODEL}</code>. No se borra al cambiar de ejercicio ni recargar.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 sm:flex-none sm:w-64 min-w-[200px]">
              <input
                type={showApiKeyText ? 'text' : 'password'}
                autoComplete="off"
                value={apiKeyDraft}
                onChange={(e) => setApiKeyDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const saved = handlePersistDraftKey();
                    if (saved) {
                      void handleSolveStepByStep(saved);
                    }
                  }
                }}
                placeholder={
                  hasSavedApiKey
                    ? `Guardada (${maskedApiKey}) · pega otra para cambiar`
                    : 'AIza...'
                }
                className="w-full pl-3.5 pr-9 py-2 rounded-full bg-[#12151B] border border-[#262A34] text-xs font-mono text-[#E6E8EC] placeholder:text-[#6B7280] focus:outline-none focus:border-[#10B981]"
              />
              <button
                type="button"
                onClick={() => setShowApiKeyText((p) => !p)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#E6E8EC] transition"
                title={showApiKeyText ? 'Ocultar clave' : 'Mostrar clave'}
              >
                {showApiKeyText ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                handlePersistDraftKey();
                setShowApiKeyPrompt(false);
              }}
              className="px-4 py-2 rounded-full bg-[#1F232D] border border-[#262A34] text-[#E6E8EC] font-semibold text-xs hover:border-[#363C4A] transition"
            >
              Guardar clave
            </button>

            <button
              type="button"
              onClick={() => {
                const saved = handlePersistDraftKey();
                if (saved) {
                  void handleSolveStepByStep(saved);
                } else if (hasSavedApiKey) {
                  void handleSolveStepByStep(effectiveStoredKey);
                }
              }}
              className="px-4 py-2 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold text-xs hover:bg-[#F3F4F8] transition"
            >
              Guardar y Resolver
            </button>

            {hasSavedApiKey && (
              <button
                type="button"
                onClick={() => {
                  onClearApiKey();
                  setApiKeyDraft('');
                }}
                className="px-3.5 py-2 rounded-full bg-[#EF4444]/10 border border-[#EF4444]/35 text-[#EF4444] font-semibold text-xs hover:bg-[#EF4444]/20 transition"
                title="Eliminar explícitamente la clave guardada"
              >
                Borrar clave
              </button>
            )}
          </div>
        </div>
      )}

      {/* Optional Quick Briefing Drawer */}
      {showBriefingDrawer && activeTopic && !requiresGate && (
        <TacticalBriefingCards
          topicTitle={activeTopic.title}
          briefing={activeTopic.briefing}
          isMandatory={activeSubject.requiresMandatoryBriefing}
          isCompleted={isBriefingCompleted}
          onMarkCompleted={() =>
            onMarkBriefingCompleted(activeSubject.subjectId, activeTopic.id)
          }
          defaultOpen={true}
        />
      )}

      {/* SERENE READING WORKSPACE (Biología Modo Chill OR Termodinámica Frente Teórico Libro) */}
      {isReadingWithout15mTimer ? (
        <BookChaptersWorkspace
          subject={activeSubject}
          selectedChapterId={session.selectedChapterId}
          isChillMode={isChillReadingMode}
          onUpdateChapterStatus={onUpdateChapterStatus}
          onUpdateChapterNotes={onUpdateChapterNotes}
          onAddChapter={onAddChapter}
        />
      ) : requiresGate && activeTopic ? (
        /* MANDATORY BRIEFING GATE (Matemáticas) */
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-tactical-amber/10 border border-tactical-amber/50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-tactical-amber shrink-0" />
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-tactical-amber">
                  Protocolo Obligatorio · Briefing de Base ({activeSubject.subjectName})
                </h3>
                <p className="text-xs text-[#E5E2DA]">
                  Revisa las 4 tarjetas esenciales antes de poner en marcha el reloj de 15 minutos.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                onMarkBriefingCompleted(activeSubject.subjectId, activeTopic.id);
                onUpdateSession((prev) => ({
                  ...prev,
                  exerciseRunning: true,
                  lastSyncedAt: Date.now(),
                }));
              }}
              className="px-4 py-2 rounded-md bg-tactical-gold text-tactical-bg font-bold text-xs uppercase tracking-wider hover:bg-tactical-gold/90 transition shadow"
            >
              Briefing Asimilado → Iniciar Problema
            </button>
          </div>

          <TacticalBriefingCards
            topicTitle={activeTopic.title}
            briefing={activeTopic.briefing}
            isMandatory={true}
            isCompleted={false}
            onMarkCompleted={() => {
              onMarkBriefingCompleted(activeSubject.subjectId, activeTopic.id);
              onUpdateSession((prev) => ({
                ...prev,
                exerciseRunning: true,
                lastSyncedAt: Date.now(),
              }));
            }}
            defaultOpen={true}
          />
        </div>
      ) : activeTopic && activeExercise ? (
        /* TIMED 5-7-15 EXERCISE COMBAT WORKSPACE */
        <div className="space-y-4">
          {/* Minuto 5–7 Yellow Alert */}
          {isMinute5Warning &&
            !session.hintRevealed &&
            activeExercise.hint.trim().length > 0 && (
            <div
              className={`p-3.5 rounded-lg bg-tactical-amber/15 border border-tactical-amber flex flex-wrap items-center justify-between gap-3 ${
                isMinute5Peak ? 'animate-pulse-subtle' : ''
              }`}
            >
              <div className="flex items-center gap-2.5 text-sm text-tactical-ivory">
                <AlertTriangle className="w-5 h-5 text-tactical-amber shrink-0" />
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-tactical-amber mr-2">
                    [DOCTRINA MINUTO 5–7]
                  </span>
                  <span>¿Atascado? No pierdas el tiempo en un bloqueo tonto.</span>
                </div>
              </div>
              <button
                onClick={() =>
                  onUpdateSession((prev) => ({ ...prev, hintRevealed: true }))
                }
                className="px-3.5 py-1.5 rounded bg-tactical-amber text-tactical-bg font-bold text-xs uppercase tracking-wider hover:bg-tactical-amber/90 transition shadow"
              >
                Pedir Pista Táctica
              </button>
            </div>
          )}

          {/* Minuto 15 Crimson Alert */}
          {isTimeExpired && (
            <div className="p-4 rounded-lg bg-tactical-crimson/15 border-2 border-tactical-crimson flex flex-wrap items-center justify-between gap-3 shadow-lg">
              <div className="flex items-center gap-3 text-sm text-tactical-ivory">
                <ShieldAlert className="w-6 h-6 text-tactical-crimson shrink-0 animate-pulse" />
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-tactical-crimson">
                    [LÍMITE {session.exerciseLimitMinutes}:00 ALCANZADO · CORTAR PÉRDIDAS]
                  </div>
                  <p className="font-medium mt-0.5">
                    Epa, ya deberías haber acabado esta tarea. Corta pérdidas, revisa la solución y absorbe el patrón.
                  </p>
                </div>
              </div>
              {!session.solutionRevealed && (
                <button
                  disabled={isSolvingGemini}
                  onClick={() => {
                    if (activeExercise.solution.trim().length > 0) {
                      onUpdateSession((prev) => ({
                        ...prev,
                        solutionRevealed: true,
                        exerciseRunning: false,
                      }));
                    } else {
                      void handleSolveStepByStep();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-tactical-crimson text-[#E6E8EC] font-bold text-xs uppercase tracking-wider hover:bg-tactical-crimson/90 transition shadow-md disabled:opacity-60"
                >
                  {isSolvingGemini ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Pensando...
                    </>
                  ) : (
                    'Resolver paso a paso'
                  )}
                </button>
              )}
            </div>
          )}

          {/* Cristalografía Pattern Factory Golden Banner */}
          {activeSubject.studyMode === 'pattern_factory' &&
            (activeExercise.examPattern.trim().length > 0 ||
              Boolean(geminiCache[activeExercise.id]?.examPatternSummary)) && (
              <div className="p-5 rounded-2xl bg-[#181B22] border border-[#262A34] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-tactical-gold">
                    <Award className="w-4 h-4" />
                    Fábrica de Patrones · Cristalografía (Objetivo 10)
                  </span>
                  <span className="text-[10px] font-mono text-tactical-gold/80">
                    Patrón Invariante de Examen
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-tactical-ivory">
                  <MathText
                    text={
                      geminiCache[activeExercise.id]?.examPatternSummary ||
                      activeExercise.examPattern
                    }
                  />
                </div>
              </div>
            )}

          {/* Exercise Statement Card */}
          <div
            className={`rounded-2xl bg-[#181B22] border overflow-hidden transition ${
              state.exerciseProgress[activeExercise.id]?.bestOutcome === 'solo' ||
              state.exerciseProgress[activeExercise.id]?.bestOutcome === 'hint'
                ? 'border-[#10B981]/55'
                : 'border-[#262A34]'
            }`}
          >
            <div className="w-full h-1.5 bg-[#12151B] overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  isTimeExpired
                    ? 'bg-tactical-crimson'
                    : isMinute5Warning
                    ? 'bg-tactical-amber'
                    : 'bg-[#10B981]'
                }`}
                style={{ width: `${progressRatio}%` }}
              />
            </div>

            <div className="px-6 py-5 bg-[#1F232D]/60 border-b border-[#262A34] flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#9CA3AF]">
                  <span>
                    Problema {exerciseIndex + 1} de {filteredExercises.length}
                  </span>
                  <span>·</span>
                  <span className="text-[#E6E8EC]">{activeExercise.id}</span>
                  {(state.exerciseProgress[activeExercise.id]?.bestOutcome ===
                    'solo' ||
                    state.exerciseProgress[activeExercise.id]?.bestOutcome ===
                      'hint') && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#10B981] text-[#052E1F]">
                      <CheckCircle2 className="w-3 h-3" />
                      COMPLETADO
                    </span>
                  )}
                  {activeExercise.isKeyExercise && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#181B22] border border-[#363C4A] text-[#E6E8EC]">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      CLAVE
                    </span>
                  )}
                  {activeExercise.requiresSymmetryDrawing && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#181B22] text-[#E6E8EC] border border-[#363C4A]">
                      <Compass className="w-2.5 h-2.5" />
                      PROYECCIÓN / SIMETRÍA
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#E6E8EC] mt-1">
                  <MathText text={activeExercise.title} inline />
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  disabled={exerciseIndex <= 0}
                  onClick={() => {
                    const prevEx = filteredExercises[exerciseIndex - 1];
                    if (prevEx) {
                      switchToSubjectOrExercise(
                        activeSubject.subjectId,
                        activeTopic.id,
                        prevEx.id
                      );
                    }
                  }}
                  className="p-2 rounded bg-tactical-bg border border-tactical-border text-tactical-muted hover:text-tactical-ivory disabled:opacity-35 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <select
                  aria-label="Saltar a ejercicio"
                  value={activeExercise.id}
                  onChange={(e) =>
                    switchToSubjectOrExercise(
                      activeSubject.subjectId,
                      activeTopic.id,
                      e.target.value
                    )
                  }
                  className="px-2.5 py-1.5 rounded bg-tactical-bg border border-tactical-border text-xs font-mono text-tactical-ivory focus:outline-none focus:border-tactical-gold max-w-[220px]"
                >
                  {filteredExercises.map((ex, idx) => (
                    <option key={ex.id} value={ex.id}>
                      #{idx + 1} · {ex.title.replace(/\$/g, '')}
                    </option>
                  ))}
                </select>
                <button
                  disabled={exerciseIndex >= filteredExercises.length - 1}
                  onClick={() => {
                    const nextEx = filteredExercises[exerciseIndex + 1];
                    if (nextEx) {
                      switchToSubjectOrExercise(
                        activeSubject.subjectId,
                        activeTopic.id,
                        nextEx.id
                      );
                    }
                  }}
                  className="p-2 rounded bg-tactical-bg border border-tactical-border text-tactical-muted hover:text-tactical-ivory disabled:opacity-35 transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-7 sm:p-8 text-sm sm:text-base leading-[1.72] bg-[#181B22]">
              <MathText text={activeExercise.statement} />
            </div>

            <div className="px-7 py-5 bg-[#14171E] border-t border-[#262A34] flex flex-wrap items-center gap-3.5">
              {/* Primary Dynamic Gemini API Button: "Resolver paso a paso" */}
              <button
                type="button"
                disabled={isSolvingGemini}
                onClick={() => void handleSolveStepByStep()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E6E8EC] text-[#0F1115] hover:bg-[#F3F4F8] transition disabled:opacity-50"
              >
                {isSolvingGemini ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Pensando...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Resolver paso a paso
                  </>
                )}
              </button>

              {activeExercise.hint.trim().length > 0 && (
                <button
                  onClick={() =>
                    onUpdateSession((prev) => ({
                      ...prev,
                      hintRevealed: !prev.hintRevealed,
                    }))
                  }
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider border transition ${
                    session.hintRevealed
                      ? 'bg-tactical-amber/20 border-tactical-amber text-tactical-amber'
                      : isMinute5Warning
                      ? 'bg-tactical-amber text-tactical-bg border-tactical-amber shadow-lg ring-2 ring-tactical-amber/40 animate-pulse-subtle'
                      : 'bg-tactical-panel border-tactical-border text-tactical-ivory hover:border-tactical-amber/60'
                  }`}
                >
                  <Lightbulb className="w-4 h-4" />
                  {session.hintRevealed
                    ? 'Ocultar Pista Táctica'
                    : 'Pedir Pista Táctica'}
                </button>
              )}

              {(activeExercise.solution.trim().length > 0 ||
                Boolean(geminiCache[activeExercise.id])) && (
                <button
                  onClick={() =>
                    onUpdateSession((prev) => ({
                      ...prev,
                      solutionRevealed: !prev.solutionRevealed,
                    }))
                  }
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider border transition ${
                    session.solutionRevealed
                      ? 'bg-tactical-crimson/20 border-tactical-crimson text-tactical-ivory'
                      : isTimeExpired
                      ? 'bg-tactical-crimson text-[#E6E8EC] border-tactical-crimson shadow-lg ring-2 ring-tactical-crimson/50 animate-pulse-subtle'
                      : 'bg-tactical-panel border-tactical-border text-tactical-ivory hover:border-tactical-gold/50'
                  }`}
                >
                  {session.solutionRevealed ? (
                    <>
                      <EyeOff className="w-4 h-4" />
                      Ocultar Solución
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      Ver Solución
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {geminiError && (
            <div className="p-4 rounded-lg bg-tactical-crimson/15 border border-tactical-crimson text-xs text-tactical-ivory flex flex-wrap items-center justify-between gap-2">
              <span>Error al generar resolución con Gemini: {geminiError}</span>
              <button
                type="button"
                onClick={() => setShowApiKeyPrompt(true)}
                className="px-2.5 py-1 rounded bg-tactical-panel border border-tactical-border font-mono text-tactical-gold hover:border-tactical-gold"
              >
                Revisar API Key
              </button>
            </div>
          )}

          {/* Revealed Tactical Hint */}
          {session.hintRevealed && activeExercise.hint.trim().length > 0 && (
            <div className="p-5 rounded-lg bg-tactical-panel border border-tactical-amber/50 space-y-2 animate-slide-up shadow-md">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-tactical-amber">
                <Lightbulb className="w-4 h-4" />
                <span>Pista de Desbloqueo Táctico (Minuto 5–7)</span>
              </div>
              <div className="text-sm text-[#EFECE4]">
                <MathText text={activeExercise.hint} />
              </div>
            </div>
          )}

          {/* Revealed Step-by-Step Solution (Dynamic Gemini or Preloaded) + Symmetry SVG Player */}
          {session.solutionRevealed &&
            (Boolean(geminiCache[activeExercise.id]) ||
              activeExercise.solution.trim().length > 0) && (
              <div className="space-y-4 animate-slide-up">
                {activeExercise.requiresSymmetryDrawing &&
                  geminiCache[activeExercise.id]?.symmetrySteps &&
                  geminiCache[activeExercise.id].symmetrySteps!.length > 0 && (
                    <SymmetryDrawingPlayer
                      steps={geminiCache[activeExercise.id].symmetrySteps!}
                      modelUsed={geminiCache[activeExercise.id].modelUsed}
                    />
                  )}

                <div className="p-6 rounded-lg bg-tactical-panel border border-tactical-border space-y-3 shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-tactical-border pb-2.5">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-tactical-ivory">
                      Resolución Completa Paso a Paso
                    </span>
                    {geminiCache[activeExercise.id] && (
                      <span className="text-[11px] font-mono text-tactical-gold">
                        Generado con {geminiCache[activeExercise.id].modelUsed}
                      </span>
                    )}
                  </div>
                  <div className="text-sm sm:text-base">
                    <MathText
                      text={
                        geminiCache[activeExercise.id]?.markdownSolution ||
                        activeExercise.solution
                      }
                    />
                  </div>
                </div>

                {(geminiCache[activeExercise.id]?.examPatternSummary ||
                  activeExercise.examPattern.trim().length > 0) && (
                  <div className="p-5 rounded-lg bg-tactical-bg border-2 border-tactical-gold/65 space-y-2 shadow-lg">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-tactical-gold">
                      <Award className="w-4 h-4" />
                      <span>Patrón de Examen a Absorber</span>
                    </div>
                    <div className="text-sm text-tactical-ivory font-medium">
                      <MathText
                        text={
                          geminiCache[activeExercise.id]?.examPatternSummary ||
                          activeExercise.examPattern
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

          {/* 3 Rapid Outcome Registration Buttons */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#181B22] border border-[#262A34] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF] flex items-center gap-2">
                <Swords className="w-4 h-4 text-[#10B981]" />
                Registrar Resultado y Avanzar (sincroniza en verde con el Calendario)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => handleOutcomeClick('solo')}
                className="group p-5 rounded-xl bg-[#10B981]/[0.08] border border-[#10B981]/50 hover:bg-[#10B981]/15 hover:border-[#10B981] text-left transition flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#10B981]">
                    <CheckCircle2 className="w-4 h-4" />
                    Conquistado solo
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#10B981] text-[#052E1F]">
                    +30 XP
                  </span>
                </div>
                <p className="text-xs text-[#C9CED8]">
                  Resuelto sin pistas dentro del tiempo límite.
                </p>
              </button>

              <button
                onClick={() => handleOutcomeClick('hint')}
                className="group p-5 rounded-xl bg-[#14171E] border border-[#10B981]/35 hover:border-[#10B981] hover:bg-[#10B981]/10 text-left transition flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#10B981]">
                    <Lightbulb className="w-4 h-4" />
                    Conquistado con pista
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/45">
                    +15 XP
                  </span>
                </div>
                <p className="text-xs text-[#9CA3AF]">
                  Necesitó desbloqueo en el minuto 5–7.
                </p>
              </button>

              <button
                onClick={() => handleOutcomeClick('blocked')}
                className={`group p-5 rounded-xl bg-[#14171E] border text-left transition flex flex-col justify-between gap-2.5 ${
                  isTimeExpired
                    ? 'border-[#EF4444] ring-1 ring-[#EF4444]/40 hover:bg-[#EF4444]/15'
                    : 'border-[#EF4444]/40 hover:border-[#EF4444] hover:bg-[#EF4444]/10'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EF4444]">
                    <ShieldAlert className="w-4 h-4" />
                    Bloqueado / Revisado
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/35">
                    +5 XP
                  </span>
                </div>
                <p className="text-xs text-[#9CA3AF]">
                  Cortaste pérdidas. Pasa a <strong className="text-[#E6E8EC]">Enemigos Pendientes</strong>.
                </p>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8 rounded-lg bg-tactical-panel border border-tactical-border text-center text-sm text-tactical-muted">
          No hay ejercicios activos en este filtro. Desactiva el filtro o importa nuevos boletines en Arsenal JSON.
        </div>
      )}

      {/* Floating Formula Button in Sprint Mode (Química Analítica) */}
      {activeSubject.studyMode === 'sprint_formula' && (
        <button
          onClick={() => setShowFormulaModal(true)}
          className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E6E8EC] text-[#0F1115] font-bold text-xs uppercase tracking-wider hover:bg-[#F3F4F8] shadow-xl transition"
        >
          <Sigma className="w-4 h-4" />
          Abrir Formulario Oficial
        </button>
      )}

      <FormulaSheetModal
        isOpen={showFormulaModal}
        subject={activeSubject}
        onClose={() => setShowFormulaModal(false)}
        onUpdateFormulas={onUpdateFormulas}
      />
    </div>
  );
};
