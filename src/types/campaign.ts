export interface TacticalBriefing {
  whatIs: string;
  meaning: string;
  usedFor: string;
  examples: string[];
  keyReactions?: string[];
}

export interface Exercise {
  id: string;
  title: string;
  statement: string;
  timeLimitMinutes: number;
  hint: string;
  solution: string;
  examPattern: string;
  isKeyExercise?: boolean;
  requiresSymmetryDrawing?: boolean;
}

export type BookChapterStatus = 'pending' | 'read' | 'summarized' | 'mastered';

export interface BookChapter {
  id: string;
  title: string;
  status: BookChapterStatus;
  notes: string;
}

export interface FormulaSection {
  id: string;
  title: string;
  formulas: string[];
}

export interface Topic {
  id: string;
  title: string;
  briefing: TacticalBriefing;
  exercises: Exercise[];
  bookChapters?: BookChapter[];
  formulaSheet?: string[];
}

export interface ImportedSubjectPackage {
  subjectId: string;
  subjectName: string;
  generalInfo?: string;
  formulaSheet?: string[];
  formulaSections?: FormulaSection[];
  bookChapters?: BookChapter[];
  topics?: Topic[];
}

export type PriorityTier =
  | 'CRÍTICA'
  | 'MUY ALTA'
  | 'ALTA'
  | 'MEDIA'
  | 'BAJA · SPRINT';

export type SubjectStudyMode =
  | 'problems_mandatory_briefing'
  | 'problems_reactions'
  | 'dual_theory_problems'
  | 'mixed_structured'
  | 'chill_reading'
  | 'pattern_factory'
  | 'sprint_formula';

export interface SubjectConfig {
  subjectId: string;
  subjectName: string;
  shortCode: string;
  priorityLabel: PriorityTier;
  studyMode: SubjectStudyMode;
  generalInfo: string;
  doctrineNote: string;
  calendarRuleNote: string;
  weight: number;
  firstExamDate: string;
  secondExamDate?: string;
  onlyFirstCall?: boolean;
  isReserveAfterFirst?: boolean;
  requiresMandatoryBriefing: boolean;
  accentHex: string;
  formulaSheet: string[];
  formulaSections?: FormulaSection[];
  bookChapters: BookChapter[];
  topics: Topic[];
}

export type ExamCallType = 'first' | 'second_target' | 'second_reserve';

export type AgendaEventCategory =
  | 'general'
  | 'clase'
  | 'importante'
  | 'deberes';

export interface ExamMilestone {
  id: string;
  dateKey: string;
  timeLabel: string;
  endTimeLabel?: string;
  allDay?: boolean;
  subjectId: string;
  subjectName: string;
  shortCode: string;
  callLabel: string;
  callType: ExamCallType;
  specialBadge?: string;
  notes?: string;
  location?: string;
  eventKind?: 'exam' | 'event';
  eventCategory?: AgendaEventCategory;
  externalSource?: 'google' | 'ics';
}

export type ExerciseOutcome = 'solo' | 'hint' | 'blocked';

export interface ExerciseAttemptRecord {
  id: string;
  exerciseId: string;
  subjectId: string;
  topicId: string;
  outcome: ExerciseOutcome;
  xpEarned: number;
  durationSeconds: number;
  usedHint: boolean;
  timestamp: string;
  dateKey: string;
  missionBlockId?: string | null;
}

export interface ExerciseProgress {
  exerciseId: string;
  subjectId: string;
  topicId: string;
  bestOutcome: ExerciseOutcome | null;
  lastOutcome: ExerciseOutcome | null;
  attemptsCount: number;
  blockedCount: number;
  totalSecondsSpent: number;
  lastDurationSeconds: number;
  lastAttemptAt: string | null;
  inPendingEnemies: boolean;
}

export type MissionSlotIndex = 1 | 2 | 3 | 4;
export type MissionStatus = 'pending' | 'in_progress' | 'completed';
export type DayLoadMode = '8h' | '4h' | 'OFF';

export interface BlockTimeSlotConfig {
  slot: MissionSlotIndex;
  timeLabel: string;
}

export interface DailyMissionBlock {
  id: string;
  dateKey: string;
  slot: MissionSlotIndex;
  timeLabel: string;
  subjectId: string;
  topicId?: string;
  enabled: boolean;
  isManualOverride: boolean;
  status: MissionStatus;
  remainingSeconds: number;
  exercisesCompletedInBlock: number;
  completedAt?: string;
}

export interface DaySchedulePlan {
  dateKey: string;
  loadMode: DayLoadMode;
  note?: string;
  isManualModeOverride?: boolean;
  blocks: [
    DailyMissionBlock,
    DailyMissionBlock,
    DailyMissionBlock,
    DailyMissionBlock
  ];
}

export interface ChessSessionLog {
  id: string;
  dateKey: string;
  timestamp: string;
  minutes: number;
  note: string;
  unlockedByFullDay: boolean;
}

export interface EliteInstitutionGoal {
  id: string;
  acronym: string;
  name: string;
  subtitle: string;
  targetTag: string;
  customLogoBase64?: string;
  emblemVariant: 'crest' | 'columns' | 'laurel';
}

export interface PurposeAltarConfig {
  guidingQuote: string;
  guidingSubtitle: string;
  christCustomImageBase64?: string;
  christEmblemStyle: 'chi-rho' | 'ihs-cross';
  collapsedInToday: boolean;
  institutions: EliteInstitutionGoal[];
}

export interface SunTzuFactorNote {
  id: string;
  text: string;
  createdAt: string;
}

export type CompletedActivityKind =
  | 'block'
  | 'exercise'
  | 'chapter'
  | 'briefing'
  | 'dogma'
  | 'later_task'
  | 'sun_tzu'
  | 'chess'
  | 'homework'
  | 'manual_log';

export interface DailyHomeworkItem {
  id: string;
  dateKey: string;
  title: string;
  subjectId?: string;
  estimatedMinutes?: number;
  done: boolean;
  completedAt?: string;
  createdAt: string;
}

export interface CompletedActivityEvent {
  id: string;
  dateKey: string;
  kind: CompletedActivityKind;
  label: string;
  subjectId?: string;
  sourceKey?: string;
  timestamp: string;
}

export interface DoctrineLaterItem {
  id: string;
  text: string;
  done: boolean;
  completedDateKey?: string;
}

export type ActiveCombatFront = 'problems' | 'chill_reading' | 'dual_theory';

export interface ActiveBattleSession {
  missionBlockId: string | null;
  subjectId: string;
  topicId: string;
  exerciseId: string;
  frontMode: ActiveCombatFront;
  selectedChapterId?: string;
  onlyKeyExercisesFilter?: boolean;
  isReviewMode: boolean;
  missionRemainingSeconds: number;
  missionRunning: boolean;
  exerciseLimitMinutes: number;
  exerciseElapsedSeconds: number;
  exerciseRunning: boolean;
  hintRevealed: boolean;
  solutionRevealed: boolean;
  warnedMin5: boolean;
  warnedLimit: boolean;
  exercisesSolvedInSession: number;
  lastSyncedAt: number | null;
}

export type NavigationTab =
  | 'hoy'
  | 'briefing'
  | 'batalla'
  | 'mapa'
  | 'doctrina'
  | 'arsenal'
  | 'movil';

export interface CampaignState {
  version: number;
  campaignStartDate: string;
  campaignEndDate: string;
  targetExamDate: string;
  soundMuted: boolean;
  totalXp: number;
  organicaReserveActive: boolean;
  analiticaSecondCallActive?: boolean;
  blockTimeConfigs: [
    BlockTimeSlotConfig,
    BlockTimeSlotConfig,
    BlockTimeSlotConfig,
    BlockTimeSlotConfig
  ];
  subjects: SubjectConfig[];
  examMilestones: ExamMilestone[];
  dayPlans: Record<string, DaySchedulePlan>;
  exerciseProgress: Record<string, ExerciseProgress>;
  attemptHistory: ExerciseAttemptRecord[];
  completedBriefings: Record<string, boolean>;
  chessUnlockedDates: Record<string, boolean>;
  chessLogs: ChessSessionLog[];
  doctrineUserNotes: Record<string, SunTzuFactorNote[]>;
  completedActivities?: CompletedActivityEvent[];
  doctrineCompletedKeys?: Record<string, boolean>;
  doctrineLaterItems?: DoctrineLaterItem[];
  dailyHomework?: Record<string, DailyHomeworkItem[]>;
  updatedAt?: number;
  altar: PurposeAltarConfig;
  activeSession: ActiveBattleSession | null;
}
