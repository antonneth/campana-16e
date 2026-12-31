import { CampaignState, DailyMissionBlock } from '../types/campaign';

export interface DailyChessPadlockStatus {
  unlocked: boolean;
  isOffDay: boolean;
  totalBlocks: number;
  completedCount: number;
  studyTasksDoneToday: number;
  pendingBlocks: DailyMissionBlock[];
  summaryLabel: string;
  reasonText: string;
  missingItemsLabels: string[];
}

export function getDailyChessPadlockStatus(
  state: CampaignState,
  activeDateKey: string
): DailyChessPadlockStatus {
  const todayPlan = state.dayPlans[activeDateKey];
  const subjectMap = new Map(state.subjects.map((s) => [s.subjectId, s]));

  const enabledBlocks = todayPlan
    ? todayPlan.blocks.filter((b) => b.enabled)
    : [];
  const completedBlocks = enabledBlocks.filter((b) => b.status === 'completed');
  const pendingBlocks = enabledBlocks.filter((b) => b.status !== 'completed');

  const studyTasksDoneToday = (state.completedActivities || []).filter(
    (ev) =>
      ev.dateKey === activeDateKey &&
      (ev.kind === 'block' ||
        ev.kind === 'exercise' ||
        ev.kind === 'chapter' ||
        ev.kind === 'briefing')
  ).length;

  const missingItemsLabels = pendingBlocks.map((b) => {
    const subj = subjectMap.get(b.subjectId);
    const subjName = subj ? `${subj.shortCode} · ${subj.subjectName}` : b.subjectId;
    return `Bloque ${b.slot} (${b.timeLabel}): ${subjName}`;
  });

  if (todayPlan && todayPlan.loadMode !== 'OFF' && enabledBlocks.length > 0) {
    const unlocked = completedBlocks.length === enabledBlocks.length;
    return {
      unlocked,
      isOffDay: false,
      totalBlocks: enabledBlocks.length,
      completedCount: completedBlocks.length,
      studyTasksDoneToday,
      pendingBlocks,
      summaryLabel: unlocked
        ? 'Desbloqueado · Estudio de hoy completado'
        : `Bloqueado · Faltan ${pendingBlocks.length} de ${enabledBlocks.length} bloques hoy`,
      reasonText: unlocked
        ? `Has completado los ${enabledBlocks.length} bloques de estudio programados para hoy (${activeDateKey}). El Modo Ajedrez queda abierto.`
        : `Cada día el apartado de Ajedrez empieza bloqueado. Completa los ${pendingBlocks.length} bloque(s) de estudio pendientes de hoy para abrir el candado.`,
      missingItemsLabels,
    };
  }

  // OFF day or zero enabled study blocks
  const unlocked = studyTasksDoneToday > 0;
  return {
    unlocked,
    isOffDay: true,
    totalBlocks: 0,
    completedCount: 0,
    studyTasksDoneToday,
    pendingBlocks: [],
    summaryLabel: unlocked
      ? `Desbloqueado · ${studyTasksDoneToday} tarea(s) de estudio hoy`
      : 'Bloqueado · Día OFF sin deberes completados',
    reasonText: unlocked
      ? `Has registrado ${studyTasksDoneToday} actividad(es) de estudio hoy. El candado de Ajedrez está abierto.`
      : 'Día configurado en OFF (0 bloques). Activa bloques de estudio hoy (4h u 8h) o completa al menos 1 ejercicio/objetivo de estudio para abrir el candado de Ajedrez.',
    missingItemsLabels: unlocked
      ? []
      : ['Activa al menos una jornada de estudio (4h u 8h) o completa 1 ejercicio/capítulo en Modo Estudio.'],
  };
}
