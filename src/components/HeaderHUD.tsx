import React from 'react';
import { CheckCircle2, Lock, Unlock, Volume2, VolumeX } from 'lucide-react';
import { CampaignState, NavigationTab } from '../types/campaign';
import {
  formatLocalDateKey,
  getDaysRemainingUntil,
  getNextUpcomingExam,
} from '../utils/rankSystem';
import { CAMPAIGN_END_KEY, CAMPAIGN_START_KEY } from '../utils/scheduleGenerator';
import { DailyChessPadlockStatus } from '../utils/chessPadlock';

interface HeaderHUDProps {
  state: CampaignState;
  activeTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onToggleMute: () => void;
  chessPadlock: DailyChessPadlockStatus;
  onOpenChessWorld: () => void;
  focusGuardMinimal?: boolean;
}

export const HeaderHUD: React.FC<HeaderHUDProps> = ({
  state,
  activeTab,
  onSelectTab,
  onToggleMute,
  chessPadlock,
  onOpenChessWorld,
  focusGuardMinimal = false,
}) => {
  const nextExam = getNextUpcomingExam(state.examMilestones);
  const daysToNext = nextExam
    ? getDaysRemainingUntil(nextExam.dateKey)
    : getDaysRemainingUntil(state.campaignEndDate);

  const hasRunningMission = Boolean(
    state.activeSession &&
      (state.activeSession.missionRunning || state.activeSession.exerciseRunning)
  );

  const rawToday = formatLocalDateKey();
  const activeDayKey =
    rawToday < CAMPAIGN_START_KEY
      ? CAMPAIGN_START_KEY
      : rawToday > CAMPAIGN_END_KEY
      ? CAMPAIGN_END_KEY
      : rawToday;

  const todayPlan = state.dayPlans[activeDayKey];
  const enabledBlocks = todayPlan ? todayPlan.blocks.filter((b) => b.enabled) : [];
  const allTodayBlocksDone =
    enabledBlocks.length > 0 &&
    enabledBlocks.every((b) => b.status === 'completed');

  const todayCompletedEventsCount = (state.completedActivities || []).filter(
    (ev) => ev.dateKey === activeDayKey
  ).length;

  const hasDoctrineDoneToday = (state.completedActivities || []).some(
    (ev) =>
      ev.dateKey === activeDayKey &&
      (ev.kind === 'dogma' || ev.kind === 'later_task' || ev.kind === 'sun_tzu')
  );

  const navItems: {
    id: NavigationTab;
    label: string;
    doneBadge?: boolean;
  }[] = [
    { id: 'briefing', label: 'Temario' },
    { id: 'hoy', label: 'Hoy', doneBadge: allTodayBlocksDone },
    { id: 'mapa', label: 'Calendario', doneBadge: todayCompletedEventsCount > 0 },
    { id: 'doctrina', label: 'Doctrina', doneBadge: hasDoctrineDoneToday },
    { id: 'movil', label: 'Móvil' },
    { id: 'arsenal', label: 'FocusGuard' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#14171E] border-b border-[#262A34] pwa-safe-top">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 flex items-center justify-between gap-2 lg:gap-4">
        {/* Left: URV + Campaign Mark */}
        <button
          onClick={() => onSelectTab('doctrina')}
          className="flex items-center gap-3 text-left group shrink-0"
          title="Propósito y Doctrina"
        >
          <img
            src="./assets/logo-urv.png"
            alt="URV"
            className="h-7 w-7 object-contain opacity-90 group-hover:opacity-100 transition"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
          <div className="hidden xl:flex flex-col leading-tight">
            <span className="text-xs font-extrabold tracking-[0.14em] text-[#E6E8EC] uppercase">
              CAMPAÑA 16E
            </span>
            {nextExam && (
              <span className="text-[11px] font-medium text-[#9CA3AF] mt-0.5">
                {nextExam.shortCode} en {daysToNext}d
              </span>
            )}
          </div>
        </button>

        {/* Center: Clean Spacious Flex Navigation (no PC scrollbar) */}
        {!focusGuardMinimal ? (
          <nav className="flex flex-1 items-center justify-center gap-1 lg:gap-1.5 min-w-0 overflow-x-auto lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`relative shrink-0 inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 py-2 rounded-full text-xs tracking-wide transition whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1F232D] text-[#E6E8EC] font-bold border border-[#343A48]'
                      : 'text-[#9CA3AF] font-medium hover:text-[#E6E8EC] hover:bg-[#181B22]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.doneBadge && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0"
                      title="Actividad completada hoy"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        ) : (
          <div className="flex-1 text-center text-xs font-semibold tracking-widest uppercase text-[#9CA3AF]">
            Modo Focus
          </div>
        )}

        {/* Right: Daily Emerald Counter + Sound Toggle + Capsule Focus Action */}
        <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
          {todayCompletedEventsCount > 0 && !focusGuardMinimal && (
            <button
              onClick={() => onSelectTab('mapa')}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/45 text-xs font-bold text-[#10B981] hover:bg-[#10B981]/25 transition whitespace-nowrap"
              title="Tareas completadas hoy (sincronizadas con el Calendario)"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{todayCompletedEventsCount} hoy</span>
            </button>
          )}

          {!focusGuardMinimal && (
            <button
              onClick={onOpenChessWorld}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold border transition whitespace-nowrap ${
                chessPadlock.unlocked
                  ? 'bg-white border-white text-[#0F1115] hover:bg-[#F3F4F8]'
                  : 'bg-[#181B22] border-[#2B3140] text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#3A4254]'
              }`}
              title={chessPadlock.summaryLabel}
            >
              {chessPadlock.unlocked ? (
                <Unlock className="w-3.5 h-3.5 shrink-0 text-[#059669]" />
              ) : (
                <Lock className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>♟</span>
              <span className="hidden lg:inline">Ajedrez</span>
              {!chessPadlock.unlocked && chessPadlock.totalBlocks > 0 && (
                <span className="text-[10px] font-semibold opacity-80 tabular-nums">
                  {chessPadlock.completedCount}/{chessPadlock.totalBlocks}
                </span>
              )}
            </button>
          )}

          <button
            onClick={onToggleMute}
            className="p-2 rounded-full bg-[#181B22] border border-[#262A34] text-[#9CA3AF] hover:text-[#E6E8EC] hover:border-[#363C4A] transition shrink-0"
            title={state.soundMuted ? 'Activar sonido' : 'Silenciar sonido'}
            aria-label="Alternar sonido"
          >
            {state.soundMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={() => onSelectTab('batalla')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-wide transition whitespace-nowrap shrink-0 ${
              hasRunningMission
                ? 'bg-[#10B981] text-[#052E1F] hover:bg-[#34D399]'
                : 'bg-[#E6E8EC] text-[#0F1115] hover:bg-[#F3F4F8]'
            }`}
          >
            {hasRunningMission && (
              <span className="w-2 h-2 rounded-full bg-[#052E1F] animate-pulse" />
            )}
            <span>{hasRunningMission ? 'Focus activo' : 'Focus'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
