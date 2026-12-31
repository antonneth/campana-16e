import {
  AgendaEventCategory,
  CampaignState,
  DaySchedulePlan,
  ExamMilestone,
  SubjectConfig,
} from '../types/campaign';

export function isOfficialExamMilestone(m: ExamMilestone): boolean {
  return (
    m.eventKind !== 'event' &&
    m.subjectId !== 'general' &&
    m.shortCode !== 'EVT'
  );
}

export function getAgendaCategoryMeta(cat?: AgendaEventCategory): {
  id: AgendaEventCategory;
  label: string;
  accentHex: string;
} {
  switch (cat) {
    case 'clase':
      return { id: 'clase', label: 'Clase', accentHex: '#38BDF8' };
    case 'importante':
      return { id: 'importante', label: 'Importante', accentHex: '#F59E0B' };
    case 'deberes':
      return { id: 'deberes', label: 'Deberes', accentHex: '#10B981' };
    case 'general':
    default:
      return { id: 'general', label: 'General', accentHex: '#60A5FA' };
  }
}

export function getMilestoneAccentHex(
  m: ExamMilestone,
  subjectAccentHex?: string
): string {
  if (isOfficialExamMilestone(m)) {
    return m.callType === 'second_target'
      ? '#EF4444'
      : subjectAccentHex || '#E6E8EC';
  }
  if (subjectAccentHex && m.subjectId !== 'general') {
    return subjectAccentHex;
  }
  return getAgendaCategoryMeta(m.eventCategory).accentHex;
}

export function detectSubjectIdFromText(
  text: string,
  subjects: SubjectConfig[]
): string | undefined {
  const norm = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  const rules: Array<[RegExp, string]> = [
    [/\b(mates|matematicas|mat|calculo|derivad|integral)\b/, 'matematicas'],
    [/\b(termo|termodinamica|ttp|transporte|gibbs|entalpia)\b/, 'termodinamica'],
    [/\b(cristal|cristalografia|cris|simetria|estereograf)\b/, 'cristalografia'],
    [/\b(organica|org|mecanismo|sintesis)\b/, 'organica'],
    [/\b(inorganica|ino)\b/, 'inorganica'],
    [/\b(biologia|bio|celula)\b/, 'biologia'],
    [/\b(analitica|ana|valoracion|redox|edta)\b/, 'analitica'],
  ];
  for (const [re, id] of rules) {
    if (re.test(norm) && subjects.some((s) => s.subjectId === id)) {
      return id;
    }
  }
  return undefined;
}

export interface CampaignRank {
  id: string;
  title: string;
  minUnits: number;
  maxUnits: number | null;
  motto: string;
  insignia: string;
}

export const CAMPAIGN_RANKS: CampaignRank[] = [
  {
    id: 'recluta',
    title: 'Recluta',
    minUnits: 0,
    maxUnits: 2,
    motto: 'Instrucción inicial. Cero teoría pasiva; empieza el fuego real.',
    insignia: 'I',
  },
  {
    id: 'soldado',
    title: 'Soldado de Línea',
    minUnits: 3,
    maxUnits: 7,
    motto: 'Disciplina de reloj activa. Cortas pérdidas y ejecutas.',
    insignia: 'II',
  },
  {
    id: 'cabo',
    title: 'Cabo Táctico',
    minUnits: 8,
    maxUnits: 15,
    motto: 'Reconocimiento rápido de enunciados y control de pistas.',
    insignia: 'III',
  },
  {
    id: 'sargento',
    title: 'Sargento de Asalto',
    minUnits: 16,
    maxUnits: 29,
    motto: 'Ritmo implacable en las 7 asignaturas. Los bloqueos caen en minutos.',
    insignia: 'IV',
  },
  {
    id: 'capitan',
    title: 'Capitán de Campaña',
    minUnits: 30,
    maxUnits: 49,
    motto: 'Dominio transversal de patrones de examen bajo presión.',
    insignia: 'V',
  },
  {
    id: 'comandante',
    title: 'Comandante',
    minUnits: 50,
    maxUnits: 79,
    motto: 'Superioridad operativa en 1ª y 2ª convocatoria.',
    insignia: 'VI',
  },
  {
    id: 'estratega',
    title: 'Estratega',
    minUnits: 80,
    maxUnits: null,
    motto: '«Todo combate se gana antes de librarse». Rumbo a media 9–10.',
    insignia: '★',
  },
];

export function formatLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function getDaysRemainingUntil(
  targetDateKey: string,
  now: Date = new Date()
): number {
  const todayMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0
  );
  const [ty, tm, td] = targetDateKey.split('-').map(Number);
  const targetMidnight = new Date(ty, (tm || 1) - 1, td || 11, 0, 0, 0, 0);
  const diffMs = targetMidnight.getTime() - todayMidnight.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export function getNextUpcomingExam(
  milestones: ExamMilestone[],
  todayKey = formatLocalDateKey()
): ExamMilestone | null {
  const officialOnly = milestones.filter(isOfficialExamMilestone);
  const upcoming = officialOnly
    .filter((m) => m.dateKey >= todayKey)
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  return upcoming[0] || officialOnly[officialOnly.length - 1] || null;
}

/** Counts unique conquered exercises + mastered/summarized book chapters (Biología/Termo) */
export function getConqueredExercisesCount(state: CampaignState): number {
  const exCount = Object.values(state.exerciseProgress).filter(
    (p) => p.bestOutcome === 'solo' || p.bestOutcome === 'hint'
  ).length;
  const chapterCount = state.subjects.reduce((acc, s) => {
    const rootDone = (s.bookChapters || []).filter(
      (c) => c.status === 'mastered' || c.status === 'summarized'
    ).length;
    const topicDone = s.topics.reduce(
      (tAcc, t) =>
        tAcc +
        (t.bookChapters || []).filter(
          (c) => c.status === 'mastered' || c.status === 'summarized'
        ).length,
      0
    );
    return acc + rootDone + topicDone;
  }, 0);
  return exCount + chapterCount;
}

export function getRankInfo(completedUnitsCount: number): {
  currentRank: CampaignRank;
  nextRank: CampaignRank | null;
  progressPercent: number;
  remainingForNext: number;
} {
  let currentIndex = 0;
  for (let i = 0; i < CAMPAIGN_RANKS.length; i++) {
    if (completedUnitsCount >= CAMPAIGN_RANKS[i].minUnits) {
      currentIndex = i;
    }
  }
  const currentRank = CAMPAIGN_RANKS[currentIndex];
  const nextRank =
    currentIndex < CAMPAIGN_RANKS.length - 1
      ? CAMPAIGN_RANKS[currentIndex + 1]
      : null;

  if (!nextRank) {
    return {
      currentRank,
      nextRank: null,
      progressPercent: 100,
      remainingForNext: 0,
    };
  }

  const span = nextRank.minUnits - currentRank.minUnits;
  const doneInTier = completedUnitsCount - currentRank.minUnits;
  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((doneInTier / span) * 100))
  );

  return {
    currentRank,
    nextRank,
    progressPercent,
    remainingForNext: Math.max(0, nextRank.minUnits - completedUnitsCount),
  };
}

export function getTodayExercisesCount(
  state: CampaignState,
  todayKey = formatLocalDateKey()
): number {
  return state.attemptHistory.filter((a) => a.dateKey === todayKey).length;
}

export function calculateCampaignStreak(
  dayPlans: Record<string, DaySchedulePlan>,
  attemptHistory: CampaignState['attemptHistory'],
  todayKey = formatLocalDateKey()
): { streakDays: number; todayFulfilled: boolean } {
  const isDayFulfilled = (dateKey: string): boolean => {
    const plan = dayPlans[dateKey];
    if (plan) {
      if (plan.loadMode === 'OFF') return true; // Scheduled rest day preserves streak
      if (plan.blocks.some((b) => b.enabled && b.status === 'completed')) {
        return true;
      }
    }
    const dayAttempts = attemptHistory.filter((a) => a.dateKey === dateKey).length;
    return dayAttempts >= 3;
  };

  const todayPlan = dayPlans[todayKey];
  const todayHasCompletedBlock = Boolean(
    todayPlan?.blocks.some((b) => b.enabled && b.status === 'completed') ||
      attemptHistory.filter((a) => a.dateKey === todayKey).length >= 3
  );

  let streak = todayHasCompletedBlock ? 1 : 0;

  const cursor = parseDateKey(todayKey);
  cursor.setDate(cursor.getDate() - 1);

  for (let i = 0; i < 90; i++) {
    const key = formatLocalDateKey(cursor);
    if (!dayPlans[key]) break;
    if (isDayFulfilled(key)) {
      // Only increment streak for actual work days, skip OFF days without breaking chain
      if (dayPlans[key].loadMode !== 'OFF') {
        streak++;
      }
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return { streakDays: streak, todayFulfilled: todayHasCompletedBlock };
}
