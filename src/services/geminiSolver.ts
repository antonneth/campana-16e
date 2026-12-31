import { GoogleGenAI } from '@google/genai';
import { Exercise } from '../types/campaign';

/**
 * Easily configurable Gemini 4 model constants:
 * - DEFAULT_MODEL: fast, balanced frontier model for standard step-by-step math/chemistry solutions.
 * - STRONG_MODEL: strongest reasoning model used automatically when `exercise.requiresSymmetryDrawing === true`
 *   in Crystallography to generate step-by-step SVG symmetry drawing animations alongside the mathematical solution.
 */
export const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
export const STRONG_MODEL = 'gemini-3.8-flash';

export const GEMINI_API_KEY_STORAGE = 'campana_gemini_api_key';

export function getStoredGeminiApiKey(): string {
  if (typeof window !== 'undefined') {
    try {
      const localKey = window.localStorage.getItem(GEMINI_API_KEY_STORAGE) || '';
      if (localKey.trim()) return localKey.trim();
    } catch {
      // Ignore storage read errors in restricted contexts
    }
  }
  const envKey =
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env
      ?.VITE_GEMINI_API_KEY || '';
  const fallback = envKey.trim();
  if (typeof window !== 'undefined' && fallback) {
    try {
      window.localStorage.setItem(GEMINI_API_KEY_STORAGE, fallback);
    } catch {
      // Ignore storage write errors
    }
  }
  return fallback;
}

export function setStoredGeminiApiKey(key: string): void {
  if (typeof window === 'undefined') return;
  const trimmed = key.trim();
  // Never wipe a previously saved API key with an empty string.
  // Use clearStoredGeminiApiKey() explicitly when the user requests removal.
  if (!trimmed) return;
  try {
    window.localStorage.setItem(GEMINI_API_KEY_STORAGE, trimmed);
  } catch {
    // Ignore storage write errors
  }
}

export function clearStoredGeminiApiKey(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(GEMINI_API_KEY_STORAGE);
  } catch {
    // Ignore storage removal errors
  }
}

export interface SymmetryAnimationStep {
  title: string;
  description: string;
  /**
   * Raw inner SVG elements (`<circle>`, `<line>`, `<path>`, `<polygon>`, `<rect>`, `<text>`, `<g>`)
   * authored inside a `viewBox="0 0 400 400"` coordinate frame.
   * Steps are rendered cumulatively from step 0 up to `currentStep` so each frame builds on previous layers.
   */
  svgElements: string;
}

export interface DynamicResolutionResult {
  modelUsed: string;
  markdownSolution: string;
  examPatternSummary?: string;
  symmetrySteps?: SymmetryAnimationStep[];
}

const STANDARD_SYSTEM_INSTRUCTION = `Eres un catedrático universitario experto en Química Física, Termodinámica, Química Inorgánica, Cristalografía y Matemáticas.
Resuelve el ejercicio paso a paso de forma rigurosa, clara y directa en español (manteniendo la notación estándar internacional para grupos puntuales/espaciales y fórmulas químicas).

Reglas de formato estrictas para el renderizador KaTeX + Markdown de la web:
1. Usa SIEMPRE delimitadores LaTeX con signo dólar:
   - Fórmulas en línea: $...$ (ej. $\\Delta G = \\Delta H - T\\Delta S$, $d_{hkl}$, $\\text{H}_2\\text{SO}_4$).
   - Ecuaciones en bloque (en su propia línea): $$...$$
   - NO uses nunca \\[ ... \\] ni \\( ... \\).
2. Estructura la resolución con subtítulos cortos en negrita (**Paso 1: ...**, **Paso 2: ...**, **Resultado final:**).
3. Muestra explícitamente las unidades, conversiones al Sistema Internacional cuando proceda y una línea final con el **Patrón clave de examen** en 1-2 frases.`;

const SYMMETRY_DRAWING_SYSTEM_INSTRUCTION = `Eres un catedrático experto en Cristalografía Geométrica, Grupos Puntuales (proyección estereográfica), Grupos Espaciales (proyecciones sobre planos (001)/(010)) y Difracción de Rayos X (esfera de Ewald).

Este ejercicio tiene activo el modo especial \`requiresSymmetryDrawing: true\`.
Debes devolver EXCLUSIVAMENTE un objeto JSON válido (sin bloques \`\`\`json envolventes si se usa response_format) con:
1. "markdownSolution": Resolución completa paso a paso en Markdown + LaTeX usando exclusivamente delimitadores $...$ y $$...$$ (NUNCA \\[...\\] ni \\(...\\)). Incluye multiplicidad, índices de todas las caras/posiciones equivalentes, posiciones especiales, tipo de red de Bravais o grupo puntual/espacial según pida el enunciado.
2. "examPatternSummary": Frase concisa (1-2 líneas, con $...$ si incluye fórmulas) resumiendo el patrón invariante de examen.
3. "symmetrySteps": Lista ordenada de 4 a 7 pasos progresivos para renderizar una animación interactiva paso a paso de cómo se dibuja la proyección cristalográfica en un lienzo SVG de \`viewBox="0 0 400 400"\` sobre fondo oscuro (#0D0F12):
   - IMPORTANTE: Los elementos \`svgElements\` se acumulan capa sobre capa desde el paso 1 hasta el paso actual. Cada paso debe contener SOLO los nuevos trazos SVG que se añaden en ese paso.
   - Si es **Proyección Estereográfica** (grupos puntuales):
     * Paso 1: Círculo primitivo ecuatorial centrado en (200, 200) con radio r=145 (\`stroke="#94A3B8" stroke-width="2" fill="none"\`, continuo si es plano m horizontal, discontinuo \`stroke-dasharray="6 4"\` si no hay plano m horizontal) y ejes cristalográficos de referencia (+X abajo, +Y derecha).
     * Pasos siguientes: Planos de simetría verticales como diámetros continuos dorados (\`stroke="#D4AF37" stroke-width="2.2"\`), ejes de rotación con símbolos estándar IUCr en (x,y) (díada = lente/óvalo relleno, tríada = triángulo equilátero, tétrada = cuadrado, héxada = hexágono, centro de inversión = pequeño círculo central o "i", eje de inversión 4̅ = cuadrado con óvalo interior), y finalmente los polos equivalentes: hemisferio superior ($z > 0$) como círculos/cruces rellenos (\`fill="#38BDF8"\`) y hemisferio inferior ($z < 0$) como círculos abiertos (\`stroke="#F97316" fill="none" stroke-width="2"\`) etiquetados con sus índices Miller.
   - Si es **Proyección de Celda / Grupo Espacial sobre (001) o (010)**:
     * Paso 1: Marco de la celda unidad (ej. cuadrado/rectángulo o paralelogramo con ángulo $\\beta$ entre x=70..330, y=70..330; origen arriba-izquierda con eje +a hacia abajo y +b hacia la derecha, convención cristalográfica estándar IUCr).
     * Pasos siguientes: Posiciones atómicas proyectadas $(x,y)$ con su cota $z$ escrita al lado en \`<text fill="#E5E2DA" font-size="11">\`, seguidas de los elementos de simetría (centros de inversión como pequeños círculos vacíos, ejes $2$ o $2_1$ con semiflechas, planos $m$ en trazo continuo, planos de deslizamiento $a/b$ en guiones \`stroke-dasharray="7 4"\`, $c$ en puntos \`stroke-dasharray="2 4"\`, $n$ en punto-raya).
   - Si es **Construcción de Ewald**:
     * Paso 1: Haz incidente, esfera/círculo de Ewald centrado en C y origen recíproco O(000) en el extremo del diámetro.
     * Pasos siguientes: Red recíproca $(hk0)$, rotación de $30^\\circ$ y vectores difractados.
   - Usa únicamente etiquetas SVG seguras (\`<g>\`, \`<circle>\`, \`<ellipse>\`, \`<line>\`, \`<rect>\`, \`<polygon>\`, \`<polyline>\`, \`<path>\`, \`<text>\`) con colores claros de alto contraste (#D4AF37 oro, #38BDF8 azul cielo, #34D399 esmeralda, #F97316 ámbar, #E11D48 carmesí, #EFECE4 marfil). Nunca incluyas la etiqueta raíz \`<svg>\` dentro de \`svgElements\`.`;

const SYMMETRY_RESPONSE_JSON_SCHEMA = {
  type: 'object',
  properties: {
    markdownSolution: {
      type: 'string',
      description:
        'Complete step-by-step crystallographic resolution in Markdown + KaTeX ($...$ and $$...$$).',
    },
    examPatternSummary: {
      type: 'string',
      description: 'Concise 1-2 sentence invariant exam pattern summary.',
    },
    symmetrySteps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            description: 'Short title for this drawing step.',
          },
          description: {
            type: 'string',
            description:
              'Explanation of which symmetry element, axis, plane, atom or pole is drawn in this step.',
          },
          svgElements: {
            type: 'string',
            description:
              'Inner SVG markup (without outer <svg>) for viewBox="0 0 400 400" added at this step.',
          },
        },
        required: ['title', 'description', 'svgElements'],
      },
    },
  },
  required: ['markdownSolution', 'symmetrySteps'],
};

function sanitizeSvgFragment(fragment: string): string {
  // Strip any accidental outer <svg ...> wrapper or <script> tags
  return fragment
    .replace(/<\/?svg[^>]*>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/on\w+\s*=\s*"[^"]*"/gi, '')
    .trim();
}

async function runInteractionWithLocalFallback(params: {
  apiKey: string;
  model: string;
  systemInstruction: string;
  input: string;
  responseFormat?: Record<string, unknown>;
}): Promise<string> {
  const client = new GoogleGenAI({ apiKey: params.apiKey });
  try {
    const interaction = await client.interactions.create({
      model: params.model,
      system_instruction: params.systemInstruction,
      input: params.input,
      ...(params.responseFormat ? { response_format: params.responseFormat } : {}),
      store: false,
    });
    return (interaction.output_text || '').trim();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const isNetworkBlocked =
      /failed to fetch|networkerror|unable to make request|load failed/i.test(msg);
    if (!isNetworkBlocked || typeof window === 'undefined') {
      throw err;
    }

    // Automatic fallback through the local Python launcher server on localhost:4173
    // (solves firewall-blocked browser processes such as Chrome under FocusGuard)
    const proxyRes = await window.fetch('/__gemini_proxy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        apiKey: params.apiKey,
        payload: {
          model: params.model,
          system_instruction: params.systemInstruction,
          input: params.input,
          ...(params.responseFormat
            ? { response_format: params.responseFormat }
            : {}),
          store: false,
        },
      }),
    });

    if (!proxyRes.ok) {
      const errText = await proxyRes.text().catch(() => '');
      throw new Error(
        errText || `Error HTTP ${proxyRes.status} en proxy local Gemini.`
      );
    }
    const data = (await proxyRes.json()) as {
      output_text?: string;
      outputs?: Array<{ type?: string; text?: string }>;
      error?: { message?: string };
    };
    if (data.error?.message) {
      throw new Error(data.error.message);
    }
    if (typeof data.output_text === 'string' && data.output_text.trim()) {
      return data.output_text.trim();
    }
    if (Array.isArray(data.outputs)) {
      const joined = data.outputs
        .filter((o) => typeof o?.text === 'string')
        .map((o) => o.text)
        .join('\n')
        .trim();
      if (joined) return joined;
    }
    return '';
  }
}

export async function solveExerciseWithGemini(
  exercise: Exercise,
  subjectName: string,
  topicTitle: string,
  explicitApiKey?: string
): Promise<DynamicResolutionResult> {
  const explicitTrimmed = (explicitApiKey || '').trim();
  if (explicitTrimmed) {
    setStoredGeminiApiKey(explicitTrimmed);
  }
  const apiKey = (explicitTrimmed || getStoredGeminiApiKey()).trim();
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }

  const isSymmetrySpecialCase = Boolean(exercise.requiresSymmetryDrawing);
  const targetModel = isSymmetrySpecialCase ? STRONG_MODEL : DEFAULT_MODEL;

  const userPrompt = [
    `Asignatura: ${subjectName}`,
    `Tema: ${topicTitle}`,
    `Ejercicio (${exercise.id}): ${exercise.title}`,
    '',
    'Enunciado:',
    exercise.statement,
  ].join('\n');

  if (isSymmetrySpecialCase) {
    const rawText = await runInteractionWithLocalFallback({
      apiKey,
      model: targetModel,
      systemInstruction: SYMMETRY_DRAWING_SYSTEM_INSTRUCTION,
      input: userPrompt,
      responseFormat: SYMMETRY_RESPONSE_JSON_SCHEMA,
    });
    if (!rawText) {
      throw new Error('La API de Gemini devolvió una respuesta vacía.');
    }

    let parsed: {
      markdownSolution?: string;
      examPatternSummary?: string;
      symmetrySteps?: Array<{
        title?: string;
        description?: string;
        svgElements?: string;
      }>;
    };

    try {
      const cleaned = rawText
        .replace(/^```json\s*/i, '')
        .replace(/```\s*$/i, '')
        .trim();
      parsed = JSON.parse(cleaned);
    } catch {
      // Fallback: render text directly if JSON parsing unexpectedly fails
      return {
        modelUsed: targetModel,
        markdownSolution: rawText,
        symmetrySteps: [],
      };
    }

    const symmetrySteps: SymmetryAnimationStep[] = Array.isArray(
      parsed.symmetrySteps
    )
      ? parsed.symmetrySteps
          .filter((s) => s && typeof s.svgElements === 'string')
          .map((s, idx) => ({
            title: s.title?.trim() || `Paso ${idx + 1}`,
            description: s.description?.trim() || '',
            svgElements: sanitizeSvgFragment(s.svgElements || ''),
          }))
      : [];

    return {
      modelUsed: targetModel,
      markdownSolution:
        parsed.markdownSolution || 'Resolución generada en el visor de simetría.',
      examPatternSummary: parsed.examPatternSummary,
      symmetrySteps,
    };
  }

  const outputText = await runInteractionWithLocalFallback({
    apiKey,
    model: targetModel,
    systemInstruction: STANDARD_SYSTEM_INSTRUCTION,
    input: userPrompt,
  });
  if (!outputText) {
    throw new Error('La API de Gemini devolvió una respuesta vacía.');
  }

  return {
    modelUsed: targetModel,
    markdownSolution: outputText,
  };
}
