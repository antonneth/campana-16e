export type WorldMode = 'study' | 'chess';

export type ChessWorldTab =
  | 'temario'
  | 'hoy'
  | 'calendario'
  | 'doctrina'
  | 'batalla';

export type ChessPillarId =
  | 'tactica'
  | 'estrategia'
  | 'finales'
  | 'maia'
  | 'psicologia'
  | 'reflexiones';

export type ChessMilestoneStatus = 'pending' | 'in_progress' | 'mastered';

export interface ChessBriefing {
  whatIs: string;
  meaning: string;
  usedFor: string;
  examples: string[];
}

export interface ChessPillarMilestone {
  id: string;
  title: string;
  detail?: string;
  minutesTarget?: number;
  isKeyItem?: boolean;
  status: ChessMilestoneStatus;
}

export interface ChessPillarTopic {
  id: string;
  title: string;
  briefing: ChessBriefing;
  items: ChessPillarMilestone[];
}

export interface ChessJournalEntry {
  id: string;
  dateKey: string;
  timestamp: string;
  title: string;
  tag?: string;
  content: string;
}

export interface ChessPillarConfig {
  id: ChessPillarId;
  name: string;
  shortCode: string;
  glyph: string;
  accentHex: string;
  priorityLabel: string;
  roleSubtitle: string;
  description: string;
  sessionsCompleted: number;
  totalMinutes: number;
  notes: string;
  briefing: ChessBriefing;
  topics: ChessPillarTopic[];
  milestones: ChessPillarMilestone[];
  entries: ChessJournalEntry[];
}

export type ChessDayLoadMode = '60m' | '90m' | '30m' | 'OFF';
export type ChessBlockSlot = 1 | 2 | 3;

export interface ChessDailyBlock {
  id: string;
  dateKey: string;
  slot: ChessBlockSlot;
  timeLabel: string;
  durationMinutes: number;
  pillarId: ChessPillarId;
  enabled: boolean;
  status: 'pending' | 'in_progress' | 'completed';
  completedAt?: string;
}

export interface ChessDayPlan {
  dateKey: string;
  loadMode: ChessDayLoadMode;
  primaryPillarId: ChessPillarId;
  secondaryPillarId?: ChessPillarId;
  activityTitle: string;
  targetMinutes: number;
  completed: boolean;
  completedAt?: string;
  minutesLogged: number;
  note: string;
  isManualOverride?: boolean;
  blocks: [ChessDailyBlock, ChessDailyBlock, ChessDailyBlock];
}

export interface ChessEventMilestone {
  id: string;
  dateKey: string;
  timeLabel: string;
  pillarId: ChessPillarId;
  title: string;
  kind: 'primary' | 'target';
}

export type ChessCompletedActivityKind =
  | 'block'
  | 'session'
  | 'objective'
  | 'rule'
  | 'step'
  | 'principle'
  | 'dogma'
  | 'journal'
  | 'later_item';

export interface ChessCompletedEvent {
  id: string;
  dateKey: string;
  kind: ChessCompletedActivityKind;
  label: string;
  pillarId?: ChessPillarId;
  sourceKey?: string;
  timestamp: string;
}

export interface ChessTrainingSessionLog {
  id: string;
  dateKey: string;
  timestamp: string;
  pillarId: ChessPillarId;
  durationMinutes: number;
  outcome?: 'solid' | 'review_needed';
  note: string;
}

export interface ChessDogmaItem {
  id: string;
  num: string;
  title: string;
  body: string;
}

export interface ChessLaterNoteItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
}

export interface ChessTimerState {
  activeBlockId: string | null;
  activeObjectiveId?: string | null;
  durationMinutes: number;
  remainingSeconds: number;
  running: boolean;
  selectedPillarId: ChessPillarId;
  sessionNote: string;
  lastSyncedAt: number | null;
}

export interface ChessWorldState {
  version: 2;
  pillars: ChessPillarConfig[];
  blockTimeLabels: [string, string, string];
  calendarPlans: Record<string, ChessDayPlan>;
  eventMilestones: ChessEventMilestone[];
  completedActivities: ChessCompletedEvent[];
  sessionLogs: ChessTrainingSessionLog[];
  dogmas: ChessDogmaItem[];
  dogmaDailyChecks: Record<string, boolean>;
  doctrineDailyChecks: Record<string, boolean>;
  ruleMastered: Record<number, boolean>;
  ruleNotes: Record<number, string>;
  principleNotes: Record<number, string>;
  laterItems: ChessLaterNoteItem[];
  timer: ChessTimerState;
}
