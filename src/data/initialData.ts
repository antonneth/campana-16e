import {
  BlockTimeSlotConfig,
  ExamMilestone,
  PurposeAltarConfig,
  SubjectConfig,
} from '../types/campaign';
import { buildTermodinamicaSubject } from './termodinamicaData';
import { buildMatematicasSubject } from './matematicasData';
import { buildCristalografiaSubject } from './cristalografiaData';
import { buildOrganicaSubject } from './organicaData';
import { buildInorganicaSubject } from './inorganicaData';
import { buildBiologiaSubject } from './biologiaData';
import { buildAnaliticaSubject } from './analiticaData';

export const DEFAULT_BLOCK_TIMES: [
  BlockTimeSlotConfig,
  BlockTimeSlotConfig,
  BlockTimeSlotConfig,
  BlockTimeSlotConfig
] = [
  { slot: 1, timeLabel: '09:00 – 11:00' },
  { slot: 2, timeLabel: '11:30 – 13:30' },
  { slot: 3, timeLabel: '15:30 – 17:30' },
  { slot: 4, timeLabel: '18:00 – 20:00' },
];

export const INITIAL_EXAM_MILESTONES: ExamMilestone[] = [
  {
    id: 'ex-cris-1',
    dateKey: '2027-01-11',
    timeLabel: '15:00',
    subjectId: 'cristalografia',
    subjectName: 'Cristalografía',
    shortCode: 'CRIS',
    callLabel: '1ª Conv',
    callType: 'first',
  },
  {
    id: 'ex-org-1',
    dateKey: '2027-01-13',
    timeLabel: '15:00',
    subjectId: 'organica',
    subjectName: 'Química Orgánica I',
    shortCode: 'ORG',
    callLabel: '1ª Conv',
    callType: 'first',
  },
  {
    id: 'ex-ttp-1',
    dateKey: '2027-01-15',
    timeLabel: '15:00',
    subjectId: 'termodinamica',
    subjectName: 'Thermodynamics and Transport Phenomena',
    shortCode: 'TTP',
    callLabel: '1ª Conv',
    callType: 'first',
    specialBadge: 'TEORÍA + PROBLEMAS',
  },
  {
    id: 'ex-bio-1',
    dateKey: '2027-01-18',
    timeLabel: '08:00',
    subjectId: 'biologia',
    subjectName: 'Biología',
    shortCode: 'BIO',
    callLabel: '1ª Conv',
    callType: 'first',
    specialBadge: 'ÚNICA META · SIN 2ª CONV',
  },
  {
    id: 'ex-ino-1',
    dateKey: '2027-01-18',
    timeLabel: '15:00',
    subjectId: 'inorganica',
    subjectName: 'Química Inorgánica I',
    shortCode: 'INO',
    callLabel: '1ª Conv',
    callType: 'first',
  },
  {
    id: 'ex-mat-1',
    dateKey: '2027-01-20',
    timeLabel: '08:00',
    subjectId: 'matematicas',
    subjectName: 'Matemáticas',
    shortCode: 'MAT',
    callLabel: '1ª Conv',
    callType: 'first',
  },
  {
    id: 'ex-ana-1',
    dateKey: '2027-01-20',
    timeLabel: '15:00',
    subjectId: 'analitica',
    subjectName: 'Química Analítica',
    shortCode: 'ANA',
    callLabel: '1ª Conv',
    callType: 'first',
  },
  {
    id: 'ex-mat-2',
    dateKey: '2027-02-01',
    timeLabel: '08:30',
    subjectId: 'matematicas',
    subjectName: 'Matemáticas',
    shortCode: 'MAT',
    callLabel: '2ª Conv — Objetivo',
    callType: 'second_target',
    specialBadge: 'OBJETIVO PRINCIPAL',
  },
  {
    id: 'ex-org-2',
    dateKey: '2027-02-01',
    timeLabel: '15:00',
    subjectId: 'organica',
    subjectName: 'Química Orgánica I',
    shortCode: 'ORG',
    callLabel: '2ª Conv — Reserva',
    callType: 'second_reserve',
    specialBadge: 'RESERVA',
  },
  {
    id: 'ex-cris-2',
    dateKey: '2027-02-03',
    timeLabel: '15:30',
    subjectId: 'cristalografia',
    subjectName: 'Cristalografía',
    shortCode: 'CRIS',
    callLabel: '2ª Conv — Objetivo 10',
    callType: 'second_target',
    specialBadge: 'OBJETIVO 10',
  },
  {
    id: 'ex-ana-2',
    dateKey: '2027-02-04',
    timeLabel: '15:30 / 17:30',
    subjectId: 'analitica',
    subjectName: 'Química Analítica',
    shortCode: 'ANA',
    callLabel: '2ª Conv — Teoría + Lab',
    callType: 'second_target',
    specialBadge: 'TEORÍA + LAB',
  },
];

export const INITIAL_PURPOSE_ALTAR: PurposeAltarConfig = {
  guidingQuote:
    'No se sufre innecesariamente ni se estudia por inercia. El objetivo último es llegar a ser Investigador Principal, descubrir algún día un medicamento y poner el conocimiento al servicio de los demás. Vivir y trabajar para el prójimo.',
  guidingSubtitle: 'Propósito y Horizonte · Media 9–10',
  christEmblemStyle: 'chi-rho',
  collapsedInToday: true,
  institutions: [
    {
      id: 'inst-iciq',
      acronym: 'ICIQ',
      name: 'Institut Català d’Investigació Química',
      subtitle: 'Summer Fellowships',
      targetTag: 'MEDIA 9–10',
      emblemVariant: 'crest',
    },
    {
      id: 'inst-cimus',
      acronym: 'CiMUS',
      name: 'CiMUS (Santiago de Compostela)',
      subtitle: 'Becas de verano / Estancias',
      targetTag: 'MEDIA 9–10',
      emblemVariant: 'columns',
    },
    {
      id: 'inst-ciqus',
      acronym: 'CiQUS',
      name: 'CiQUS (Santiago de Compostela)',
      subtitle: 'Investigación química y molecular',
      targetTag: 'MEDIA 9–10',
      emblemVariant: 'laurel',
    },
    {
      id: 'inst-europa',
      acronym: 'EUROPA',
      name: 'Centros Internacionales (Alemania y Europa)',
      subtitle: 'Estancias de investigación',
      targetTag: 'MEDIA 9–10',
      emblemVariant: 'crest',
    },
  ],
};

export interface SunTzuFactorDefinition {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  exactQuote: string;
  tacticalLinkTitle: string;
  tacticalLinkDescription: string;
  linkedTab: 'hoy' | 'mapa' | 'briefing' | 'batalla' | 'arsenal';
}

export const SUN_TZU_FIVE_FACTORS: SunTzuFactorDefinition[] = [
  {
    id: 'factor-doctrina',
    numberLabel: 'I',
    title: 'La Doctrina',
    subtitle: 'El Propósito',
    exactQuote:
      'Mantiene la mente en armonía con el esfuerzo diario. Conecta cada hora de estudio con la meta real: entrar en el ICIQ, CiMUS, CiQUS o un centro internacional, para algún día liderar mi propia investigación y ayudar a los demás.',
    tacticalLinkTitle: 'Propósito y Horizonte',
    tacticalLinkDescription:
      'Mantiene la mente en armonía con el esfuerzo diario. Conecta cada hora de estudio con la meta real: entrar en el ICIQ, CiMUS, CiQUS o un centro internacional, para algún día liderar mi propia investigación y ayudar a los demás.',
    linkedTab: 'hoy',
  },
  {
    id: 'factor-tiempo',
    numberLabel: 'II',
    title: 'El Tiempo',
    subtitle: 'Constancia y Cronómetros',
    exactQuote:
      'No se depende de atracones finales ni de rachas de inspiración. Se avanza todos los días (Dogma 4) y se controla el tiempo real con cronómetros para organizar los bloques y medir el trabajo efectivo sin engañarse.',
    tacticalLinkTitle: 'Calendario',
    tacticalLinkDescription:
      'No se depende de atracones finales ni de rachas de inspiración. Se avanza todos los días (Dogma 4) y se controla el tiempo real con cronómetros para organizar los bloques y medir el trabajo efectivo sin engañarse.',
    linkedTab: 'mapa',
  },
  {
    id: 'factor-terreno',
    numberLabel: 'III',
    title: 'El Terreno',
    subtitle: 'Entorno Limpio',
    exactQuote:
      'El terreno decide media batalla antes de empezar. Ordenar la habitación antes de estudiar, sacar el móvil fuera de la habitación (Dogma 5) y no encender el ordenador sin un objetivo claro (Dogma 1).',
    tacticalLinkTitle: 'Temario',
    tacticalLinkDescription:
      'El terreno decide media batalla antes de empezar. Ordenar la habitación antes de estudiar, sacar el móvil fuera de la habitación (Dogma 5) y no encender el ordenador sin un objetivo claro (Dogma 1).',
    linkedTab: 'briefing',
  },
  {
    id: 'factor-mando',
    numberLabel: 'IV',
    title: 'El Mando',
    subtitle: 'Autocontrol Mental',
    exactQuote:
      'Sabiduría para empezar incluso sin ganas (Dogma 3) y firmeza para reprocrastinar las distracciones enviándolas a la lista de "cosas para después" (Dogma 2).',
    tacticalLinkTitle: 'Modo Focus',
    tacticalLinkDescription:
      'Sabiduría para empezar incluso sin ganas (Dogma 3) y firmeza para reprocrastinar las distracciones enviándolas a la lista de "cosas para después" (Dogma 2).',
    linkedTab: 'batalla',
  },
  {
    id: 'factor-disciplina',
    numberLabel: 'V',
    title: 'La Disciplina',
    subtitle: 'Ejecución Pura',
    exactQuote:
      'Separación estricta entre trabajo y descanso. Cuando el cronómetro corre, se estudia con consciencia; cuando termina el bloque, se descansa de verdad sin culpa ni distracciones a medias.',
    tacticalLinkTitle: 'Bloques Diarios',
    tacticalLinkDescription:
      'Separación estricta entre trabajo y descanso. Cuando el cronómetro corre, se estudia con consciencia; cuando termina el bloque, se descansa de verdad sin culpa ni distracciones a medias.',
    linkedTab: 'hoy',
  },
];

export function buildInitialSubjects(): SubjectConfig[] {
  return [
    // 1. TERMODINÁMICA Y FENÓMENOS DE TRANSPORTE (Full 9-unit URV syllabus + Official Exam Formula Sheet)
    buildTermodinamicaSubject(),

    // 2. MATEMÁTICAS (Full 10-topic URV Problems List P1–P184 + Past Exams 2023–25)
    buildMatematicasSubject(),

    // 3. CRISTALOGRAFÍA (Programa completo 5 temas URV + Sets 1–15 + Prácticas 1–4)
    buildCristalografiaSubject(),

    // 4. QUÍMICA ORGÁNICA I (Problem Sets 6–9 + IR Spectroscopy)
    buildOrganicaSubject(),

    // 5. QUÍMICA INORGÁNICA I (Desde Tema 7 Oxígeno hasta el final: Sheets 7–10)
    buildInorganicaSubject(),

    // 6. BIOLOGÍA (Modo Chill — 14 capítulos completos de apuntes URV)
    buildBiologiaSubject(),

    // 7. QUÍMICA ANALÍTICA (Temas 2A, 2B, 4 y 5 — 44 ejercicios + Formulario Oficial)
    buildAnaliticaSubject(),
  ];
}
