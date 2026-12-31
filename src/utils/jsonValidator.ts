import {
  BookChapter,
  BookChapterStatus,
  CampaignState,
  Exercise,
  FormulaSection,
  ImportedSubjectPackage,
  SubjectConfig,
  Topic,
} from '../types/campaign';

export interface ValidationResult {
  ok: boolean;
  packages?: ImportedSubjectPackage[];
  fullBackup?: CampaignState;
  error?: string;
  summary?: string;
}

function isNonEmptyString(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

const VALID_CHAPTER_STATUSES: BookChapterStatus[] = [
  'pending',
  'read',
  'summarized',
  'mastered',
];

function validateBookChapters(rawList: unknown): BookChapter[] {
  if (!Array.isArray(rawList)) return [];
  const chapters: BookChapter[] = [];
  rawList.forEach((item, idx) => {
    if (!item || typeof item !== 'object') return;
    const obj = item as Record<string, unknown>;
    const id = isNonEmptyString(obj.id) ? obj.id.trim() : `cap-${idx + 1}`;
    const title = isNonEmptyString(obj.title)
      ? obj.title.trim()
      : `Capítulo ${idx + 1}`;
    const rawStatus = typeof obj.status === 'string' ? obj.status : 'pending';
    const status: BookChapterStatus = VALID_CHAPTER_STATUSES.includes(
      rawStatus as BookChapterStatus
    )
      ? (rawStatus as BookChapterStatus)
      : 'pending';
    const notes = typeof obj.notes === 'string' ? obj.notes : '';
    chapters.push({ id, title, status, notes });
  });
  return chapters;
}

function validateFormulaSheet(rawList: unknown): string[] {
  if (!Array.isArray(rawList)) return [];
  return rawList.filter((item): item is string => isNonEmptyString(item));
}

function validateFormulaSections(rawList: unknown): FormulaSection[] {
  if (!Array.isArray(rawList)) return [];
  const sections: FormulaSection[] = [];
  rawList.forEach((item, idx) => {
    if (!item || typeof item !== 'object') return;
    const obj = item as Record<string, unknown>;
    const formulas = validateFormulaSheet(obj.formulas);
    if (formulas.length === 0) return;
    sections.push({
      id: isNonEmptyString(obj.id) ? obj.id.trim() : `fsec-${idx + 1}`,
      title: isNonEmptyString(obj.title) ? obj.title.trim() : `Sección ${idx + 1}`,
      formulas,
    });
  });
  return sections;
}

function validateExercise(
  raw: unknown,
  topicIdx: number,
  exIdx: number
): { ex?: Exercise; err?: string } {
  if (!raw || typeof raw !== 'object') {
    return {
      err: `El ejercicio #${exIdx + 1} del tema #${topicIdx + 1} no es un objeto válido.`,
    };
  }
  const obj = raw as Record<string, unknown>;
  if (!isNonEmptyString(obj.id)) {
    return {
      err: `Falta "id" (string) en el ejercicio #${exIdx + 1} del tema #${topicIdx + 1}.`,
    };
  }
  if (!isNonEmptyString(obj.title)) {
    return { err: `Falta "title" en el ejercicio "${obj.id}".` };
  }
  if (!isNonEmptyString(obj.statement)) {
    return { err: `Falta "statement" (enunciado) en el ejercicio "${obj.id}".` };
  }
  const rawLimit =
    typeof obj.timeLimitMinutes === 'number' ? obj.timeLimitMinutes : 15;
  // Allow 3..45 min so 7 min and 8 min exercises retain their exact timeLimitMinutes
  const timeLimitMinutes = Math.min(45, Math.max(3, Math.round(rawLimit)));

  return {
    ex: {
      id: obj.id.trim(),
      title: obj.title.trim(),
      statement: obj.statement,
      timeLimitMinutes,
      hint: typeof obj.hint === 'string' ? obj.hint : '',
      solution: typeof obj.solution === 'string' ? obj.solution : '',
      examPattern: typeof obj.examPattern === 'string' ? obj.examPattern : '',
      isKeyExercise:
        typeof obj.isKeyExercise === 'boolean' ? obj.isKeyExercise : undefined,
      requiresSymmetryDrawing:
        typeof obj.requiresSymmetryDrawing === 'boolean'
          ? obj.requiresSymmetryDrawing
          : undefined,
    },
  };
}

function validateTopic(raw: unknown, idx: number): { topic?: Topic; err?: string } {
  if (!raw || typeof raw !== 'object') {
    return { err: `El tema #${idx + 1} no es un objeto JSON válido.` };
  }
  const obj = raw as Record<string, unknown>;
  if (!isNonEmptyString(obj.id)) {
    return { err: `Falta "id" en el tema #${idx + 1}.` };
  }
  if (!isNonEmptyString(obj.title)) {
    return { err: `Falta "title" en el tema "${obj.id}".` };
  }

  const briefingObj = (
    obj.briefing && typeof obj.briefing === 'object' ? obj.briefing : {}
  ) as Record<string, unknown>;

  const examples = Array.isArray(briefingObj.examples)
    ? briefingObj.examples.filter((item): item is string => typeof item === 'string')
    : [];

  const keyReactions = Array.isArray(briefingObj.keyReactions)
    ? briefingObj.keyReactions.filter(
        (item): item is string => typeof item === 'string'
      )
    : undefined;

  const rawExercises = Array.isArray(obj.exercises) ? obj.exercises : [];
  const exercises: Exercise[] = [];
  for (let i = 0; i < rawExercises.length; i++) {
    const { ex, err } = validateExercise(rawExercises[i], idx, i);
    if (err || !ex) return { err };
    exercises.push(ex);
  }

  const bookChapters = validateBookChapters(obj.bookChapters);
  const formulaSheet = validateFormulaSheet(obj.formulaSheet);

  return {
    topic: {
      id: obj.id.trim(),
      title: obj.title.trim(),
      briefing: {
        whatIs: isNonEmptyString(briefingObj.whatIs)
          ? briefingObj.whatIs
          : obj.title.trim(),
        meaning: isNonEmptyString(briefingObj.meaning)
          ? briefingObj.meaning
          : 'Conceptos fundamentales del tema.',
        usedFor: isNonEmptyString(briefingObj.usedFor)
          ? briefingObj.usedFor
          : 'Resolución de problemas de examen.',
        examples,
        keyReactions,
      },
      exercises,
      bookChapters: bookChapters.length > 0 ? bookChapters : undefined,
      formulaSheet: formulaSheet.length > 0 ? formulaSheet : undefined,
    },
  };
}

function validateSinglePackage(
  raw: unknown
): { pkg?: ImportedSubjectPackage; err?: string } {
  if (!raw || typeof raw !== 'object') {
    return { err: 'El contenido JSON debe ser un objeto de paquete de asignatura.' };
  }
  const obj = raw as Record<string, unknown>;
  if (!isNonEmptyString(obj.subjectId)) {
    return {
      err: 'Falta el campo obligatorio "subjectId" (ej. "termodinamica").',
    };
  }
  if (!isNonEmptyString(obj.subjectName)) {
    return {
      err: 'Falta el campo obligatorio "subjectName".',
    };
  }

  const formulaSheet = validateFormulaSheet(obj.formulaSheet);
  const formulaSections = validateFormulaSections(obj.formulaSections);
  const bookChapters = validateBookChapters(obj.bookChapters);
  const generalInfo = isNonEmptyString(obj.generalInfo)
    ? obj.generalInfo
    : undefined;

  const topics: Topic[] = [];
  if (Array.isArray(obj.topics)) {
    for (let i = 0; i < obj.topics.length; i++) {
      const { topic, err } = validateTopic(obj.topics[i], i);
      if (err || !topic) return { err };
      topics.push(topic);
    }
  }

  if (
    topics.length === 0 &&
    formulaSheet.length === 0 &&
    formulaSections.length === 0 &&
    bookChapters.length === 0
  ) {
    return {
      err: `El paquete "${obj.subjectId}" debe incluir al menos "topics", "formulaSheet" o "bookChapters".`,
    };
  }

  return {
    pkg: {
      subjectId: obj.subjectId.trim(),
      subjectName: obj.subjectName.trim(),
      generalInfo,
      formulaSheet: formulaSheet.length > 0 ? formulaSheet : undefined,
      formulaSections: formulaSections.length > 0 ? formulaSections : undefined,
      bookChapters: bookChapters.length > 0 ? bookChapters : undefined,
      topics,
    },
  };
}

export function parseAndValidateImportJson(rawText: string): ValidationResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Error de sintaxis';
    return {
      ok: false,
      error: `JSON mal formado: ${msg}. Verifica comillas dobles y barras invertidas en LaTeX (usa \\\\ en lugar de \\).`,
    };
  }

  if (
    parsed &&
    typeof parsed === 'object' &&
    !Array.isArray(parsed) &&
    'subjects' in parsed &&
    'exerciseProgress' in parsed &&
    ('dayPlans' in parsed || 'schedule' in parsed) &&
    Array.isArray((parsed as CampaignState).subjects)
  ) {
    const backup = parsed as CampaignState;
    return {
      ok: true,
      fullBackup: backup,
      summary: `Copia de seguridad completa detectada (${backup.subjects.length} asignaturas).`,
    };
  }

  const list = Array.isArray(parsed) ? parsed : [parsed];
  const packages: ImportedSubjectPackage[] = [];
  let totalTopics = 0;
  let totalExercises = 0;
  let totalChapters = 0;
  let totalFormulas = 0;

  for (const item of list) {
    const { pkg, err } = validateSinglePackage(item);
    if (err || !pkg) {
      return { ok: false, error: err };
    }
    packages.push(pkg);
    totalTopics += pkg.topics?.length || 0;
    totalExercises +=
      pkg.topics?.reduce((acc, t) => acc + t.exercises.length, 0) || 0;
    totalChapters +=
      (pkg.bookChapters?.length || 0) +
      (pkg.topics?.reduce((acc, t) => acc + (t.bookChapters?.length || 0), 0) || 0);
    totalFormulas +=
      (pkg.formulaSheet?.length || 0) +
      (pkg.topics?.reduce((acc, t) => acc + (t.formulaSheet?.length || 0), 0) || 0);
  }

  return {
    ok: true,
    packages,
    summary: `${packages.length} paquete(s): ${totalTopics} tema(s), ${totalExercises} ejercicio(s), ${totalChapters} subtema(s), ${totalFormulas} fórmula(s).`,
  };
}

const FALLBACK_COLORS = ['#38BDF8', '#A78BFA', '#34D399', '#FB923C', '#F472B6'];

function resolveSubjectAlias(
  id: string,
  subjectsMap: Map<string, SubjectConfig>
): string {
  if (subjectsMap.has(id)) return id;
  if (id === 'quimica-analitica' && subjectsMap.has('analitica')) return 'analitica';
  if (id === 'quimica-organica' && subjectsMap.has('organica')) return 'organica';
  if (id === 'quimica-inorganica' && subjectsMap.has('inorganica')) return 'inorganica';
  return id;
}

function mergeChapterLists(
  existing: BookChapter[],
  incoming?: BookChapter[]
): { merged: BookChapter[]; count: number } {
  if (!incoming || incoming.length === 0) return { merged: existing, count: 0 };
  const out = [...existing];
  let count = 0;
  for (const ch of incoming) {
    const idx = out.findIndex((c) => c.id === ch.id);
    if (idx === -1) {
      out.push(ch);
    } else {
      out[idx] = {
        ...out[idx],
        title: ch.title || out[idx].title,
        notes: ch.notes || out[idx].notes,
        status: out[idx].status !== 'pending' ? out[idx].status : ch.status,
      };
    }
    count++;
  }
  return { merged: out, count };
}

export function mergePackagesIntoSubjects(
  existingSubjects: SubjectConfig[],
  packages: ImportedSubjectPackage[],
  defaultExamDate: string
): {
  subjects: SubjectConfig[];
  addedTopics: number;
  upsertedExercises: number;
  upsertedChapters: number;
  addedFormulas: number;
} {
  const subjectsMap = new Map<string, SubjectConfig>();
  for (const s of existingSubjects) {
    subjectsMap.set(s.subjectId, {
      ...s,
      formulaSheet: [...(s.formulaSheet || [])],
      formulaSections: s.formulaSections ? [...s.formulaSections] : undefined,
      bookChapters: [...(s.bookChapters || [])],
      topics: s.topics.map((t) => ({
        ...t,
        bookChapters: t.bookChapters ? [...t.bookChapters] : undefined,
        exercises: [...t.exercises],
      })),
    });
  }

  let addedTopics = 0;
  let upsertedExercises = 0;
  let upsertedChapters = 0;
  let addedFormulas = 0;

  const mergeFormulasIntoSubject = (subj: SubjectConfig, incoming?: string[]) => {
    if (!incoming || incoming.length === 0) return;
    for (const f of incoming) {
      if (!subj.formulaSheet.includes(f)) {
        subj.formulaSheet.push(f);
        addedFormulas++;
      }
    }
  };

  for (const pkg of packages) {
    const resolvedId = resolveSubjectAlias(pkg.subjectId, subjectsMap);
    let targetSubject = subjectsMap.get(resolvedId);

    if (!targetSubject) {
      const color = FALLBACK_COLORS[subjectsMap.size % FALLBACK_COLORS.length];
      targetSubject = {
        subjectId: resolvedId,
        subjectName: pkg.subjectName,
        shortCode: pkg.subjectName.slice(0, 4).toUpperCase(),
        priorityLabel: 'ALTA',
        studyMode: 'mixed_structured',
        generalInfo:
          pkg.generalInfo || 'Material y hojas de problemas disponibles en Moodle.',
        doctrineNote: 'Asignatura importada desde JSON.',
        calendarRuleNote: 'Configurable manualmente en el calendario.',
        weight: 18,
        firstExamDate: defaultExamDate,
        requiresMandatoryBriefing: false,
        accentHex: color,
        formulaSheet: [],
        bookChapters: [],
        topics: [],
      };
      subjectsMap.set(resolvedId, targetSubject);
    } else if (pkg.generalInfo) {
      targetSubject.generalInfo = pkg.generalInfo;
    }

    if (pkg.formulaSections && pkg.formulaSections.length > 0) {
      targetSubject.formulaSections = pkg.formulaSections;
    }

    mergeFormulasIntoSubject(targetSubject, pkg.formulaSheet);
    const rootChapRes = mergeChapterLists(
      targetSubject.bookChapters,
      pkg.bookChapters
    );
    targetSubject.bookChapters = rootChapRes.merged;
    upsertedChapters += rootChapRes.count;

    for (const incomingTopic of pkg.topics || []) {
      mergeFormulasIntoSubject(targetSubject, incomingTopic.formulaSheet);

      const existingTopicIndex = targetSubject.topics.findIndex(
        (t) => t.id === incomingTopic.id
      );

      if (existingTopicIndex === -1) {
        targetSubject.topics.push(incomingTopic);
        addedTopics++;
        upsertedExercises += incomingTopic.exercises.length;
        upsertedChapters += incomingTopic.bookChapters?.length || 0;
      } else {
        const currentTopic = targetSubject.topics[existingTopicIndex];
        const mergedExercises = [...currentTopic.exercises];

        for (const incomingEx of incomingTopic.exercises) {
          const exIdx = mergedExercises.findIndex((e) => e.id === incomingEx.id);
          if (exIdx === -1) {
            mergedExercises.push(incomingEx);
          } else {
            mergedExercises[exIdx] = incomingEx;
          }
          upsertedExercises++;
        }

        const topicChapRes = mergeChapterLists(
          currentTopic.bookChapters || [],
          incomingTopic.bookChapters
        );
        upsertedChapters += topicChapRes.count;

        targetSubject.topics[existingTopicIndex] = {
          ...currentTopic,
          title: incomingTopic.title,
          briefing: {
            ...incomingTopic.briefing,
            keyReactions:
              incomingTopic.briefing.keyReactions ||
              currentTopic.briefing.keyReactions,
          },
          bookChapters:
            topicChapRes.merged.length > 0 ? topicChapRes.merged : undefined,
          exercises: mergedExercises,
        };
      }
    }
  }

  return {
    subjects: Array.from(subjectsMap.values()),
    addedTopics,
    upsertedExercises,
    upsertedChapters,
    addedFormulas,
  };
}

export const SAMPLE_JSON_TEMPLATE = JSON.stringify(
  {
    subjectId: 'termodinamica',
    subjectName: 'Thermodynamics and Transport Phenomena',
    formulaSheet: [
      '$dG = -S\\,dT + V\\,dP$',
    ],
    topics: [
      {
        id: 't01-funciones-g-a',
        title: '1. Functions G and A',
        briefing: {
          whatIs: 'Funciones de estado $A = U - TS$ y $G = H - TS$.',
          meaning: 'Criterio de espontaneidad y trabajo máximo a $T,V$ o $T,P$.',
          usedFor: 'Calcular $\\Delta G, \\Delta A$, equilibrios de fase y trabajo útil.',
          examples: ['$\\Delta G = \\Delta H - T\\Delta S$'],
        },
        bookChapters: [
          {
            id: 't01-cap-extra',
            title: 'Nota adicional',
            status: 'pending',
            notes: 'Resumen en Markdown + KaTeX.',
          },
        ],
        exercises: [
          {
            id: 'termo-ejemplo-01',
            title: 'Compresión isoterma de H₂',
            statement:
              'Calcula $\\Delta G$ para $1\\ \\text{mol}$ de $\\text{H}_2(g)$ ideal comprimido isotérmicamente de $1\\ \\text{atm}$ a $100\\ \\text{atm}$ a $298.15\\ \\text{K}$.',
            timeLimitMinutes: 7,
            isKeyExercise: true,
            hint: 'Usa $\\Delta G = nRT\\ln(P_2/P_1)$.',
            solution:
              '$$\\Delta G = (1)(8.314)(298.15)\\ln(100) = +11.41\\ \\text{kJ}$$',
            examPattern: 'Gas ideal isotermo: $\\Delta G = nRT\\ln(P_2/P_1)$.',
          },
        ],
      },
    ],
  },
  null,
  2
);
