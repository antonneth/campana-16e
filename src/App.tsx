import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActiveBattleSession,
  ActiveCombatFront,
  BlockTimeSlotConfig,
  BookChapterStatus,
  CampaignState,
  CompletedActivityEvent,
  DailyMissionBlock,
  DayLoadMode,
  ExerciseAttemptRecord,
  ExerciseOutcome,
  ImportedSubjectPackage,
  NavigationTab,
  PurposeAltarConfig,
  SubjectConfig,
} from './types/campaign';
import {
  CURRENT_SCHEMA_VERSION,
  createInitialCampaignState,
  loadCampaignState,
  normalizeRestoredState,
  saveCampaignState,
} from './utils/storage';
import {
  CAMPAIGN_END_KEY,
  CAMPAIGN_START_KEY,
  generatePhase2Schedule,
} from './utils/scheduleGenerator';
import {
  formatLocalDateKey,
  getConqueredExercisesCount,
  getRankInfo,
} from './utils/rankSystem';
import { mergePackagesIntoSubjects } from './utils/jsonValidator';
import { soundEngine } from './utils/soundEngine';
import { HeaderHUD } from './components/HeaderHUD';
import { TodayCommandView } from './components/TodayCommandView';
import { CampaignMapView } from './components/CampaignMapView';
import { SubjectTreeView } from './components/SubjectTreeView';
import { BattlefieldView } from './components/BattlefieldView';
import { DoctrineSunTzuView } from './components/DoctrineSunTzuView';
import {
  FocusGuardView,
  getAutoFocusGuardEnabled,
  triggerFocusGuardFocusModeSilently,
} from './components/FocusGuardView';
import {
  ChessBlockSlot,
  ChessCompletedEvent,
  ChessDailyBlock,
  ChessDayLoadMode,
  ChessDayPlan,
  ChessEventMilestone,
  ChessJournalEntry,
  ChessMilestoneStatus,
  ChessPillarId,
  ChessTimerState,
  ChessWorldState,
  WorldMode,
} from './types/chess';
import {
  CHESS_WORLD_STORAGE_KEY,
  buildBlocksForDay,
  getOrCreateChessDayPlan,
  loadChessWorldState,
  saveChessWorldState,
} from './utils/chessStorage';
import { getDailyChessPadlockStatus } from './utils/chessPadlock';
import {
  DynamicResolutionResult,
  GEMINI_API_KEY_STORAGE,
  clearStoredGeminiApiKey,
  getStoredGeminiApiKey,
  setStoredGeminiApiKey,
} from './services/geminiSolver';
import { ChessPadlockModal } from './components/chess/ChessPadlockModal';
import { ChessPawnTransition } from './components/chess/ChessPawnTransition';
import { ChessWorldApp } from './components/chess/ChessWorldApp';
import {
  MobileSyncHubView,
  SyncStatusInfo,
} from './components/MobileSyncHubView';
import {
  CloudSession,
  CloudSyncStatusInfo,
  checkGitHubOAuthEnabled,
  completeGitHubOAuthCallbackIfPresent,
  fetchCloudMeta,
  loadStoredCloudSession,
  pullCloudState,
  pushCloudState,
  signInCloud,
  signOutCloud,
  signUpCloud,
  startGitHubOAuth,
} from './utils/supabaseCloudSync';
import {
  downloadProgressBackupFile,
  getStudyQuickStats,
  isPotentiallyDestructivePush,
  mergeCampaignStatesSafe,
  mergeChessStatesSafe,
} from './utils/syncSafety';
import { ExamMilestone } from './types/campaign';

const SUPABASE_LAST_REV_KEY = 'campana_supabase_last_rev_v1';

function countStudyProgressScore(s: Partial<CampaignState> | null | undefined): number {
  return getStudyQuickStats(s).score;
}

function hasAnyStudyProgress(s: CampaignState): boolean {
  return (
    (s.completedActivities?.length || 0) > 0 ||
    s.attemptHistory.length > 0 ||
    s.totalXp > 0 ||
    Object.keys(s.dailyHomework || {}).length > 0 ||
    s.examMilestones.some((e) => e.eventKind === 'event')
  );
}

function hasAnyChessProgress(c: ChessWorldState): boolean {
  return c.sessionLogs.length > 0 || Object.keys(c.calendarPlans).length > 0;
}

function readStoredCloudRev(): number {
  try {
    const raw = window.localStorage.getItem(SUPABASE_LAST_REV_KEY);
    const num = Number(raw || 0);
    return Number.isFinite(num) ? num : 0;
  } catch {
    return 0;
  }
}

function writeStoredCloudRev(rev: number): void {
  try {
    window.localStorage.setItem(SUPABASE_LAST_REV_KEY, String(rev));
  } catch {
    // Ignore storage errors
  }
}

function quickStateFingerprint(study: unknown, chess: unknown): string {
  const sClean =
    study && typeof study === 'object'
      ? { ...(study as Record<string, unknown>), updatedAt: 0 }
      : study;
  const raw = `${JSON.stringify(sClean)}|${JSON.stringify(chess)}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return `${raw.length}:${(hash >>> 0).toString(16)}`;
}

export const App: React.FC = () => {
  const [state, setState] = useState<CampaignState>(() => loadCampaignState());
  const [chessState, setChessState] = useState<ChessWorldState>(() =>
    loadChessWorldState()
  );
  const [worldMode, setWorldMode] = useState<WorldMode>('study');
  const [pawnTransition, setPawnTransition] = useState<
    'to-chess' | 'to-study' | null
  >(null);
  const [showChessPadlockModal, setShowChessPadlockModal] =
    useState<boolean>(false);
  const [geminiApiKey, setGeminiApiKey] = useState<string>(() =>
    getStoredGeminiApiKey()
  );
  const [geminiCache, setGeminiCache] = useState<
    Record<string, DynamicResolutionResult>
  >({});
  const [activeTab, setActiveTab] = useState<NavigationTab>('briefing');
  const [isMobileRoute, setIsMobileRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    /^#\/?movil/i.test(window.location.hash || '')
  );
  const [syncInfo, setSyncInfo] = useState<SyncStatusInfo>({
    connected: false,
    serverRev: 0,
    lastSyncedAt: null,
    lanUrls: [],
    tailscaleUrl: null,
    wifiUrl: null,
  });
  const [cloudSession, setCloudSession] = useState<CloudSession | null>(() =>
    loadStoredCloudSession()
  );
  const [cloudSync, setCloudSync] = useState<CloudSyncStatusInfo>(() => {
    const initial = loadStoredCloudSession();
    return {
      signedIn: Boolean(initial),
      email: initial?.user.email || null,
      handle: initial?.user.handle || null,
      provider: initial?.user.provider || null,
      githubEnabled: null,
      connected: false,
      busy: false,
      revision: readStoredCloudRev(),
      lastSyncedAt: null,
      error: null,
      infoMessage: null,
      overwriteBlocked: false,
    };
  });
  const cloudSessionRef = useRef<CloudSession | null>(cloudSession);
  const cloudRevRef = useRef<number>(readStoredCloudRev());
  const cloudBaselineRef = useRef<{ completed: number; xp: number }>({
    completed: 0,
    xp: 0,
  });
  const cloudHydratedRef = useRef<boolean>(false);
  const suppressNextCloudPushRef = useRef<boolean>(false);
  const lastCloudFingerprintRef = useRef<string>('');
  const stateRef = useRef<CampaignState>(state);
  const chessStateRef = useRef<ChessWorldState>(chessState);

  useEffect(() => {
    cloudSessionRef.current = cloudSession;
  }, [cloudSession]);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);
  useEffect(() => {
    chessStateRef.current = chessState;
  }, [chessState]);
  const [briefingSubjectFocus, setBriefingSubjectFocus] = useState<
    string | undefined
  >(undefined);
  const [focusGuardMinimal, setFocusGuardMinimal] = useState<boolean>(false);
  const [screenFlash, setScreenFlash] = useState<{
    id: number;
    tone: 'green' | 'red';
  } | null>(null);

  const triggerScreenFlash = useCallback((tone: 'green' | 'red' = 'green') => {
    setScreenFlash({ id: Date.now(), tone });
  }, []);

  const getActiveCampaignDateKey = useCallback((): string => {
    const real = formatLocalDateKey();
    if (real < CAMPAIGN_START_KEY) return CAMPAIGN_START_KEY;
    if (real > CAMPAIGN_END_KEY) return CAMPAIGN_END_KEY;
    return real;
  }, []);

  const upsertCompletedEvent = (
    list: CompletedActivityEvent[] | undefined,
    event: CompletedActivityEvent
  ): CompletedActivityEvent[] => {
    const base = list || [];
    if (!event.sourceKey) return [...base, event];
    const filtered = base.filter((x) => x.sourceKey !== event.sourceKey);
    return [...filtered, event];
  };

  const removeCompletedEventBySource = (
    list: CompletedActivityEvent[] | undefined,
    sourceKey: string
  ): CompletedActivityEvent[] => {
    return (list || []).filter((x) => x.sourceKey !== sourceKey);
  };

  // Live HMR / schema upgrade so an already-open tab immediately gets new colors & Feb 28 schedule
  useEffect(() => {
    if (state.version !== CURRENT_SCHEMA_VERSION) {
      setState((prev) =>
        normalizeRestoredState(
          prev as unknown as Partial<CampaignState> & Record<string, unknown>
        )
      );
    }
  }, [state.version]);

  const mirrorHydratedRef = useRef<boolean>(false);
  const localRevRef = useRef<number>(0);
  const suppressNextPushRef = useRef<boolean>(false);

  // Hash route listener so `#/movil` opens the clean Mobile/Tablet calendar view
  useEffect(() => {
    const onHash = () => {
      setIsMobileRoute(/^#\/?movil/i.test(window.location.hash || ''));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const pullFullMirror = useCallback(async (onlyIfNewer = false) => {
    try {
      const res = await window.fetch('/__state_mirror', { cache: 'no-store' });
      if (!res.ok) return;
      const mirror = (await res.json()) as {
        campana_16e_arte_guerra_v9?: string;
        chess_world_state_v1?: string;
        serverRev?: number;
        updatedAt?: number;
        lanUrls?: string[];
        tailscaleUrl?: string | null;
        wifiUrl?: string | null;
      };
      const srvRev = Number(mirror.serverRev || 0);
      setSyncInfo({
        connected: true,
        serverRev: srvRev,
        lastSyncedAt: Date.now(),
        lanUrls: Array.isArray(mirror.lanUrls) ? mirror.lanUrls : [],
        tailscaleUrl: mirror.tailscaleUrl ?? null,
        wifiUrl: mirror.wifiUrl ?? null,
      });

      if (onlyIfNewer && srvRev <= localRevRef.current) return;

      const studyRaw = mirror.campana_16e_arte_guerra_v9;
      let nextStudyObj: unknown = stateRef.current;
      if (studyRaw) {
        suppressNextPushRef.current = true;
        suppressNextCloudPushRef.current = true;
        window.localStorage.setItem('campana_16e_arte_guerra_v9', studyRaw);
        const loadedS = loadCampaignState();
        nextStudyObj = loadedS;
        setState(loadedS);
      }
      const chessRaw = mirror.chess_world_state_v1;
      let nextChessObj: unknown = chessStateRef.current;
      if (chessRaw) {
        suppressNextPushRef.current = true;
        suppressNextCloudPushRef.current = true;
        window.localStorage.setItem(CHESS_WORLD_STORAGE_KEY, chessRaw);
        const loadedC = loadChessWorldState();
        nextChessObj = loadedC;
        setChessState(loadedC);
      }
      lastCloudFingerprintRef.current = quickStateFingerprint(
        nextStudyObj,
        nextChessObj
      );
      localRevRef.current = Math.max(localRevRef.current, srvRev);
    } catch {
      setSyncInfo((p) => ({ ...p, connected: false }));
    }
  }, []);

  // Initial hydrate: pull from server mirror if local device is fresh (mobile/tablet/new origin)
  useEffect(() => {
    let cancelled = false;
    const isFreshStudy =
      (state.completedActivities?.length || 0) === 0 &&
      state.attemptHistory.length === 0 &&
      state.totalXp === 0;

    (async () => {
      try {
        const res = await window.fetch('/__state_mirror', { cache: 'no-store' });
        if (!res.ok) {
          mirrorHydratedRef.current = true;
          return;
        }
        const mirror = (await res.json()) as {
          campana_16e_arte_guerra_v9?: string;
          chess_world_state_v1?: string;
          serverRev?: number;
          lanUrls?: string[];
          tailscaleUrl?: string | null;
          wifiUrl?: string | null;
        };
        if (cancelled) return;
        const srvRev = Number(mirror.serverRev || 0);
        localRevRef.current = srvRev;
        setSyncInfo({
          connected: true,
          serverRev: srvRev,
          lastSyncedAt: Date.now(),
          lanUrls: Array.isArray(mirror.lanUrls) ? mirror.lanUrls : [],
          tailscaleUrl: mirror.tailscaleUrl ?? null,
          wifiUrl: mirror.wifiUrl ?? null,
        });

        if (isFreshStudy) {
          const studyRaw = mirror.campana_16e_arte_guerra_v9;
          if (studyRaw) {
            suppressNextPushRef.current = true;
            window.localStorage.setItem('campana_16e_arte_guerra_v9', studyRaw);
            setState(loadCampaignState());
          }
          const chessRaw = mirror.chess_world_state_v1;
          if (chessRaw) {
            suppressNextPushRef.current = true;
            window.localStorage.setItem(CHESS_WORLD_STORAGE_KEY, chessRaw);
            setChessState(loadChessWorldState());
          }
        }
      } catch {
        // Plain GitHub Pages / offline mode
      } finally {
        mirrorHydratedRef.current = true;
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist every study state change automatically to localStorage (unchanged keys)
  useEffect(() => {
    saveCampaignState(state);
  }, [state]);

  // Persist every chess state change strictly under chess_* keys
  useEffect(() => {
    saveChessWorldState(chessState);
  }, [chessState]);

  // Push local changes to server mirror (debounced) so PC <-> Mobile <-> iPad stay synchronized
  useEffect(() => {
    if (!mirrorHydratedRef.current) return;
    if (suppressNextPushRef.current) {
      suppressNextPushRef.current = false;
      return;
    }
    const hasStudyProgress =
      (state.completedActivities?.length || 0) > 0 ||
      state.attemptHistory.length > 0 ||
      state.totalXp > 0 ||
      Object.keys(state.dailyHomework || {}).length > 0 ||
      state.examMilestones.some((e) => e.eventKind === 'event');
    const hasChessProgress =
      chessState.sessionLogs.length > 0 ||
      Object.keys(chessState.calendarPlans).length > 0;
    if (!hasStudyProgress && !hasChessProgress) return;

    const timer = window.setTimeout(async () => {
      try {
        const payload: Record<string, string> = {};
        if (hasStudyProgress) {
          payload['campana_16e_arte_guerra_v9'] = JSON.stringify(state);
        }
        if (hasChessProgress) {
          payload[CHESS_WORLD_STORAGE_KEY] = JSON.stringify(chessState);
        }
        const res = await window.fetch('/__state_mirror', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const ack = (await res.json()) as { serverRev?: number };
          if (typeof ack.serverRev === 'number') {
            localRevRef.current = Math.max(localRevRef.current, ack.serverRev);
            setSyncInfo((p) => ({
              ...p,
              connected: true,
              serverRev: localRevRef.current,
              lastSyncedAt: Date.now(),
            }));
          }
        }
      } catch {
        setSyncInfo((p) => ({ ...p, connected: false }));
      }
    }, 550);
    return () => window.clearTimeout(timer);
  }, [state, chessState]);

  // Lightweight live sync polling (only downloads full payload if another device updated serverRev)
  useEffect(() => {
    const poll = window.setInterval(async () => {
      try {
        const res = await window.fetch('/__state_meta', { cache: 'no-store' });
        if (!res.ok) return;
        const meta = (await res.json()) as {
          serverRev?: number;
          lanUrls?: string[];
          tailscaleUrl?: string | null;
          wifiUrl?: string | null;
        };
        const srvRev = Number(meta.serverRev || 0);
        setSyncInfo((p) => ({
          ...p,
          connected: true,
          serverRev: srvRev,
          lanUrls: Array.isArray(meta.lanUrls) ? meta.lanUrls : p.lanUrls,
          tailscaleUrl: meta.tailscaleUrl ?? p.tailscaleUrl,
          wifiUrl: meta.wifiUrl ?? p.wifiUrl,
        }));
        if (srvRev > localRevRef.current) {
          await pullFullMirror(true);
        }
      } catch {
        setSyncInfo((p) => ({ ...p, connected: false }));
      }
    }, 4000);
    return () => window.clearInterval(poll);
  }, [pullFullMirror]);

  // --- Supabase 24/7 Cloud Sync (PC <-> Mobile <-> iPad even when PC is off) ---
  const applyCloudRowToLocal = useCallback(
    (studyRaw: unknown, chessRaw: unknown, rev: number) => {
      let updated = false;
      let nextStudyObj: unknown = stateRef.current;
      let nextChessObj: unknown = chessStateRef.current;
      if (studyRaw && typeof studyRaw === 'object') {
        suppressNextPushRef.current = true;
        suppressNextCloudPushRef.current = true;
        window.localStorage.setItem(
          'campana_16e_arte_guerra_v9',
          JSON.stringify(studyRaw)
        );
        const loadedS = loadCampaignState();
        nextStudyObj = loadedS;
        stateRef.current = loadedS;
        setState(loadedS);
        updated = true;
      }
      if (chessRaw && typeof chessRaw === 'object') {
        suppressNextPushRef.current = true;
        suppressNextCloudPushRef.current = true;
        window.localStorage.setItem(
          CHESS_WORLD_STORAGE_KEY,
          JSON.stringify(chessRaw)
        );
        const loadedC = loadChessWorldState();
        nextChessObj = loadedC;
        chessStateRef.current = loadedC;
        setChessState(loadedC);
        updated = true;
      }
      lastCloudFingerprintRef.current = quickStateFingerprint(
        nextStudyObj,
        nextChessObj
      );
      cloudRevRef.current = Math.max(cloudRevRef.current, rev);
      writeStoredCloudRev(cloudRevRef.current);
      return updated;
    },
    []
  );

  const runCloudPush = useCallback(
    async (
      activeSession: CloudSession,
      options?: { forceBypassGuard?: boolean }
    ) => {
      const currentFp = quickStateFingerprint(
        stateRef.current,
        chessStateRef.current
      );
      if (
        !options?.forceBypassGuard &&
        currentFp === lastCloudFingerprintRef.current
      ) {
        return true;
      }
      if (
        !options?.forceBypassGuard &&
        isPotentiallyDestructivePush(
          stateRef.current,
          cloudBaselineRef.current.completed,
          cloudBaselineRef.current.xp
        )
      ) {
        setCloudSync((p) => ({
          ...p,
          busy: false,
          overwriteBlocked: true,
          error:
            'Protección anti-borrado activada: este dispositivo tiene menos progreso que la nube. Pulsa «Sincronizar / Fusionar» para no perder nada.',
        }));
        return false;
      }
      const pushed = await pushCloudState(
        activeSession,
        stateRef.current,
        chessStateRef.current
      );
      if (pushed.unauthorized) {
        setCloudSession(null);
        cloudSessionRef.current = null;
        cloudHydratedRef.current = false;
        setCloudSync((p) => ({
          ...p,
          signedIn: false,
          email: null,
          handle: null,
          provider: null,
          connected: false,
          busy: false,
          revision: 0,
          lastSyncedAt: null,
          overwriteBlocked: false,
          error: 'Tu sesión en la nube expiró. Vuelve a iniciar sesión.',
          infoMessage: null,
        }));
        return false;
      }
      if (pushed.session && pushed.session.accessToken !== activeSession.accessToken) {
        setCloudSession(pushed.session);
        cloudSessionRef.current = pushed.session;
      }
      const pushedStats = getStudyQuickStats(stateRef.current);
      lastCloudFingerprintRef.current = currentFp;
      cloudBaselineRef.current = {
        completed: pushedStats.completed,
        xp: pushedStats.xp,
      };
      cloudRevRef.current = Math.max(cloudRevRef.current, pushed.revision);
      writeStoredCloudRev(cloudRevRef.current);
      setCloudSync((p) => ({
        ...p,
        signedIn: true,
        email: pushed.session?.user.email || p.email,
        handle: pushed.session?.user.handle || p.handle,
        provider: pushed.session?.user.provider || p.provider,
        connected: true,
        busy: false,
        revision: cloudRevRef.current,
        lastSyncedAt: Date.now(),
        error: null,
        overwriteBlocked: false,
      }));
      return true;
    },
    []
  );

  const hydrateFromCloud = useCallback(
    async (sessionArg: CloudSession, mode: 'startup' | 'login' | 'poll' | 'manual') => {
      if (mode !== 'poll') {
        setCloudSync((p) => ({
          ...p,
          signedIn: true,
          email: sessionArg.user.email,
          handle: sessionArg.user.handle || null,
          provider: sessionArg.user.provider || null,
          busy: true,
          error: null,
          infoMessage: null,
        }));
      }
      try {
        const res = await pullCloudState(sessionArg);
        if (res.unauthorized || !res.session) {
          setCloudSession(null);
          cloudSessionRef.current = null;
          cloudHydratedRef.current = false;
          setCloudSync((p) => ({
            ...p,
            signedIn: false,
            email: null,
            handle: null,
            provider: null,
            connected: false,
            busy: false,
            revision: 0,
            lastSyncedAt: null,
            overwriteBlocked: false,
            error: 'Sesión expirada. Vuelve a iniciar sesión.',
            infoMessage: null,
          }));
          return;
        }
        const validSession = res.session;
        if (validSession.accessToken !== sessionArg.accessToken) {
          setCloudSession(validSession);
          cloudSessionRef.current = validSession;
        }
        const row = res.row;
        const curStudy = stateRef.current;
        const curChess = chessStateRef.current;
        const localHasData =
          hasAnyStudyProgress(curStudy) || hasAnyChessProgress(curChess);

        if (!row || !row.exists) {
          await runCloudPush(validSession, { forceBypassGuard: true });
          cloudHydratedRef.current = true;
          if (mode !== 'poll') {
            setCloudSync((p) => ({
              ...p,
              infoMessage: 'Progreso inicial subido a tu nube privada.',
            }));
          }
          return;
        }

        const cloudStats = getStudyQuickStats(
          row.studyState as Partial<CampaignState> | null
        );
        cloudBaselineRef.current = {
          completed: cloudStats.completed,
          xp: cloudStats.xp,
        };
        const cloudScore = countStudyProgressScore(
          row.studyState as Partial<CampaignState> | null
        );
        const cloudHasData = cloudScore > 0 || Boolean(row.chessState);

        if (mode === 'poll') {
          if (row.revision > cloudRevRef.current) {
            applyCloudRowToLocal(row.studyState, row.chessState, row.revision);
          }
          setCloudSync((p) => ({
            ...p,
            signedIn: true,
            email: validSession.user.email,
            handle: validSession.user.handle || null,
            provider: validSession.user.provider || null,
            connected: true,
            busy: false,
            revision: cloudRevRef.current,
            lastSyncedAt: Date.now(),
            error: null,
          }));
          cloudHydratedRef.current = true;
          return;
        }

        if (!localHasData && cloudHasData) {
          applyCloudRowToLocal(row.studyState, row.chessState, row.revision);
          setCloudSync((p) => ({
            ...p,
            signedIn: true,
            email: validSession.user.email,
            handle: validSession.user.handle || null,
            provider: validSession.user.provider || null,
            connected: true,
            busy: false,
            revision: cloudRevRef.current,
            lastSyncedAt: Date.now(),
            error: null,
            overwriteBlocked: false,
            infoMessage: 'Progreso descargado de la nube.',
          }));
        } else if (localHasData && !cloudHasData) {
          await runCloudPush(validSession, { forceBypassGuard: true });
          setCloudSync((p) => ({
            ...p,
            infoMessage: 'Progreso local subido a la nube.',
          }));
        } else if (mode === 'login' || mode === 'manual' || row.revision > cloudRevRef.current) {
          // Non-destructive safe union merge: NEVER loses edits made on antonneth.github.io OR PC progress!
          const cloudFp = quickStateFingerprint(row.studyState, row.chessState);
          const mergedStudy = row.studyState
            ? mergeCampaignStatesSafe(
                curStudy,
                row.studyState as Partial<CampaignState>
              )
            : curStudy;
          const mergedChess = mergeChessStatesSafe(
            curChess,
            row.chessState as Partial<ChessWorldState> | null
          );
          const mergedFp = quickStateFingerprint(mergedStudy, mergedChess);
          const mergedStats = getStudyQuickStats(mergedStudy);
          applyCloudRowToLocal(mergedStudy, mergedChess, row.revision);
          cloudBaselineRef.current = {
            completed: mergedStats.completed,
            xp: mergedStats.xp,
          };
          if (mergedFp !== cloudFp) {
            await runCloudPush(validSession, { forceBypassGuard: true });
          } else {
            lastCloudFingerprintRef.current = mergedFp;
          }
          setCloudSync((p) => ({
            ...p,
            signedIn: true,
            email: validSession.user.email,
            handle: validSession.user.handle || null,
            provider: validSession.user.provider || null,
            connected: true,
            busy: false,
            revision: cloudRevRef.current,
            lastSyncedAt: Date.now(),
            error: null,
            overwriteBlocked: false,
            infoMessage:
              mergedFp !== cloudFp
                ? 'Datos fusionados y sincronizados.'
                : 'Todo al día.',
          }));
        } else {
          lastCloudFingerprintRef.current = quickStateFingerprint(
            stateRef.current,
            chessStateRef.current
          );
          setCloudSync((p) => ({
            ...p,
            signedIn: true,
            email: validSession.user.email,
            handle: validSession.user.handle || null,
            provider: validSession.user.provider || null,
            connected: true,
            busy: false,
            revision: Math.max(cloudRevRef.current, row.revision),
            lastSyncedAt: Date.now(),
            error: null,
            overwriteBlocked: false,
          }));
        }
        cloudHydratedRef.current = true;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setCloudSync((p) => ({
          ...p,
          connected: false,
          busy: false,
          error: msg.includes('fetch')
            ? 'Sin conexión con Supabase. Comprueba internet o FocusGuard.'
            : msg,
        }));
      }
    },
    [applyCloudRowToLocal, runCloudPush]
  );

  // Check GitHub OAuth availability + finish callback (?code=...) + initial cloud hydration
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const ghEnabledPromise = checkGitHubOAuthEnabled();
      const cb = await completeGitHubOAuthCallbackIfPresent();
      const ghEnabled = await ghEnabledPromise;
      if (cancelled) return;
      setCloudSync((p) => ({ ...p, githubEnabled: ghEnabled }));

      if (cb.handled) {
        if (cb.session) {
          cloudRevRef.current = 0;
          try {
            window.localStorage.removeItem(SUPABASE_LAST_REV_KEY);
          } catch {
            // Ignore
          }
          setCloudSession(cb.session);
          cloudSessionRef.current = cb.session;
          await hydrateFromCloud(cb.session, 'login');
          return;
        }
        if (cb.error) {
          setCloudSync((p) => ({ ...p, error: cb.error || null }));
        }
      }

      if (!cloudSession) {
        cloudHydratedRef.current = false;
        return;
      }
      await hydrateFromCloud(cloudSession, 'startup');
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced auto-push to Supabase ONLY when state content actually changed
  useEffect(() => {
    const active = cloudSessionRef.current;
    if (!active || !cloudHydratedRef.current) return;
    if (suppressNextCloudPushRef.current) {
      suppressNextCloudPushRef.current = false;
      return;
    }
    const fp = quickStateFingerprint(state, chessState);
    if (fp === lastCloudFingerprintRef.current) {
      return;
    }
    const timer = window.setTimeout(() => {
      const latest = cloudSessionRef.current;
      if (latest && cloudHydratedRef.current) {
        runCloudPush(latest).catch(() => {
          setCloudSync((p) => ({
            ...p,
            connected: false,
            busy: false,
            error: 'No se pudo subir el último cambio a la nube.',
          }));
        });
      }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [state, chessState, runCloudPush]);

  // Lightweight 8s cloud revision polling
  useEffect(() => {
    if (!cloudSession) return;
    const poll = window.setInterval(async () => {
      const active = cloudSessionRef.current;
      if (!active) return;
      try {
        const res = await fetchCloudMeta(active);
        if (res.unauthorized || !res.session) {
          setCloudSession(null);
          cloudSessionRef.current = null;
          cloudHydratedRef.current = false;
          setCloudSync((p) => ({
            ...p,
            signedIn: false,
            connected: false,
            busy: false,
          }));
          return;
        }
        if (res.session.accessToken !== active.accessToken) {
          setCloudSession(res.session);
          cloudSessionRef.current = res.session;
        }
        if (res.meta) {
          setCloudSync((p) => ({
            ...p,
            connected: true,
            email: res.session?.user.email || p.email,
          }));
          if (res.meta.exists && res.meta.revision > cloudRevRef.current) {
            await hydrateFromCloud(res.session, 'poll');
          }
        }
      } catch {
        setCloudSync((p) => ({ ...p, connected: false }));
      }
    }, 8000);
    return () => window.clearInterval(poll);
  }, [cloudSession, hydrateFromCloud]);

  const handleCloudSignIn = useCallback(
    async (email: string, password: string) => {
      setCloudSync((p) => ({ ...p, busy: true, error: null, infoMessage: null }));
      const res = await signInCloud(email, password);
      if (!res.ok) {
        setCloudSync((p) => ({ ...p, busy: false, error: res.error }));
        return;
      }
      cloudRevRef.current = 0;
      try {
        window.localStorage.removeItem(SUPABASE_LAST_REV_KEY);
      } catch {
        // Ignore
      }
      setCloudSession(res.session);
      cloudSessionRef.current = res.session;
      await hydrateFromCloud(res.session, 'login');
    },
    [hydrateFromCloud]
  );

  const handleCloudSignUp = useCallback(
    async (email: string, password: string) => {
      setCloudSync((p) => ({ ...p, busy: true, error: null, infoMessage: null }));
      const res = await signUpCloud(email, password);
      if (!res.ok) {
        setCloudSync((p) => ({ ...p, busy: false, error: res.error }));
        return;
      }
      if (!res.session) {
        setCloudSync((p) => ({
          ...p,
          busy: false,
          error: null,
          infoMessage: res.message,
        }));
        return;
      }
      cloudRevRef.current = 0;
      try {
        window.localStorage.removeItem(SUPABASE_LAST_REV_KEY);
      } catch {
        // Ignore
      }
      setCloudSession(res.session);
      cloudSessionRef.current = res.session;
      await hydrateFromCloud(res.session, 'login');
    },
    [hydrateFromCloud]
  );

  const handleCloudSignOut = useCallback(async () => {
    const active = cloudSessionRef.current;
    setCloudSync((p) => ({ ...p, busy: true }));
    await signOutCloud(active);
    cloudSessionRef.current = null;
    cloudHydratedRef.current = false;
    cloudRevRef.current = 0;
    cloudBaselineRef.current = { completed: 0, xp: 0 };
    try {
      window.localStorage.removeItem(SUPABASE_LAST_REV_KEY);
    } catch {
      // Ignore
    }
    setCloudSession(null);
    setCloudSync((p) => ({
      ...p,
      signedIn: false,
      email: null,
      handle: null,
      provider: null,
      connected: false,
      busy: false,
      revision: 0,
      lastSyncedAt: null,
      error: null,
      overwriteBlocked: false,
      infoMessage: 'Sesión cerrada en este dispositivo. Tus datos locales siguen intactos.',
    }));
  }, []);

  const handleCloudGitHubSignIn = useCallback(async () => {
    setCloudSync((p) => ({ ...p, busy: true, error: null, infoMessage: null }));
    const res = await startGitHubOAuth();
    if (!res.ok) {
      setCloudSync((p) => ({
        ...p,
        busy: false,
        githubEnabled: res.notEnabled ? false : p.githubEnabled,
        error: res.error || 'No se pudo iniciar sesión con GitHub.',
      }));
    }
  }, []);

  const handleDownloadBackup = useCallback(() => {
    downloadProgressBackupFile(stateRef.current, chessStateRef.current);
    setCloudSync((p) => ({
      ...p,
      infoMessage: 'Copia de seguridad descargada (.json).',
      error: null,
    }));
  }, []);

  const handleRestoreBackup = useCallback(
    async (
      studyRaw: Partial<CampaignState> | null,
      chessRaw: Partial<ChessWorldState> | null
    ) => {
      if (studyRaw) {
        const merged = mergeCampaignStatesSafe(stateRef.current, studyRaw);
        window.localStorage.setItem(
          'campana_16e_arte_guerra_v9',
          JSON.stringify(merged)
        );
        stateRef.current = merged;
        setState(loadCampaignState());
      }
      if (chessRaw) {
        const mergedC = mergeChessStatesSafe(chessStateRef.current, chessRaw);
        window.localStorage.setItem(
          CHESS_WORLD_STORAGE_KEY,
          JSON.stringify(mergedC)
        );
        chessStateRef.current = mergedC;
        setChessState(loadChessWorldState());
      }
      triggerScreenFlash('green');
      soundEngine.playTaskComplete(state.soundMuted);
      setCloudSync((p) => ({
        ...p,
        error: null,
        overwriteBlocked: false,
        infoMessage: 'Copia restaurada y fusionada sin perder nada.',
      }));
      const active = cloudSessionRef.current;
      if (active) {
        await runCloudPush(active, { forceBypassGuard: true });
      }
    },
    [runCloudPush, state.soundMuted, triggerScreenFlash]
  );

  const handleForceSyncAll = useCallback(async () => {
    const active = cloudSessionRef.current;
    await Promise.allSettled([
      pullFullMirror(false),
      active ? hydrateFromCloud(active, 'manual') : Promise.resolve(),
    ]);
  }, [hydrateFromCloud, pullFullMirror]);

  // Keep Gemini API key strictly synchronized with localStorage
  useEffect(() => {
    const syncKey = () => {
      const latest = getStoredGeminiApiKey();
      if (latest) {
        setGeminiApiKey(latest);
      }
    };
    syncKey();
    const onStorage = (e: StorageEvent) => {
      if (e.key === GEMINI_API_KEY_STORAGE) {
        setGeminiApiKey(getStoredGeminiApiKey());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleSaveGeminiApiKey = useCallback((rawKey: string) => {
    const trimmed = rawKey.trim();
    if (!trimmed) return;
    setStoredGeminiApiKey(trimmed);
    setGeminiApiKey(trimmed);
  }, []);

  const handleClearGeminiApiKey = useCallback(() => {
    clearStoredGeminiApiKey();
    setGeminiApiKey('');
  }, []);

  const handleCacheGeminiResult = useCallback(
    (exerciseId: string, result: DynamicResolutionResult) => {
      setGeminiCache((prev) => ({ ...prev, [exerciseId]: result }));
    },
    []
  );

  // Daily Chess Padlock computed from today's study duties
  const activeCampaignDateKey = getActiveCampaignDateKey();
  const realTodayDateKey = formatLocalDateKey();
  const chessPadlock = useMemo(
    () => getDailyChessPadlockStatus(state, activeCampaignDateKey),
    [state, activeCampaignDateKey]
  );

  const prevPadlockUnlockedRef = useRef<boolean>(chessPadlock.unlocked);
  useEffect(() => {
    if (chessPadlock.unlocked && !prevPadlockUnlockedRef.current) {
      soundEngine.playChessRewardUnlocked(state.soundMuted);
      triggerScreenFlash('green');
    }
    prevPadlockUnlockedRef.current = chessPadlock.unlocked;
  }, [chessPadlock.unlocked, state.soundMuted, triggerScreenFlash]);

  const handleOpenChessWorld = useCallback(() => {
    if (chessPadlock.unlocked) {
      soundEngine.playChessRewardUnlocked(state.soundMuted);
      setPawnTransition('to-chess');
    } else {
      setShowChessPadlockModal(true);
    }
  }, [chessPadlock.unlocked, state.soundMuted]);

  const handleBackToStudyWorld = useCallback(() => {
    soundEngine.playTaskComplete(state.soundMuted);
    setPawnTransition('to-study');
  }, [state.soundMuted]);

  // Enforce padlock if today's study status becomes locked again
  useEffect(() => {
    if (worldMode === 'chess' && !chessPadlock.unlocked && !pawnTransition) {
      setWorldMode('study');
    }
  }, [worldMode, chessPadlock.unlocked, pawnTransition]);

  const upsertChessEvent = (
    list: ChessCompletedEvent[] | undefined,
    ev: ChessCompletedEvent
  ): ChessCompletedEvent[] => {
    const base = list || [];
    if (!ev.sourceKey) return [...base, ev];
    return [...base.filter((x) => x.sourceKey !== ev.sourceKey), ev];
  };

  const removeChessEventBySource = (
    list: ChessCompletedEvent[] | undefined,
    sourceKey: string
  ): ChessCompletedEvent[] => {
    return (list || []).filter((x) => x.sourceKey !== sourceKey);
  };

  // Independent 1s wall-clock heartbeat for the 1-hour Chess Timer
  useEffect(() => {
    if (!chessState.timer.running) return;
    const interval = window.setInterval(() => {
      setChessState((prev) => {
        if (!prev.timer.running) return prev;
        const now = Date.now();
        const rawDelta = prev.timer.lastSyncedAt
          ? Math.floor((now - prev.timer.lastSyncedAt) / 1000)
          : 1;
        if (rawDelta < 1) return prev;
        const delta = Math.min(3600, rawDelta);
        const nextRemaining = Math.max(0, prev.timer.remainingSeconds - delta);
        const finished = nextRemaining === 0 && prev.timer.remainingSeconds > 0;
        if (finished) {
          soundEngine.playMissionBlockComplete(state.soundMuted);
          window.setTimeout(() => triggerScreenFlash('green'), 0);
        }
        return {
          ...prev,
          timer: {
            ...prev.timer,
            remainingSeconds: nextRemaining,
            running: !finished,
            lastSyncedAt: finished ? null : now,
          },
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [chessState.timer.running, state.soundMuted, triggerScreenFlash]);

  // Chess World state handlers (strictly isolated in chess_world_state_v1)
  const handleUpdateChessTimer = useCallback(
    (updater: (prev: ChessTimerState) => ChessTimerState) => {
      setChessState((prev) => ({ ...prev, timer: updater(prev.timer) }));
    },
    []
  );

  const handleLaunchChessBlock = useCallback((block: ChessDailyBlock) => {
    setChessState((prev) => ({
      ...prev,
      timer: {
        ...prev.timer,
        activeBlockId: block.id,
        durationMinutes: block.durationMinutes,
        remainingSeconds: block.durationMinutes * 60,
        running: true,
        selectedPillarId: block.pillarId,
        sessionNote: `B${block.slot} · ${block.timeLabel}`,
        lastSyncedAt: Date.now(),
      },
    }));
  }, []);

  const handleToggleChessBlockCompleted = useCallback(
    (dateKey: string, slot: ChessBlockSlot) => {
      setChessState((prev) => {
        const plan = getOrCreateChessDayPlan(
          dateKey,
          prev.calendarPlans,
          prev.blockTimeLabels
        );
        const nextBlocks = plan.blocks.map((b) => {
          if (b.slot !== slot) return b;
          const nextDone = b.status !== 'completed';
          if (nextDone) {
            soundEngine.playTaskComplete(state.soundMuted);
            window.setTimeout(() => triggerScreenFlash('green'), 0);
          }
          return {
            ...b,
            status: nextDone ? ('completed' as const) : ('pending' as const),
            completedAt: nextDone ? new Date().toISOString() : undefined,
          };
        }) as typeof plan.blocks;

        const enabled = nextBlocks.filter((b) => b.enabled);
        const allDone =
          enabled.length > 0 && enabled.every((b) => b.status === 'completed');
        const targetBlock = nextBlocks.find((b) => b.slot === slot)!;
        const pillar = prev.pillars.find((p) => p.id === targetBlock.pillarId);
        const sourceKey = `cblock::${dateKey}::${slot}`;

        return {
          ...prev,
          calendarPlans: {
            ...prev.calendarPlans,
            [dateKey]: {
              ...plan,
              completed: allDone,
              completedAt: allDone ? new Date().toISOString() : undefined,
              blocks: nextBlocks,
              isManualOverride: true,
            },
          },
          completedActivities:
            targetBlock.status === 'completed'
              ? upsertChessEvent(prev.completedActivities, {
                  id: `cev-${Date.now()}`,
                  dateKey,
                  kind: 'block',
                  pillarId: targetBlock.pillarId,
                  sourceKey,
                  label: `B${slot} (${targetBlock.durationMinutes}m) · ${
                    pillar?.name || targetBlock.pillarId
                  }`,
                  timestamp: new Date().toISOString(),
                })
              : removeChessEventBySource(prev.completedActivities, sourceKey),
        };
      });
    },
    [state.soundMuted, triggerScreenFlash]
  );

  const handleChangeChessBlockPillar = useCallback(
    (dateKey: string, slot: ChessBlockSlot, pillarId: ChessPillarId) => {
      setChessState((prev) => {
        const plan = getOrCreateChessDayPlan(
          dateKey,
          prev.calendarPlans,
          prev.blockTimeLabels
        );
        const nextBlocks = plan.blocks.map((b) =>
          b.slot === slot ? { ...b, pillarId } : b
        ) as typeof plan.blocks;
        return {
          ...prev,
          calendarPlans: {
            ...prev.calendarPlans,
            [dateKey]: {
              ...plan,
              primaryPillarId: slot === 1 ? pillarId : plan.primaryPillarId,
              secondaryPillarId: slot === 2 ? pillarId : plan.secondaryPillarId,
              blocks: nextBlocks,
              isManualOverride: true,
            },
          },
        };
      });
    },
    []
  );

  const handleChangeChessDayLoadMode = useCallback(
    (dateKey: string, mode: ChessDayLoadMode) => {
      setChessState((prev) => {
        const plan = getOrCreateChessDayPlan(
          dateKey,
          prev.calendarPlans,
          prev.blockTimeLabels
        );
        const nextBlocks = buildBlocksForDay(
          dateKey,
          mode,
          plan.primaryPillarId,
          plan.secondaryPillarId,
          prev.blockTimeLabels,
          plan.blocks
        );
        const targetMins =
          mode === '90m' ? 90 : mode === '30m' ? 30 : mode === 'OFF' ? 0 : 60;
        return {
          ...prev,
          calendarPlans: {
            ...prev.calendarPlans,
            [dateKey]: {
              ...plan,
              loadMode: mode,
              targetMinutes: targetMins,
              blocks: nextBlocks,
              isManualOverride: true,
            },
          },
        };
      });
    },
    []
  );

  const handleUpdateChessBlockTimeLabels = useCallback(
    (labels: [string, string, string]) => {
      setChessState((prev) => {
        const updatedPlans: Record<string, ChessDayPlan> = {};
        for (const [k, pl] of Object.entries(prev.calendarPlans)) {
          updatedPlans[k] = {
            ...pl,
            blocks: pl.blocks.map((b, i) => ({
              ...b,
              timeLabel: labels[i] || b.timeLabel,
            })) as typeof pl.blocks,
          };
        }
        return {
          ...prev,
          blockTimeLabels: labels,
          calendarPlans: updatedPlans,
        };
      });
    },
    []
  );

  const handleResetChessRoutineOverrides = useCallback(() => {
    setChessState((prev) => {
      const kept: Record<string, ChessDayPlan> = {};
      for (const [dk, pl] of Object.entries(prev.calendarPlans)) {
        if (pl.completed || pl.blocks.some((b) => b.status === 'completed')) {
          kept[dk] = pl;
        }
      }
      return { ...prev, calendarPlans: kept };
    });
  }, []);

  const handleUpdateChessPillarColor = useCallback(
    (pillarId: ChessPillarId, hex: string) => {
      setChessState((prev) => ({
        ...prev,
        pillars: prev.pillars.map((p) =>
          p.id === pillarId ? { ...p, accentHex: hex } : p
        ),
      }));
    },
    []
  );

  const handleAddChessEventMilestone = useCallback(
    (ev: Omit<ChessEventMilestone, 'id'>) => {
      setChessState((prev) => ({
        ...prev,
        eventMilestones: [
          ...prev.eventMilestones,
          { ...ev, id: `cms-${Date.now()}` },
        ],
      }));
    },
    []
  );

  const handleDeleteChessEventMilestone = useCallback((id: string) => {
    setChessState((prev) => ({
      ...prev,
      eventMilestones: prev.eventMilestones.filter((m) => m.id !== id),
    }));
  }, []);

  const handleCompleteChessSession = useCallback(
    (
      pillarId: ChessPillarId,
      durationMinutes: number,
      note: string,
      outcome: 'solid' | 'review_needed' = 'solid',
      reflectionLesson?: string
    ) => {
      const dateKey = realTodayDateKey;
      const nowIso = new Date().toISOString();
      soundEngine.playMissionBlockComplete(state.soundMuted);
      triggerScreenFlash('green');

      setChessState((prev) => {
        const existingPlan = getOrCreateChessDayPlan(
          dateKey,
          prev.calendarPlans,
          prev.blockTimeLabels
        );
        const activeBlockId = prev.timer.activeBlockId;
        const nextBlocks = existingPlan.blocks.map((b) =>
          activeBlockId
            ? b.id === activeBlockId
              ? { ...b, status: 'completed' as const, completedAt: nowIso }
              : b
            : b.enabled
            ? { ...b, status: 'completed' as const, completedAt: nowIso }
            : b
        ) as typeof existingPlan.blocks;

        const enabled = nextBlocks.filter((b) => b.enabled);
        const allDone =
          enabled.length === 0 || enabled.every((b) => b.status === 'completed');

        const pillarObj = prev.pillars.find((p) => p.id === pillarId);
        const nextPillars = prev.pillars.map((p) => {
          const isTarget = p.id === pillarId;
          const shouldAppendJournal =
            (isTarget && Boolean(reflectionLesson)) ||
            (p.id === 'reflexiones' &&
              (Boolean(reflectionLesson) || outcome === 'review_needed'));

          return {
            ...p,
            sessionsCompleted: isTarget
              ? p.sessionsCompleted + 1
              : p.sessionsCompleted,
            totalMinutes: isTarget
              ? p.totalMinutes + durationMinutes
              : p.totalMinutes,
            entries: shouldAppendJournal
              ? [
                  {
                    id: `cj-${Date.now()}-${p.id}`,
                    dateKey,
                    timestamp: nowIso,
                    title: note,
                    tag:
                      outcome === 'review_needed'
                        ? 'Revisar'
                        : pillarObj?.shortCode,
                    content:
                      reflectionLesson ||
                      'Sesión marcada con puntos ciegos para analizar sin motor.',
                  },
                  ...p.entries,
                ]
              : p.entries,
          };
        });

        const nextLater =
          outcome === 'review_needed'
            ? [
                {
                  id: `clater-${Date.now()}`,
                  text: reflectionLesson || `Revisar: ${note}`,
                  done: false,
                  createdAt: nowIso,
                },
                ...prev.laterItems,
              ]
            : prev.laterItems;

        return {
          ...prev,
          pillars: nextPillars,
          laterItems: nextLater,
          sessionLogs: [
            {
              id: `csess-${Date.now()}`,
              dateKey,
              timestamp: nowIso,
              pillarId,
              durationMinutes,
              outcome,
              note,
            },
            ...prev.sessionLogs,
          ],
          calendarPlans: {
            ...prev.calendarPlans,
            [dateKey]: {
              ...existingPlan,
              completed: allDone,
              completedAt: allDone ? nowIso : existingPlan.completedAt,
              minutesLogged: existingPlan.minutesLogged + durationMinutes,
              blocks: nextBlocks,
              isManualOverride: true,
            },
          },
          completedActivities: upsertChessEvent(prev.completedActivities, {
            id: `cev-sess-${Date.now()}`,
            dateKey,
            kind: 'session',
            pillarId,
            label: `${pillarObj?.shortCode || pillarId} · ${note} (${durationMinutes}m)`,
            timestamp: nowIso,
          }),
          timer: {
            ...prev.timer,
            activeBlockId: null,
            running: false,
            remainingSeconds: prev.timer.durationMinutes * 60,
            lastSyncedAt: null,
          },
        };
      });
    },
    [realTodayDateKey, state.soundMuted, triggerScreenFlash]
  );

  const handleSaveChessDayPlan = useCallback((plan: ChessDayPlan) => {
    setChessState((prev) => ({
      ...prev,
      calendarPlans: {
        ...prev.calendarPlans,
        [plan.dateKey]: plan,
      },
    }));
  }, []);

  const handleUpdateChessPillarNotes = useCallback(
    (pillarId: ChessPillarId, notes: string) => {
      setChessState((prev) => ({
        ...prev,
        pillars: prev.pillars.map((p) =>
          p.id === pillarId ? { ...p, notes } : p
        ),
      }));
    },
    []
  );

  const handleCycleChessMilestone = useCallback(
    (pillarId: ChessPillarId, milestoneId: string) => {
      const order: ChessMilestoneStatus[] = ['pending', 'in_progress', 'mastered'];
      setChessState((prev) => {
        let masteredTitle = '';
        const nextPillars = prev.pillars.map((p) => {
          if (p.id !== pillarId) return p;
          const cycleItem = <T extends { id: string; title: string; status: ChessMilestoneStatus }>(
            it: T
          ): T => {
            if (it.id !== milestoneId) return it;
            const nextStatus = order[(order.indexOf(it.status) + 1) % order.length];
            if (nextStatus === 'mastered') {
              masteredTitle = `${p.shortCode} · ${it.title}`;
              soundEngine.playTaskComplete(state.soundMuted);
              window.setTimeout(() => triggerScreenFlash('green'), 0);
            }
            return { ...it, status: nextStatus };
          };
          return {
            ...p,
            topics: p.topics.map((t) => ({
              ...t,
              items: t.items.map(cycleItem),
            })),
            milestones: p.milestones.map(cycleItem),
          };
        });

        const sourceKey = `cobj::${pillarId}::${milestoneId}`;
        return {
          ...prev,
          pillars: nextPillars,
          completedActivities: masteredTitle
            ? upsertChessEvent(prev.completedActivities, {
                id: `cev-obj-${Date.now()}`,
                dateKey: realTodayDateKey,
                kind: 'objective',
                pillarId,
                sourceKey,
                label: masteredTitle,
                timestamp: new Date().toISOString(),
              })
            : prev.completedActivities,
        };
      });
    },
    [realTodayDateKey, state.soundMuted, triggerScreenFlash]
  );

  const handleAddChessMilestone = useCallback(
    (pillarId: ChessPillarId, title: string, topicId?: string) => {
      const newId = `cm-${Date.now()}`;
      setChessState((prev) => ({
        ...prev,
        pillars: prev.pillars.map((p) => {
          if (p.id !== pillarId) return p;
          const targetTopicId = topicId || p.topics[0]?.id;
          return {
            ...p,
            topics: p.topics.map((t) =>
              t.id === targetTopicId
                ? {
                    ...t,
                    items: [...t.items, { id: newId, title, status: 'pending' }],
                  }
                : t
            ),
            milestones: [...p.milestones, { id: newId, title, status: 'pending' }],
          };
        }),
      }));
    },
    []
  );

  const handleDeleteChessMilestone = useCallback(
    (pillarId: ChessPillarId, milestoneId: string) => {
      setChessState((prev) => ({
        ...prev,
        pillars: prev.pillars.map((p) =>
          p.id === pillarId
            ? {
                ...p,
                topics: p.topics.map((t) => ({
                  ...t,
                  items: t.items.filter((i) => i.id !== milestoneId),
                })),
                milestones: p.milestones.filter((m) => m.id !== milestoneId),
              }
            : p
        ),
      }));
    },
    []
  );

  const handleAddChessJournalEntry = useCallback(
    (
      pillarId: ChessPillarId,
      entry: Omit<ChessJournalEntry, 'id' | 'timestamp'>
    ) => {
      soundEngine.playTaskComplete(state.soundMuted);
      triggerScreenFlash('green');
      const nowIso = new Date().toISOString();
      setChessState((prev) => {
        const pil = prev.pillars.find((p) => p.id === pillarId);
        return {
          ...prev,
          pillars: prev.pillars.map((p) =>
            p.id === pillarId
              ? {
                  ...p,
                  entries: [
                    {
                      ...entry,
                      id: `cj-${Date.now()}`,
                      timestamp: nowIso,
                    },
                    ...p.entries,
                  ],
                }
              : p
          ),
          completedActivities: upsertChessEvent(prev.completedActivities, {
            id: `cev-j-${Date.now()}`,
            dateKey: entry.dateKey,
            kind: 'journal',
            pillarId,
            label: `Bitácora (${pil?.shortCode || pillarId}): ${entry.title}`,
            timestamp: nowIso,
          }),
        };
      });
    },
    [state.soundMuted, triggerScreenFlash]
  );

  const handleDeleteChessJournalEntry = useCallback(
    (pillarId: ChessPillarId, entryId: string) => {
      setChessState((prev) => ({
        ...prev,
        pillars: prev.pillars.map((p) =>
          p.id === pillarId
            ? { ...p, entries: p.entries.filter((e) => e.id !== entryId) }
            : p
        ),
      }));
    },
    []
  );

  const handleToggleChessDoctrineDailyCheck = useCallback(
    (key: string, label: string) => {
      setChessState((prev) => {
        const nextVal = !prev.doctrineDailyChecks[key];
        if (nextVal) {
          soundEngine.playTaskComplete(state.soundMuted);
          window.setTimeout(() => triggerScreenFlash('green'), 0);
        }
        return {
          ...prev,
          doctrineDailyChecks: { ...prev.doctrineDailyChecks, [key]: nextVal },
          completedActivities: nextVal
            ? upsertChessEvent(prev.completedActivities, {
                id: `cev-doc-${Date.now()}`,
                dateKey: realTodayDateKey,
                kind: key.startsWith('step') ? 'step' : 'principle',
                sourceKey: key,
                label,
                timestamp: new Date().toISOString(),
              })
            : removeChessEventBySource(prev.completedActivities, key),
        };
      });
    },
    [realTodayDateKey, state.soundMuted, triggerScreenFlash]
  );

  const handleToggleChessRuleMastered = useCallback(
    (ruleNum: number, ruleTitle: string) => {
      setChessState((prev) => {
        const nextVal = !prev.ruleMastered[ruleNum];
        const sourceKey = `crule::${ruleNum}`;
        if (nextVal) {
          soundEngine.playTaskComplete(state.soundMuted);
          window.setTimeout(() => triggerScreenFlash('green'), 0);
        }
        return {
          ...prev,
          ruleMastered: { ...prev.ruleMastered, [ruleNum]: nextVal },
          completedActivities: nextVal
            ? upsertChessEvent(prev.completedActivities, {
                id: `cev-rule-${Date.now()}`,
                dateKey: realTodayDateKey,
                kind: 'rule',
                sourceKey,
                label: `Dominada · ${ruleTitle}`,
                timestamp: new Date().toISOString(),
              })
            : removeChessEventBySource(prev.completedActivities, sourceKey),
        };
      });
    },
    [realTodayDateKey, state.soundMuted, triggerScreenFlash]
  );

  const handleUpdateChessRuleNote = useCallback(
    (ruleNum: number, note: string) => {
      setChessState((prev) => ({
        ...prev,
        ruleNotes: { ...prev.ruleNotes, [ruleNum]: note },
      }));
    },
    []
  );

  const handleUpdateChessPrincipleNote = useCallback(
    (principleNum: number, note: string) => {
      setChessState((prev) => ({
        ...prev,
        principleNotes: { ...prev.principleNotes, [principleNum]: note },
      }));
    },
    []
  );

  const handleToggleChessDogmaCheck = useCallback(
    (dogmaId: string) => {
      const key = `${realTodayDateKey}::${dogmaId}`;
      setChessState((prev) => {
        const nextVal = !prev.dogmaDailyChecks[key];
        const dogma = prev.dogmas.find((d) => d.id === dogmaId);
        if (nextVal) {
          soundEngine.playTaskComplete(state.soundMuted);
          window.setTimeout(() => triggerScreenFlash('green'), 0);
        }
        return {
          ...prev,
          dogmaDailyChecks: { ...prev.dogmaDailyChecks, [key]: nextVal },
          completedActivities: nextVal
            ? upsertChessEvent(prev.completedActivities, {
                id: `cev-dg-${Date.now()}`,
                dateKey: realTodayDateKey,
                kind: 'dogma',
                sourceKey: `cdogma::${key}`,
                label: `Dogma ajedrez: ${dogma?.title || dogmaId}`,
                timestamp: new Date().toISOString(),
              })
            : removeChessEventBySource(
                prev.completedActivities,
                `cdogma::${key}`
              ),
        };
      });
    },
    [realTodayDateKey, state.soundMuted, triggerScreenFlash]
  );

  const handleAddChessDogma = useCallback((title: string, body: string) => {
    setChessState((prev) => ({
      ...prev,
      dogmas: [
        ...prev.dogmas,
        {
          id: `cdog-${Date.now()}`,
          num: String(prev.dogmas.length + 1).padStart(2, '0'),
          title,
          body,
        },
      ],
    }));
  }, []);

  const handleUpdateChessDogma = useCallback(
    (id: string, title: string, body: string) => {
      setChessState((prev) => ({
        ...prev,
        dogmas: prev.dogmas.map((d) =>
          d.id === id ? { ...d, title, body } : d
        ),
      }));
    },
    []
  );

  const handleDeleteChessDogma = useCallback((id: string) => {
    setChessState((prev) => ({
      ...prev,
      dogmas: prev.dogmas.filter((d) => d.id !== id),
    }));
  }, []);

  const handleAddChessLaterItem = useCallback((text: string) => {
    setChessState((prev) => ({
      ...prev,
      laterItems: [
        {
          id: `clater-${Date.now()}`,
          text,
          done: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.laterItems,
      ],
    }));
  }, []);

  const handleToggleChessLaterItem = useCallback(
    (id: string) => {
      setChessState((prev) => ({
        ...prev,
        laterItems: prev.laterItems.map((i) => {
          if (i.id !== id) return i;
          const nextDone = !i.done;
          if (nextDone) {
            soundEngine.playTaskComplete(state.soundMuted);
            window.setTimeout(() => triggerScreenFlash('green'), 0);
          }
          return { ...i, done: nextDone };
        }),
      }));
    },
    [state.soundMuted, triggerScreenFlash]
  );

  const handleDeleteChessLaterItem = useCallback((id: string) => {
    setChessState((prev) => ({
      ...prev,
      laterItems: prev.laterItems.filter((i) => i.id !== id),
    }));
  }, []);

  // Helper to check if a day plan just unlocked the Chess Reward
  const checkAndTriggerChessUnlock = (
    dateKey: string,
    nextDayPlans: CampaignState['dayPlans'],
    prevUnlocked: Record<string, boolean>,
    muted: boolean
  ): Record<string, boolean> => {
    const plan = nextDayPlans[dateKey];
    if (!plan || plan.loadMode === 'OFF' || prevUnlocked[dateKey]) {
      return prevUnlocked;
    }
    const enabled = plan.blocks.filter((b) => b.enabled);
    if (enabled.length > 0 && enabled.every((b) => b.status === 'completed')) {
      soundEngine.playChessRewardUnlocked(muted);
      return {
        ...prevUnlocked,
        [dateKey]: true,
      };
    }
    return prevUnlocked;
  };

  // Drift-free 1s wall-clock heartbeat for Dual Timers (2h Mission + 5-7-15 Exercise)
  useEffect(() => {
    const isRunning = Boolean(
      state.activeSession &&
        (state.activeSession.missionRunning || state.activeSession.exerciseRunning)
    );
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setState((prev) => {
        const sess = prev.activeSession;
        if (!sess || (!sess.missionRunning && !sess.exerciseRunning)) {
          return prev;
        }

        const now = Date.now();
        const rawDelta = sess.lastSyncedAt
          ? Math.floor((now - sess.lastSyncedAt) / 1000)
          : 1;
        if (rawDelta < 1) return prev;
        const delta = Math.min(3600, rawDelta);

        let nextMissionRemaining = sess.missionRemainingSeconds;
        let nextMissionRunning = sess.missionRunning;
        let missionJustFinished = false;

        if (sess.missionRunning) {
          nextMissionRemaining = Math.max(
            0,
            sess.missionRemainingSeconds - delta
          );
          if (nextMissionRemaining === 0 && sess.missionRemainingSeconds > 0) {
            nextMissionRunning = false;
            missionJustFinished = true;
          }
        }

        let nextExerciseElapsed = sess.exerciseElapsedSeconds;
        let nextWarnedMin5 = sess.warnedMin5;
        let nextWarnedLimit = sess.warnedLimit;

        if (sess.exerciseRunning && sess.frontMode === 'problems') {
          nextExerciseElapsed = sess.exerciseElapsedSeconds + delta;
          const limitSec = sess.exerciseLimitMinutes * 60;

          if (
            !nextWarnedMin5 &&
            nextExerciseElapsed >= 300 &&
            nextExerciseElapsed < limitSec
          ) {
            nextWarnedMin5 = true;
            soundEngine.playMinute5Warning(prev.soundMuted);
          }

          if (!nextWarnedLimit && nextExerciseElapsed >= limitSec) {
            nextWarnedLimit = true;
            soundEngine.playTimeLimitAlert(prev.soundMuted);
          }
        }

        let updatedPlans = prev.dayPlans;
        let updatedChessUnlocked = prev.chessUnlockedDates;
        let bonusXp = 0;

        if (sess.missionBlockId) {
          const nextPlans = { ...prev.dayPlans };
          for (const [dKey, plan] of Object.entries(nextPlans)) {
            const bIdx = plan.blocks.findIndex((b) => b.id === sess.missionBlockId);
            if (bIdx !== -1) {
              const targetBlock = plan.blocks[bIdx];
              const nextBlocks = [...plan.blocks] as typeof plan.blocks;
              nextBlocks[bIdx] = {
                ...targetBlock,
                remainingSeconds: nextMissionRemaining,
                status: missionJustFinished
                  ? 'completed'
                  : targetBlock.status === 'completed'
                  ? 'completed'
                  : 'in_progress',
                completedAt: missionJustFinished
                  ? new Date().toISOString()
                  : targetBlock.completedAt,
              };
              nextPlans[dKey] = { ...plan, blocks: nextBlocks };
              updatedPlans = nextPlans;

              if (missionJustFinished) {
                updatedChessUnlocked = checkAndTriggerChessUnlock(
                  dKey,
                  nextPlans,
                  prev.chessUnlockedDates,
                  prev.soundMuted
                );
              }
              break;
            }
          }
        }

        if (missionJustFinished) {
          bonusXp = 50;
          soundEngine.playMissionBlockComplete(prev.soundMuted);
          window.setTimeout(() => triggerScreenFlash('green'), 0);
        }

        return {
          ...prev,
          totalXp: prev.totalXp + bonusXp,
          dayPlans: updatedPlans,
          chessUnlockedDates: updatedChessUnlocked,
          activeSession: {
            ...sess,
            missionRemainingSeconds: nextMissionRemaining,
            missionRunning: nextMissionRunning,
            exerciseElapsedSeconds: nextExerciseElapsed,
            warnedMin5: nextWarnedMin5,
            warnedLimit: nextWarnedLimit,
            lastSyncedAt: now,
          },
        };
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [
    state.activeSession?.missionRunning,
    state.activeSession?.exerciseRunning,
  ]);

  const pickRecommendedExerciseForSubject = useCallback(
    (
      subject: SubjectConfig
    ): { topicId: string; exerciseId: string; limit: number } | null => {
      for (const t of subject.topics) {
        for (const e of t.exercises) {
          if (state.exerciseProgress[e.id]?.inPendingEnemies) {
            return {
              topicId: t.id,
              exerciseId: e.id,
              limit: Math.min(45, Math.max(3, e.timeLimitMinutes || 15)),
            };
          }
        }
      }
      for (const t of subject.topics) {
        for (const e of t.exercises) {
          if (subject.studyMode === 'sprint_formula' && !e.isKeyExercise) {
            continue;
          }
          const p = state.exerciseProgress[e.id];
          if (!p || (p.bestOutcome !== 'solo' && p.bestOutcome !== 'hint')) {
            return {
              topicId: t.id,
              exerciseId: e.id,
              limit: Math.min(45, Math.max(3, e.timeLimitMinutes || 15)),
            };
          }
        }
      }
      const firstTopic = subject.topics[0];
      const firstEx = firstTopic?.exercises[0];
      if (!firstTopic || !firstEx) return null;
      return {
        topicId: firstTopic.id,
        exerciseId: firstEx.id,
        limit: Math.min(45, Math.max(3, firstEx.timeLimitMinutes || 15)),
      };
    },
    [state.exerciseProgress]
  );

  // Launch a 2-hour Daily Mission Block (handles Biology Chill Mode + Problem Modes)
  const handleLaunchMission = (block: DailyMissionBlock) => {
    if (getAutoFocusGuardEnabled()) {
      void triggerFocusGuardFocusModeSilently();
    }
    const subj =
      state.subjects.find((s) => s.subjectId === block.subjectId) ||
      state.subjects[0];
    if (!subj) return;

    const remainingBlockSec =
      block.status === 'completed' || block.remainingSeconds <= 0
        ? 7200
        : block.remainingSeconds;

    if (subj.studyMode === 'chill_reading') {
      setState((prev) => {
        const nextPlans = { ...prev.dayPlans };
        const plan = nextPlans[block.dateKey];
        if (plan) {
          const nextBlocks = plan.blocks.map((b) =>
            b.id === block.id
              ? {
                  ...b,
                  status:
                    b.status === 'completed'
                      ? ('completed' as const)
                      : ('in_progress' as const),
                }
              : b
          ) as typeof plan.blocks;
          nextPlans[block.dateKey] = { ...plan, blocks: nextBlocks };
        }

        return {
          ...prev,
          dayPlans: nextPlans,
          activeSession: {
            missionBlockId: block.id,
            subjectId: subj.subjectId,
            topicId: subj.topics[0]?.id || '',
            exerciseId: '',
            frontMode: 'chill_reading',
            selectedChapterId: subj.bookChapters[0]?.id,
            isReviewMode: false,
            missionRemainingSeconds: remainingBlockSec,
            missionRunning: true,
            exerciseLimitMinutes: 15,
            exerciseElapsedSeconds: 0,
            exerciseRunning: false,
            hintRevealed: false,
            solutionRevealed: false,
            warnedMin5: false,
            warnedLimit: false,
            exercisesSolvedInSession: block.exercisesCompletedInBlock || 0,
            lastSyncedAt: Date.now(),
          },
        };
      });
      setActiveTab('batalla');
      return;
    }

    const target = pickRecommendedExerciseForSubject(subj);
    if (!target) {
      setBriefingSubjectFocus(subj.subjectId);
      setActiveTab('briefing');
      return;
    }

    const requiresGate =
      subj.requiresMandatoryBriefing &&
      !state.completedBriefings[`${subj.subjectId}::${target.topicId}`];

    setState((prev) => {
      const nextPlans = { ...prev.dayPlans };
      const plan = nextPlans[block.dateKey];
      if (plan) {
        const nextBlocks = plan.blocks.map((b) =>
          b.id === block.id
            ? {
                ...b,
                status:
                  b.status === 'completed'
                    ? ('completed' as const)
                    : ('in_progress' as const),
              }
            : b
        ) as typeof plan.blocks;
        nextPlans[block.dateKey] = { ...plan, blocks: nextBlocks };
      }

      return {
        ...prev,
        dayPlans: nextPlans,
        activeSession: {
          missionBlockId: block.id,
          subjectId: subj.subjectId,
          topicId: target.topicId,
          exerciseId: target.exerciseId,
          frontMode: 'problems',
          onlyKeyExercisesFilter: subj.studyMode === 'sprint_formula',
          isReviewMode: false,
          missionRemainingSeconds: remainingBlockSec,
          missionRunning: true,
          exerciseLimitMinutes: target.limit,
          exerciseElapsedSeconds: 0,
          exerciseRunning: !requiresGate,
          hintRevealed: false,
          solutionRevealed: false,
          warnedMin5: false,
          warnedLimit: false,
          exercisesSolvedInSession: block.exercisesCompletedInBlock || 0,
          lastSyncedAt: Date.now(),
        },
      };
    });

    setActiveTab('batalla');
  };

  const handleStartExerciseSession = useCallback(
    (
      subjectId: string,
      topicId: string,
      exerciseId: string,
      startTwoHourTimer = false,
      isReviewMode = false,
      onlyKeyFilter?: boolean
    ) => {
      setState((prev) => {
        const subj =
          prev.subjects.find((s) => s.subjectId === subjectId) ||
          prev.subjects[0];
        if (!subj) return prev;

        const keepExistingMission = Boolean(prev.activeSession?.missionRunning);

        if (subj.studyMode === 'chill_reading') {
          return {
            ...prev,
            activeSession: {
              missionBlockId: keepExistingMission
                ? prev.activeSession!.missionBlockId
                : null,
              subjectId: subj.subjectId,
              topicId: subj.topics[0]?.id || '',
              exerciseId: '',
              frontMode: 'chill_reading',
              selectedChapterId: subj.bookChapters[0]?.id,
              isReviewMode: false,
              missionRemainingSeconds: keepExistingMission
                ? prev.activeSession!.missionRemainingSeconds
                : 7200,
              missionRunning: keepExistingMission || startTwoHourTimer,
              exerciseLimitMinutes: 15,
              exerciseElapsedSeconds: 0,
              exerciseRunning: false,
              hintRevealed: false,
              solutionRevealed: false,
              warnedMin5: false,
              warnedLimit: false,
              exercisesSolvedInSession: keepExistingMission
                ? prev.activeSession!.exercisesSolvedInSession
                : 0,
              lastSyncedAt: Date.now(),
            },
          };
        }

        const top =
          subj.topics.find((t) => t.id === topicId) || subj.topics[0];
        const ex =
          top?.exercises.find((e) => e.id === exerciseId) ||
          top?.exercises[0];
        if (!top || !ex) return prev;

        const requiresGate =
          subj.requiresMandatoryBriefing &&
          !prev.completedBriefings[`${subj.subjectId}::${top.id}`];

        return {
          ...prev,
          activeSession: {
            missionBlockId: keepExistingMission
              ? prev.activeSession!.missionBlockId
              : null,
            subjectId: subj.subjectId,
            topicId: top.id,
            exerciseId: ex.id,
            frontMode: 'problems',
            onlyKeyExercisesFilter:
              onlyKeyFilter ?? subj.studyMode === 'sprint_formula',
            isReviewMode,
            missionRemainingSeconds: keepExistingMission
              ? prev.activeSession!.missionRemainingSeconds
              : 7200,
            missionRunning: keepExistingMission || startTwoHourTimer,
            exerciseLimitMinutes: Math.min(
              45,
              Math.max(3, ex.timeLimitMinutes || 15)
            ),
            exerciseElapsedSeconds: 0,
            exerciseRunning: !requiresGate,
            hintRevealed: false,
            solutionRevealed: false,
            warnedMin5: false,
            warnedLimit: false,
            exercisesSolvedInSession: keepExistingMission
              ? prev.activeSession!.exercisesSolvedInSession
              : 0,
            lastSyncedAt: Date.now(),
          },
        };
      });
    },
    []
  );

  const handleDeployReadingFront = (
    subjectId: string,
    frontMode: ActiveCombatFront
  ) => {
    setState((prev) => {
      const subj =
        prev.subjects.find((s) => s.subjectId === subjectId) || prev.subjects[0];
      if (!subj) return prev;
      const keepMission = Boolean(prev.activeSession?.missionRunning);
      return {
        ...prev,
        activeSession: {
          missionBlockId: keepMission ? prev.activeSession!.missionBlockId : null,
          subjectId: subj.subjectId,
          topicId: subj.topics[0]?.id || '',
          exerciseId: subj.topics[0]?.exercises[0]?.id || '',
          frontMode,
          selectedChapterId: subj.bookChapters[0]?.id,
          isReviewMode: false,
          missionRemainingSeconds: keepMission
            ? prev.activeSession!.missionRemainingSeconds
            : 7200,
          missionRunning: true,
          exerciseLimitMinutes: 15,
          exerciseElapsedSeconds: 0,
          exerciseRunning: false,
          hintRevealed: false,
          solutionRevealed: false,
          warnedMin5: false,
          warnedLimit: false,
          exercisesSolvedInSession: keepMission
            ? prev.activeSession!.exercisesSolvedInSession
            : 0,
          lastSyncedAt: Date.now(),
        },
      };
    });
    setActiveTab('batalla');
  };

  // Record 5-7-15 Exercise Outcome
  const handleRecordOutcome = (
    outcome: ExerciseOutcome
  ): { xpEarned: number; promotedToRank?: string; nextExerciseTitle?: string } => {
    const xpMap: Record<ExerciseOutcome, number> = {
      solo: 30,
      hint: 15,
      blocked: 5,
    };
    const xpEarned = xpMap[outcome];
    triggerScreenFlash(outcome === 'blocked' ? 'red' : 'green');

    if (outcome === 'solo') {
      soundEngine.playConqueredSolo(state.soundMuted);
    } else if (outcome === 'hint') {
      soundEngine.playConqueredWithHint(state.soundMuted);
    } else {
      soundEngine.playBlockedLogged(state.soundMuted);
    }

    const prevConquered = getConqueredExercisesCount(state);
    const prevRank = getRankInfo(prevConquered).currentRank;

    let promotedToRank: string | undefined;
    let nextExerciseTitle: string | undefined;

    setState((prev) => {
      const sess = prev.activeSession;
      if (!sess) return prev;

      const nowIso = new Date().toISOString();
      const todayKey = formatLocalDateKey();
      const durationSec = Math.max(1, sess.exerciseElapsedSeconds);

      const attempt: ExerciseAttemptRecord = {
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        exerciseId: sess.exerciseId,
        subjectId: sess.subjectId,
        topicId: sess.topicId,
        outcome,
        xpEarned,
        durationSeconds: durationSec,
        usedHint: sess.hintRevealed || outcome === 'hint',
        timestamp: nowIso,
        dateKey: todayKey,
        missionBlockId: sess.missionBlockId,
      };

      const existingProg = prev.exerciseProgress[sess.exerciseId];
      const rankOrder: Record<ExerciseOutcome, number> = {
        blocked: 1,
        hint: 2,
        solo: 3,
      };

      const nextBestOutcome: ExerciseOutcome =
        existingProg?.bestOutcome &&
        rankOrder[existingProg.bestOutcome] > rankOrder[outcome]
          ? existingProg.bestOutcome
          : outcome;

      const updatedProgressMap = {
        ...prev.exerciseProgress,
        [sess.exerciseId]: {
          exerciseId: sess.exerciseId,
          subjectId: sess.subjectId,
          topicId: sess.topicId,
          bestOutcome: nextBestOutcome,
          lastOutcome: outcome,
          attemptsCount: (existingProg?.attemptsCount || 0) + 1,
          blockedCount:
            (existingProg?.blockedCount || 0) + (outcome === 'blocked' ? 1 : 0),
          totalSecondsSpent:
            (existingProg?.totalSecondsSpent || 0) + durationSec,
          lastDurationSeconds: durationSec,
          lastAttemptAt: nowIso,
          inPendingEnemies: outcome === 'blocked',
        },
      };

      const nextStateForRankCheck: CampaignState = {
        ...prev,
        exerciseProgress: updatedProgressMap,
      };
      const nextConqueredCount = getConqueredExercisesCount(
        nextStateForRankCheck
      );
      const nextRank = getRankInfo(nextConqueredCount).currentRank;
      if (nextRank.id !== prevRank.id && nextConqueredCount > prevConquered) {
        promotedToRank = nextRank.title;
      }

      let nextPlans = prev.dayPlans;
      if (sess.missionBlockId) {
        nextPlans = { ...prev.dayPlans };
        for (const [dKey, plan] of Object.entries(nextPlans)) {
          const idx = plan.blocks.findIndex((b) => b.id === sess.missionBlockId);
          if (idx !== -1) {
            const nextBlocks = [...plan.blocks] as typeof plan.blocks;
            nextBlocks[idx] = {
              ...nextBlocks[idx],
              exercisesCompletedInBlock:
                (nextBlocks[idx].exercisesCompletedInBlock || 0) + 1,
            };
            nextPlans[dKey] = { ...plan, blocks: nextBlocks };
            break;
          }
        }
      }

      const currentSubj = prev.subjects.find(
        (s) => s.subjectId === sess.subjectId
      );
      const currentTopic =
        currentSubj?.topics.find((t) => t.id === sess.topicId) ||
        currentSubj?.topics[0];

      const nextSubjId = sess.subjectId;
      let nextTopicId = currentTopic ? currentTopic.id : sess.topicId;
      let nextExId = sess.exerciseId;
      let nextLimit = sess.exerciseLimitMinutes;
      let stillReview = sess.isReviewMode;

      if (sess.isReviewMode && currentSubj) {
        let foundEnemy = false;
        for (const t of currentSubj.topics) {
          for (const e of t.exercises) {
            if (
              e.id !== sess.exerciseId &&
              updatedProgressMap[e.id]?.inPendingEnemies
            ) {
              nextTopicId = t.id;
              nextExId = e.id;
              nextLimit = Math.min(45, Math.max(3, e.timeLimitMinutes || 15));
              nextExerciseTitle = e.title;
              foundEnemy = true;
              break;
            }
          }
          if (foundEnemy) break;
        }
        if (!foundEnemy) stillReview = false;
      }

      if (!stillReview && currentSubj && currentTopic) {
        const getPool = (t: typeof currentTopic) => {
          const p = sess.onlyKeyExercisesFilter
            ? t.exercises.filter((e) => e.isKeyExercise)
            : t.exercises;
          return p.length > 0 ? p : t.exercises;
        };

        const activePool = getPool(currentTopic);
        const curIdx = activePool.findIndex((e) => e.id === sess.exerciseId);

        if (activePool.length > 0 && curIdx >= 0 && curIdx < activePool.length - 1) {
          // Advance to next exercise in the same topic
          const nextEx = activePool[curIdx + 1];
          nextTopicId = currentTopic.id;
          nextExId = nextEx.id;
          nextLimit = Math.min(45, Math.max(3, nextEx.timeLimitMinutes || 15));
          nextExerciseTitle = nextEx.title;
        } else {
          // Last exercise of this topic: advance to next topic with exercises in the SAME subject
          const topicIdx = currentSubj.topics.findIndex(
            (t) => t.id === currentTopic.id
          );
          let advanced = false;
          for (let offset = 1; offset <= currentSubj.topics.length; offset++) {
            const candidateTopic =
              currentSubj.topics[
                (topicIdx + offset) % currentSubj.topics.length
              ];
            const candidatePool = getPool(candidateTopic);
            if (candidatePool.length > 0) {
              const nextEx = candidatePool[0];
              nextTopicId = candidateTopic.id;
              nextExId = nextEx.id;
              nextLimit = Math.min(
                45,
                Math.max(3, nextEx.timeLimitMinutes || 15)
              );
              nextExerciseTitle = nextEx.title;
              advanced = true;
              break;
            }
          }
          if (!advanced && activePool.length > 0) {
            const nextEx = activePool[0];
            nextTopicId = currentTopic.id;
            nextExId = nextEx.id;
            nextLimit = Math.min(45, Math.max(3, nextEx.timeLimitMinutes || 15));
            nextExerciseTitle = nextEx.title;
          }
        }
      }

      const nextRequiresGate = Boolean(
        currentSubj?.requiresMandatoryBriefing &&
          !prev.completedBriefings[`${nextSubjId}::${nextTopicId}`]
      );

      const solvedExObj = currentTopic?.exercises.find(
        (e) => e.id === sess.exerciseId
      );
      const campaignDayKey =
        todayKey < CAMPAIGN_START_KEY
          ? CAMPAIGN_START_KEY
          : todayKey > CAMPAIGN_END_KEY
          ? CAMPAIGN_END_KEY
          : todayKey;

      const nextCompletedActivities =
        outcome === 'solo' || outcome === 'hint'
          ? upsertCompletedEvent(prev.completedActivities, {
              id: `act-ex-${Date.now()}`,
              dateKey: campaignDayKey,
              kind: 'exercise',
              subjectId: sess.subjectId,
              sourceKey: `exercise::${campaignDayKey}::${sess.exerciseId}`,
              label: `${currentSubj?.shortCode || 'EJ'} · ${
                solvedExObj?.title || sess.exerciseId
              }`,
              timestamp: nowIso,
            })
          : prev.completedActivities || [];

      return {
        ...prev,
        totalXp: prev.totalXp + xpEarned,
        dayPlans: nextPlans,
        exerciseProgress: updatedProgressMap,
        attemptHistory: [...prev.attemptHistory, attempt],
        completedActivities: nextCompletedActivities,
        activeSession: {
          ...sess,
          subjectId: nextSubjId,
          topicId: nextTopicId,
          exerciseId: nextExId,
          isReviewMode: stillReview,
          exerciseLimitMinutes: nextLimit,
          exerciseElapsedSeconds: 0,
          exerciseRunning: !nextRequiresGate,
          hintRevealed: false,
          solutionRevealed: false,
          warnedMin5: false,
          warnedLimit: false,
          exercisesSolvedInSession: sess.exercisesSolvedInSession + 1,
          lastSyncedAt: Date.now(),
        },
      };
    });

    return { xpEarned, promotedToRank, nextExerciseTitle };
  };

  // Complete 2-Hour Mission Block
  const handleCompleteMissionBlock = () => {
    triggerScreenFlash('green');
    setState((prev) => {
      const sess = prev.activeSession;
      const todayKey = getActiveCampaignDateKey();
      const nextPlans = { ...prev.dayPlans };
      let affectedDateKey = todayKey;
      let completedBlockRef: DailyMissionBlock | null = null;

      if (sess?.missionBlockId) {
        for (const [dKey, plan] of Object.entries(nextPlans)) {
          const idx = plan.blocks.findIndex((b) => b.id === sess.missionBlockId);
          if (idx !== -1) {
            affectedDateKey = dKey;
            const nextBlocks = [...plan.blocks] as typeof plan.blocks;
            nextBlocks[idx] = {
              ...nextBlocks[idx],
              status: 'completed',
              remainingSeconds: 0,
              completedAt: new Date().toISOString(),
            };
            completedBlockRef = nextBlocks[idx];
            nextPlans[dKey] = { ...plan, blocks: nextBlocks };
            break;
          }
        }
      } else if (nextPlans[todayKey]) {
        const plan = nextPlans[todayKey];
        const firstPendingIdx = plan.blocks.findIndex(
          (b) => b.enabled && b.status !== 'completed'
        );
        if (firstPendingIdx !== -1) {
          const nextBlocks = [...plan.blocks] as typeof plan.blocks;
          nextBlocks[firstPendingIdx] = {
            ...nextBlocks[firstPendingIdx],
            status: 'completed',
            remainingSeconds: 0,
            completedAt: new Date().toISOString(),
          };
          completedBlockRef = nextBlocks[firstPendingIdx];
          nextPlans[todayKey] = { ...plan, blocks: nextBlocks };
        }
      }

      const nextChessUnlocked = checkAndTriggerChessUnlock(
        affectedDateKey,
        nextPlans,
        prev.chessUnlockedDates,
        prev.soundMuted
      );

      if (nextChessUnlocked === prev.chessUnlockedDates) {
        soundEngine.playMissionBlockComplete(prev.soundMuted);
      }

      const blockSubj = prev.subjects.find(
        (s) => s.subjectId === (completedBlockRef?.subjectId || sess?.subjectId)
      );
      const nextActivities = completedBlockRef
        ? upsertCompletedEvent(prev.completedActivities, {
            id: `act-blk-${Date.now()}`,
            dateKey: affectedDateKey,
            kind: 'block',
            subjectId: completedBlockRef.subjectId,
            sourceKey: `block::${completedBlockRef.id}`,
            label: `Bloque ${completedBlockRef.slot} (${
              blockSubj?.shortCode || '2h'
            }) completado`,
            timestamp: new Date().toISOString(),
          })
        : prev.completedActivities || [];

      return {
        ...prev,
        totalXp: prev.totalXp + 50,
        dayPlans: nextPlans,
        chessUnlockedDates: nextChessUnlocked,
        completedActivities: nextActivities,
        activeSession: sess
          ? {
              ...sess,
              missionRunning: false,
              missionRemainingSeconds: 7200,
              lastSyncedAt: Date.now(),
            }
          : null,
      };
    });
  };

  // Quick 1-click toggle block completed from Hoy or Mapa de Campaña
  const handleToggleBlockCompletedQuick = (
    dateKey: string,
    slot: 1 | 2 | 3 | 4
  ) => {
    const isCurrentlyCompleted =
      state.dayPlans[dateKey]?.blocks[slot - 1]?.status === 'completed';
    if (!isCurrentlyCompleted) {
      triggerScreenFlash('green');
    } else {
      soundEngine.playTaskUncheck(state.soundMuted);
    }
    setState((prev) => {
      const plan = prev.dayPlans[dateKey];
      if (!plan) return prev;
      const idx = slot - 1;
      const current = plan.blocks[idx];
      const becomingCompleted = current.status !== 'completed';

      const nextBlocks = [...plan.blocks] as typeof plan.blocks;
      nextBlocks[idx] = {
        ...current,
        status: becomingCompleted ? 'completed' : 'pending',
        remainingSeconds: becomingCompleted ? 0 : 7200,
        completedAt: becomingCompleted ? new Date().toISOString() : undefined,
      };

      const nextPlans = {
        ...prev.dayPlans,
        [dateKey]: { ...plan, blocks: nextBlocks },
      };

      let nextChessUnlocked = prev.chessUnlockedDates;
      if (becomingCompleted) {
        nextChessUnlocked = checkAndTriggerChessUnlock(
          dateKey,
          nextPlans,
          prev.chessUnlockedDates,
          prev.soundMuted
        );
        if (nextChessUnlocked === prev.chessUnlockedDates) {
          soundEngine.playMissionBlockComplete(prev.soundMuted);
        }
      }

      const blockSubj = prev.subjects.find(
        (s) => s.subjectId === current.subjectId
      );
      const sourceKey = `block::${current.id}`;
      const nextActivities = becomingCompleted
        ? upsertCompletedEvent(prev.completedActivities, {
            id: `act-blk-${Date.now()}`,
            dateKey,
            kind: 'block',
            subjectId: current.subjectId,
            sourceKey,
            label: `Bloque ${current.slot} (${
              blockSubj?.shortCode || '2h'
            }) completado`,
            timestamp: new Date().toISOString(),
          })
        : removeCompletedEventBySource(prev.completedActivities, sourceKey);

      return {
        ...prev,
        totalXp: Math.max(0, prev.totalXp + (becomingCompleted ? 50 : -50)),
        dayPlans: nextPlans,
        chessUnlockedDates: nextChessUnlocked,
        completedActivities: nextActivities,
      };
    });
  };

  const handleToggleBlockEnabled = (dateKey: string, slot: 1 | 2 | 3 | 4) => {
    setState((prev) => {
      const plan = prev.dayPlans[dateKey];
      if (!plan) return prev;
      const nextBlocks = [...plan.blocks] as typeof plan.blocks;
      const target = nextBlocks[slot - 1];
      nextBlocks[slot - 1] = {
        ...target,
        enabled: !target.enabled,
        isManualOverride: true,
      };
      const enabledCount = nextBlocks.filter((b) => b.enabled).length;
      const nextLoadMode: DayLoadMode =
        enabledCount === 0 ? 'OFF' : enabledCount <= 2 ? '4h' : '8h';
      return {
        ...prev,
        dayPlans: {
          ...prev.dayPlans,
          [dateKey]: {
            ...plan,
            loadMode: nextLoadMode,
            isManualModeOverride: true,
            blocks: nextBlocks,
          },
        },
      };
    });
  };

  const handleChangeBlockTime = (
    dateKey: string,
    slot: 1 | 2 | 3 | 4,
    timeLabel: string
  ) => {
    setState((prev) => {
      const plan = prev.dayPlans[dateKey];
      if (!plan) return prev;
      const nextBlocks = [...plan.blocks] as typeof plan.blocks;
      nextBlocks[slot - 1] = {
        ...nextBlocks[slot - 1],
        timeLabel,
        isManualOverride: true,
      };
      return {
        ...prev,
        dayPlans: {
          ...prev.dayPlans,
          [dateKey]: { ...plan, blocks: nextBlocks },
        },
      };
    });
  };

  const handleAddExamMilestone = (exam: CampaignState['examMilestones'][number]) => {
    setState((prev) => ({
      ...prev,
      examMilestones: [...prev.examMilestones, exam].sort((a, b) =>
        `${a.dateKey} ${a.timeLabel}`.localeCompare(`${b.dateKey} ${b.timeLabel}`)
      ),
    }));
  };

  const handleUpdateExamMilestone = (
    exam: CampaignState['examMilestones'][number]
  ) => {
    setState((prev) => ({
      ...prev,
      examMilestones: prev.examMilestones
        .map((e) => (e.id === exam.id ? exam : e))
        .sort((a, b) =>
          `${a.dateKey} ${a.timeLabel}`.localeCompare(`${b.dateKey} ${b.timeLabel}`)
        ),
    }));
  };

  const handleDeleteExamMilestone = (examId: string) => {
    setState((prev) => ({
      ...prev,
      examMilestones: prev.examMilestones.filter((e) => e.id !== examId),
    }));
  };

  const handleUpdateSubjectColor = (subjectId: string, accentHex: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.subjectId === subjectId ? { ...s, accentHex } : s
      ),
    }));
  };

  const handleChangeBlockSubject = (
    dateKey: string,
    slot: 1 | 2 | 3 | 4,
    newSubjectId: string
  ) => {
    setState((prev) => {
      const plan = prev.dayPlans[dateKey];
      if (!plan) return prev;
      const nextBlocks = [...plan.blocks] as typeof plan.blocks;
      nextBlocks[slot - 1] = {
        ...nextBlocks[slot - 1],
        subjectId: newSubjectId,
        isManualOverride: true,
      };
      return {
        ...prev,
        dayPlans: {
          ...prev.dayPlans,
          [dateKey]: { ...plan, blocks: nextBlocks },
        },
      };
    });
  };

  const handleChangeDayLoadMode = (dateKey: string, mode: DayLoadMode) => {
    setState((prev) => {
      const plan = prev.dayPlans[dateKey];
      if (!plan) return prev;

      const updatedCurrent: CampaignState['dayPlans'] = {
        ...prev.dayPlans,
        [dateKey]: {
          ...plan,
          loadMode: mode,
          isManualModeOverride: true,
        },
      };

      const regenerated = generatePhase2Schedule(
        prev.subjects,
        prev.campaignStartDate,
        prev.campaignEndDate,
        prev.blockTimeConfigs,
        prev.organicaReserveActive,
        updatedCurrent,
        true,
        Boolean(prev.analiticaSecondCallActive)
      );

      return {
        ...prev,
        dayPlans: regenerated,
      };
    });
  };

  const handleUpdateDayNote = (dateKey: string, note: string) => {
    setState((prev) => {
      const plan = prev.dayPlans[dateKey];
      if (!plan) return prev;
      return {
        ...prev,
        dayPlans: {
          ...prev.dayPlans,
          [dateKey]: {
            ...plan,
            note: note || undefined,
          },
        },
      };
    });
  };

  const handleUpdateBlockTimes = (
    nextTimes: [
      BlockTimeSlotConfig,
      BlockTimeSlotConfig,
      BlockTimeSlotConfig,
      BlockTimeSlotConfig
    ]
  ) => {
    setState((prev) => {
      const updatedPlans = Object.fromEntries(
        Object.entries(prev.dayPlans).map(([k, plan]) => [
          k,
          {
            ...plan,
            blocks: plan.blocks.map((b, i) => ({
              ...b,
              timeLabel: nextTimes[i].timeLabel,
            })) as typeof plan.blocks,
          },
        ])
      );
      return {
        ...prev,
        blockTimeConfigs: nextTimes,
        dayPlans: updatedPlans,
      };
    });
  };

  const handleToggleOrganicaReserve = () => {
    setState((prev) => {
      const nextReserve = !prev.organicaReserveActive;
      const regenerated = generatePhase2Schedule(
        prev.subjects,
        prev.campaignStartDate,
        prev.campaignEndDate,
        prev.blockTimeConfigs,
        nextReserve,
        prev.dayPlans,
        true,
        Boolean(prev.analiticaSecondCallActive)
      );
      return {
        ...prev,
        organicaReserveActive: nextReserve,
        dayPlans: regenerated,
      };
    });
  };

  const handleToggleAnaliticaSecondCall = () => {
    setState((prev) => {
      const nextActive = !prev.analiticaSecondCallActive;
      // Clear manual-mode override on Feb 4 only if switching cleanly between OFF/ON
      const basePlans = { ...prev.dayPlans };
      const feb4 = basePlans['2027-02-04'];
      if (feb4 && !feb4.isManualModeOverride) {
        basePlans['2027-02-04'] = {
          ...feb4,
          note: nextActive
            ? 'Examen Analítica (2ª Conv)'
            : 'Sin 2ª Conv de Analítica · Campaña cerrada',
        };
      }
      const regenerated = generatePhase2Schedule(
        prev.subjects,
        prev.campaignStartDate,
        prev.campaignEndDate,
        prev.blockTimeConfigs,
        prev.organicaReserveActive,
        basePlans,
        true,
        nextActive
      );
      return {
        ...prev,
        analiticaSecondCallActive: nextActive,
        dayPlans: regenerated,
      };
    });
  };

  const handleAddDailyHomework = (
    dateKey: string,
    title: string,
    subjectId?: string,
    estimatedMinutes?: number
  ) => {
    const clean = title.trim();
    if (!clean) return;
    setState((prev) => {
      const map = prev.dailyHomework || {};
      const currentList = map[dateKey] || [];
      return {
        ...prev,
        dailyHomework: {
          ...map,
          [dateKey]: [
            ...currentList,
            {
              id: `hw-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              dateKey,
              title: clean,
              subjectId: subjectId || undefined,
              estimatedMinutes:
                estimatedMinutes && estimatedMinutes > 0
                  ? Math.round(estimatedMinutes)
                  : undefined,
              done: false,
              createdAt: new Date().toISOString(),
            },
          ],
        },
      };
    });
  };

  const handleToggleDailyHomework = (dateKey: string, homeworkId: string) => {
    const existing = (state.dailyHomework?.[dateKey] || []).find(
      (h) => h.id === homeworkId
    );
    if (!existing) return;
    const becomingDone = !existing.done;
    if (becomingDone) {
      triggerScreenFlash('green');
      soundEngine.playTaskComplete(state.soundMuted);
    } else {
      soundEngine.playTaskUncheck(state.soundMuted);
    }

    setState((prev) => {
      const map = prev.dailyHomework || {};
      const currentList = map[dateKey] || [];
      const nextList = currentList.map((h) =>
        h.id === homeworkId
          ? {
              ...h,
              done: becomingDone,
              completedAt: becomingDone ? new Date().toISOString() : undefined,
            }
          : h
      );
      const target = nextList.find((h) => h.id === homeworkId)!;
      const subj = target.subjectId
        ? prev.subjects.find((s) => s.subjectId === target.subjectId)
        : undefined;
      const sourceKey = `homework::${homeworkId}`;
      const label = `${subj ? `${subj.shortCode} · ` : ''}Deber: ${target.title}`;

      return {
        ...prev,
        dailyHomework: {
          ...map,
          [dateKey]: nextList,
        },
        completedActivities: becomingDone
          ? upsertCompletedEvent(prev.completedActivities, {
              id: `act-hw-${Date.now()}`,
              dateKey,
              kind: 'homework',
              subjectId: target.subjectId,
              sourceKey,
              label,
              timestamp: new Date().toISOString(),
            })
          : removeCompletedEventBySource(prev.completedActivities, sourceKey),
      };
    });
  };

  const handleUpdateDailyHomework = (
    dateKey: string,
    homeworkId: string,
    title: string,
    subjectId?: string,
    estimatedMinutes?: number
  ) => {
    const clean = title.trim();
    if (!clean) return;
    setState((prev) => {
      const map = prev.dailyHomework || {};
      const currentList = map[dateKey] || [];
      const nextList = currentList.map((h) =>
        h.id === homeworkId
          ? {
              ...h,
              title: clean,
              subjectId: subjectId || undefined,
              estimatedMinutes:
                estimatedMinutes && estimatedMinutes > 0
                  ? Math.round(estimatedMinutes)
                  : undefined,
            }
          : h
      );
      const target = nextList.find((h) => h.id === homeworkId);
      const subj = target?.subjectId
        ? prev.subjects.find((s) => s.subjectId === target.subjectId)
        : undefined;
      const sourceKey = `homework::${homeworkId}`;

      return {
        ...prev,
        dailyHomework: {
          ...map,
          [dateKey]: nextList,
        },
        completedActivities:
          target && target.done
            ? upsertCompletedEvent(prev.completedActivities, {
                id: `act-hw-${Date.now()}`,
                dateKey,
                kind: 'homework',
                subjectId: target.subjectId,
                sourceKey,
                label: `${subj ? `${subj.shortCode} · ` : ''}Deber: ${clean}`,
                timestamp: target.completedAt || new Date().toISOString(),
              })
            : prev.completedActivities,
      };
    });
  };

  const handleDeleteDailyHomework = (dateKey: string, homeworkId: string) => {
    setState((prev) => {
      const map = prev.dailyHomework || {};
      const currentList = map[dateKey] || [];
      return {
        ...prev,
        dailyHomework: {
          ...map,
          [dateKey]: currentList.filter((h) => h.id !== homeworkId),
        },
        completedActivities: removeCompletedEventBySource(
          prev.completedActivities,
          `homework::${homeworkId}`
        ),
      };
    });
  };

  const handleAddManualDailyLog = (
    dateKey: string,
    label: string,
    subjectId?: string
  ) => {
    const clean = label.trim();
    if (!clean) return;
    triggerScreenFlash('green');
    soundEngine.playTaskComplete(state.soundMuted);
    setState((prev) => {
      const subj = subjectId
        ? prev.subjects.find((s) => s.subjectId === subjectId)
        : undefined;
      return {
        ...prev,
        completedActivities: [
          ...(prev.completedActivities || []),
          {
            id: `act-man-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            dateKey,
            kind: 'manual_log',
            subjectId: subjectId || undefined,
            label: `${subj ? `${subj.shortCode} · ` : ''}${clean}`,
            timestamp: new Date().toISOString(),
          },
        ],
      };
    });
  };

  const handleDeleteCompletedActivity = (eventId: string) => {
    setState((prev) => ({
      ...prev,
      completedActivities: (prev.completedActivities || []).filter(
        (ev) => ev.id !== eventId
      ),
    }));
  };

  const handleRecalculateSchedule = (resetManualOverrides: boolean) => {
    setState((prev) => {
      const cleanedPlans = resetManualOverrides
        ? Object.fromEntries(
            Object.entries(prev.dayPlans).map(([k, plan]) => [
              k,
              {
                ...plan,
                blocks: plan.blocks.map((b) => ({
                  ...b,
                  isManualOverride: false,
                })) as typeof plan.blocks,
              },
            ])
          )
        : prev.dayPlans;

      return {
        ...prev,
        dayPlans: generatePhase2Schedule(
          prev.subjects,
          prev.campaignStartDate,
          prev.campaignEndDate,
          prev.blockTimeConfigs,
          prev.organicaReserveActive,
          cleanedPlans,
          true,
          Boolean(prev.analiticaSecondCallActive)
        ),
      };
    });
  };

  // Book Chapter & Biology Chill Mode handlers (supports both root subject chapters and topic-level chapters)
  const handleUpdateChapterStatus = (
    subjectId: string,
    chapterId: string,
    nextStatus: BookChapterStatus
  ): { xpEarned: number } => {
    const xpValues: Record<BookChapterStatus, number> = {
      pending: 0,
      read: 10,
      summarized: 20,
      mastered: 30,
    };
    const xpEarned = xpValues[nextStatus];
    if (nextStatus !== 'pending') {
      triggerScreenFlash('green');
      soundEngine.playTaskComplete(state.soundMuted);
    } else {
      soundEngine.playTaskUncheck(state.soundMuted);
    }

    const activeDateKey = getActiveCampaignDateKey();

    setState((prev) => {
      const subj = prev.subjects.find((s) => s.subjectId === subjectId);
      const foundChap =
        subj?.bookChapters?.find((c) => c.id === chapterId) ||
        subj?.topics.flatMap((t) => t.bookChapters || []).find((c) => c.id === chapterId);
      const statusText =
        nextStatus === 'mastered'
          ? 'Dominado'
          : nextStatus === 'summarized'
          ? 'Resumido'
          : 'Leído';
      const sourceKey = `chapter::${chapterId}`;
      const nextActivities =
        nextStatus !== 'pending'
          ? upsertCompletedEvent(prev.completedActivities, {
              id: `act-ch-${Date.now()}`,
              dateKey: activeDateKey,
              kind: 'chapter',
              subjectId,
              sourceKey,
              label: `${subj?.shortCode || 'CAP'} · ${
                foundChap?.title || chapterId
              } (${statusText})`,
              timestamp: new Date().toISOString(),
            })
          : removeCompletedEventBySource(prev.completedActivities, sourceKey);

      return {
        ...prev,
        totalXp: prev.totalXp + xpEarned,
        completedActivities: nextActivities,
        subjects: prev.subjects.map((s) =>
          s.subjectId !== subjectId
            ? s
            : {
                ...s,
                bookChapters: (s.bookChapters || []).map((c) =>
                  c.id === chapterId ? { ...c, status: nextStatus } : c
                ),
                topics: s.topics.map((t) => ({
                  ...t,
                  bookChapters: t.bookChapters?.map((c) =>
                    c.id === chapterId ? { ...c, status: nextStatus } : c
                  ),
                })),
              }
        ),
        activeSession:
          prev.activeSession && prev.activeSession.subjectId === subjectId
            ? {
                ...prev.activeSession,
                exercisesSolvedInSession:
                  prev.activeSession.exercisesSolvedInSession +
                  (nextStatus !== 'pending' ? 1 : 0),
              }
            : prev.activeSession,
      };
    });

    return { xpEarned };
  };

  const handleUpdateChapterNotes = (
    subjectId: string,
    chapterId: string,
    notes: string
  ) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.subjectId !== subjectId
          ? s
          : {
              ...s,
              bookChapters: (s.bookChapters || []).map((c) =>
                c.id === chapterId ? { ...c, notes } : c
              ),
              topics: s.topics.map((t) => ({
                ...t,
                bookChapters: t.bookChapters?.map((c) =>
                  c.id === chapterId ? { ...c, notes } : c
                ),
              })),
            }
      ),
    }));
  };

  const handleUpdateSubjectGeneralInfo = (
    subjectId: string,
    generalInfo: string
  ) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.subjectId === subjectId ? { ...s, generalInfo } : s
      ),
    }));
  };

  const handleAddChapter = (subjectId: string, title: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.subjectId !== subjectId
          ? s
          : {
              ...s,
              bookChapters: [
                ...(s.bookChapters || []),
                {
                  id: `cap-${Date.now()}`,
                  title,
                  status: 'pending',
                  notes: '',
                },
              ],
            }
      ),
    }));
  };

  const handleUpdateFormulas = (subjectId: string, nextFormulas: string[]) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.subjectId === subjectId ? { ...s, formulaSheet: nextFormulas } : s
      ),
    }));
  };

  const handleLogChessSession = (
    minutes: number,
    note: string,
    unlockedByFullDay: boolean
  ) => {
    triggerScreenFlash('green');
    soundEngine.playTaskComplete(state.soundMuted);
    const todayKey = getActiveCampaignDateKey();
    setState((prev) => ({
      ...prev,
      completedActivities: upsertCompletedEvent(prev.completedActivities, {
        id: `act-chess-${Date.now()}`,
        dateKey: todayKey,
        kind: 'chess',
        label: `Ajedrez (${minutes} min) · ${note || 'Recompensa'}`,
        timestamp: new Date().toISOString(),
      }),
      chessLogs: [
        ...prev.chessLogs,
        {
          id: `chess-${Date.now()}`,
          dateKey: todayKey,
          timestamp: new Date().toISOString(),
          minutes,
          note,
          unlockedByFullDay,
        },
      ],
    }));
  };

  const handleToggleDoctrineCheck = (
    sourceKey: string,
    label: string,
    kind: 'dogma' | 'sun_tzu'
  ) => {
    const isDone = Boolean(state.doctrineCompletedKeys?.[sourceKey]);
    if (!isDone) {
      triggerScreenFlash('green');
      soundEngine.playTaskComplete(state.soundMuted);
    } else {
      soundEngine.playTaskUncheck(state.soundMuted);
    }
    const activeDateKey = getActiveCampaignDateKey();
    setState((prev) => {
      const nextMap = { ...(prev.doctrineCompletedKeys || {}) };
      const becomingDone = !nextMap[sourceKey];
      if (becomingDone) {
        nextMap[sourceKey] = true;
      } else {
        delete nextMap[sourceKey];
      }
      const nextActivities = becomingDone
        ? upsertCompletedEvent(prev.completedActivities, {
            id: `act-doc-${Date.now()}`,
            dateKey: activeDateKey,
            kind,
            sourceKey,
            label,
            timestamp: new Date().toISOString(),
          })
        : removeCompletedEventBySource(prev.completedActivities, sourceKey);

      return {
        ...prev,
        totalXp: Math.max(0, prev.totalXp + (becomingDone ? 10 : -10)),
        doctrineCompletedKeys: nextMap,
        completedActivities: nextActivities,
      };
    });
  };

  const handleAddDoctrineLaterItem = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      doctrineLaterItems: [
        { id: `later-${Date.now()}`, text: trimmed, done: false },
        ...(prev.doctrineLaterItems || []),
      ],
    }));
  };

  const handleToggleDoctrineLaterItem = (id: string) => {
    const existing = (state.doctrineLaterItems || []).find((i) => i.id === id);
    if (!existing) return;
    const becomingDone = !existing.done;
    if (becomingDone) {
      triggerScreenFlash('green');
      soundEngine.playTaskComplete(state.soundMuted);
    } else {
      soundEngine.playTaskUncheck(state.soundMuted);
    }
    const activeDateKey = getActiveCampaignDateKey();
    const sourceKey = `later::${id}`;
    setState((prev) => ({
      ...prev,
      totalXp: Math.max(0, prev.totalXp + (becomingDone ? 10 : -10)),
      doctrineLaterItems: (prev.doctrineLaterItems || []).map((item) =>
        item.id === id
          ? {
              ...item,
              done: becomingDone,
              completedDateKey: becomingDone ? activeDateKey : undefined,
            }
          : item
      ),
      completedActivities: becomingDone
        ? upsertCompletedEvent(prev.completedActivities, {
            id: `act-lat-${Date.now()}`,
            dateKey: activeDateKey,
            kind: 'later_task',
            sourceKey,
            label: `Doctrina · «${existing.text}» completado`,
            timestamp: new Date().toISOString(),
          })
        : removeCompletedEventBySource(prev.completedActivities, sourceKey),
    }));
  };

  const handleDeleteDoctrineLaterItem = (id: string) => {
    const sourceKey = `later::${id}`;
    setState((prev) => ({
      ...prev,
      doctrineLaterItems: (prev.doctrineLaterItems || []).filter(
        (i) => i.id !== id
      ),
      completedActivities: removeCompletedEventBySource(
        prev.completedActivities,
        sourceKey
      ),
    }));
  };

  const handleUpdateAltar = (next: PurposeAltarConfig) => {
    setState((prev) => ({ ...prev, altar: next }));
  };

  const handleAddDoctrineNote = (factorId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      doctrineUserNotes: {
        ...prev.doctrineUserNotes,
        [factorId]: [
          ...(prev.doctrineUserNotes[factorId] || []),
          {
            id: `note-${Date.now()}`,
            text,
            createdAt: new Date().toISOString(),
          },
        ],
      },
    }));
  };

  const handleDeleteDoctrineNote = (factorId: string, noteId: string) => {
    setState((prev) => ({
      ...prev,
      doctrineUserNotes: {
        ...prev.doctrineUserNotes,
        [factorId]: (prev.doctrineUserNotes[factorId] || []).filter(
          (n) => n.id !== noteId
        ),
      },
    }));
  };

  const handleMarkBriefingCompleted = (subjectId: string, topicId: string) => {
    const key = `${subjectId}::${topicId}`;
    if (!state.completedBriefings[key]) {
      triggerScreenFlash('green');
      soundEngine.playTaskComplete(state.soundMuted);
    }
    const activeDateKey = getActiveCampaignDateKey();
    setState((prev) => {
      const subj = prev.subjects.find((s) => s.subjectId === subjectId);
      const top = subj?.topics.find((t) => t.id === topicId);
      const sourceKey = `briefing::${key}`;
      return {
        ...prev,
        completedBriefings: {
          ...prev.completedBriefings,
          [key]: true,
        },
        completedActivities: upsertCompletedEvent(prev.completedActivities, {
          id: `act-brf-${Date.now()}`,
          dateKey: activeDateKey,
          kind: 'briefing',
          subjectId,
          sourceKey,
          label: `Briefing asimilado · ${subj?.shortCode || subjectId} (${
            top?.title || topicId
          })`,
          timestamp: new Date().toISOString(),
        }),
      };
    });
  };

  const handleUpdateSession = useCallback(
    (updater: (prev: ActiveBattleSession) => ActiveBattleSession) => {
      setState((prev) => {
        if (!prev.activeSession) return prev;
        return {
          ...prev,
          activeSession: updater(prev.activeSession),
        };
      });
    },
    []
  );

  const handleImportPackages = (packages: ImportedSubjectPackage[]) => {
    const merged = mergePackagesIntoSubjects(
      state.subjects,
      packages,
      state.campaignEndDate
    );
    setState((prev) => ({
      ...prev,
      subjects: merged.subjects,
      dayPlans: generatePhase2Schedule(
        merged.subjects,
        prev.campaignStartDate,
        prev.campaignEndDate,
        prev.blockTimeConfigs,
        prev.organicaReserveActive,
        prev.dayPlans,
        true,
        Boolean(prev.analiticaSecondCallActive)
      ),
    }));
    return {
      addedTopics: merged.addedTopics,
      upsertedExercises: merged.upsertedExercises,
      upsertedChapters: merged.upsertedChapters,
      addedFormulas: merged.addedFormulas,
    };
  };

  const handleAddOrUpdateEvent = useCallback(
    (ev: ExamMilestone) => {
      setState((prev) => {
        const exists = prev.examMilestones.some((x) => x.id === ev.id);
        const nextList = exists
          ? prev.examMilestones.map((x) => (x.id === ev.id ? ev : x))
          : [...prev.examMilestones, ev];
        nextList.sort((a, b) =>
          `${a.dateKey} ${a.timeLabel}`.localeCompare(`${b.dateKey} ${b.timeLabel}`)
        );
        return { ...prev, examMilestones: nextList };
      });
      triggerScreenFlash('green');
      soundEngine.playTaskComplete(state.soundMuted);
    },
    [state.soundMuted, triggerScreenFlash]
  );

  const handleImportEventsBulk = useCallback(
    (incoming: ExamMilestone[]): number => {
      let addedCount = 0;
      setState((prev) => {
        const existingIds = new Set(prev.examMilestones.map((e) => e.id));
        const existingKeys = new Set(
          prev.examMilestones.map((e) => `${e.dateKey}|${e.timeLabel}|${e.callLabel}`)
        );
        const fresh = incoming.filter((e) => {
          const k = `${e.dateKey}|${e.timeLabel}|${e.callLabel}`;
          return !existingIds.has(e.id) && !existingKeys.has(k);
        });
        addedCount = fresh.length;
        if (fresh.length === 0) return prev;
        const merged = [...prev.examMilestones, ...fresh].sort((a, b) =>
          `${a.dateKey} ${a.timeLabel}`.localeCompare(`${b.dateKey} ${b.timeLabel}`)
        );
        return { ...prev, examMilestones: merged };
      });
      if (addedCount > 0) {
        triggerScreenFlash('green');
        soundEngine.playTaskComplete(state.soundMuted);
      }
      return addedCount;
    },
    [state.soundMuted, triggerScreenFlash]
  );

  const pawnTransitionOverlay = pawnTransition ? (
    <ChessPawnTransition
      direction={pawnTransition}
      onMidpointSwitch={() =>
        setWorldMode(pawnTransition === 'to-chess' ? 'chess' : 'study')
      }
      onComplete={() => setPawnTransition(null)}
    />
  ) : null;

  if (isMobileRoute) {
    return (
      <>
        {screenFlash && (
          <div
            key={screenFlash.id}
            onAnimationEnd={() => setScreenFlash(null)}
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.22), rgba(16, 185, 129, 0.08) 62%, rgba(16, 185, 129, 0.02) 100%)',
              boxShadow: 'inset 0 0 90px rgba(16, 185, 129, 0.24)',
            }}
            className="fixed inset-0 z-[100] pointer-events-none animate-emerald-flash"
          />
        )}
        <MobileSyncHubView
          state={state}
          standaloneMobileMode={true}
          syncInfo={syncInfo}
          cloudSync={cloudSync}
          onCloudGitHubSignIn={handleCloudGitHubSignIn}
          onCloudSignIn={handleCloudSignIn}
          onCloudSignUp={handleCloudSignUp}
          onCloudSignOut={handleCloudSignOut}
          onDownloadBackup={handleDownloadBackup}
          onRestoreBackup={handleRestoreBackup}
          onForceSync={handleForceSyncAll}
          onAddOrUpdateEvent={handleAddOrUpdateEvent}
          onImportEventsBulk={handleImportEventsBulk}
          onDeleteEvent={handleDeleteExamMilestone}
          onAddHomework={handleAddDailyHomework}
          onToggleHomework={handleToggleDailyHomework}
          onDeleteHomework={handleDeleteDailyHomework}
          onToggleBlockCompleted={handleToggleBlockCompletedQuick}
          onBackToDesktop={() => {
            window.location.hash = '';
            setIsMobileRoute(false);
          }}
        />
      </>
    );
  }

  if (worldMode === 'chess') {
    return (
      <>
        {pawnTransitionOverlay}
        {screenFlash && (
          <div
            key={screenFlash.id}
            onAnimationEnd={() => setScreenFlash(null)}
            style={{
              background:
                screenFlash.tone === 'green'
                  ? 'radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.22), rgba(16, 185, 129, 0.08) 62%, rgba(16, 185, 129, 0.02) 100%)'
                  : 'radial-gradient(circle at 50% 35%, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.07) 62%, rgba(239, 68, 68, 0.02) 100%)',
              boxShadow:
                screenFlash.tone === 'green'
                  ? 'inset 0 0 90px rgba(16, 185, 129, 0.24)'
                  : 'inset 0 0 90px rgba(239, 68, 68, 0.2)',
            }}
            className="fixed inset-0 z-[100] pointer-events-none animate-emerald-flash"
          />
        )}
        <ChessWorldApp
          chessState={chessState}
          activeDateKey={realTodayDateKey}
          soundMuted={state.soundMuted}
          onToggleMute={() =>
            setState((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))
          }
          onBackToStudy={handleBackToStudyWorld}
          onUpdateTimer={handleUpdateChessTimer}
          onCompleteSession={handleCompleteChessSession}
          onLaunchBlock={handleLaunchChessBlock}
          onToggleBlockCompleted={handleToggleChessBlockCompleted}
          onChangeBlockPillar={handleChangeChessBlockPillar}
          onChangeDayLoadMode={handleChangeChessDayLoadMode}
          onSaveDayPlan={handleSaveChessDayPlan}
          onUpdateBlockTimeLabels={handleUpdateChessBlockTimeLabels}
          onResetRoutineOverrides={handleResetChessRoutineOverrides}
          onUpdatePillarColor={handleUpdateChessPillarColor}
          onAddEventMilestone={handleAddChessEventMilestone}
          onDeleteEventMilestone={handleDeleteChessEventMilestone}
          onUpdatePillarNotes={handleUpdateChessPillarNotes}
          onCycleMilestoneStatus={handleCycleChessMilestone}
          onAddMilestone={handleAddChessMilestone}
          onDeleteMilestone={handleDeleteChessMilestone}
          onAddJournalEntry={handleAddChessJournalEntry}
          onDeleteJournalEntry={handleDeleteChessJournalEntry}
          onToggleDoctrineDailyCheck={handleToggleChessDoctrineDailyCheck}
          onToggleRuleMastered={handleToggleChessRuleMastered}
          onUpdateRuleNote={handleUpdateChessRuleNote}
          onUpdatePrincipleNote={handleUpdateChessPrincipleNote}
          onToggleDogmaCheck={handleToggleChessDogmaCheck}
          onAddDogma={handleAddChessDogma}
          onUpdateDogma={handleUpdateChessDogma}
          onDeleteDogma={handleDeleteChessDogma}
          onAddLaterItem={handleAddChessLaterItem}
          onToggleLaterItem={handleToggleChessLaterItem}
          onDeleteLaterItem={handleDeleteChessLaterItem}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col bg-[#0F1115] text-[#E6E8EC] font-sans">
      {pawnTransitionOverlay}
      {screenFlash && (
        <div
          key={screenFlash.id}
          onAnimationEnd={() => setScreenFlash(null)}
          style={{
            background:
              screenFlash.tone === 'green'
                ? 'radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.24), rgba(16, 185, 129, 0.09) 62%, rgba(16, 185, 129, 0.03) 100%)'
                : 'radial-gradient(circle at 50% 35%, rgba(239, 68, 68, 0.22), rgba(239, 68, 68, 0.07) 62%, rgba(239, 68, 68, 0.02) 100%)',
            boxShadow:
              screenFlash.tone === 'green'
                ? 'inset 0 0 90px rgba(16, 185, 129, 0.26)'
                : 'inset 0 0 90px rgba(239, 68, 68, 0.22)',
          }}
          className="fixed inset-0 z-[100] pointer-events-none animate-emerald-flash"
        />
      )}
      <HeaderHUD
        state={state}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'batalla') setFocusGuardMinimal(false);
        }}
        onToggleMute={() =>
          setState((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))
        }
        chessPadlock={chessPadlock}
        onOpenChessWorld={handleOpenChessWorld}
        focusGuardMinimal={focusGuardMinimal && activeTab === 'batalla'}
      />

      <main className="flex-1 max-w-7xl w-full min-w-0 mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        {activeTab === 'hoy' && (
          <TodayCommandView
            state={state}
            chessPadlock={chessPadlock}
            onOpenChessWorld={handleOpenChessWorld}
            onLaunchMission={handleLaunchMission}
            onToggleBlockCompletedQuick={handleToggleBlockCompletedQuick}
            onChangeBlockSubject={handleChangeBlockSubject}
            onChangeDayLoadMode={handleChangeDayLoadMode}
            onUpdateBlockTimes={handleUpdateBlockTimes}
            onLogChessSession={handleLogChessSession}
            onUpdateAltar={handleUpdateAltar}
            onNavigateTab={(tab, subjectId) => {
              if (subjectId) setBriefingSubjectFocus(subjectId);
              setActiveTab(tab);
            }}
          />
        )}

        {activeTab === 'mapa' && (
          <CampaignMapView
            state={state}
            onLaunchMission={handleLaunchMission}
            onChangeBlockSubject={handleChangeBlockSubject}
            onToggleBlockEnabled={handleToggleBlockEnabled}
            onChangeBlockTime={handleChangeBlockTime}
            onChangeDayLoadMode={handleChangeDayLoadMode}
            onUpdateDayNote={handleUpdateDayNote}
            onToggleBlockCompletedQuick={handleToggleBlockCompletedQuick}
            onToggleOrganicaReserve={handleToggleOrganicaReserve}
            onToggleAnaliticaSecondCall={handleToggleAnaliticaSecondCall}
            onAddDailyHomework={handleAddDailyHomework}
            onToggleDailyHomework={handleToggleDailyHomework}
            onUpdateDailyHomework={handleUpdateDailyHomework}
            onDeleteDailyHomework={handleDeleteDailyHomework}
            onAddManualDailyLog={handleAddManualDailyLog}
            onDeleteCompletedActivity={handleDeleteCompletedActivity}
            onRecalculateSchedule={handleRecalculateSchedule}
            onUpdateBlockTimes={handleUpdateBlockTimes}
            onAddExamMilestone={handleAddExamMilestone}
            onUpdateExamMilestone={handleUpdateExamMilestone}
            onDeleteExamMilestone={handleDeleteExamMilestone}
            onUpdateSubjectColor={handleUpdateSubjectColor}
            onInspectSubjectBriefing={(subjectId) => {
              setBriefingSubjectFocus(subjectId);
              setActiveTab('briefing');
            }}
          />
        )}

        {activeTab === 'briefing' && (
          <SubjectTreeView
            state={state}
            initialSubjectId={briefingSubjectFocus}
            onSelectSubject={(subjectId) => setBriefingSubjectFocus(subjectId)}
            onDeployExercise={(
              subjectId,
              topicId,
              exerciseId,
              onlyKey,
              isReview
            ) => {
              setBriefingSubjectFocus(subjectId);
              handleStartExerciseSession(
                subjectId,
                topicId,
                exerciseId,
                false,
                Boolean(isReview),
                onlyKey
              );
              setActiveTab('batalla');
            }}
            onDeployReadingFront={handleDeployReadingFront}
            onUpdateTopicChapterStatus={(subjectId, _topicId, chapterId, st) => {
              handleUpdateChapterStatus(subjectId, chapterId, st);
            }}
            onUpdateTopicChapterNotes={(subjectId, _topicId, chapterId, notes) => {
              handleUpdateChapterNotes(subjectId, chapterId, notes);
            }}
            onUpdateSubjectGeneralInfo={handleUpdateSubjectGeneralInfo}
            onUpdateFormulas={handleUpdateFormulas}
          />
        )}

        {activeTab === 'batalla' && (
          <BattlefieldView
            state={state}
            savedApiKey={geminiApiKey}
            onSaveApiKey={handleSaveGeminiApiKey}
            onClearApiKey={handleClearGeminiApiKey}
            geminiCache={geminiCache}
            onCacheGeminiResult={handleCacheGeminiResult}
            focusGuardMinimal={focusGuardMinimal}
            onToggleFocusGuardMinimal={() => setFocusGuardMinimal((p) => !p)}
            onUpdateSession={handleUpdateSession}
            onStartStandaloneSession={(sId, tId, eId, start2h) =>
              handleStartExerciseSession(sId, tId, eId, start2h, false)
            }
            onRecordOutcome={handleRecordOutcome}
            onCompleteMissionBlock={handleCompleteMissionBlock}
            onMarkBriefingCompleted={handleMarkBriefingCompleted}
            onUpdateChapterStatus={handleUpdateChapterStatus}
            onUpdateChapterNotes={handleUpdateChapterNotes}
            onAddChapter={handleAddChapter}
            onUpdateFormulas={handleUpdateFormulas}
          />
        )}

        {activeTab === 'doctrina' && (
          <DoctrineSunTzuView
            state={state}
            activeDateKey={getActiveCampaignDateKey()}
            onUpdateAltar={handleUpdateAltar}
            onAddDoctrineNote={handleAddDoctrineNote}
            onDeleteDoctrineNote={handleDeleteDoctrineNote}
            onToggleDoctrineCheck={handleToggleDoctrineCheck}
            onAddLaterItem={handleAddDoctrineLaterItem}
            onToggleLaterItem={handleToggleDoctrineLaterItem}
            onDeleteLaterItem={handleDeleteDoctrineLaterItem}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'movil' && (
          <MobileSyncHubView
            state={state}
            standaloneMobileMode={false}
            syncInfo={syncInfo}
            cloudSync={cloudSync}
            onCloudGitHubSignIn={handleCloudGitHubSignIn}
            onCloudSignIn={handleCloudSignIn}
            onCloudSignUp={handleCloudSignUp}
            onCloudSignOut={handleCloudSignOut}
            onDownloadBackup={handleDownloadBackup}
            onRestoreBackup={handleRestoreBackup}
            onForceSync={handleForceSyncAll}
            onAddOrUpdateEvent={handleAddOrUpdateEvent}
            onImportEventsBulk={handleImportEventsBulk}
            onDeleteEvent={handleDeleteExamMilestone}
            onAddHomework={handleAddDailyHomework}
            onToggleHomework={handleToggleDailyHomework}
            onDeleteHomework={handleDeleteDailyHomework}
            onToggleBlockCompleted={handleToggleBlockCompletedQuick}
          />
        )}

        {activeTab === 'arsenal' && (
          <FocusGuardView
            state={state}
            onModeActivated={(label) => {
              triggerScreenFlash('green');
              soundEngine.playTaskComplete(state.soundMuted);
              const activeDateKey = getActiveCampaignDateKey();
              setState((prev) => ({
                ...prev,
                completedActivities: upsertCompletedEvent(
                  prev.completedActivities,
                  {
                    id: `act-fg-${Date.now()}`,
                    dateKey: activeDateKey,
                    kind: 'dogma',
                    label,
                    timestamp: new Date().toISOString(),
                  }
                ),
              }));
            }}
          />
        )}
      </main>

      {!focusGuardMinimal && (
        <footer className="border-t border-[#262A34] bg-[#0F1115] py-7 px-6 text-center text-xs text-[#9CA3AF]">
          16 Dic 2026 – 4 Feb 2027 · Persistencia local · Doble Mundo (Estudio &amp; Ajedrez)
        </footer>
      )}

      <ChessPadlockModal
        isOpen={showChessPadlockModal}
        activeDateKey={activeCampaignDateKey}
        status={chessPadlock}
        onClose={() => setShowChessPadlockModal(false)}
        onGoToToday={() => setActiveTab('hoy')}
      />
    </div>
  );
};

export default App;

