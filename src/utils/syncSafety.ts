import { CampaignState, CompletedActivityEvent, DailyHomeworkItem, ExamMilestone } from '../types/campaign';
import { ChessCompletedEvent, ChessWorldState } from '../types/chess';

export interface StudyQuickStats {
  completed: number;
  attempts: number;
  xp: number;
  homework: number;
  customEvents: number;
  score: number;
}

export function getStudyQuickStats(
  s: Partial<CampaignState> | null | undefined
): StudyQuickStats {
  if (!s) {
    return {
      completed: 0,
      attempts: 0,
      xp: 0,
      homework: 0,
      customEvents: 0,
      score: 0,
    };
  }
  const completed = s.completedActivities?.length || 0;
  const attempts = s.attemptHistory?.length || 0;
  const xp = Number(s.totalXp || 0);
  const homework = Object.values(s.dailyHomework || {}).reduce(
    (acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0),
    0
  );
  const customEvents = (s.examMilestones || []).filter(
    (e) => e.eventKind === 'event'
  ).length;
  return {
    completed,
    attempts,
    xp,
    homework,
    customEvents,
    score: completed * 2 + attempts * 2 + homework + customEvents * 2 + (xp > 0 ? 1 : 0),
  };
}

/**
 * Prevents an empty, reset, or stale browser/iPad tab from accidentally overwriting
 * a much more complete cloud state.
 */
export function isPotentiallyDestructivePush(
  local: CampaignState,
  cloudCompletedCount: number,
  cloudXp: number
): boolean {
  const ls = getStudyQuickStats(local);
  if (cloudCompletedCount >= 5 && ls.completed < cloudCompletedCount * 0.6) {
    return true;
  }
  if (cloudXp >= 150 && ls.xp < cloudXp * 0.5) {
    return true;
  }
  return false;
}

const CHAPTER_RANK: Record<string, number> = {
  pending: 0,
  read: 1,
  summarized: 2,
  mastered: 3,
};

function mergeCompletedActivities(
  a: CompletedActivityEvent[] | undefined,
  b: CompletedActivityEvent[] | undefined
): CompletedActivityEvent[] {
  const map = new Map<string, CompletedActivityEvent>();
  for (const item of [...(b || []), ...(a || [])]) {
    const key = item.sourceKey || item.id;
    const prev = map.get(key);
    if (!prev || String(item.timestamp || '') >= String(prev.timestamp || '')) {
      map.set(key, item);
    }
  }
  return Array.from(map.values());
}

function mergeHomeworkRecord(
  localMap: Record<string, DailyHomeworkItem[]> | undefined,
  cloudMap: Record<string, DailyHomeworkItem[]> | undefined
): Record<string, DailyHomeworkItem[]> {
  const out: Record<string, DailyHomeworkItem[]> = {};
  const keys = new Set([
    ...Object.keys(cloudMap || {}),
    ...Object.keys(localMap || {}),
  ]);
  for (const dk of keys) {
    const byId = new Map<string, DailyHomeworkItem>();
    for (const item of [...(cloudMap?.[dk] || []), ...(localMap?.[dk] || [])]) {
      const prev = byId.get(item.id);
      if (!prev) {
        byId.set(item.id, item);
      } else {
        byId.set(item.id, {
          ...prev,
          ...item,
          done: Boolean(prev.done || item.done),
          completedAt: item.completedAt || prev.completedAt,
        });
      }
    }
    const list = Array.from(byId.values());
    if (list.length > 0) out[dk] = list;
  }
  return out;
}

function mergeExamMilestones(
  localList: ExamMilestone[] | undefined,
  cloudList: ExamMilestone[] | undefined
): ExamMilestone[] {
  const byId = new Map<string, ExamMilestone>();
  for (const ev of [...(cloudList || []), ...(localList || [])]) {
    const prev = byId.get(ev.id);
    if (!prev) {
      byId.set(ev.id, ev);
    } else {
      // Keep local override cleanly while preserving non-empty notes/location
      byId.set(ev.id, {
        ...prev,
        ...ev,
        notes: ev.notes || prev.notes,
        location: ev.location || prev.location,
      });
    }
  }
  return Array.from(byId.values()).sort((x, y) =>
    `${x.dateKey} ${x.timeLabel}`.localeCompare(`${y.dateKey} ${y.timeLabel}`)
  );
}

/**
 * Non-destructive union merge: combines local device edits (e.g. from antonneth.github.io)
 * with cloud progress (e.g. PC's completed exercises) so nothing is dropped.
 */
export function mergeCampaignStatesSafe(
  local: CampaignState,
  cloud: Partial<CampaignState>
): CampaignState {
  const mergedDayPlans: CampaignState['dayPlans'] = {
    ...(cloud.dayPlans || {}),
    ...local.dayPlans,
  };
  const allDayKeys = new Set([
    ...Object.keys(cloud.dayPlans || {}),
    ...Object.keys(local.dayPlans || {}),
  ]);
  for (const dk of allDayKeys) {
    const lp = local.dayPlans[dk];
    const cp = cloud.dayPlans?.[dk];
    if (!lp && cp) {
      mergedDayPlans[dk] = cp;
      continue;
    }
    if (lp && cp) {
      const mergedBlocks = lp.blocks.map((lb, idx) => {
        const cb = cp.blocks?.[idx];
        if (!cb) return lb;
        const done = lb.status === 'completed' || cb.status === 'completed';
        return {
          ...lb,
          status: done ? ('completed' as const) : lb.status,
          exercisesCompletedInBlock: Math.max(
            lb.exercisesCompletedInBlock || 0,
            cb.exercisesCompletedInBlock || 0
          ),
          completedAt: lb.completedAt || cb.completedAt,
        };
      }) as typeof lp.blocks;
      mergedDayPlans[dk] = {
        ...cp,
        ...lp,
        note: lp.note || cp.note,
        blocks: mergedBlocks,
      };
    }
  }

  // Merge attempts deduplicated by id
  const attemptsMap = new Map<string, CampaignState['attemptHistory'][number]>();
  for (const att of [
    ...(cloud.attemptHistory || []),
    ...(local.attemptHistory || []),
  ]) {
    if (att?.id) attemptsMap.set(att.id, att);
  }
  const mergedAttempts = Array.from(attemptsMap.values()).sort((a, b) =>
    String(a.timestamp || '').localeCompare(String(b.timestamp || ''))
  );

  // Merge bookChapters progress (mastered > read > pending) & preserve notes
  const cloudSubjectMap = new Map(
    (cloud.subjects || []).map((s) => [s.subjectId, s])
  );
  const mergedSubjects = local.subjects.map((ls) => {
    const cs = cloudSubjectMap.get(ls.subjectId);
    if (!cs) return ls;
    const cloudChapterMap = new Map(
      (cs.bookChapters || []).map((c) => [c.id, c])
    );
    const localIds = new Set((ls.bookChapters || []).map((c) => c.id));
    const mergedChapters = (ls.bookChapters || []).map((lc) => {
      const cc = cloudChapterMap.get(lc.id);
      if (!cc) return lc;
      const lr = CHAPTER_RANK[lc.status] ?? 0;
      const cr = CHAPTER_RANK[cc.status] ?? 0;
      return {
        ...lc,
        status: cr > lr ? cc.status : lc.status,
        notes: lc.notes?.trim() ? lc.notes : cc.notes || '',
      };
    });
    for (const cc of cs.bookChapters || []) {
      if (!localIds.has(cc.id)) mergedChapters.push(cc);
    }

    return {
      ...ls,
      bookChapters: mergedChapters,
    };
  });

  // Merge exerciseProgress map (keep highest attemptsCount / bestOutcome)
  const mergedExerciseProgress: CampaignState['exerciseProgress'] = {
    ...(cloud.exerciseProgress || {}),
  };
  for (const [k, lp] of Object.entries(local.exerciseProgress || {})) {
    const cp = mergedExerciseProgress[k];
    if (!cp) {
      mergedExerciseProgress[k] = lp;
      continue;
    }
    const outcomeRank: Record<string, number> = { blocked: 1, hint: 2, solo: 3 };
    const lb = outcomeRank[lp.bestOutcome || ''] || 0;
    const cb = outcomeRank[cp.bestOutcome || ''] || 0;
    mergedExerciseProgress[k] = {
      ...cp,
      ...lp,
      bestOutcome: cb > lb ? cp.bestOutcome : lp.bestOutcome,
      attemptsCount: Math.max(lp.attemptsCount || 0, cp.attemptsCount || 0),
      blockedCount: Math.max(lp.blockedCount || 0, cp.blockedCount || 0),
      totalSecondsSpent: Math.max(
        lp.totalSecondsSpent || 0,
        cp.totalSecondsSpent || 0
      ),
      lastAttemptAt:
        String(lp.lastAttemptAt || '') >= String(cp.lastAttemptAt || '')
          ? lp.lastAttemptAt
          : cp.lastAttemptAt,
    };
  }

  // Merge completedBriefings & chessUnlockedDates (true wins)
  const mergedBriefings: Record<string, boolean> = {
    ...(cloud.completedBriefings || {}),
  };
  for (const [k, v] of Object.entries(local.completedBriefings || {})) {
    mergedBriefings[k] = Boolean(mergedBriefings[k] || v);
  }
  const mergedChessDates: Record<string, boolean> = {
    ...(cloud.chessUnlockedDates || {}),
  };
  for (const [k, v] of Object.entries(local.chessUnlockedDates || {})) {
    mergedChessDates[k] = Boolean(mergedChessDates[k] || v);
  }

  // Merge chessLogs union by id
  const chessLogsMap = new Map<string, CampaignState['chessLogs'][number]>();
  for (const cl of [...(cloud.chessLogs || []), ...(local.chessLogs || [])]) {
    if (cl?.id) chessLogsMap.set(cl.id, cl);
  }

  // Merge doctrine later items union by id
  const laterMap = new Map<
    string,
    NonNullable<CampaignState['doctrineLaterItems']>[number]
  >();
  for (const li of [
    ...(cloud.doctrineLaterItems || []),
    ...(local.doctrineLaterItems || []),
  ]) {
    const prev = laterMap.get(li.id);
    laterMap.set(
      li.id,
      prev ? { ...prev, ...li, done: Boolean(prev.done || li.done) } : li
    );
  }

  // Merge doctrineUserNotes union by id
  const mergedDoctrineNotes: CampaignState['doctrineUserNotes'] = {
    ...(cloud.doctrineUserNotes || {}),
  };
  for (const [k, list] of Object.entries(local.doctrineUserNotes || {})) {
    const byId = new Map<string, (typeof list)[number]>();
    for (const n of [...(cloud.doctrineUserNotes?.[k] || []), ...(list || [])]) {
      byId.set(n.id, n);
    }
    mergedDoctrineNotes[k] = Array.from(byId.values());
  }

  // Merge doctrineCompletedKeys union (true wins)
  const mergedDoctrineChecks: Record<string, boolean> = {
    ...(cloud.doctrineCompletedKeys || {}),
  };
  for (const [k, v] of Object.entries(local.doctrineCompletedKeys || {})) {
    mergedDoctrineChecks[k] = Boolean(mergedDoctrineChecks[k] || v);
  }

  return {
    ...local,
    totalXp: Math.max(local.totalXp || 0, cloud.totalXp || 0),
    subjects: mergedSubjects,
    dayPlans: mergedDayPlans,
    examMilestones: mergeExamMilestones(
      local.examMilestones,
      cloud.examMilestones
    ),
    dailyHomework: mergeHomeworkRecord(
      local.dailyHomework,
      cloud.dailyHomework
    ),
    exerciseProgress: mergedExerciseProgress,
    attemptHistory: mergedAttempts,
    completedBriefings: mergedBriefings,
    chessUnlockedDates: mergedChessDates,
    chessLogs: Array.from(chessLogsMap.values()),
    completedActivities: mergeCompletedActivities(
      local.completedActivities,
      cloud.completedActivities
    ),
    doctrineLaterItems: Array.from(laterMap.values()),
    doctrineUserNotes: mergedDoctrineNotes,
    doctrineCompletedKeys: mergedDoctrineChecks,
    updatedAt: Date.now(),
  };
}

export function mergeChessStatesSafe(
  local: ChessWorldState,
  cloud: Partial<ChessWorldState> | null | undefined
): ChessWorldState {
  if (!cloud) return local;
  const evMap = new Map<string, ChessCompletedEvent>();
  for (const ev of [
    ...(cloud.completedActivities || []),
    ...(local.completedActivities || []),
  ]) {
    evMap.set(ev.sourceKey || ev.id, ev);
  }

  const logMap = new Map<string, ChessWorldState['sessionLogs'][number]>();
  for (const lg of [...(cloud.sessionLogs || []), ...(local.sessionLogs || [])]) {
    logMap.set(lg.id, lg);
  }

  const mergedPlans = { ...(cloud.calendarPlans || {}), ...local.calendarPlans };
  for (const dk of Object.keys(cloud.calendarPlans || {})) {
    const lp = local.calendarPlans[dk];
    const cp = cloud.calendarPlans?.[dk];
    if (lp && cp) {
      mergedPlans[dk] = {
        ...cp,
        ...lp,
        completed: Boolean(lp.completed || cp.completed),
        blocks: lp.blocks.map((lb, i) => {
          const cb = cp.blocks?.[i];
          if (!cb) return lb;
          const done = lb.status === 'completed' || cb.status === 'completed';
          return {
            ...lb,
            status: done ? ('completed' as const) : lb.status,
            completedAt: lb.completedAt || cb.completedAt,
          };
        }) as typeof lp.blocks,
      };
    }
  }

  const cloudPillarMap = new Map((cloud.pillars || []).map((p) => [p.id, p]));
  const mergedPillars = local.pillars.map((lp) => {
    const cp = cloudPillarMap.get(lp.id);
    if (!cp) return lp;
    const entryMap = new Map<string, (typeof lp.entries)[number]>();
    for (const e of [...(cp.entries || []), ...(lp.entries || [])]) {
      entryMap.set(e.id, e);
    }
    return {
      ...lp,
      sessionsCompleted: Math.max(lp.sessionsCompleted, cp.sessionsCompleted),
      totalMinutes: Math.max(lp.totalMinutes, cp.totalMinutes),
      notes: lp.notes?.trim() ? lp.notes : cp.notes || '',
      entries: Array.from(entryMap.values()),
    };
  });

  const laterMap = new Map<string, ChessWorldState['laterItems'][number]>();
  for (const li of [...(cloud.laterItems || []), ...(local.laterItems || [])]) {
    const prev = laterMap.get(li.id);
    laterMap.set(
      li.id,
      prev ? { ...prev, ...li, done: Boolean(prev.done || li.done) } : li
    );
  }

  const msMap = new Map<string, ChessWorldState['eventMilestones'][number]>();
  for (const m of [
    ...(cloud.eventMilestones || []),
    ...(local.eventMilestones || []),
  ]) {
    msMap.set(m.id, m);
  }

  return {
    ...local,
    completedActivities: Array.from(evMap.values()),
    sessionLogs: Array.from(logMap.values()),
    calendarPlans: mergedPlans,
    pillars: mergedPillars,
    laterItems: Array.from(laterMap.values()),
    eventMilestones: Array.from(msMap.values()),
  };
}

export function downloadProgressBackupFile(
  studyState: CampaignState,
  chessState: ChessWorldState
): void {
  const stamp = new Date().toISOString().slice(0, 10);
  const payload = {
    app: 'campana-16e',
    version: 1,
    exportedAt: new Date().toISOString(),
    studyState,
    chessState,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `campana-16e-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function parseProgressBackupFile(raw: string): {
  studyState: Partial<CampaignState> | null;
  chessState: Partial<ChessWorldState> | null;
} | null {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.studyState && typeof parsed.studyState === 'object') {
      return {
        studyState: parsed.studyState as Partial<CampaignState>,
        chessState:
          parsed.chessState && typeof parsed.chessState === 'object'
            ? (parsed.chessState as Partial<ChessWorldState>)
            : null,
      };
    }
    if (typeof parsed.campana_16e_arte_guerra_v9 === 'string') {
      return {
        studyState: JSON.parse(
          parsed.campana_16e_arte_guerra_v9
        ) as Partial<CampaignState>,
        chessState:
          typeof parsed.chess_world_state_v1 === 'string'
            ? (JSON.parse(parsed.chess_world_state_v1) as Partial<ChessWorldState>)
            : null,
      };
    }
    if (Array.isArray(parsed.subjects) && parsed.dayPlans) {
      return { studyState: parsed as Partial<CampaignState>, chessState: null };
    }
    return null;
  } catch {
    return null;
  }
}
