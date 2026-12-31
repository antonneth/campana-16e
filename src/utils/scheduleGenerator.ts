import {
  BlockTimeSlotConfig,
  DailyMissionBlock,
  DayLoadMode,
  DaySchedulePlan,
  MissionSlotIndex,
  SubjectConfig,
} from '../types/campaign';
import { DEFAULT_BLOCK_TIMES } from '../data/initialData';
import { formatLocalDateKey, parseDateKey } from './rankSystem';

export const CAMPAIGN_START_KEY = '2026-12-16';
export const CAMPAIGN_END_KEY = '2027-02-04';

export const PRELOADED_DAY_EXCEPTIONS: Record<
  string,
  { loadMode: DayLoadMode; note: string }
> = {
  '2026-12-16': {
    loadMode: '8h',
    note: 'Preparación / Arranque de Campaña',
  },
  '2026-12-21': {
    loadMode: 'OFF',
    note: 'Descanso programado (0h)',
  },
  '2026-12-31': {
    loadMode: 'OFF',
    note: 'Descanso Fin de Año (0h)',
  },
  '2027-01-07': {
    loadMode: '4h',
    note: 'Mañana bloqueada: Sagrada Familia',
  },
};

export function getSubjectCampaignStatusLabel(
  subject: SubjectConfig,
  referenceDateKey: string,
  organicaReserveActive: boolean,
  analiticaSecondCallActive = false
): { label: string; tone: 'active' | 'reserve' | 'closed' | 'sprint' } {
  const id = subject.subjectId;

  if (id === 'organica') {
    if (referenceDateKey <= '2027-01-13') {
      return { label: 'ACTIVA · OBJETIVO 13 ENE', tone: 'active' };
    }
    if (organicaReserveActive && referenceDateKey <= '2027-02-01') {
      return { label: 'RESERVA 1 FEB REACTIVADA', tone: 'active' };
    }
    if (referenceDateKey <= '2027-02-01') {
      return { label: 'EN ESPERA · RESERVA 1 FEB', tone: 'reserve' };
    }
    return { label: 'CAMPAÑA CERRADA', tone: 'closed' };
  }

  if (id === 'termodinamica') {
    return referenceDateKey <= '2027-01-15'
      ? { label: 'ACTIVA · DUAL 15 ENE', tone: 'active' }
      : { label: 'CAMPAÑA CERRADA', tone: 'closed' };
  }

  if (id === 'biologia') {
    return referenceDateKey <= '2027-01-18'
      ? { label: 'MODO CHILL · ÚNICA META 18 ENE', tone: 'active' }
      : { label: 'CAMPAÑA CERRADA (1ª CONV)', tone: 'closed' };
  }

  if (id === 'inorganica') {
    if (referenceDateKey >= '2027-01-14' && referenceDateKey <= '2027-01-18') {
      return { label: 'REFUERZO INTENSIVO 18 ENE', tone: 'sprint' };
    }
    return referenceDateKey <= '2027-01-18'
      ? { label: 'ACTIVA · 18 ENE', tone: 'active' }
      : { label: 'CAMPAÑA CERRADA', tone: 'closed' };
  }

  if (id === 'analitica') {
    const inSprint1 =
      referenceDateKey >= '2027-01-16' && referenceDateKey <= '2027-01-20';
    const inSprint2 =
      analiticaSecondCallActive &&
      referenceDateKey >= '2027-01-31' &&
      referenceDateKey <= '2027-02-04';
    if (inSprint1 || inSprint2) {
      return { label: 'SPRINT ACTIVO · FORMULARIO', tone: 'sprint' };
    }
    if (!analiticaSecondCallActive && referenceDateKey > '2027-01-20') {
      return { label: 'SIN 2ª CONV · CERRADA', tone: 'closed' };
    }
    if (referenceDateKey > '2027-02-04') {
      return { label: 'CAMPAÑA CERRADA', tone: 'closed' };
    }
    return {
      label: analiticaSecondCallActive
        ? 'HIBERNANDO HASTA SPRINT'
        : 'SOLO 1ª CONV (20 ENE)',
      tone: 'reserve',
    };
  }

  if (id === 'cristalografia') {
    if (referenceDateKey >= '2027-01-21' && referenceDateKey <= '2027-02-03') {
      return { label: 'EQUILIBRADA MAT+CRIS · 3 FEB', tone: 'sprint' };
    }
    if (referenceDateKey > '2027-02-03') {
      return { label: 'CAMPAÑA CERRADA', tone: 'closed' };
    }
    return { label: 'ACTIVA · FÁBRICA PATRONES', tone: 'active' };
  }

  // Matemáticas
  if (referenceDateKey <= '2027-02-01') {
    return {
      label:
        referenceDateKey > '2027-01-18'
          ? 'DOBLE BLOQUE DIARIO · 1 FEB'
          : 'DIARIA INNEGOCIABLE · 1 FEB',
      tone: 'active',
    };
  }
  return { label: 'CAMPAÑA CERRADA', tone: 'closed' };
}

/**
 * Generates the complete 4-block-per-day schedule (8h, 4h, or OFF) from
 * 16 Dec 2026 through 4 Feb 2027 enforcing all 7 subject priority rules.
 */
export function generatePhase2Schedule(
  subjects: SubjectConfig[],
  startDateKey = CAMPAIGN_START_KEY,
  endDateKey = CAMPAIGN_END_KEY,
  blockTimeConfigs: [
    BlockTimeSlotConfig,
    BlockTimeSlotConfig,
    BlockTimeSlotConfig,
    BlockTimeSlotConfig
  ] = DEFAULT_BLOCK_TIMES,
  organicaReserveActive = false,
  existingPlans: Record<string, DaySchedulePlan> = {},
  preserveManualAndCompleted = true,
  analiticaSecondCallActive = false
): Record<string, DaySchedulePlan> {
  const validSubjectIds = new Set(subjects.map((s) => s.subjectId));
  const hasSubj = (id: string) => validSubjectIds.has(id);
  const fallbackId = subjects[0]?.subjectId || 'matematicas';

  // Smooth weighted round-robin accumulators for non-mandatory fill slots
  const rrAccum: Record<string, number> = {};
  for (const s of subjects) {
    rrAccum[s.subjectId] = 0;
  }

  const pickWeightedFromPool = (
    pool: { id: string; weight: number }[],
    alreadyToday: string[]
  ): string => {
    const validPool = pool.filter((p) => hasSubj(p.id) && p.weight > 0);
    if (validPool.length === 0) return fallbackId;

    const totalW = validPool.reduce((a, b) => a + b.weight, 0);
    for (const p of validPool) {
      rrAccum[p.id] = (rrAccum[p.id] || 0) + p.weight;
    }

    const sorted = [...validPool].sort((a, b) => {
      const countA = alreadyToday.filter((x) => x === a.id).length;
      const countB = alreadyToday.filter((x) => x === b.id).length;
      // Avoid putting >2 blocks of same pool subject on the same day unless pool is tiny
      if (validPool.length > 2 && countA !== countB && (countA >= 1 || countB >= 1)) {
        const scoreA = (rrAccum[a.id] || 0) - countA * a.weight * 0.45;
        const scoreB = (rrAccum[b.id] || 0) - countB * b.weight * 0.45;
        return scoreB - scoreA;
      }
      return (rrAccum[b.id] || 0) - (rrAccum[a.id] || 0);
    });

    const chosen = sorted[0];
    rrAccum[chosen.id] -= totalW;
    return chosen.id;
  };

  /** Computes the ideal ordered list of subjects for the active slots of a given dateKey */
  const computeDayAssignments = (dateKey: string, activeSlotCount: number): string[] => {
    if (activeSlotCount <= 0) return [];

    const dateObj = parseDateKey(dateKey);
    const dow = dateObj.getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    const assigned: string[] = [];

    // Exact exam-day / final-sprint tactical overrides
    if (dateKey === '2027-02-04') {
      if (!analiticaSecondCallActive) {
        // User is NOT taking Analítica 2ª Conv: day closed / rest
        return [];
      }
      // Exam day for Analítica (15:30 / 17:30): morning sprint blocks ANA
      while (assigned.length < activeSlotCount) {
        assigned.push(hasSubj('analitica') ? 'analitica' : fallbackId);
      }
      return assigned;
    }

    if (dateKey === '2027-02-03') {
      if (!analiticaSecondCallActive) {
        // Exam day for CRIS 2ª Conv (15:30) — morning review exclusively CRIS
        while (assigned.length < activeSlotCount) {
          assigned.push(hasSubj('cristalografia') ? 'cristalografia' : fallbackId);
        }
        return assigned;
      }
      // Transition day: CRIS + ANA Sprint for Feb 4
      if (hasSubj('cristalografia')) assigned.push('cristalografia');
      while (assigned.length < activeSlotCount) {
        assigned.push(hasSubj('analitica') ? 'analitica' : fallbackId);
      }
      return assigned;
    }

    if (dateKey === '2027-02-02') {
      if (!analiticaSecondCallActive) {
        // Eve of CRIS 2ª Conv (Feb 3) with NO Analítica 2ª Conv: focus CRIS
        while (assigned.length < activeSlotCount) {
          assigned.push(hasSubj('cristalografia') ? 'cristalografia' : fallbackId);
        }
        return assigned;
      }
      // Eve of CRIS (Feb 3) & 2 days before ANA (Feb 4): 2 CRIS + 2 ANA
      const pattern = ['cristalografia', 'cristalografia', 'analitica', 'analitica'];
      for (let i = 0; i < activeSlotCount; i++) {
        const candidate = pattern[i % pattern.length];
        assigned.push(hasSubj(candidate) ? candidate : fallbackId);
      }
      return assigned;
    }

    if (dateKey === '2027-02-01') {
      if (!analiticaSecondCallActive) {
        // MAT 2ª Conv is at 08:30 -> Pivot entirely to CRIS (or CRIS + ORG if reserve ON)
        const pattern = organicaReserveActive
          ? ['cristalografia', 'cristalografia', 'organica', 'cristalografia']
          : ['cristalografia', 'cristalografia', 'cristalografia', 'cristalografia'];
        for (let i = 0; i < activeSlotCount; i++) {
          const candidate = pattern[i % pattern.length];
          assigned.push(hasSubj(candidate) ? candidate : fallbackId);
        }
        return assigned;
      }
      // MAT 2ª Conv is at 08:30 -> Remaining day pivots to CRIS (Objetivo 10) + ANA Sprint 2
      const pattern = ['cristalografia', 'cristalografia', 'analitica', 'analitica'];
      for (let i = 0; i < activeSlotCount; i++) {
        const candidate = pattern[i % pattern.length];
        assigned.push(hasSubj(candidate) ? candidate : fallbackId);
      }
      return assigned;
    }

    // Balanced 2ª Conv Phase (Jan 21 – Jan 31) when Analítica 2ª Conv is OFF:
    // Strictly balanced MAT + CRIS every single day (50/50 split on 8h & 4h days)
    if (
      !analiticaSecondCallActive &&
      dateKey >= '2027-01-21' &&
      dateKey <= '2027-01-31'
    ) {
      const pattern = organicaReserveActive
        ? ['matematicas', 'cristalografia', 'matematicas', 'organica']
        : ['matematicas', 'cristalografia', 'matematicas', 'cristalografia'];
      for (let i = 0; i < activeSlotCount; i++) {
        const candidate = pattern[i % pattern.length];
        assigned.push(hasSubj(candidate) ? candidate : fallbackId);
      }
      return assigned;
    }

    // RULE 1: MATEMÁTICAS guaranteed daily through Jan 31!
    // - Up to Jan 18: 1 block/day
    // - After Jan 18 (Jan 19 .. Jan 31): 2 blocks/day on 8h days (1 block on 4h days)
    if (dateKey <= '2027-01-31' && hasSubj('matematicas')) {
      const matQuota =
        dateKey > '2027-01-18' && activeSlotCount >= 3 ? 2 : 1;
      for (let m = 0; m < matQuota && assigned.length < activeSlotCount; m++) {
        assigned.push('matematicas');
      }
    }

    // Special Doble Combate day Jan 18 (BIO 08:00 + INO 15:00):
    // MAT (1) + INO pre-exam review (1) + ANA Sprint 1 (2)
    if (dateKey === '2027-01-18') {
      if (assigned.length < activeSlotCount && hasSubj('inorganica')) {
        assigned.push('inorganica');
      }
      while (assigned.length < activeSlotCount) {
        assigned.push(hasSubj('analitica') ? 'analitica' : fallbackId);
      }
      return assigned;
    }

    // Jan 19 (Eve of Doble Combate Jan 20 MAT 08:00 + ANA 15:00): 2 MAT + 2 ANA
    if (dateKey === '2027-01-19') {
      while (assigned.length < activeSlotCount) {
        assigned.push(hasSubj('analitica') ? 'analitica' : fallbackId);
      }
      return assigned;
    }

    // RULE 5: BIOLOGÍA spaced 2-3 blocks/week (Tue=2, Fri=5, Sun=0) ONLY up to Jan 17!
    // Zero blocks after Jan 18.
    const isBioDay =
      dateKey <= '2027-01-17' &&
      (dow === 2 || dow === 5 || dow === 0 || dateKey === '2027-01-17');
    if (
      isBioDay &&
      activeSlotCount >= 3 &&
      assigned.length < activeSlotCount &&
      hasSubj('biologia')
    ) {
      assigned.push('biologia');
    }

    // Build dynamic phase pool for remaining slots
    const subjWeightMap = new Map(subjects.map((s) => [s.subjectId, s.weight]));
    const w = (id: string, mult = 1) =>
      Math.max(5, Math.round((subjWeightMap.get(id) ?? 20) * mult));

    const pool: { id: string; weight: number }[] = [];

    // Química Orgánica I: strong through Jan 13 morning; thereafter ONLY if reserve reactivated (Jan 21-31)
    if (dateKey <= '2027-01-12') {
      pool.push({ id: 'organica', weight: w('organica', 1.25) });
    } else if (dateKey === '2027-01-13') {
      pool.push({ id: 'organica', weight: w('organica', 0.9) });
    } else if (
      organicaReserveActive &&
      dateKey >= '2027-01-21' &&
      dateKey <= '2027-01-31'
    ) {
      pool.push({ id: 'organica', weight: w('organica', 0.95) });
    }

    // Termodinámica y Fenómenos de Transporte: constant up to Jan 15, 0 after Jan 15
    if (dateKey <= '2027-01-14') {
      const surge = dateKey >= '2027-01-12' ? 1.5 : 1.15;
      pool.push({ id: 'termodinamica', weight: w('termodinamica', surge) });
    } else if (dateKey === '2027-01-15') {
      pool.push({ id: 'termodinamica', weight: w('termodinamica', 0.9) });
    }

    // Química Inorgánica I: regular up to Jan 13, reinforced Jan 14-17, 0 after Jan 18
    if (dateKey <= '2027-01-13') {
      pool.push({ id: 'inorganica', weight: w('inorganica', 0.95) });
    } else if (dateKey >= '2027-01-14' && dateKey <= '2027-01-17') {
      pool.push({ id: 'inorganica', weight: w('inorganica', 2.1) });
    }

    // Cristalografía: steady up to Jan 11, then intensive reinforcement Jan 21 - Feb 3
    if (dateKey <= '2027-01-10') {
      const preExamBoost = dateKey >= '2027-01-08' ? 1.45 : 1.0;
      pool.push({ id: 'cristalografia', weight: w('cristalografia', preExamBoost) });
    } else if (dateKey === '2027-01-11') {
      pool.push({ id: 'cristalografia', weight: w('cristalografia', 0.8) });
    } else if (dateKey >= '2027-01-21' && dateKey <= '2027-01-31') {
      pool.push({ id: 'cristalografia', weight: w('cristalografia', 1.85) });
    }

    // Química Analítica: 0 in Dec & first half of Jan! Sprint 1 (Jan 16-19); Sprint 2 ONLY if analiticaSecondCallActive
    if (dateKey >= '2027-01-16' && dateKey <= '2027-01-17') {
      pool.push({ id: 'analitica', weight: w('analitica', 1.9) });
    } else if (dateKey === '2027-01-31' && analiticaSecondCallActive) {
      // Ensure at least 1 block of ANA + 1 block of CRIS alongside the 2 MAT blocks
      if (assigned.length < activeSlotCount && hasSubj('cristalografia')) {
        assigned.push('cristalografia');
      }
      if (assigned.length < activeSlotCount && hasSubj('analitica')) {
        assigned.push('analitica');
      }
    }

    // On Jan 20 (Doble Combate MAT 08:00 + ANA 15:00), afternoon begins CRIS 2ª conv ramp
    if (dateKey === '2027-01-20' && pool.length === 0) {
      pool.push({ id: 'cristalografia', weight: 30 });
      if (organicaReserveActive) pool.push({ id: 'organica', weight: 20 });
    }

    while (assigned.length < activeSlotCount) {
      const nextSubj = pickWeightedFromPool(pool, assigned);
      assigned.push(nextSubj);
    }

    return assigned;
  };

  const result: Record<string, DaySchedulePlan> = {};
  const startDate = parseDateKey(startDateKey);
  const endDate = parseDateKey(endDateKey);
  const cursor = new Date(startDate);

  while (cursor <= endDate) {
    const dateKey = formatLocalDateKey(cursor);
    const prevPlan = existingPlans[dateKey];
    const preloaded = PRELOADED_DAY_EXCEPTIONS[dateKey];

    const loadMode: DayLoadMode =
      preserveManualAndCompleted && prevPlan?.isManualModeOverride
        ? prevPlan.loadMode
        : dateKey === '2027-02-04' && !analiticaSecondCallActive
        ? 'OFF'
        : preloaded
        ? preloaded.loadMode
        : prevPlan?.loadMode || '8h';

    const note =
      prevPlan?.note !== undefined
        ? prevPlan.note
        : dateKey === '2027-02-04' && !analiticaSecondCallActive
        ? 'Sin 2ª Conv de Analítica · Campaña cerrada'
        : preloaded?.note;

    const slotEnabled = (slot: MissionSlotIndex): boolean => {
      if (loadMode === 'OFF') return false;
      if (loadMode === '4h') return slot === 3 || slot === 4;
      return true;
    };

    const enabledSlots = ([1, 2, 3, 4] as MissionSlotIndex[]).filter(slotEnabled);
    const autoSubjects = computeDayAssignments(dateKey, enabledSlots.length);
    let autoCursor = 0;

    const blocks = ([1, 2, 3, 4] as MissionSlotIndex[]).map((slot) => {
      const existingBlock = prevPlan?.blocks[slot - 1];
      const timeLabel =
        blockTimeConfigs[slot - 1]?.timeLabel ||
        DEFAULT_BLOCK_TIMES[slot - 1].timeLabel;
      const isEnabled = slotEnabled(slot);

      const recommendedSubj = isEnabled
        ? autoSubjects[autoCursor++] || fallbackId
        : existingBlock?.subjectId || fallbackId;

      if (
        preserveManualAndCompleted &&
        existingBlock &&
        (existingBlock.status === 'completed' ||
          existingBlock.status === 'in_progress' ||
          existingBlock.isManualOverride) &&
        validSubjectIds.has(existingBlock.subjectId)
      ) {
        return {
          ...existingBlock,
          timeLabel,
          enabled: isEnabled,
        };
      }

      return {
        id: `${dateKey}-B${slot}`,
        dateKey,
        slot,
        timeLabel,
        subjectId: recommendedSubj,
        enabled: isEnabled,
        isManualOverride: false,
        status: existingBlock?.status === 'completed' ? 'completed' : 'pending',
        remainingSeconds:
          existingBlock?.status === 'in_progress'
            ? existingBlock.remainingSeconds
            : 7200,
        exercisesCompletedInBlock: existingBlock?.exercisesCompletedInBlock || 0,
        completedAt: existingBlock?.completedAt,
      } satisfies DailyMissionBlock;
    }) as [
      DailyMissionBlock,
      DailyMissionBlock,
      DailyMissionBlock,
      DailyMissionBlock
    ];

    result[dateKey] = {
      dateKey,
      loadMode,
      note,
      isManualModeOverride: prevPlan?.isManualModeOverride,
      blocks,
    };

    cursor.setDate(cursor.getDate() + 1);
  }

  return result;
}
