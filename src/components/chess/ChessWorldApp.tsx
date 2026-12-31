import React, { useState } from 'react';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  CheckCircle2,
} from 'lucide-react';
import {
  ChessBlockSlot,
  ChessDailyBlock,
  ChessDayLoadMode,
  ChessDayPlan,
  ChessEventMilestone,
  ChessJournalEntry,
  ChessPillarId,
  ChessTimerState,
  ChessWorldState,
  ChessWorldTab,
} from '../../types/chess';
import {
  getOrCreateChessDayPlan,
  loadChessActiveTab,
  saveChessActiveTab,
} from '../../utils/chessStorage';
import { ChessTodayView } from './ChessTodayView';
import { ChessTimerView } from './ChessTimerView';
import { ChessCalendarView } from './ChessCalendarView';
import { ChessPillarsView } from './ChessPillarsView';
import { ChessDogmasView } from './ChessDogmasView';

interface ChessWorldAppProps {
  chessState: ChessWorldState;
  activeDateKey: string;
  soundMuted: boolean;
  onToggleMute: () => void;
  onBackToStudy: () => void;
  onUpdateTimer: (updater: (prev: ChessTimerState) => ChessTimerState) => void;
  onCompleteSession: (
    pillarId: ChessPillarId,
    durationMinutes: number,
    note: string,
    outcome?: 'solid' | 'review_needed',
    reflectionLesson?: string
  ) => void;
  onLaunchBlock: (block: ChessDailyBlock) => void;
  onToggleBlockCompleted: (dateKey: string, slot: ChessBlockSlot) => void;
  onChangeBlockPillar: (
    dateKey: string,
    slot: ChessBlockSlot,
    pillarId: ChessPillarId
  ) => void;
  onChangeDayLoadMode: (dateKey: string, mode: ChessDayLoadMode) => void;
  onSaveDayPlan: (plan: ChessDayPlan) => void;
  onUpdateBlockTimeLabels: (labels: [string, string, string]) => void;
  onResetRoutineOverrides: () => void;
  onUpdatePillarColor: (pillarId: ChessPillarId, hex: string) => void;
  onAddEventMilestone: (ev: Omit<ChessEventMilestone, 'id'>) => void;
  onDeleteEventMilestone: (id: string) => void;
  onUpdatePillarNotes: (pillarId: ChessPillarId, notes: string) => void;
  onCycleMilestoneStatus: (pillarId: ChessPillarId, milestoneId: string) => void;
  onAddMilestone: (
    pillarId: ChessPillarId,
    title: string,
    topicId?: string
  ) => void;
  onDeleteMilestone: (pillarId: ChessPillarId, milestoneId: string) => void;
  onAddJournalEntry: (
    pillarId: ChessPillarId,
    entry: Omit<ChessJournalEntry, 'id' | 'timestamp'>
  ) => void;
  onDeleteJournalEntry: (pillarId: ChessPillarId, entryId: string) => void;
  onToggleDoctrineDailyCheck: (key: string, label: string) => void;
  onToggleRuleMastered: (ruleNum: number, ruleTitle: string) => void;
  onUpdateRuleNote: (ruleNum: number, note: string) => void;
  onUpdatePrincipleNote: (principleNum: number, note: string) => void;
  onToggleDogmaCheck: (dogmaId: string) => void;
  onAddDogma: (title: string, body: string) => void;
  onUpdateDogma: (id: string, title: string, body: string) => void;
  onDeleteDogma: (id: string) => void;
  onAddLaterItem: (text: string) => void;
  onToggleLaterItem: (id: string) => void;
  onDeleteLaterItem: (id: string) => void;
}

export const ChessWorldApp: React.FC<ChessWorldAppProps> = ({
  chessState,
  activeDateKey,
  soundMuted,
  onToggleMute,
  onBackToStudy,
  onUpdateTimer,
  onCompleteSession,
  onLaunchBlock,
  onToggleBlockCompleted,
  onChangeBlockPillar,
  onChangeDayLoadMode,
  onSaveDayPlan,
  onUpdateBlockTimeLabels,
  onResetRoutineOverrides,
  onUpdatePillarColor,
  onAddEventMilestone,
  onDeleteEventMilestone,
  onUpdatePillarNotes,
  onCycleMilestoneStatus,
  onAddMilestone,
  onDeleteMilestone,
  onAddJournalEntry,
  onDeleteJournalEntry,
  onToggleDoctrineDailyCheck,
  onToggleRuleMastered,
  onUpdateRuleNote,
  onUpdatePrincipleNote,
  onToggleDogmaCheck,
  onAddDogma,
  onUpdateDogma,
  onDeleteDogma,
  onAddLaterItem,
  onToggleLaterItem,
  onDeleteLaterItem,
}) => {
  const [activeTab, setActiveTab] = useState<ChessWorldTab>(() =>
    loadChessActiveTab()
  );
  const [focusedPillarId, setFocusedPillarId] = useState<
    ChessPillarId | undefined
  >(undefined);
  const [minimalZen, setMinimalZen] = useState<boolean>(false);

  const selectTab = (tab: ChessWorldTab, pillarId?: ChessPillarId) => {
    if (pillarId) setFocusedPillarId(pillarId);
    if (tab !== 'batalla') setMinimalZen(false);
    setActiveTab(tab);
    saveChessActiveTab(tab);
  };

  const todayPlan = getOrCreateChessDayPlan(
    activeDateKey,
    chessState.calendarPlans,
    chessState.blockTimeLabels
  );
  const enabledBlocks = todayPlan.blocks.filter((b) => b.enabled);
  const allBlocksDone =
    (enabledBlocks.length > 0 &&
      enabledBlocks.every((b) => b.status === 'completed')) ||
    todayPlan.completed;

  const todayEventsCount = (chessState.completedActivities || []).filter(
    (ev) => ev.dateKey === activeDateKey
  ).length;

  const hasDoctrineToday = (chessState.completedActivities || []).some(
    (ev) =>
      ev.dateKey === activeDateKey &&
      (ev.kind === 'rule' ||
        ev.kind === 'step' ||
        ev.kind === 'principle' ||
        ev.kind === 'dogma')
  );

  const navItems: { id: ChessWorldTab; label: string; doneBadge?: boolean }[] = [
    { id: 'temario', label: 'Temario' },
    { id: 'hoy', label: 'Hoy', doneBadge: allBlocksDone },
    { id: 'calendario', label: 'Calendario', doneBadge: todayEventsCount > 0 },
    { id: 'doctrina', label: 'Doctrina', doneBadge: hasDoctrineToday },
  ];

  const handleLaunchBlockToFocus = (block: ChessDailyBlock) => {
    onLaunchBlock(block);
    selectTab('batalla');
  };

  const handleTrainPillarNow = (
    pillarId: ChessPillarId,
    minutes = 60,
    note?: string
  ) => {
    const pillar = chessState.pillars.find((p) => p.id === pillarId);
    onUpdateTimer((prev) => ({
      ...prev,
      activeBlockId: null,
      durationMinutes: minutes,
      remainingSeconds: minutes * 60,
      running: false,
      selectedPillarId: pillarId,
      sessionNote: note || (pillar ? `Sesión · ${pillar.name}` : prev.sessionNote),
      lastSyncedAt: null,
    }));
    selectTab('batalla');
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col bg-[#F6F7F9] text-[#0F1115] font-sans selection:bg-[#0F1115] selection:text-white">
      {/* Inverted White Header Mirroring Study HeaderHUD */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E2E5EC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-3.5 grid grid-cols-[auto_1fr_auto] items-center gap-6">
          {/* Left: White-Mode Pawn Brand Mark */}
          <button
            onClick={() => selectTab('doctrina')}
            className="flex items-center gap-3 text-left group shrink-0"
            title="Doctrina y Código de 24 Reglas"
          >
            <div className="w-8 h-8 rounded-xl bg-[#0F1115] text-white flex items-center justify-center text-lg select-none">
              ♟
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#0F1115] uppercase">
                MODO AJEDREZ
              </span>
              <span className="text-[11px] font-medium text-[#6B7280] mt-0.5">
                Blancas · 1h diaria
              </span>
            </div>
          </button>

          {/* Center: Identical Navigation Structure to Study App */}
          {!(minimalZen && activeTab === 'batalla') ? (
            <nav className="flex items-center justify-center gap-1.5 sm:gap-3 overflow-x-auto scrollbar-none">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => selectTab(item.id)}
                    className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-[13px] tracking-wide transition whitespace-nowrap ${
                      isActive
                        ? 'bg-[#0F1115] text-white font-bold'
                        : 'text-[#4B5563] font-medium hover:text-[#0F1115] hover:bg-[#F3F4F6]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.doneBadge && (
                      <span
                        className="w-2 h-2 rounded-full bg-[#10B981] shrink-0"
                        title="Completado hoy"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          ) : (
            <div className="text-center text-xs font-bold tracking-widest uppercase text-[#6B7280]">
              Modo Focus Tablero
            </div>
          )}

          {/* Right: Daily Emerald Counter + Back to Study + Sound + Black Focus Capsule */}
          <div className="flex items-center gap-2.5 shrink-0">
            {todayEventsCount > 0 && !(minimalZen && activeTab === 'batalla') && (
              <button
                onClick={() => selectTab('calendario')}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-xs font-bold text-[#059669] hover:bg-[#10B981]/25 transition"
                title="Logros de ajedrez hoy"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{todayEventsCount} hoy</span>
              </button>
            )}

            <button
              onClick={onBackToStudy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F3F4F6] border border-[#E2E5EC] text-xs font-bold text-[#0F1115] hover:border-[#0F1115] transition whitespace-nowrap"
              title="Volver al Modo Estudio (fondo oscuro)"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Estudio</span>
            </button>

            <button
              onClick={onToggleMute}
              className="p-2.5 rounded-full bg-[#F3F4F6] border border-[#E2E5EC] text-[#4B5563] hover:text-[#0F1115] transition"
              title={soundMuted ? 'Activar sonido' : 'Silenciar sonido'}
              aria-label="Alternar sonido"
            >
              {soundMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={() => selectTab('batalla')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition ${
                chessState.timer.running
                  ? 'bg-[#10B981] text-[#052E1F] hover:bg-[#34D399]'
                  : 'bg-[#0F1115] text-white hover:bg-[#232730]'
              }`}
            >
              {chessState.timer.running && (
                <span className="w-2 h-2 rounded-full bg-[#052E1F] animate-pulse" />
              )}
              <span>
                {chessState.timer.running ? 'Focus activo' : 'Focus'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full min-w-0 mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        {activeTab === 'hoy' && (
          <ChessTodayView
            chessState={chessState}
            activeDateKey={activeDateKey}
            onLaunchBlock={handleLaunchBlockToFocus}
            onToggleBlockCompleted={onToggleBlockCompleted}
            onChangeBlockPillar={onChangeBlockPillar}
            onChangeDayLoadMode={onChangeDayLoadMode}
            onUpdateBlockTimeLabels={onUpdateBlockTimeLabels}
            onNavigateTab={selectTab}
          />
        )}

        {activeTab === 'calendario' && (
          <ChessCalendarView
            chessState={chessState}
            activeDateKey={activeDateKey}
            onLaunchBlock={handleLaunchBlockToFocus}
            onChangeBlockPillar={onChangeBlockPillar}
            onToggleBlockCompleted={onToggleBlockCompleted}
            onChangeDayLoadMode={onChangeDayLoadMode}
            onSaveDayPlan={onSaveDayPlan}
            onUpdateBlockTimeLabels={onUpdateBlockTimeLabels}
            onResetRoutineOverrides={onResetRoutineOverrides}
            onUpdatePillarColor={onUpdatePillarColor}
            onAddEventMilestone={onAddEventMilestone}
            onDeleteEventMilestone={onDeleteEventMilestone}
            onInspectPillarTemario={(pid) => selectTab('temario', pid)}
          />
        )}

        {activeTab === 'temario' && (
          <ChessPillarsView
            chessState={chessState}
            activeDateKey={activeDateKey}
            initialPillarId={focusedPillarId}
            onUpdatePillarNotes={onUpdatePillarNotes}
            onCycleMilestoneStatus={onCycleMilestoneStatus}
            onAddMilestone={onAddMilestone}
            onDeleteMilestone={onDeleteMilestone}
            onAddJournalEntry={onAddJournalEntry}
            onDeleteJournalEntry={onDeleteJournalEntry}
            onTrainPillarNow={handleTrainPillarNow}
          />
        )}

        {activeTab === 'batalla' && (
          <ChessTimerView
            chessState={chessState}
            activeDateKey={activeDateKey}
            minimalZen={minimalZen}
            onToggleMinimalZen={() => setMinimalZen((p) => !p)}
            onUpdateTimer={onUpdateTimer}
            onCompleteSession={onCompleteSession}
            onOpenPillar={(pid) => selectTab('temario', pid)}
          />
        )}

        {activeTab === 'doctrina' && (
          <ChessDogmasView
            chessState={chessState}
            activeDateKey={activeDateKey}
            onToggleDoctrineDailyCheck={onToggleDoctrineDailyCheck}
            onToggleRuleMastered={onToggleRuleMastered}
            onUpdateRuleNote={onUpdateRuleNote}
            onUpdatePrincipleNote={onUpdatePrincipleNote}
            onToggleDogmaCheck={onToggleDogmaCheck}
            onAddDogma={onAddDogma}
            onUpdateDogma={onUpdateDogma}
            onDeleteDogma={onDeleteDogma}
            onAddLaterItem={onAddLaterItem}
            onToggleLaterItem={onToggleLaterItem}
            onDeleteLaterItem={onDeleteLaterItem}
            onNavigateTab={selectTab}
          />
        )}
      </main>

      {!(minimalZen && activeTab === 'batalla') && (
        <footer className="border-t border-[#E2E5EC] bg-white py-6 px-6 text-center text-xs text-[#6B7280]">
          Modo Ajedrez · Persistencia local aislada (<code className="font-bold text-[#0F1115]">chess_*</code>) · Primero comprender, después calcular
        </footer>
      )}
    </div>
  );
};
