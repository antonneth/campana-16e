import {
  ChessDailyBlock,
  ChessDayLoadMode,
  ChessDayPlan,
  ChessDogmaItem,
  ChessPillarConfig,
  ChessPillarId,
  ChessWorldState,
  ChessWorldTab,
} from '../types/chess';

/**
 * STRICT ISOLATION:
 * Every key belonging to Modo Ajedrez uses the `chess_` prefix so it never
 * collides with or alters any Modo Estudio `localStorage` key.
 */
export const CHESS_WORLD_STORAGE_KEY = 'chess_world_state_v1';
export const CHESS_ACTIVE_TAB_KEY = 'chess_active_tab_v1';

export const DEFAULT_BLOCK_TIME_LABELS: [string, string, string] = [
  'Bloque 1 · 25m Cálculo',
  'Bloque 2 · 25m Pilar del Día',
  'Bloque 3 · 10m Síntesis',
];

export const DEFAULT_CHESS_PILLARS: ChessPillarConfig[] = [
  {
    id: 'tactica',
    name: 'Táctica',
    shortCode: 'TÁC',
    glyph: '♞',
    accentHex: '#D97706',
    priorityLabel: 'DIARIA · BASE',
    roleSubtitle: 'Enfoque principal diario',
    description:
      'Cálculo limpio, visualización sin mover piezas y reconocimiento diario de motivos tácticos (clavadas, jugadas intermedias, dobles) antes de jugar.',
    sessionsCompleted: 0,
    totalMinutes: 0,
    notes: '',
    briefing: {
      whatIs: 'El arte de ejecutar secuencias forzadas (jaques, capturas y amenazas) con cálculo exacto.',
      meaning: 'Ver más claro, no más lejos: calcular una línea cada vez sin que las variantes se mezclen.',
      usedFor: 'Castigar errores de coordinación, rematar ventajas estratégicas y defenderte de golpes rivales.',
      examples: [
        'Regla 10: «La clavada es la causa más frecuente de derrota»',
        'Regla 23: Buscar siempre la jugada intermedia antes de recapturar por reflejo',
      ],
    },
    topics: [
      {
        id: 'tac-t1',
        title: '1. Motivos fundamentales y clavadas',
        briefing: {
          whatIs: 'Patrones geométricos inmediatos de 2–3 jugadas.',
          meaning: 'Detectar piezas indefensas, reyes alineados y piezas sobrecargadas.',
          usedFor: 'Resolver sin dudar el 80% de las combinaciones prácticas.',
          examples: ['Clavada absoluta y relativa + presión con peón', 'Ataque doble y descubierta con jaque'],
        },
        items: [
          { id: 'tac-1', title: 'Clavada, horquilla y descubierta sin errores básicos', minutesTarget: 20, isKeyItem: true, status: 'pending' },
          { id: 'tac-2', title: 'Explotar piezas indefensas (loose pieces drop off)', minutesTarget: 20, isKeyItem: true, status: 'pending' },
        ],
      },
      {
        id: 'tac-t2',
        title: '2. Cálculo claro y jugada intermedia',
        briefing: {
          whatIs: 'Disciplina de la Escalera del Pensamiento (Peldaños 5, 6 y 7).',
          meaning: 'Calcular una línea hasta el final con evaluación (+ / = / −) y comprobar la contratáctica.',
          usedFor: 'Los 2–3 momentos críticos que deciden una partida.',
          examples: ['Zwischenzug (jaque o amenaza intermedia antes de capturar)', 'Prueba de solidez ante la mejor defensa rival'],
        },
        items: [
          { id: 'tac-3', title: 'Calcular 3 jugadas completas (jaques, capturas, amenazas)', minutesTarget: 25, isKeyItem: true, status: 'pending' },
          { id: 'tac-4', title: 'Defensa profiláctica y jugada intermedia (Regla 23)', minutesTarget: 25, status: 'pending' },
        ],
      },
    ],
    milestones: [
      { id: 'tac-1', title: 'Clavada, horquilla y descubierta sin errores básicos', status: 'pending' },
      { id: 'tac-2', title: 'Explotar piezas indefensas', status: 'pending' },
      { id: 'tac-3', title: 'Calcular 3 jugadas completas (checks, captures, threats)', status: 'pending' },
      { id: 'tac-4', title: 'Defensa profiláctica y jugada intermedia', status: 'pending' },
    ],
    entries: [],
  },
  {
    id: 'estrategia',
    name: 'Estrategia',
    shortCode: 'EST',
    glyph: '♝',
    accentHex: '#2563EB',
    priorityLabel: 'ALTA · COMPRENSIÓN',
    roleSubtitle: 'Planes, centro, alfiles y debilidades',
    description:
      'Comprensión posicional según el Código de la Academia: control del centro («Efecto acuario»), alfil bueno vs caballo, mejora de la peor pieza y creación de debilidades.',
    sessionsCompleted: 0,
    totalMinutes: 0,
    notes: '',
    briefing: {
      whatIs: 'Guiar las piezas hacia sus mejores casillas mediante planes concretos de 2–3 pasos cuando no hay táctica directa.',
      meaning: 'Semáforo en amarillo/verde: evaluar estructura, localizar la peor pieza y restringir al rival.',
      usedFor: 'Construir posiciones ganadoras sin asumir riesgos innecesarios.',
      examples: [
        'Regla 1: Ocupar el centro provoca el «Efecto acuario» en el rival',
        'Reglas 8–9: Alfil en posición abierta; caballo en cerrada contra alfil malo',
      ],
    },
    topics: [
      {
        id: 'est-t1',
        title: '1. Centro, casillas y «Efecto acuario»',
        briefing: {
          whatIs: 'Dominio central con peones y piezas (Reglas 1–4).',
          meaning: 'No avanzar peones centrales ni debilitar casillas sin motivo de peso.',
          usedFor: 'Dejar al rival sin espacio ni maniobras cómodas.',
          examples: ['Mantener tensión central antes de avanzar e5/d5', 'Controlar huecos permanentes tras avances rivales'],
        },
        items: [
          { id: 'est-1', title: 'Identificar la peor pieza propia y su mejor casilla (Peldaño 3)', minutesTarget: 25, isKeyItem: true, status: 'pending' },
          { id: 'est-2', title: 'Evaluación de centro y estructuras (aislado, colgantes, cadenas)', minutesTarget: 25, isKeyItem: true, status: 'pending' },
        ],
      },
      {
        id: 'est-t2',
        title: '2. Alfiles, cambios y «fila glotona»',
        briefing: {
          whatIs: 'Gestión de piezas menores, columnas abiertas y simplificaciones (Reglas 7–9, 16, 19–20).',
          meaning: 'Con ventaja cambiar la pieza más activa del rival; en desventaja mantener actividad.',
          usedFor: 'Transformar pequeñas ventajas posicionales en invasión decisiva.',
          examples: ['Bloquear peón aislado y dejarle su alfil malo', 'Dominar columna abierta e invadir séptima fila'],
        },
        items: [
          { id: 'est-3', title: 'Alfil vs caballo según estructura abierta o cerrada (Reglas 8–9)', minutesTarget: 25, status: 'pending' },
          { id: 'est-4', title: 'Explotar debilidades e invadir la «fila glotona» (Regla 16)', minutesTarget: 25, isKeyItem: true, status: 'pending' },
        ],
      },
    ],
    milestones: [
      { id: 'est-1', title: 'Identificar la peor pieza propia y su mejor casilla', status: 'pending' },
      { id: 'est-2', title: 'Evaluación de centro y estructuras', status: 'pending' },
      { id: 'est-3', title: 'Alfil vs caballo según estructura', status: 'pending' },
      { id: 'est-4', title: 'Explotar debilidades e invadir la fila glotona', status: 'pending' },
    ],
    entries: [],
  },
  {
    id: 'finales',
    name: 'Finales',
    shortCode: 'FIN',
    glyph: '♜',
    accentHex: '#7C3AED',
    priorityLabel: 'ALTA · TÉCNICA',
    roleSubtitle: 'Técnica precisa y conversión',
    description:
      'Fundamentos exactos que convierten medios juegos favorables y salvan medios puntos: oposición, casillas clave, Lucena, Philidor y finales de piezas menores.',
    sessionsCompleted: 0,
    totalMinutes: 0,
    notes: '',
    briefing: {
      whatIs: 'Fase de pocas piezas donde la actividad del rey, los peones pasados y la exactitud técnica mandan.',
      meaning: 'Saber qué finales están ganados y cuáles son tablas guía cada cambio en el medio juego.',
      usedFor: 'Convertir ventajas sin precipitarse (Regla 24) y defender posiciones inferiores.',
      examples: [
        'Rey activo en el centro vale casi como una pieza menor',
        'En finales de torres: torre siempre detrás del peón pasado',
      ],
    },
    topics: [
      {
        id: 'fin-t1',
        title: '1. Finales de peones y actividad del rey',
        briefing: {
          whatIs: 'La base matemática de todo final.',
          meaning: 'Un solo tiempo decide si un peón corona o cae.',
          usedFor: 'Calcular con certeza cualquier cambio de piezas hacia final de peones.',
          examples: ['Oposición directa y distante', 'Regla del cuadrado y casillas críticas'],
        },
        items: [
          { id: 'fin-1', title: 'Oposición directa, distante y casillas clave', minutesTarget: 20, isKeyItem: true, status: 'pending' },
          { id: 'fin-2', title: 'Regla del cuadrado y peón pasado alejado', minutesTarget: 20, isKeyItem: true, status: 'pending' },
        ],
      },
      {
        id: 'fin-t2',
        title: '2. Finales esenciales de torres',
        briefing: {
          whatIs: 'Los finales más frecuentes en la práctica.',
          meaning: 'Torre activa antes que defensa pasiva.',
          usedFor: 'Ganar posiciones de +1 peón (Lucena) y salvar posiciones de -1 peón (Philidor).',
          examples: ['Defensa de 3ª fila de Philidor', 'Construcción del puente de Lucena'],
        },
        items: [
          { id: 'fin-3', title: 'Posición de Philidor (defensa exacta de torre)', minutesTarget: 25, isKeyItem: true, status: 'pending' },
          { id: 'fin-4', title: 'Posición de Lucena (construir el puente)', minutesTarget: 25, isKeyItem: true, status: 'pending' },
        ],
      },
    ],
    milestones: [
      { id: 'fin-1', title: 'Oposición directa, distante y casillas clave', status: 'pending' },
      { id: 'fin-2', title: 'Regla del cuadrado y peón pasado alejado', status: 'pending' },
      { id: 'fin-3', title: 'Posición de Philidor (defensa de torre)', status: 'pending' },
      { id: 'fin-4', title: 'Posición de Lucena (construir el puente)', status: 'pending' },
    ],
    entries: [],
  },
  {
    id: 'maia',
    name: 'Partidas contra Maia',
    shortCode: 'MAI',
    glyph: '♚',
    accentHex: '#059669',
    priorityLabel: 'PRÁCTICA · HUMANA',
    roleSubtitle: 'Aplicación real de los 7 Peldaños',
    description:
      'Partidas serias a ritmo pensado frente a Maia aplicando el Semáforo y la Escalera del Pensamiento en cada turno, seguidas siempre de revisión.',
    sessionsCompleted: 0,
    totalMinutes: 0,
    notes: '',
    briefing: {
      whatIs: 'Campo de pruebas práctico frente a redes entrenadas para jugar estilo humano (Maia 1100–1900).',
      meaning: 'Una sola partida bien pensada y analizada enseña más que veinte rápidas impulsivas.',
      usedFor: 'Automatizar el hábito «Semáforo → Idea rival → Plan de 2–3 puntos → Prueba de solidez».',
      examples: [
        'Ritmo mínimo 10+5 o 15+10 para aplicar la Regla de la segunda jugada (Regla 22)',
        'Anotar tras la partida el momento donde cambió la evaluación',
      ],
    },
    topics: [
      {
        id: 'mai-t1',
        title: '1. Protocolo de partida seria',
        briefing: {
          whatIs: 'Ejecución disciplinada durante la partida.',
          meaning: 'Respetar apertura, seguridad del rey y profilaxis en cada jugada.',
          usedFor: 'Eliminar blunders de un movimiento y jugar con firmeza.',
          examples: ['Semáforo antes de tocar pieza', 'Comparar dos candidatas (Regla 22)'],
        },
        items: [
          { id: 'mai-1', title: 'Jugar partida a ritmo pensado (15+10) aplicando el Semáforo', minutesTarget: 30, isKeyItem: true, status: 'pending' },
          { id: 'mai-2', title: 'Aplicar Regla de la segunda jugada y prueba de solidez', minutesTarget: 30, isKeyItem: true, status: 'pending' },
        ],
      },
    ],
    milestones: [
      { id: 'mai-1', title: 'Jugar siempre con control serio (10+5 o 15+10)', status: 'pending' },
      { id: 'mai-2', title: 'Aplicar el Semáforo y la Regla de la segunda jugada', status: 'pending' },
      { id: 'mai-3', title: 'Revisar sin motor primero y anotar conclusión en Reflexiones', status: 'pending' },
    ],
    entries: [],
  },
  {
    id: 'psicologia',
    name: 'Psicología',
    shortCode: 'PSI',
    glyph: '♛',
    accentHex: '#DC2626',
    priorityLabel: 'CARÁCTER · REGLA 24',
    roleSubtitle: 'Templanza, reloj y cero tilt',
    description:
      'Carácter competitivo: firmeza tras decidir (Peldaño 7), no relajarse con ventaja, máxima resistencia en posición inferior y cierre estricto en 1 hora.',
    sessionsCompleted: 0,
    totalMinutes: 0,
    notes: '',
    briefing: {
      whatIs: 'Dominio emocional sobre la impaciencia, el miedo al error y el impulso de revancha.',
      meaning: 'Principio 6 y Regla 24: la partida no termina hasta que termina.',
      usedFor: 'Sostener la calidad de pensamiento cuando la posición se complica o tras un error propio.',
      examples: [
        'Con ventaja decisiva: máxima atención a la contratáctica rival',
        'En mala posición: activar piezas y complicar en vez de hundirse',
      ],
    },
    topics: [
      {
        id: 'psi-t1',
        title: '1. Disciplina emocional y gestión del reloj',
        briefing: {
          whatIs: 'Control consciente de energía y tiempo durante la sesión de 1h.',
          meaning: 'Calcular profundo solo en los 2–3 momentos críticos (Principio 3).',
          usedFor: 'Evitar apuros de tiempo artificiales y cortar el tilt de raíz.',
          examples: ['Si la jugada es sólida, se juega con firmeza sin comprobar 5 veces', 'Cero revanchas en caliente'],
        },
        items: [
          { id: 'psi-1', title: 'Parar en seco ante cualquier impulso de revancha o tilt', minutesTarget: 15, isKeyItem: true, status: 'pending' },
          { id: 'psi-2', title: 'Mantener firmeza con ventaja y resiliencia en desventaja (Regla 24)', minutesTarget: 20, isKeyItem: true, status: 'pending' },
        ],
      },
    ],
    milestones: [
      { id: 'psi-1', title: 'Parar en seco al sentir impulso de revancha o tilt', status: 'pending' },
      { id: 'psi-2', title: 'Firmeza con ventaja y lucha total en desventaja (Regla 24)', status: 'pending' },
      { id: 'psi-3', title: 'Respetar el tope diario de 1 hora concentrada', status: 'pending' },
    ],
    entries: [],
  },
  {
    id: 'reflexiones',
    name: 'Reflexiones',
    shortCode: 'REF',
    glyph: '♟',
    accentHex: '#334155',
    priorityLabel: 'MANUAL PROPIO · PRINCIPIO 7',
    roleSubtitle: 'Análisis de partidas propias/antiguas y apuntes',
    description:
      '«El principal manual del alumno son sus propias partidas»: archivo vivo para revisar sin módulo primero y extraer de cada partida un recurso nuevo.',
    sessionsCompleted: 0,
    totalMinutes: 0,
    notes: '',
    briefing: {
      whatIs: 'Laboratorio personal de autopsia y comprensión de partidas propias y clásicas.',
      meaning: 'Principio 7: nunca cerrar con «jugué mal», sino con «ahora conozco este recurso / esta regla».',
      usedFor: 'Convertir cada derrota o imprecisión en comprensión permanente.',
      examples: [
        '1º Reconstruir qué pensaste y dónde falló la Escalera de 7 peldaños',
        '2º Vincular el momento crítico con una de las 24 Reglas del Código',
      ],
    },
    topics: [
      {
        id: 'ref-t1',
        title: '1. Protocolo de análisis post-partida',
        briefing: {
          whatIs: 'Método en 2 pasadas: comprensión humana primero, verificación después.',
          meaning: 'Entender por qué elegiste tu jugada enseña diez veces más que copiar la línea del motor.',
          usedFor: 'Erradicar patrones de error repetidos.',
          examples: ['Identificar qué regla del Código se aplicó o se rompió', 'Redactar 1 conclusión accionable en la bitácora'],
        },
        items: [
          { id: 'ref-1', title: 'Reconstruir la decisión crítica sin ayuda de módulo', minutesTarget: 15, isKeyItem: true, status: 'pending' },
          { id: 'ref-2', title: 'Extraer 1 conclusión («ahora conozco este recurso»)', minutesTarget: 15, isKeyItem: true, status: 'pending' },
        ],
      },
    ],
    milestones: [
      { id: 'ref-1', title: 'Reconstruir la decisión crítica sin módulo', status: 'pending' },
      { id: 'ref-2', title: 'Vincular el error o acierto con una de las 24 Reglas', status: 'pending' },
      { id: 'ref-3', title: 'Formular la conclusión: «ahora conozco este recurso»', status: 'pending' },
    ],
    entries: [],
  },
];

export const DEFAULT_CHESS_DOGMAS: ChessDogmaItem[] = [
  {
    id: 'cdog-1',
    num: '01',
    title: '1 hora concentrada, cero maratones',
    body: 'La sesión diaria es acotada (60 minutos). Mejor una hora lúcida de comprensión real que jugar por inercia o cansancio.',
  },
  {
    id: 'cdog-2',
    num: '02',
    title: 'Primero comprender, después calcular',
    body: 'Aplicar siempre el Semáforo y la Escalera antes de lanzarse a variantes. La comprensión descarta jugadas sobrantes.',
  },
  {
    id: 'cdog-3',
    num: '03',
    title: 'Toda partida deja una conclusión en Reflexiones',
    body: 'Mis propias partidas son mi manual principal. Prohibido cerrar sesión con «jugué mal»; siempre anotar «ahora conozco este recurso».',
  },
  {
    id: 'cdog-4',
    num: '04',
    title: 'Regla de la segunda jugada y profilaxis',
    body: '¿Qué amenaza el rival? Y cuando encuentre una buena jugada propia, buscar una segunda candidata y compararlas.',
  },
  {
    id: 'cdog-5',
    num: '05',
    title: 'Cero tilt ni revanchas impulsivas',
    body: 'Una derrota es material de estudio, nunca motivo para jugar otra partida rápida en caliente.',
  },
  {
    id: 'cdog-6',
    num: '06',
    title: 'El candado diario es innegociable',
    body: 'Primero los bloques de estudio universitario, después el tablero con la conciencia tranquila y foco total.',
  },
];

function getLocalWeekday(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1).getDay();
}

const WEEKLY_CHESS_TEMPLATE: Record<
  number,
  {
    primary: ChessPillarId;
    secondary: ChessPillarId;
    title: string;
  }
> = {
  1: {
    primary: 'tactica',
    secondary: 'estrategia',
    title: 'Táctica diaria + Estrategia (Centro y Alfiles)',
  },
  2: {
    primary: 'tactica',
    secondary: 'maia',
    title: 'Táctica + Partida seria contra Maia',
  },
  3: {
    primary: 'tactica',
    secondary: 'finales',
    title: 'Táctica + Finales teóricos',
  },
  4: {
    primary: 'tactica',
    secondary: 'maia',
    title: 'Táctica + Partida contra Maia (7 Peldaños)',
  },
  5: {
    primary: 'tactica',
    secondary: 'estrategia',
    title: 'Táctica + Debilidades y Cambios',
  },
  6: {
    primary: 'reflexiones',
    secondary: 'psicologia',
    title: 'Análisis de partidas propias + Psicología',
  },
  0: {
    primary: 'finales',
    secondary: 'reflexiones',
    title: 'Finales prácticos + Síntesis semanal',
  },
};

export function buildBlocksForDay(
  dateKey: string,
  loadMode: ChessDayLoadMode,
  primary: ChessPillarId,
  secondary: ChessPillarId | undefined,
  timeLabels: [string, string, string] = DEFAULT_BLOCK_TIME_LABELS,
  existingBlocks?: ChessDailyBlock[]
): [ChessDailyBlock, ChessDailyBlock, ChessDailyBlock] {
  const durations: Record<ChessDayLoadMode, [number, number, number]> = {
    '60m': [25, 25, 10],
    '90m': [30, 45, 15],
    '30m': [20, 0, 10],
    OFF: [0, 0, 0],
  };
  const enabledMask: Record<ChessDayLoadMode, [boolean, boolean, boolean]> = {
    '60m': [true, true, true],
    '90m': [true, true, true],
    '30m': [true, false, true],
    OFF: [false, false, false],
  };

  const durs = durations[loadMode];
  const mask = enabledMask[loadMode];
  const slotPillars: [ChessPillarId, ChessPillarId, ChessPillarId] = [
    primary,
    secondary || 'estrategia',
    'reflexiones',
  ];

  return ([1, 2, 3] as const).map((slot, idx) => {
    const prev = existingBlocks?.[idx];
    return {
      id: prev?.id || `cblk-${dateKey}-${slot}`,
      dateKey,
      slot,
      timeLabel: prev?.timeLabel || timeLabels[idx],
      durationMinutes: durs[idx] || 20,
      pillarId: prev?.pillarId || slotPillars[idx],
      enabled: mask[idx],
      status: prev?.status || 'pending',
      completedAt: prev?.completedAt,
    };
  }) as [ChessDailyBlock, ChessDailyBlock, ChessDailyBlock];
}

export function getOrCreateChessDayPlan(
  dateKey: string,
  calendarPlans: Record<string, ChessDayPlan>,
  timeLabels: [string, string, string] = DEFAULT_BLOCK_TIME_LABELS
): ChessDayPlan {
  const existing = calendarPlans[dateKey];
  const weekday = getLocalWeekday(dateKey);
  const tpl = WEEKLY_CHESS_TEMPLATE[weekday] || WEEKLY_CHESS_TEMPLATE[1];

  if (existing) {
    const loadMode: ChessDayLoadMode = existing.loadMode || '60m';
    const blocks =
      Array.isArray(existing.blocks) && existing.blocks.length === 3
        ? (existing.blocks as [ChessDailyBlock, ChessDailyBlock, ChessDailyBlock])
        : buildBlocksForDay(
            dateKey,
            loadMode,
            existing.primaryPillarId || tpl.primary,
            existing.secondaryPillarId || tpl.secondary,
            timeLabels
          );
    const normalizedBlocks = existing.completed
      ? (blocks.map((b) =>
          b.enabled && b.status !== 'completed'
            ? { ...b, status: 'completed' as const }
            : b
        ) as [ChessDailyBlock, ChessDailyBlock, ChessDailyBlock])
      : blocks;

    return {
      ...existing,
      loadMode,
      blocks: normalizedBlocks,
    };
  }

  return {
    dateKey,
    loadMode: '60m',
    primaryPillarId: tpl.primary,
    secondaryPillarId: tpl.secondary,
    activityTitle: tpl.title,
    targetMinutes: 60,
    completed: false,
    minutesLogged: 0,
    note: '',
    isManualOverride: false,
    blocks: buildBlocksForDay(
      dateKey,
      '60m',
      tpl.primary,
      tpl.secondary,
      timeLabels
    ),
  };
}

export function createInitialChessWorldState(): ChessWorldState {
  return {
    version: 2,
    pillars: DEFAULT_CHESS_PILLARS.map((p) => ({
      ...p,
      topics: p.topics.map((t) => ({
        ...t,
        items: t.items.map((i) => ({ ...i })),
      })),
      milestones: p.milestones.map((m) => ({ ...m })),
      entries: [],
    })),
    blockTimeLabels: [...DEFAULT_BLOCK_TIME_LABELS] as [string, string, string],
    calendarPlans: {},
    eventMilestones: [],
    completedActivities: [],
    sessionLogs: [],
    dogmas: DEFAULT_CHESS_DOGMAS.map((d) => ({ ...d })),
    dogmaDailyChecks: {},
    doctrineDailyChecks: {},
    ruleMastered: {},
    ruleNotes: {},
    principleNotes: {},
    laterItems: [],
    timer: {
      activeBlockId: null,
      activeObjectiveId: null,
      durationMinutes: 60,
      remainingSeconds: 3600,
      running: false,
      selectedPillarId: 'tactica',
      sessionNote: '25m Táctica · 25m Comprensión/Maia · 10m Reflexión',
      lastSyncedAt: null,
    },
  };
}

export function loadChessWorldState(): ChessWorldState {
  if (typeof window === 'undefined') {
    return createInitialChessWorldState();
  }
  try {
    const raw = window.localStorage.getItem(CHESS_WORLD_STORAGE_KEY);
    if (!raw) return createInitialChessWorldState();
    const parsed = JSON.parse(raw) as Partial<ChessWorldState>;
    const fallback = createInitialChessWorldState();

    const parsedPillarsMap = new Map(
      Array.isArray(parsed.pillars)
        ? parsed.pillars.map((p) => [p.id, p])
        : []
    );

    const mergedPillars: ChessPillarConfig[] = DEFAULT_CHESS_PILLARS.map((def) => {
      const existing = parsedPillarsMap.get(def.id);
      if (!existing) {
        return {
          ...def,
          topics: def.topics.map((t) => ({
            ...t,
            items: t.items.map((i) => ({ ...i })),
          })),
          milestones: def.milestones.map((m) => ({ ...m })),
          entries: [],
        };
      }

      // Preserve milestone status across topics & flat milestones
      const statusMap = new Map<string, ChessPillarConfig['milestones'][number]['status']>();
      if (Array.isArray(existing.milestones)) {
        existing.milestones.forEach((m) => statusMap.set(m.id, m.status));
      }
      if (Array.isArray(existing.topics)) {
        existing.topics.forEach((t) =>
          t.items?.forEach((it) => statusMap.set(it.id, it.status))
        );
      }

      const mergedTopics =
        Array.isArray(existing.topics) && existing.topics.length > 0
          ? existing.topics
          : def.topics.map((t) => ({
              ...t,
              items: t.items.map((it) => ({
                ...it,
                status: statusMap.get(it.id) || it.status,
              })),
            }));

      return {
        ...def,
        accentHex:
          typeof existing.accentHex === 'string' && existing.accentHex.startsWith('#')
            ? existing.accentHex
            : def.accentHex,
        sessionsCompleted:
          typeof existing.sessionsCompleted === 'number'
            ? existing.sessionsCompleted
            : 0,
        totalMinutes:
          typeof existing.totalMinutes === 'number' ? existing.totalMinutes : 0,
        notes: typeof existing.notes === 'string' ? existing.notes : '',
        topics: mergedTopics,
        milestones: Array.isArray(existing.milestones)
          ? existing.milestones
          : def.milestones.map((m) => ({ ...m })),
        entries: Array.isArray(existing.entries) ? existing.entries : [],
      };
    });

    const timeLabels: [string, string, string] =
      Array.isArray(parsed.blockTimeLabels) && parsed.blockTimeLabels.length === 3
        ? (parsed.blockTimeLabels as [string, string, string])
        : [...DEFAULT_BLOCK_TIME_LABELS];

    const normalizedPlans: Record<string, ChessDayPlan> = {};
    if (parsed.calendarPlans && typeof parsed.calendarPlans === 'object') {
      for (const k of Object.keys(parsed.calendarPlans)) {
        normalizedPlans[k] = getOrCreateChessDayPlan(
          k,
          parsed.calendarPlans,
          timeLabels
        );
      }
    }

    const parsedTimer = parsed.timer;
    const durationMinutes =
      parsedTimer &&
      typeof parsedTimer.durationMinutes === 'number' &&
      parsedTimer.durationMinutes >= 5 &&
      parsedTimer.durationMinutes <= 180
        ? parsedTimer.durationMinutes
        : 60;

    return {
      version: 2,
      pillars: mergedPillars,
      blockTimeLabels: timeLabels,
      calendarPlans: normalizedPlans,
      eventMilestones: Array.isArray(parsed.eventMilestones)
        ? parsed.eventMilestones
        : [],
      completedActivities: Array.isArray(parsed.completedActivities)
        ? parsed.completedActivities
        : [],
      sessionLogs: Array.isArray(parsed.sessionLogs) ? parsed.sessionLogs : [],
      dogmas:
        Array.isArray(parsed.dogmas) && parsed.dogmas.length > 0
          ? parsed.dogmas
          : fallback.dogmas,
      dogmaDailyChecks:
        parsed.dogmaDailyChecks && typeof parsed.dogmaDailyChecks === 'object'
          ? parsed.dogmaDailyChecks
          : {},
      doctrineDailyChecks:
        parsed.doctrineDailyChecks &&
        typeof parsed.doctrineDailyChecks === 'object'
          ? parsed.doctrineDailyChecks
          : {},
      ruleMastered:
        parsed.ruleMastered && typeof parsed.ruleMastered === 'object'
          ? parsed.ruleMastered
          : {},
      ruleNotes:
        parsed.ruleNotes && typeof parsed.ruleNotes === 'object'
          ? parsed.ruleNotes
          : {},
      principleNotes:
        parsed.principleNotes && typeof parsed.principleNotes === 'object'
          ? parsed.principleNotes
          : {},
      laterItems: Array.isArray(parsed.laterItems) ? parsed.laterItems : [],
      timer: {
        activeBlockId: parsedTimer?.activeBlockId ?? null,
        activeObjectiveId: parsedTimer?.activeObjectiveId ?? null,
        durationMinutes,
        remainingSeconds:
          parsedTimer && typeof parsedTimer.remainingSeconds === 'number'
            ? Math.max(0, parsedTimer.remainingSeconds)
            : durationMinutes * 60,
        running: false,
        selectedPillarId:
          parsedTimer && parsedTimer.selectedPillarId
            ? parsedTimer.selectedPillarId
            : 'tactica',
        sessionNote:
          parsedTimer && typeof parsedTimer.sessionNote === 'string'
            ? parsedTimer.sessionNote
            : fallback.timer.sessionNote,
        lastSyncedAt: null,
      },
    };
  } catch {
    return createInitialChessWorldState();
  }
}

export function saveChessWorldState(state: ChessWorldState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CHESS_WORLD_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function loadChessActiveTab(): ChessWorldTab {
  if (typeof window === 'undefined') return 'hoy';
  try {
    const raw = window.localStorage.getItem(CHESS_ACTIVE_TAB_KEY);
    if (
      raw === 'temario' ||
      raw === 'hoy' ||
      raw === 'calendario' ||
      raw === 'doctrina' ||
      raw === 'batalla'
    ) {
      return raw;
    }
    // Legacy tab mapping
    if (raw === 'entrenamiento') return 'batalla';
    if (raw === 'pilares') return 'temario';
    if (raw === 'dogmas') return 'doctrina';
  } catch {
    // Ignore
  }
  return 'hoy';
}

export function saveChessActiveTab(tab: ChessWorldTab): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CHESS_ACTIVE_TAB_KEY, tab);
  } catch {
    // Ignore
  }
}
