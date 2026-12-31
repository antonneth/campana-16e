import { CampaignState } from '../types/campaign';
import {
  DEFAULT_BLOCK_TIMES,
  INITIAL_EXAM_MILESTONES,
  INITIAL_PURPOSE_ALTAR,
  buildInitialSubjects,
} from '../data/initialData';
import { formatLocalDateKey } from './rankSystem';
import {
  CAMPAIGN_END_KEY,
  CAMPAIGN_START_KEY,
  generatePhase2Schedule,
} from './scheduleGenerator';

export const CURRENT_SCHEMA_VERSION = 9;

const STORAGE_KEY_V9 = 'campana_16e_arte_guerra_v9';
const LEGACY_KEYS = [
  'campana_16e_arte_guerra_v8',
  'campana_16e_arte_guerra_v7',
  'campana_16e_arte_guerra_v6',
  'campana_16e_arte_guerra_v5',
  'campana_16e_arte_guerra_v4',
  'campana_16e_arte_guerra_v3',
  'campana_16e_arte_guerra_v2',
  'campana_16e_arte_guerra_v1',
];

function readLegacyLaterItems(): NonNullable<CampaignState['doctrineLaterItems']> {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem('campana_16e_para_despues_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const CANONICAL_SUBJECT_COLORS: Record<string, string> = {
  termodinamica: '#F97316',  // Naranja
  matematicas: '#3B82F6',    // Azul
  organica: '#16A34A',       // Verde
  inorganica: '#DC2626',     // Roja
  biologia: '#EC4899',       // Rosa
  analitica: '#9333EA',      // Morada
  cristalografia: '#FACC15', // Amarilla
};

const LEGACY_DEFAULT_PALETTE = new Set([
  '#d4af37',
  '#38bdf8',
  '#a855f7',
  '#6366f1',
  '#34d399',
  '#10b981',
]);

export function upgradeSubjectColorsAndDates(
  subjects: CampaignState['subjects'],
  forceCanonicalColors = false
): CampaignState['subjects'] {
  return subjects.map((s) => {
    const canonical = CANONICAL_SUBJECT_COLORS[s.subjectId];
    const currentLower = (s.accentHex || '').toLowerCase();
    const isOldTtpOrange =
      s.subjectId === 'termodinamica' && currentLower === '#f97316';
    const shouldReplaceColor =
      canonical &&
      (forceCanonicalColors ||
        !s.accentHex ||
        LEGACY_DEFAULT_PALETTE.has(currentLower) ||
        isOldTtpOrange);

    return {
      ...s,
      accentHex: shouldReplaceColor ? canonical : s.accentHex,
      secondExamDate:
        s.subjectId === 'cristalografia' && s.secondExamDate === '2027-02-28'
          ? '2027-02-03'
          : s.secondExamDate,
    };
  });
}

export function upgradeExamMilestones(
  milestones: CampaignState['examMilestones']
): CampaignState['examMilestones'] {
  return milestones
    .map((m) =>
      m.id === 'ex-cris-2' && m.dateKey === '2027-02-28'
        ? { ...m, dateKey: '2027-02-03' }
        : m
    )
    .sort((a, b) =>
      `${a.dateKey} ${a.timeLabel}`.localeCompare(`${b.dateKey} ${b.timeLabel}`)
    );
}

export function createInitialCampaignState(): CampaignState {
  const subjects = upgradeSubjectColorsAndDates(buildInitialSubjects(), true);
  const dayPlans = generatePhase2Schedule(
    subjects,
    CAMPAIGN_START_KEY,
    CAMPAIGN_END_KEY,
    DEFAULT_BLOCK_TIMES,
    false,
    {},
    false,
    false
  );

  return {
    version: CURRENT_SCHEMA_VERSION,
    campaignStartDate: CAMPAIGN_START_KEY,
    campaignEndDate: CAMPAIGN_END_KEY,
    targetExamDate: CAMPAIGN_END_KEY,
    soundMuted: false,
    totalXp: 0,
    organicaReserveActive: false,
    analiticaSecondCallActive: false,
    blockTimeConfigs: DEFAULT_BLOCK_TIMES,
    subjects,
    examMilestones: INITIAL_EXAM_MILESTONES,
    dayPlans,
    exerciseProgress: {},
    attemptHistory: [],
    completedBriefings: {},
    chessUnlockedDates: {},
    chessLogs: [],
    doctrineUserNotes: {},
    completedActivities: [],
    doctrineCompletedKeys: {},
    doctrineLaterItems: readLegacyLaterItems(),
    dailyHomework: {},
    altar: INITIAL_PURPOSE_ALTAR,
    activeSession: null,
  };
}

export function normalizeRestoredState(
  rawParsed: Partial<CampaignState> & Record<string, unknown>
): CampaignState {
  const base = createInitialCampaignState();
  const isUpgradingFromOlder = rawParsed.version !== CURRENT_SCHEMA_VERSION;

  const rawSubjects =
    Array.isArray(rawParsed.subjects) && rawParsed.subjects.length >= 7
      ? rawParsed.subjects.map((s) => ({
          ...s,
          generalInfo:
            s.generalInfo ||
            'Lab guides, problem sheets and other information will be posted on Moodle.',
        }))
      : base.subjects;

  const subjects = upgradeSubjectColorsAndDates(
    rawSubjects,
    isUpgradingFromOlder
  );

  const blockTimeConfigs =
    Array.isArray(rawParsed.blockTimeConfigs) &&
    rawParsed.blockTimeConfigs.length === 4
      ? (rawParsed.blockTimeConfigs as CampaignState['blockTimeConfigs'])
      : DEFAULT_BLOCK_TIMES;

  const organicaReserveActive = Boolean(rawParsed.organicaReserveActive);
  // Defaults to false: user is NOT taking Química Analítica 2ª Convocatoria
  const analiticaSecondCallActive = Boolean(rawParsed.analiticaSecondCallActive);

  const effectiveEndDate = CAMPAIGN_END_KEY;

  const dayPlans = generatePhase2Schedule(
    subjects,
    rawParsed.campaignStartDate || CAMPAIGN_START_KEY,
    effectiveEndDate,
    blockTimeConfigs,
    organicaReserveActive,
    (rawParsed.dayPlans as CampaignState['dayPlans']) || {},
    true,
    analiticaSecondCallActive
  );

  let activeSession = rawParsed.activeSession || null;
  if (activeSession && activeSession.lastSyncedAt) {
    const deltaSec = Math.max(
      0,
      Math.min(7200, Math.floor((Date.now() - activeSession.lastSyncedAt) / 1000))
    );
    activeSession = {
      ...activeSession,
      frontMode: activeSession.frontMode || 'problems',
      missionRemainingSeconds: activeSession.missionRunning
        ? Math.max(0, activeSession.missionRemainingSeconds - deltaSec)
        : activeSession.missionRemainingSeconds,
      exerciseElapsedSeconds: activeSession.exerciseRunning
        ? activeSession.exerciseElapsedSeconds + deltaSec
        : activeSession.exerciseElapsedSeconds,
      lastSyncedAt: Date.now(),
    };
  }

  const rawMilestones =
    Array.isArray(rawParsed.examMilestones) && rawParsed.examMilestones.length > 0
      ? rawParsed.examMilestones
      : INITIAL_EXAM_MILESTONES;

  return {
    version: CURRENT_SCHEMA_VERSION,
    campaignStartDate: rawParsed.campaignStartDate || CAMPAIGN_START_KEY,
    campaignEndDate: effectiveEndDate,
    targetExamDate: effectiveEndDate,
    soundMuted: Boolean(rawParsed.soundMuted),
    totalXp: typeof rawParsed.totalXp === 'number' ? rawParsed.totalXp : 0,
    organicaReserveActive,
    analiticaSecondCallActive,
    blockTimeConfigs,
    subjects,
    examMilestones: upgradeExamMilestones(rawMilestones),
    dayPlans,
    exerciseProgress: rawParsed.exerciseProgress || {},
    attemptHistory: Array.isArray(rawParsed.attemptHistory)
      ? rawParsed.attemptHistory
      : [],
    completedBriefings: rawParsed.completedBriefings || {},
    chessUnlockedDates: rawParsed.chessUnlockedDates || {},
    chessLogs: Array.isArray(rawParsed.chessLogs) ? rawParsed.chessLogs : [],
    doctrineUserNotes: rawParsed.doctrineUserNotes || {},
    completedActivities: Array.isArray(rawParsed.completedActivities)
      ? rawParsed.completedActivities
      : [],
    doctrineCompletedKeys:
      (rawParsed.doctrineCompletedKeys as Record<string, boolean>) || {},
    doctrineLaterItems: Array.isArray(rawParsed.doctrineLaterItems)
      ? rawParsed.doctrineLaterItems
      : readLegacyLaterItems(),
    dailyHomework:
      rawParsed.dailyHomework && typeof rawParsed.dailyHomework === 'object'
        ? (rawParsed.dailyHomework as CampaignState['dailyHomework'])
        : {},
    altar: INITIAL_PURPOSE_ALTAR,
    activeSession,
  };
}

export function loadCampaignState(): CampaignState {
  if (typeof window === 'undefined') {
    return createInitialCampaignState();
  }

  try {
    const rawV9 = window.localStorage.getItem(STORAGE_KEY_V9);
    if (rawV9) {
      const parsed = JSON.parse(rawV9) as Partial<CampaignState> &
        Record<string, unknown>;
      return normalizeRestoredState(parsed);
    }

    for (const key of LEGACY_KEYS) {
      const legacyRaw = window.localStorage.getItem(key);
      if (legacyRaw) {
        const prev = JSON.parse(legacyRaw) as Partial<CampaignState> &
          Record<string, unknown>;
        const fresh = createInitialCampaignState();
        const migrated = normalizeRestoredState({
          ...prev,
          version: 0,
          subjects: fresh.subjects,
        });
        saveCampaignState(migrated);
        return migrated;
      }
    }

    const fresh = createInitialCampaignState();
    saveCampaignState(fresh);
    return fresh;
  } catch {
    return createInitialCampaignState();
  }
}

export function saveCampaignState(state: CampaignState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY_V9, JSON.stringify(state));
  } catch (err) {
    console.error('Error guardando estado en localStorage:', err);
  }
}

export function exportBackupDownload(state: CampaignState): void {
  const dateStamp = formatLocalDateKey();
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `backup-estudio-${dateStamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
