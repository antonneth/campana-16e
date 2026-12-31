import { SubjectConfig } from '../types/campaign';

/**
 * Analytical Chemistry (URV · 2026-27)
 * Topics 2A (Complexation Titrations), 2B (Redox Titrations),
 * 4 (Molecular UV-Visible Spectroscopy) & 5 (Quality Parameters).
 * Statements only — dynamic step-by-step resolution via Gemini API.
 */
export function buildAnaliticaSubject(): SubjectConfig {
  return {
    subjectId: 'analitica',
    subjectName: 'Química Analítica',
    shortCode: 'ANA',
    priorityLabel: 'BAJA · SPRINT',
    studyMode: 'sprint_formula',
    generalInfo:
      'Formulario oficial, tablas de constantes y hojas de problemas en Moodle (Topics 2–5: Volumetrías de complejación y redox, Espectroscopia UV-Visible molecular y Parámetros de calidad).\nExámenes: **20 ene (15:00)** (1ª Conv) · **04 feb (15:30 / 17:30)** (2ª Conv — Teoría + Lab).',
    doctrineNote: 'Sprint de 3–4 días con Formulario Oficial y ejercicios clave.',
    calendarRuleNote: '0 bloques hasta el 15 ene; sprints 16–19 ene y 31 ene–4 feb.',
    weight: 12,
    firstExamDate: '2027-01-20',
    secondExamDate: '2027-02-04',
    requiresMandatoryBriefing: false,
    accentHex: '#9333EA',
    formulaSheet: [
      'EDTA condicional: $K\'_f = \\alpha_{\\text{Y}^{4-}} \\cdot \\alpha_{\\text{M}} \\cdot K_f \\qquad \\alpha_{\\text{Y}^{4-}} = \\dfrac{K_1 K_2 K_3 K_4}{[\\text{H}^+]^4 + K_1[\\text{H}^+]^3 + K_1 K_2[\\text{H}^+]^2 + K_1 K_2 K_3[\\text{H}^+] + K_1 K_2 K_3 K_4}$',
      'Nernst ($25\\ ^\\circ\\text{C}$): $E = E^\\circ - \\dfrac{0.0592}{n}\\log Q \\qquad E_{\\text{eq}} = \\dfrac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_1 + n_2}$',
      'Lambert-Beer: $A = -\\log T = \\varepsilon b C \\qquad A(\\lambda) = b \\sum_i \\varepsilon_i(\\lambda) C_i$',
      'Test $Q$ de Dixon: $Q = \\dfrac{|x_q - x_n|}{w} \\qquad \\text{IC}: \\bar{x} \\pm \\dfrac{t s}{\\sqrt{n}} \\qquad t_{\\text{CRM}} = \\dfrac{|\\bar{x} - \\mu_0|\\sqrt{n}}{s}$',
      'Incertidumbre de calibración: $s_{x_0} = \\dfrac{s_e}{b_1}\\sqrt{\\dfrac{1}{m} + \\dfrac{1}{n} + \\dfrac{(\\bar{y}_0 - \\bar{y})^2}{b_1^2 \\sum (x_i - \\bar{x})^2}} \\qquad U = 2 s_{x_0}$',
      'Límites: $\\text{LOD} = \\dfrac{3 s_B}{m} \\qquad \\text{LOQ} = \\dfrac{10 s_B}{m}$',
    ],
    formulaSections: [
      {
        id: 'ana-sec-complexation',
        title: 'Topic 2A · Complexation Titrations (EDTA)',
        formulas: [
          '$K\'_f = \\alpha_{\\text{Y}^{4-}} \\cdot \\alpha_{\\text{M}} \\cdot K_f = \\dfrac{[\\text{MY}^{n-4}]}{[\\text{M}\'][\\text{Y}\']}$',
          '$\\alpha_{\\text{Y}^{4-}} = \\dfrac{K_1 K_2 K_3 K_4}{[\\text{H}^+]^4 + K_1[\\text{H}^+]^3 + K_1 K_2[\\text{H}^+]^2 + K_1 K_2 K_3[\\text{H}^+] + K_1 K_2 K_3 K_4}$',
          '$\\alpha_{\\text{M}} = \\dfrac{1}{1 + \\beta_1[\\text{L}] + \\beta_2[\\text{L}]^2 + \\dots} \\qquad \\text{e.g. } \\alpha_{\\text{Fe}^{2+}} = \\dfrac{1}{1 + K_{\\text{FeOH}^+}[\\text{OH}^-]}$',
          'Retrovación (back-titration): $n_{\\text{M}} = n_{\\text{EDTA, total}} - n_{\\text{Zn}^{2+}}$',
          'Dureza del agua: $\\text{ppm CaCO}_3 = \\dfrac{n_{\\text{Ca+Mg}}\\ (\\text{mmol}) \\times M(\\text{CaCO}_3)}{V_{\\text{muestra}}\\ (\\text{L})}$',
        ],
      },
      {
        id: 'ana-sec-redox',
        title: 'Topic 2B · Redox Titrations',
        formulas: [
          'Nernst ($25\\ ^\\circ\\text{C}$): $E = E^\\circ - \\dfrac{0.0592}{n}\\log\\dfrac{[\\text{Red}]}{[\\text{Ox}]} \\qquad \\log K = \\dfrac{n(E^\\circ_{\\text{ox}} - E^\\circ_{\\text{red}})}{0.0592}$',
          'Curva redox: antes del P.E. usar semirreacción del analito; después del P.E. usar la del valorante; en el P.E. $E_{\\text{eq}} = \\dfrac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_1 + n_2}$',
          'Permanganometría (medio ácido): $\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$',
          'Oxalato: $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2 + 2e^- \\quad (2\\text{MnO}_4^- \\equiv 5\\text{C}_2\\text{O}_4^{2-})$',
          'Yodometría: $\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\to 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-} \\quad (\\text{IO}_3^- + 5\\text{I}^- + 6\\text{H}^+ \\to 3\\text{I}_2 + 3\\text{H}_2\\text{O})$',
        ],
      },
      {
        id: 'ana-sec-uv-vis',
        title: 'Topics 3–4 · Optical & Molecular UV-Visible Spectroscopy',
        formulas: [
          'Fotón: $E = h\\nu = \\dfrac{hc}{\\lambda} \\qquad (h = 6.63\\times 10^{-34}\\ \\text{J}\\cdot\\text{s},\\ c = 3.00\\times 10^8\\ \\text{m/s})$',
          'Transmitancia y absorbancia: $T = \\dfrac{P_e}{P_i} \\qquad \\%T = 100\\,T \\qquad A = -\\log T = \\varepsilon b C$',
          'Mezcla binaria (sistema $2\\times 2$): $A_{\\lambda_1} = b(\\varepsilon_{1,\\lambda_1} C_1 + \\varepsilon_{2,\\lambda_1} C_2), \\quad A_{\\lambda_2} = b(\\varepsilon_{1,\\lambda_2} C_1 + \\varepsilon_{2,\\lambda_2} C_2)$',
          'Indicador ácido-base: $\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\text{In}^-]}{[\\text{HIn}]}$',
          'Valoración espectrofotométrica: $A_{\\text{corr}} = A_{\\text{med}} \\cdot \\dfrac{V_0 + V}{V_0}$ (intersección de tramos lineales = P.E.)',
        ],
      },
      {
        id: 'ana-sec-quality',
        title: 'Topic 5 · Quality Parameters, Statistics & Calibration',
        formulas: [
          'Outliers (Dixon): $Q = \\dfrac{|x_q - x_n|}{w}$ (rechazar si $Q > Q_{\\text{crit}}$)',
          'Intervalo de confianza y CRM: $\\bar{x} \\pm \\dfrac{t s}{\\sqrt{n}} \\qquad t_{\\text{cal}} = \\dfrac{|\\bar{x} - \\mu_0|\\sqrt{n}}{s}$',
          'Test $F$ de varianzas: $F_{\\text{cal}} = \\dfrac{s_1^2}{s_2^2}$ ($s_1 > s_2$); comparar con $F_{\\text{tab}}(\\alpha, n_1-1, n_2-1)$',
          'Test $t$ (varianzas iguales): $s_p = \\sqrt{\\dfrac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2}}, \\quad t_{\\text{cal}} = \\dfrac{|\\bar{x}_1 - \\bar{x}_2|}{s_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}$',
          'Test $t$ (varianzas distintas, Welch): $t_{\\text{cal}} = \\dfrac{|\\bar{x}_1 - \\bar{x}_2|}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}, \\quad \\nu = \\dfrac{\\left(\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}\\right)^2}{\\frac{(s_1^2/n_1)^2}{n_1-1} + \\frac{(s_2^2/n_2)^2}{n_2-1}}$',
          'Regresión lineal ($y = b_1 x + b_0$): $e_i = y_i - \\hat{y}_i, \\quad s_e = \\sqrt{\\dfrac{\\sum e_i^2}{n - 2}}$',
          'Incertidumbre de calibración: $s_{x_0} = \\dfrac{s_e}{b_1}\\sqrt{\\dfrac{1}{m} + \\dfrac{1}{n} + \\dfrac{(\\bar{y}_0 - \\bar{y})^2}{b_1^2 \\sum (x_i - \\bar{x})^2}} \\qquad U = K s_{x_0}\\ (K = 2)$',
          'Propagación multiplicativa: $\\dfrac{u_R}{R} = \\sqrt{\\left(\\dfrac{u_a}{a}\\right)^2 + \\left(\\dfrac{u_b}{b}\\right)^2 + \\dots} \\qquad \\text{LOD} = \\dfrac{3s_B}{m},\\ \\text{LOQ} = \\dfrac{10s_B}{m}$',
        ],
      },
    ],
    bookChapters: [],
    topics: [
      // =========================================================================
      // TOPIC 2A: COMPLEXATION TITRATIONS (11 problems)
      // =========================================================================
      {
        id: 'ana-t02-complexation',
        title: '2A. Volumetric Techniques — Complexation Titrations (11 problems)',
        briefing: {
          whatIs:
            'Volumetrías de formación de complejos (especialmente con $\\text{EDTA}$, $\\text{H}_4\\text{Y}$), constantes condicionales $K\'_f = \\alpha_{\\text{Y}^{4-}} \\alpha_{\\text{M}} K_f$, indicadores metalocrómicos (NET/EBT, murexida) y retrovaloraciones.',
          meaning:
            'El EDTA siempre reacciona $1:1$ con cualquier catión metálico $\\text{M}^{n+}$, pero el pH y los ligandos auxiliares ($\text{OH}^-, \\text{NH}_3$) desplazan el equilibrio efectivo a través de $\\alpha_{\\text{Y}^{4-}}$ y $\\alpha_{\\text{M}}$.',
          usedFor:
            'Calcular $[\\text{M}^{n+}]$ en equilibrios de complejos, determinar pH mínimo de complejación cuantitativa, dureza de aguas ($\\text{Ca}^{2+}/\\text{Mg}^{2+}$) y mezclas de sales mediante doble valoración.',
          examples: [
            'Complejación cuantitativa ($99.9\\%$): $[\\text{MY}]/[\\text{M}\'] = K\'_f [\\text{Y}\'] \\ge 10^3$',
            'Dureza total ($\\text{pH } 10$, EBT) vs $\\text{Ca}^{2+}$ solo ($\\text{NaOH}$ precipita $\\text{Mg(OH)}_2$, murexida)',
          ],
          keyReactions: [
            '$\\text{M}^{n+} + \\text{Y}^{4-} \\rightleftharpoons \\text{MY}^{n-4} \\quad (K_f)$',
            '$\\text{Mg}^{2+} + 2\\text{OH}^- \\to \\text{Mg(OH)}_2(s)$ (enmascaramiento a $\\text{pH} > 12$)',
          ],
        },
        exercises: [
          {
            id: 'ana-t02c-p01',
            title: 'Topic 2A · P1: Concentration of Ni²⁺ in buffered NiY²⁻ solution',
            statement:
              'Calculate the molar concentration of $\\text{Ni}^{2+}$ in a $0.001\\ \\text{M}$ $\\text{NiY}^{2-}$ solution buffered at: (a) $\\text{pH } 4.00$ and (b) $\\text{pH } 8.00$.\n\n**Data:** $K(\\text{NiY}^{2-}) = 4.2 \\times 10^{18}$; $K_a(\\text{H}_4\\text{Y})$: $K_1 = 10^{-2}$; $K_2 = 2.16 \\times 10^{-3}$; $K_3 = 6.92 \\times 10^{-7}$; $K_4 = 5.5 \\times 10^{-11}$.\n\n*R: a) $2.6 \\times 10^{-7}\\ \\text{M}$; b) $2.1 \\times 10^{-10}\\ \\text{M}$*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p02',
            title: 'Topic 2A · P2: Concentration of Ni²⁺ with excess EDTA at pH 3.0',
            statement:
              'Calculate the concentration of $\\text{Ni}^{2+}$ in a solution prepared by mixing $50.0\\ \\text{mL}$ of $0.0300\\ \\text{M}$ $\\text{Ni}^{2+}$ solution with $50.0\\ \\text{mL}$ of $0.0500\\ \\text{M}$ $\\text{EDTA}$ solution. The resulting solution is buffered at $\\text{pH } 3.0$.\n\n**Data:** $K(\\text{NiY}^{2-}) = 4.2 \\times 10^{18}$; $K_a(\\text{H}_4\\text{Y})$: $K_1 = 10^{-2}$; $K_2 = 2.16 \\times 10^{-3}$; $K_3 = 6.92 \\times 10^{-7}$; $K_4 = 5.5 \\times 10^{-11}$.\n\n*R: $1.4 \\times 10^{-8}\\ \\text{M}$*',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p03',
            title: 'Topic 2A · P3: Minimum pH for quantitative Zn²⁺–EDTA complexation (99.9%)',
            statement:
              'Calculate the minimum $\\text{pH}$ required for a solution containing $1.0 \\times 10^{-2}\\ \\text{M}$ $\\text{Zn}^{2+}$ and $0.020\\ \\text{M}$ $\\text{EDTA}$ to ensure that zinc is quantitatively complexed ($99.9\\%$).  \n\n**Data:** $K(\\text{Zn–EDTA}) = 10^{16.5}$, table of $\\alpha_Y$ as a function of the $\\text{pH}$:\n\n| $\\text{pH}$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n| $\\alpha_Y$ | $1.3\\times 10^{-23}$ | $1.9\\times 10^{-18}$ | $3.3\\times 10^{-14}$ | $2.6\\times 10^{-11}$ | $3.8\\times 10^{-9}$ | $3.7\\times 10^{-7}$ | $2.3\\times 10^{-5}$ | $5.0\\times 10^{-4}$ | $5.6\\times 10^{-3}$ | $5.4\\times 10^{-2}$ | $0.36$ | $0.85$ | $0.98$ |\n\n*R: $\\text{pH}$ between $2$ and $3$*',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p04',
            title: 'Topic 2A · P4: Hg²⁺ and SCN⁻ equilibrium in Hg(SCN)₂',
            statement:
              'Mercury(II) forms the soluble neutral complex $\\text{Hg(SCN)}_2$ with thiocyanate ions. Calculate the concentrations of $\\text{Hg}^{2+}$ and $\\text{SCN}^-$ in a solution prepared by mixing $10.0\\ \\text{mL}$ of $0.0200\\ \\text{M}$ $\\text{Hg}^{2+}$ with $10.0\\ \\text{mL}$ of $0.0400\\ \\text{M}$ $\\text{SCN}^-$.\n\n**Data:** $\\beta_2 = 2.0 \\times 10^{17}$.\n\n*R: $[\\text{SCN}^-] = 4.64 \\times 10^{-7}\\ \\text{M}$; $[\\text{Hg}^{2+}] = 2.32 \\times 10^{-7}\\ \\text{M}$*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p05',
            title: 'Topic 2A · P5: Optimal pH for Fe²⁺–EDTA conditional formation constant',
            statement:
              'At which $\\text{pH}$ ($7.0$, $8.0$, or $10.0$) is the conditional formation constant for the $\\text{Fe}^{2+}$–$\\text{EDTA}$ complex most favourable?\n\n**Data:** $K(\\text{FeOH}^+) = 10^{4.5}$; $K(\\text{FeY}^{2-}) = 2.1 \\times 10^{14}$.\n\n*R: at $\\text{pH } 10$*',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p06',
            title: 'Topic 2A · P6: Minimum KSCN concentration to detect Fe³⁺ visually',
            statement:
              'A person with normal visual acuity can detect the red colour of the $\\text{Fe(SCN)}^{2+}$ complex in aqueous solution when its concentration is at least $6.4 \\times 10^{-6}\\ \\text{M}$. What is the minimum concentration of $\\text{KSCN}$ required to detect $1\\ \\text{mg/L}$ of $\\text{Fe}^{3+}$ in the water from a spring?\n\n**Data:** $K(\\text{Fe(SCN)}^{2+}) = 1.4 \\times 10^2$.\n\n*R: $3.98 \\times 10^{-3}\\ \\text{M}$; $0.39\\ \\text{g/L}$*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p07',
            title: 'Topic 2A · P7: Water hardness — Ca²⁺ and Mg²⁺ with EBT and murexide',
            statement:
              'A laboratory wishes to determine the concentrations of $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ in a hard water sample by titration with $0.01115\\ \\text{M}$ $\\text{EDTA}$ at $\\text{pH } 10$.\n\nFirst, a $50.0\\ \\text{mL}$ aliquot of the water sample is titrated using Eriochrome Black T (EBT) as the indicator. The titration requires $23.12\\ \\text{mL}$ of $\\text{EDTA}$.\n\nIn a second determination, the sample is alkalinised with sodium hydroxide to precipitate $\\text{Mg(OH)}_2$. $50\\ \\text{mL}$ of the supernatant solution is then titrated with $\\text{EDTA}$ using murexide as the indicator, requiring $17.07\\ \\text{mL}$ of $\\text{EDTA}$.\n\nCalculate:\na) the total hardness of the water expressed as $\\text{ppm CaCO}_3$\nb) the concentration of $\\text{Ca}^{2+}$, expressed as $\\text{ppm CaCO}_3$\nc) the concentration of $\\text{Mg}^{2+}$, expressed as $\\text{ppm MgCO}_3$\n\n*R: a) $515.6\\ \\text{ppm}$; b) $380.7\\ \\text{ppm}$; c) $113.7\\ \\text{ppm}$*',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p08',
            title: 'Topic 2A · P8: EDTA titration volumes for Mg²⁺ and Ca²⁺ minerals',
            statement:
              'Calculate the volume of $0.0500\\ \\text{M}$ $\\text{EDTA}$ required to titrate:\na) $15.0\\ \\text{mL}$ of $0.0741\\ \\text{M}$ $\\text{Mg(NO}_3)_2$\nb) the $\\text{Ca}^{2+}$ present in $0.1073\\ \\text{g}$ of $\\text{CaCO}_3$\nc) the $\\text{Ca}^{2+}$ present in $0.2188\\ \\text{g}$ of a mineral containing $81.4\\%$ $\\text{CaHPO}_4\\cdot 2\\text{H}_2\\text{O}$\nd) the $\\text{Mg}^{2+}$ present in $0.0208\\ \\text{g}$ of hydrated magnesite ($3\\text{MgCO}_3\\cdot\\text{Mg(OH)}_2\\cdot 3\\text{H}_2\\text{O}$)\n\n*R: a) $22.23\\ \\text{mL}$; b) $21.46\\ \\text{mL}$; c) $20.71\\ \\text{mL}$; d) $4.56\\ \\text{mL}$*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p09',
            title: 'Topic 2A · P9: Back titration of Ni²⁺ with EDTA and Zn²⁺',
            statement:
              'A $50.0\\ \\text{mL}$ sample containing $\\text{Ni}^{2+}$ is treated with $25.0\\ \\text{mL}$ of $0.0500\\ \\text{M}$ $\\text{EDTA}$ to complex all the nickel ions, leaving an excess of $\\text{EDTA}$ in solution. The excess $\\text{EDTA}$ is then determined by back titration, requiring $5.00\\ \\text{mL}$ of $0.0500\\ \\text{M}$ $\\text{Zn}^{2+}$.\n\nCalculate the concentration of $\\text{Ni}^{2+}$ in the original sample.\n\n*R: $0.020\\ \\text{M}$*',
            timeLimitMinutes: 8,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p10',
            title: 'Topic 2A · P10: Mixture of MgCO₃ and CaCl₂ by EDTA and acid-base back titration',
            statement:
              'The contents of $\\text{MgCO}_3$ and $\\text{CaCl}_2$ in a sample containing these salts together with $\\text{NaCl}$ are determined by two volumetric analyses.\n\nIn the first determination, $0.3965\\ \\text{g}$ of sample is dissolved, adjusted to $\\text{pH } 10$, a few drops of Eriochrome Black T (EBT) indicator are added, and the solution is titrated with $0.100\\ \\text{M}$ $\\text{EDTA}$. The titration requires $20.30\\ \\text{mL}$ of $\\text{EDTA}$.\n\nIn the second determination, $0.1682\\ \\text{g}$ of sample is dissolved in $20.00\\ \\text{mL}$ of $0.100\\ \\text{M}$ $\\text{HCl}$, boiled to remove $\\text{CO}_2$, methyl orange is added, and the excess hydrochloric acid is back-titrated with $0.0989\\ \\text{M}$ $\\text{NaOH}$. The titration requires $18.70\\ \\text{mL}$ of sodium hydroxide.\n\nCalculate the mass percentages of $\\text{MgCO}_3$ and $\\text{CaCl}_2$ in the sample.\n\n*R: $3.8\\%$ $\\text{MgCO}_3$; $51.7\\%$ $\\text{CaCl}_2$*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02c-p11',
            title: 'Topic 2A · P11: Three-salt mixture (MgCO₃, CaCO₃, NaHCO₃) by HCl and EDTA',
            statement:
              'A $0.2378\\ \\text{g}$ sample containing only $\\text{MgCO}_3$, $\\text{CaCO}_3$, and $\\text{NaHCO}_3$ is dissolved and titrated with $0.200\\ \\text{M}$ $\\text{HCl}$, requiring $18.25\\ \\text{mL}$ to reach the methyl orange end point.\n\nAn identical sample is dissolved and titrated with $0.100\\ \\text{M}$ $\\text{EDTA}$ at $\\text{pH } 10$ using Eriochrome Black T (EBT) as the indicator. The titration requires $9.25\\ \\text{mL}$ of $\\text{EDTA}$.\n\nCalculate the mass percentages of $\\text{MgCO}_3$, $\\text{CaCO}_3$, and $\\text{NaHCO}_3$ in the sample.\n\n*R: $\\text{MgCO}_3 = 13.1\\%$; $\\text{CaCO}_3 = 23.3\\%$; $\\text{NaHCO}_3 = 63.6\\%$*',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2B: REDOX TITRATIONS (9 problems)
      // =========================================================================
      {
        id: 'ana-t02-redox',
        title: '2B. Volumetric Techniques — Redox Titrations (9 problems)',
        briefing: {
          whatIs:
            'Volumetrías redox basadas en la ecuación de Nernst, curvas de valoración ($E$ vs $V$), permanganometría ($\\text{KMnO}_4$ autoindicador) y yodometría ($\\text{I}_2 / \\text{S}_2\\text{O}_3^{2-}$ con almidón).',
          meaning:
            'Antes del P.E. el potencial viene fijado por el par del analito; en el P.E. se combinan ambas semirreacciones; después del P.E. manda el par del valorante.',
          usedFor:
            'Construir curvas de valoración redox, estandarizar $\\text{Na}_2\\text{S}_2\\text{O}_3$ y $\\text{KMnO}_4$, y cuantificar cloro activo, $\\text{Cu}^{2+}$, $\\text{Ca}^{2+}$, $\\text{La}^{3+}$ o minerales con $\\text{Fe}^{2+}/\\text{Mg}^{2+}$.',
          examples: [
            'Yodometría de $\\text{IO}_3^-$: $1\\ \\text{mol IO}_3^- \\to 3\\ \\text{mol I}_2 \\to 6\\ \\text{mol S}_2\\text{O}_3^{2-}$',
            'Precipitación como oxalato + $\\text{KMnO}_4$: $5\\ \\text{C}_2\\text{O}_4^{2-} \\equiv 2\\ \\text{MnO}_4^-$',
          ],
          keyReactions: [
            '$\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$',
            '$\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\to 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}$',
            '$2\\text{Cu}^{2+} + 4\\text{I}^- \\to 2\\text{CuI}(s) + \\text{I}_2$',
          ],
        },
        exercises: [
          {
            id: 'ana-t02r-p01',
            title: 'Topic 2B · P1: Potential E after equivalence point in Fe²⁺ + KMnO₄ titration',
            statement:
              'Calculate the potential $E$ during the titration of $25.00\\ \\text{mL}$ of $0.100\\ \\text{M}$ $\\text{Fe}^{2+}$ with $0.0200\\ \\text{M}$ $\\text{KMnO}_4$ in strong acid ($\\text{pH} = 0$), after adding $30.00\\ \\text{mL}$ of titrant.\n\n**Data:** $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = 0.77\\ \\text{V}$; $E^\\circ(\\text{MnO}_4^-/\\text{Mn}^{2+}) = 1.507\\ \\text{V}$.\n\n*R: $1.499\\ \\text{V}$*',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p02',
            title: 'Topic 2B · P2: Redox titration curve of Fe³⁺ with Sn²⁺',
            statement:
              'Draw the titration curve for $25.00\\ \\text{mL}$ of $0.02\\ \\text{M}$ $\\text{Fe}^{3+}$, which is reduced to $\\text{Fe}^{2+}$ by $0.010\\ \\text{M}$ $\\text{Sn}^{2+}$ (it oxidises to $\\text{Sn}^{4+}$). Assume that the $\\text{pH}$ remains equal to zero.\n\n**Data:** $E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = 0.77\\ \\text{V}$; $E^\\circ(\\text{Sn}^{4+}/\\text{Sn}^{2+}) = 0.15\\ \\text{V}$.',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p03',
            title: 'Topic 2B · P3: Standardisation of Na₂S₂O₃ against KIO₃ (iodometry)',
            statement:
              'The standardisation of sodium thiosulphate is carried out by means of a redox titration, in which the sulphur in the thiosulphate ion is oxidised to the tetrathionate ion. To perform the standardisation, $0.1210\\ \\text{g}$ of potassium iodate is dissolved in water, an excess of potassium iodide is added, and the solution is acidified with hydrochloric acid. A redox reaction takes place between the iodate and the iodide ions, liberating iodine. Then, the liberated iodine is subsequently titrated with a sodium thiosulphate solution, requiring $21.64\\ \\text{mL}$ of titrant to decolorise the blue starch-iodine complex. Calculate the molarity of the sodium thiosulphate solution.\n\n*R: $0.1568\\ \\text{M}$*',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p04',
            title: 'Topic 2B · P4: Standardisation of KMnO₄ against primary-standard Na₂C₂O₄',
            statement:
              'A potassium permanganate solution is to be standardised against primary-standard sodium oxalate. In acidic medium, permanganate (VII) is reduced to manganese (II), whereas oxalate is oxidised to carbon dioxide. Calculate the mass of sodium oxalate required to standardise $17.50\\ \\text{mL}$ of a $0.0200\\ \\text{M}$ potassium permanganate solution.\n\n*R: $0.1172\\ \\text{g}$*',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p05',
            title: 'Topic 2B · P5: CaCO₃ and Na₂CO₃ mixture via oxalate/KMnO₄ and HCl titration',
            statement:
              'A $0.750\\ \\text{g}$ portion of a sample containing calcium carbonate, sodium carbonate and inert material is dissolved. Calcium is then precipitated as calcium oxalate by reaction with sodium oxalate. After filtration, the precipitate is dissolved in acidic medium and titrated with $0.0200\\ \\text{M}$ potassium permanganate, requiring $15.00\\ \\text{mL}$ to reach the end point.\n\nIn a separate experiment, a $0.5000\\ \\text{g}$ portion of the same sample is dissolved and titrated with $0.1000\\ \\text{M}$ hydrochloric acid using methyl orange as the indicator. The titration requires $21.30\\ \\text{mL}$ of hydrochloric acid.\n\nCalculate the mass percentages of calcium carbonate and sodium carbonate in the original sample.\n\n*R: $10\\%$ $\\text{CaCO}_3$; $12\\%$ $\\text{Na}_2\\text{CO}_3$*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p06',
            title: 'Topic 2B · P6: Available chlorine in calcium hypochlorite bleach by iodometry',
            statement:
              'Available chlorine, which is responsible for the bleaching and disinfecting properties of hypochlorite-based products, is defined as the oxidising capacity of the chlorine present and is expressed as grams of available chlorine per litre ($\\text{g Cl}_2/\\text{L}$). It is commonly determined by iodometric titration.\n\nA commercial calcium hypochlorite bleaching agent is analysed as follows. A $5.00\\ \\text{g}$ sample is dissolved in water and diluted to $500.0\\ \\text{mL}$. A $25.00\\ \\text{mL}$ aliquot is transferred to an Erlenmeyer flask, acidified, and treated with an excess of potassium iodide. Then the iodine liberated is titrated with $0.1000\\ \\text{M}$ sodium thiosulfate solution, requiring $22.50\\ \\text{mL}$ to reach the starch endpoint.\n\nCalculate the mass percentage of available (active) chlorine in the solid sample.\n\n*R: $32\\%$*',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p07',
            title: 'Topic 2B · P7: Lanthanum(III) determination via oxalate precipitation and KMnO₄',
            statement:
              'A $50.00\\ \\text{mL}$ sample containing lanthanum (III) ions is treated with sodium oxalate to precipitate lanthanum oxalate. The precipitate is filtered, washed, and dissolved in acidic medium. The oxalate ions are then titrated with $0.0060\\ \\text{M}$ potassium permanganate in which oxalate is oxidised to carbon dioxide. A volume of $18.04\\ \\text{mL}$ of potassium permanganate is required to reach the end point. Calculate the molarity of lanthanum (III) in the original sample.\n\n*R: $3.61\\ \\text{mM}$*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p08',
            title: 'Topic 2B · P8: Iodometric determination of copper(II) in a salt sample',
            statement:
              'The iodometric determination of copper is based on the oxidation of iodide to iodine by copper (II) ions, which are simultaneously reduced to $\\text{Cu(I)}$. A $3.026\\ \\text{g}$ sample containing a copper (II) salt is dissolved in water and diluted to $100\\ \\text{mL}$ in a volumetric flask. A $20.0\\ \\text{mL}$ aliquot is treated with an excess of potassium iodide ($0.400\\ \\text{g}$), and the iodine liberated is titrated with $0.04668\\ \\text{M}$ sodium thiosulfate solution. A volume of $23.33\\ \\text{mL}$ of titrant is required to reach the starch end point. Calculate the mass percentage of copper in the original sample.\n\n*R: $11.43\\%$*',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t02r-p09',
            title: 'Topic 2B · P9: Mineral Fe²⁺ and Mg²⁺ by KMnO₄ and EDTA titrations',
            statement:
              'A mineral sample contains $\\text{Fe}^{2+}$ and $\\text{Mg}^{2+}$, and inert material. The contents of iron and magnesium are determined by two independent volumetric titrations.\n\nA) A $2.464\\ \\text{g}$ sample is dissolved, filtered to remove the insoluble material, and diluted to $100.0\\ \\text{mL}$ in a volumetric flask (solution A). Three $15.0\\ \\text{mL}$ aliquots of solution A are titrated with $0.0250\\ \\text{M}$ potassium permanganate, requiring $15.80$, $16.00$, and $15.90\\ \\text{mL}$, respectively.\n\nB) A second sample ($1.0062\\ \\text{g}$) is dissolved and diluted to $100.0\\ \\text{mL}$ in a volumetric flask (solution B). Three $10.0\\ \\text{mL}$ aliquots of solution B are titrated with $0.0505\\ \\text{M}$ $\\text{EDTA}$ at $\\text{pH } 10$ (ammonia/ammonium buffer) using Eriochrome Black T (EBT) as the indicator. The titration requires $18.05$, $18.20$, and $17.90\\ \\text{mL}$ of $\\text{EDTA}$, respectively.\n\nCalculate the mass percentages of iron and magnesium in the mineral.\n\n**Data:** $\\log K_f(\\text{MgY}^{2-}) = 8.79$; $\\log K_f(\\text{FeY}^{2-}) = 14.32$; $\\log K_f(\\text{Fe(OH)}^+) = 4.5$.\n\n*R: $30.0\\%$ $\\text{Fe}$; $8.9\\%$ $\\text{Mg}$*',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: MOLECULAR UV-VISIBLE SPECTROSCOPY (11 problems)
      // =========================================================================
      {
        id: 'ana-t04-uv-vis',
        title: '4. Molecular UV-Visible Spectroscopy (11 problems)',
        briefing: {
          whatIs:
            'Absorción molecular en el UV-Visible ($180\\text{–}800\\ \\text{nm}$), ley de Lambert-Beer ($A = \\varepsilon b C$), análisis multicomponente aditivo, curvas de calibración con incertidumbre $s_{x_0}$ y valoraciones espectrofotométricas.',
          meaning:
            'La absorbancia es lineal con la concentración (hasta $\\sim 0.01\\ \\text{M}$ con radiación monocromática) y aditiva entre especies absorbentes, permitiendo resolver mezclas binarias con medidas a dos longitudes de onda.',
          usedFor:
            'Determinar concentraciones de un analito o mezclas binarias ($\\text{Co/Ni}$, $\\text{Mn/Cr}$, $\\text{HIn/In}^-$), calcular el pH o $K_a$ de indicadores, reportar concentraciones con incertidumbre de calibración y localizar P.E. espectrofotométricos.',
          examples: [
            'Mezcla binaria: resolver $A(\\lambda_1) = b(\\varepsilon_{11}C_1 + \\varepsilon_{21}C_2)$ y $A(\\lambda_2) = b(\\varepsilon_{12}C_1 + \\varepsilon_{22}C_2)$',
            'Ácido débil $\\text{HX}$: $A = \\varepsilon_{\\text{HX}} b [\\text{HX}] + \\varepsilon_{\\text{X}^-} b [\\text{X}^-]$ con $A_{\\text{HCl}}$ ($100\\%$ $\\text{HX}$) y $A_{\\text{NaOH}}$ ($100\\%$ $\\text{X}^-$)',
          ],
        },
        exercises: [
          {
            id: 'ana-t04-p01',
            title: 'Topic 4 · P1: Beer–Lambert law, transmittance and molar absorptivity of FeSCN²⁺',
            statement:
              'A $1.04 \\times 10^{-4}\\ \\text{M}$ solution of $\\text{FeSCN}^{2+}$ has an absorbance of $0.726$ at $580\\ \\text{nm}$, measured using a $1.00\\ \\text{cm}$ cuvette. Calculate:\na) The percent transmittance of the solution.\nb) The molar absorptivity of the complex at this wavelength.\nc) The path length of the cuvette required for a $4.16 \\times 10^{-5}\\ \\text{M}$ solution of the same complex to have the same absorbance.\nd) The absorbance of a $3.64 \\times 10^{-5}\\ \\text{M}$ solution of the complex measured using a $1.50\\ \\text{cm}$ cuvette.\n\n*R: a) $18.8\\%$; b) $6.98 \\times 10^3\\ \\text{M}^{-1}\\text{cm}^{-1}$; c) $2.50\\ \\text{cm}$; d) $0.381$*',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p02',
            title: 'Topic 4 · P2: Concentration range for Bi(III)–thiourea complex',
            statement:
              'The molar absorptivity of a complex formed between $\\text{Bi(III)}$ and thiourea is $9.3 \\times 10^3\\ \\text{L/(cm}\\cdot\\text{mol)}$ at $470\\ \\text{nm}$. Calculate the range of concentrations of the complex that will give absorbance values between $0.15$ and $0.80$ when measured using a $1.00\\ \\text{cm}$ cuvette.\n\n*R: $1.6 \\times 10^{-5} \\text{ – } 8.6 \\times 10^{-5}\\ \\text{M}$*',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p03',
            title: 'Topic 4 · P3: Simultaneous spectrophotometric determination of Co and Ni',
            statement:
              'The simultaneous determination of cobalt and nickel can be based on the simultaneous absorbance of their respective complexes with 8-hydroxyquinolinol. The molar absorptivities of the complexes at their respective absorption maxima are given below:\n\n| Complex | $365\\ \\text{nm}$ | $700\\ \\text{nm}$ |\n|---|---|---|\n| $\\text{Co}$ | $3529$ | $428.9$ |\n| $\\text{Ni}$ | $3228$ | $10.2$ |\n\nCalculate the molar concentrations of nickel and cobalt in a solution that has absorbances of $0.598$ at $365\\ \\text{nm}$ and $0.039$ at $700\\ \\text{nm}$, measured using a $1.00\\ \\text{cm}$ cell.\n\n*R: $\\text{Ni}$ $8.8 \\times 10^{-5}\\ \\text{M}$; $\\text{Co}$ $8.9 \\times 10^{-5}\\ \\text{M}$*',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p04',
            title: 'Topic 4 · P4: Simultaneous determination of Mn and Cr in a steel sample',
            statement:
              'A $0.9934\\ \\text{g}$ steel sample is dissolved in an acidic medium, and the resulting solution is diluted to $250\\ \\text{mL}$ (solution A). A $50\\ \\text{mL}$ aliquot of solution A is treated with potassium persulfate in the presence of $\\text{Ag}^+$ ions, oxidizing $\\text{Mn}$ and $\\text{Cr}$ to permanganate and dichromate, respectively. The solution is then diluted to $100\\ \\text{mL}$ (solution B). The absorbance of solution B is $0.204$ at $440\\ \\text{nm}$ and $0.170$ at $545\\ \\text{nm}$, measured using a $1.00\\ \\text{cm}$ cell.\n\nCalculate the mass percentages of $\\text{Mn}$ and $\\text{Cr}$ in the steel sample, assuming that the only absorbing species at these wavelengths are dichromate and permanganate.\n\n**Data:**\n\n| $\\lambda\\ (\\text{nm})$ | $\\varepsilon(\\text{MnO}_4^-)$ | $\\varepsilon(\\text{Cr}_2\\text{O}_7^{2-})$ |\n|---|---|---|\n| $440$ | $95$ | $369$ |\n| $545$ | $2350$ | $11$ |\n\n*R: $2.80\\%$ $\\text{Cr}$, $0.19\\%$ $\\text{Mn}$*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p05',
            title: 'Topic 4 · P5: pH determination from overlapping spectra of indicator HIn/In⁻',
            statement:
              'The acid dissociation constant of the indicator $\\text{HIn}$ is $6.4 \\times 10^{-6}$. The absorption spectra of $\\text{HIn}$ and $\\text{In}^-$ overlap in the visible region. The molar absorptivities of both species at their respective absorption maxima are given below:\n\n| Species | $450\\ \\text{nm}$ | $620\\ \\text{nm}$ |\n|---|---|---|\n| $\\text{HIn}$ | $2204$ | $776$ |\n| $\\text{In}^-$ | $408$ | $3372$ |\n\nA solution of the indicator has absorbances of $0.416$ at $450\\ \\text{nm}$ and $0.824$ at $620\\ \\text{nm}$, measured using a $1.00\\ \\text{cm}$ cuvette. Calculate the $\\text{pH}$ of the solution.\n\n*R: $5.34$*',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p06',
            title: 'Topic 4 · P6: Fe²⁺ in antianemia syrup — calibration curve and uncertainty',
            statement:
              'To determine the concentration of $\\text{Fe}^{2+}$ in an antianemia syrup by molecular absorption spectrophotometry in the UV-visible region, $\\text{Fe}^{2+}$ is complexed with a suitable reagent to form a complex that absorbs radiation at $510\\ \\text{nm}$.\n\nSix iron standard solutions with concentrations ranging from $0.0$ to $10\\ \\text{mg/L}$ are prepared. The reagent is added to each standard at the same concentration, and the absorbance is measured at $510\\ \\text{nm}$.\n\nTo analyze the syrup sample, $1.00\\ \\text{mL}$ of syrup is diluted to $100\\ \\text{mL}$ with water. Then, $10.0\\ \\text{mL}$ of this solution is further diluted to $100\\ \\text{mL}$. Finally, $2.00\\ \\text{mL}$ of the last solution is transferred to a $25.0\\ \\text{mL}$ volumetric flask, the reagent is added at the same concentration used for standards, and the solution is diluted to the mark. The absorbance of the resulting solution, measured at $510\\ \\text{nm}$, is $0.518$.\n\nCalculate the concentration of $\\text{Fe}^{2+}$ in the original syrup and its associated uncertainty.\n\n**Data:** $b_1 = 6.98 \\times 10^{-2}$; $b_0 = 6.5 \\times 10^{-4}$; $r^2 = 1.0000$; $s_e = 3.1 \\times 10^{-3}$; $\\sum(x_i - \\bar{x})^2 = 70$; Average standards absorbance: $0.375$.\n\n*R: $92.7 \\pm 1.5\\ \\text{g/L}$*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p07',
            title: 'Topic 4 · P7: Blood glucose determination — uncertainty and clinical reference range',
            statement:
              'A UV-visible molecular absorption method is used to determine the concentration of glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$) in blood. Five glucose standard solutions with concentrations ranging from $0.0$ to $8.0\\ \\text{mM}$ are prepared, and their absorbance is measured.\n\nFour measurements are performed on a blood sample from a patient, yielding the following absorbance values: $0.390$; $0.378$; $0.375$ and $0.370$.\n\na) Calculate the glucose concentration and its uncertainty, expressed in $\\text{mg/100 mL}$.\nb) The reference glucose concentration range for a healthy adult is $0.70$ and $1.05\\ \\text{mg/mL}$. Based on the analytical result, discuss whether the measured glucose concentration falls within this reference range.\n\n**Data:** Calibration curve: $A = 6.58 \\times 10^{-2}\\,[\\text{Glucose}] + 1.12 \\times 10^{-2}$; $s_e = 1.50 \\times 10^{-2}$; $\\sum(x_i - \\bar{x})^2 = 40$; $\\bar{y}_{\\text{standards}} = 0.325$; $\\text{MW (glucose)} = 180.156\\ \\text{g/mol}$.\n\n*R: $100 \\pm 6\\ \\text{mg/100 mL}$*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p08',
            title: 'Topic 4 · P8: Nitrogen content in waste material via NH₄Cl calibration',
            statement:
              'A material is received at a waste treatment plant, and its nitrogen content needs to be determined. A pretreatment is carried out to convert all the nitrogen in the sample into ammonium chloride. Ammonium chloride then reacts with suitable reagents to form a colored compound that absorbs radiation at $625\\ \\text{nm}$.\n\nA series of ammonium chloride standard solutions is prepared. Each standard undergoes the same treatment with the indicated reagents, and the absorbance is measured at $625\\ \\text{nm}$. The results are shown in the following table:\n\n| Standard | 1 | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|---|\n| $[\\text{NH}_4\\text{Cl}]$ (ppm) | $0$ | $3$ | $6$ | $9$ | $15$ |\n| Absorbance | $0.015$ | $0.148$ | $0.308$ | $0.450$ | $0.778$ |\n\nA linear calibration is obtained, with the following statistical parameters: $b_1 = 0.051$; $b_0 = 0.0029$; $r^2 = 0.9993$; $s_e = 0.0122$; $\\sum(x_i - \\bar{x})^2 = 133.2$.\n\nA $5.4600\\ \\text{g}$ sample is weighed, treated to convert all the nitrogen into ammonium chloride, and diluted to $100\\ \\text{mL}$. Then, $1.00\\ \\text{mL}$ of this solution is transferred to a $100\\ \\text{mL}$ volumetric flask, the reagents required to form the colored compound are added, and the solution is diluted to the mark. The absorbance of the resulting solution, measured at $625\\ \\text{nm}$ is $0.420$.\n\nCalculate:\na) The percentage of nitrogen in the original material.\nb) The uncertainty associated with the nitrogen content.\n\n**Atomic masses:** $\\text{Cl} = 35.5$; $\\text{N} = 14.0$; $\\text{H} = 1.0$.\n\n*R: $0.392 \\pm 0.025\\%$*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p09',
            title: 'Topic 4 · P9: Spectrophotometric titration of sodium acetate and o-chloroaniline',
            statement:
              'A mixture consisting of $10.0\\ \\text{mL}$ of a sodium acetate solution and $10.0\\ \\text{mL}$ of an *o*-chloroaniline ($\\text{C}_6\\text{H}_4\\text{ClNH}_2$) solution is titrated in a glacial acetic acid medium with $0.1010\\ \\text{M}$ perchloric acid. The absorbance of the solution is measured at $312\\ \\text{nm}$ after each addition of titrant.\n\nSodium acetate does not absorb in the UV region, but it is a stronger base than *o*-chloroaniline. The results are shown below:\n\n| Volume of titrant (mL) | Absorbance | Volume of titrant (mL) | Absorbance |\n|---|---|---|---|\n| $0.00$ | $0.68$ | $8.25$ | $0.37$ |\n| $1.00$ | $0.68$ | $8.50$ | $0.32$ |\n| $2.00$ | $0.68$ | $8.75$ | $0.26$ |\n| $3.00$ | $0.68$ | $9.00$ | $0.20$ |\n| $4.00$ | $0.67$ | $9.25$ | $0.14$ |\n| $5.00$ | $0.66$ | $9.50$ | $0.09$ |\n| $6.00$ | $0.63$ | $10.50$ | $0.02$ |\n| $7.00$ | $0.56$ | $11.00$ | $0.02$ |\n| $8.00$ | $0.42$ | $11.50$ | $0.02$ |\n\na) Sketch the approximate spectrophotometric titration curve by plotting absorbance versus volume of titrant added.\nb) Determine the equivalence-point volumes corresponding to the titration of sodium acetate and *o*-chloroaniline.\nc) Calculate the concentrations of sodium acetate and *o*-chloroaniline in the original solutions.\n\n*R: $0.07\\ \\text{M}$ sodium acetate, $0.03\\ \\text{M}$ o-chloroaniline*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p10',
            title: 'Topic 4 · P10: Spectrophotometric titration curves of HX at three wavelengths',
            statement:
              'The molar absorptivities of the weak acid $\\text{HX}$ and its conjugate base $\\text{X}^-$ at three different wavelengths are related as follows:\n\n$$\\varepsilon_{\\text{HX},330} = \\varepsilon_{\\text{X}^-,330}; \\qquad \\varepsilon_{\\text{HX},225} \\gg \\varepsilon_{\\text{X}^-,225}; \\qquad \\varepsilon_{\\text{HX},420} \\ll \\varepsilon_{\\text{X}^-,420}$$\n\nA solution of $\\text{HX}$ is titrated with a solution of $\\text{NaOH}$. The absorbance is measured throughout the titration at $330$, $225$ and $420\\ \\text{nm}$.\n\na) For each wavelength, sketch the approximate shape of the spectrophotometric titration curve.\nb) Which wavelength would you choose to determine the equivalence point from the spectrophotometric titration curve? Justify your choice.\n\nIt can be assumed that the solution volume remains constant throughout the titration.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t04-p11',
            title: 'Topic 4 · P11: Spectrophotometric Ka of weak acid HX and equivalence-point absorbance',
            statement:
              'a) Calculate the dissociation constant of a weak acid $\\text{HX}$ from the following spectrophotometric data. All measurements were carried out at the same wavelength using a cuvette with $1.00\\ \\text{cm}$ optical path length. The concentration of $\\text{HX}$ is $4.50 \\times 10^{-3}\\ \\text{M}$ in all solutions.\n\n| Solution | Absorbance |\n|---|---|\n| $4.50 \\times 10^{-3}\\ \\text{M}$ $\\text{HX}$, $0.1\\ \\text{M}$ $\\text{HCl}$ | $0.090$ |\n| $4.50 \\times 10^{-3}\\ \\text{M}$ $\\text{HX}$, buffer at $\\text{pH } 4.70$ | $0.285$ |\n| $4.50 \\times 10^{-3}\\ \\text{M}$ $\\text{HX}$, $0.1\\ \\text{M}$ $\\text{NaOH}$ | $0.675$ |\n\nb) To determine the concentration of $\\text{HX}$ in an unknown sample, a $20.00\\ \\text{mL}$ aliquot of the sample is titrated spectrophotometrically with $12.00\\ \\text{mL}$ of $0.0100\\ \\text{M}$ $\\text{NaOH}$. Calculate the absorbance at the equivalence point?\n\n*R: a) $9.98 \\times 10^{-6}$; b) $0.562$*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 5: QUALITY PARAMETERS IN CHEMICAL MEASUREMENT (13 problems)
      // =========================================================================
      {
        id: 'ana-t05-quality',
        title: '5. Quality Parameters in Chemical Measurement (13 problems)',
        briefing: {
          whatIs:
            'Errores groseros, sistemáticos y aleatorios; detección de outliers (test $Q$ de Dixon); intervalos de confianza; contrastes de hipótesis ($t$ frente a MRC, test $F$ de varianzas y test $t$ de dos muestras); propagación de incertidumbre y validación de rectas de calibración.',
          meaning:
            'Todo resultado analítico se expresa como $\\text{Valor } 1 \\pm \\text{Valor } 2$ (estimación del valor verdadero $\\pm$ incertidumbre); antes de comparar medias con un test $t$, siempre se compara la precisión con un test $F$.',
          usedFor:
            'Decidir si rechazar un dato atípico, validar exactitud frente a un CRM o método de referencia, propagar errores en valoraciones y evaluar la linealidad/residuos e incertidumbre $U = 2 s_{x_0}$ de curvas de calibrado.',
          examples: [
            'Comparación de dos métodos: 1) Test $Q$ en cada serie; 2) Test $F$ ($s_1^2/s_2^2$); 3) Test $t$ (varianzas iguales o Welch)',
            'Calibración: revisar $R^2$, tendencia en residuos (no linealidad / heterocedasticidad) y puntos fuera del rango lineal',
          ],
        },
        exercises: [
          {
            id: 'ana-t05-p01',
            title: 'Topic 5 · P1: Outlier rejection (Q-test) for iron replicates',
            statement:
              'The iron concentration in a sample was determined by UV-visible absorption spectrophotometry. The results obtained from five replicate measurements were $10.02$, $10.23$, $10.20$, $10.15$, and $10.18\\ \\text{mg/L}$. Is it necessary to reject any of the results at a $95\\%$ confidence level?\n\n*R: No*',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p02',
            title: 'Topic 5 · P2: 95% confidence interval and required sample size for blood lead',
            statement:
              'The lead concentration in the blood of $50$ individuals was determined. The mean concentration was $10.12\\ \\text{ng mL}^{-1}$, with a standard deviation of $0.64\\ \\text{ng mL}^{-1}$.\n\na) Calculate the $95\\%$ confidence interval for the mean lead concentration.\nb) What sample size would be required to obtain a confidence interval with a total width of $0.2\\ \\text{ng mL}^{-1}$ (that is $\\pm 0.1\\ \\text{ng mL}^{-1}$)? Consider standard deviation constant.\n\n*R: a) $10.12 \\pm 0.18\\ \\text{ng mL}^{-1}$; b) $164$ ($t = 2.00$)*',
            timeLimitMinutes: 8,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p03',
            title: 'Topic 5 · P3: Accuracy evaluation of rapid sulphur method in kerosene',
            statement:
              'A rapid method for determining sulphur in kerosene was evaluated using a sample with known sulphur content of $0.123\\%$. The results obtained with the new method were $0.112$, $0.118$, $0.115$, and $0.119\\%$. Can the new method be considered suitable for sulphur determination? Justify your answer statistically.\n\n*R: Yes at $98\\%$ confidence level*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p04',
            title: 'Topic 5 · P4: Q-test and CRM accuracy t-test',
            statement:
              'To assess the accuracy of an analytical method developed in our laboratory, a certified reference material (CRM) with a certified concentration of $0.50\\ \\mu\\text{g/mL}$ was analysed. The results obtained from five replicate analysis were: $0.48$, $0.45$, $0.49$, $0.52$, and $0.50\\ \\mu\\text{g/mL}$.\n\na) Is it necessary to reject any result at the $95\\%$ confidence level?\nb) Is there a statistically significant difference between the mean concentration obtained with our method and the certified reference value at a significance level of $0.05$?\n\n*R: a) No, b) No*',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p05',
            title: 'Topic 5 · P5: F-test and t-test comparing bromide in tomato vs cucumber',
            statement:
              'A laboratory wants to compare the bromide concentrations in two vegetables. Equal amounts of potassium bromide were added to each vegetable sample. The following results were obtained for the bromide concentrations in the samples:\n\n- **Tomato:** $777, 790, 759, 790, 770, 758, 764\\ \\mu\\text{g/g}$\n- **Cucumber:** $782, 773, 778, 765, 789, 797, 782\\ \\mu\\text{g/g}$\n\na) Test whether the variances of the results obtained for the two vegetables differ significantly.\nb) Test whether the mean bromide concentrations obtained for the two vegetables differ significantly.\n\n*R: a) No at $95\\%$, b) No at $95\\%$*',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p06',
            title: 'Topic 5 · P6: Comparing two alternative phosphate methods against a reference method',
            statement:
              'A reference method and two alternative methods (A and B) are available for determining phosphate concentrations in water. Method A is faster, whereas method B is less expensive than the reference method. The same water sample was analysed using all three methods, yielding the following results (in $\\text{ppm}$):\n\n- **Reference method:** $20.945, 21.075, 21.618, 21.482, 21.244$ and $21.506$\n- **Method A:** $18.6, 19.4, 22.5, 24.0, 21.5, 23.9$ and $21.0$\n- **Method B:** $18.53, 17.50, 18.15, 18.00$ and $17.95$\n\na) Could either alternative method replaces the reference method? Justify the answer statistically.\nb) How would you report the analytical result obtained with each method?\n\n*R: a) only method A; b) $21.3 \\pm 0.3$; $21.6 \\pm 1.9$; $18.0 \\pm 0.5\\ \\text{ppm}$ phosphate*',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p07',
            title: 'Topic 5 · P7: Tin recovery after 30 min vs 75 min boiling (F-test and Welch t-test)',
            statement:
              'The following results were obtained for the tin concentrations measured in edible samples after boiling in an open container for different lengths of time. The samples were extracted and analysed to determine the amount of tin recovered.\n\n| Boiling time (min) | Tin concentration (mg/kg) |\n|---|---|\n| $30$ | $57, 57, 55, 56, 56, 55, 56, 55$ |\n| $75$ | $51, 60, 48, 32, 46, 58, 56, 51$ |\n\nDetermine whether:\na) the dispersion of the results is significantly greater after the longer boiling time.\nb) the mean tin concentrations differ significantly between the two boiling times.\n\n*R: a) Yes, b) No*',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p08',
            title: 'Topic 5 · P8: Forensic comparison of titanium in hit-and-run paint traces',
            statement:
              'Paint traces found on the clothing of a hit-and-run victim are compared with paint from the car suspected of being involved in the accident. The following titanium contents were determined:\n\n- **Paint on the clothing ($\\%\\ \\text{Ti}$):** $4.0, 4.6, 4.3, 4.7$\n- **Paint from the car ($\\%\\ \\text{Ti}$):** $4.5, 5.3, 5.5, 5.0, 4.9$\n\nBased on the titanium concentrations, can it be concluded that the two paint samples differ significantly in composition? Justify your answer statistically.\n\n*R: Yes ($95\\%$)*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p09',
            title: 'Topic 5 · P9: Two-sample t-test on alcohol content of two wine barrels',
            statement:
              'Two wine barrels were analysed to determine whether they may originate from different sources, based on their alcohol content. For the first wine, six replicate determinations gave a mean alcohol content of $12.61\\%$ and a standard deviation of $0.07\\%$. For the second wine, five replicate determinations gave a mean alcohol content of $12.53\\%$ and a standard deviation of $0.08\\%$.\n\nDetermine whether the mean alcohol contents of the two wines differ significantly.\n\n*R: They do not differ ($95\\%$)*',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p10',
            title: 'Topic 5 · P10: Acidity of vinegar and full uncertainty estimation',
            statement:
              'The acidity of vinegar is to be determined by titration with $\\text{NaOH}$. First, the $\\text{NaOH}$ solution is standardised using potassium hydrogen phthalate (KHP) as a primary standard and phenolphthalein as the indicator.\n\nThree portions of KHP were weighed, yielding masses of $0.4901$, $0.5106$, and $0.5183\\ \\text{g}$. The corresponding volumes of $\\text{NaOH}$ required for titration were $12.15$, $12.50$, and $12.80\\ \\text{mL}$, respectively.\n\nAfter standardising the $\\text{NaOH}$ solution, three $5.00\\ \\text{mL}$ aliquots of vinegar were measured using a class A pipette and transferred to separate Erlenmeyer flasks. Water was added, and each aliquot was titrated using phenolphthalein as the indicator. The volumes of standardised $\\text{NaOH}$ required were $20.85$, $21.00$, and $20.70\\ \\text{mL}$.\n\nCalculate the acidity of the vinegar, expressed as $\\%\\ \\text{(w/v)}$ acetic acid, and estimate the uncertainty.\n\n*R: $4.97 \\pm 0.06\\%$ acetic acid*',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p11',
            title: 'Topic 5 · P11: Least-squares calibration, residuals and potassium in mineral water',
            statement:
              'Potassium in mineral water was determined by flame photometry. The calibration data are given below.\n\n| $[\\text{K}^+]$ (mg/100 mL) | Instrumental response |\n|---|---|\n| $0.0$ | $0.0$ |\n| $1.10$ | $14.2$ |\n| $1.95$ | $28.0$ |\n| $2.90$ | $37.0$ |\n| $3.85$ | $48.4$ |\n| $4.60$ | $62.7$ |\n| $4.95$ | $69.4$ |\n\nCalculate and interpret the following:\na) The slope and intercept of the calibration line obtained by least-squares regression.\nb) The residuals for each calibration point.\nc) The standard error of the regression.\nd) The potassium concentration, expressed in $\\text{mg/100 mL}$, and its uncertainty, given that the mean instrumental response from the three replicate measurements of the sample is $46.1$.\n\n*R: $3.4 \\pm 0.3\\ \\text{mg/100 mL}$ potassium*',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p12',
            title: 'Topic 5 · P12: Spectrophotometric Mn in steel — regression and single-measurement uncertainty',
            statement:
              'Manganese in a steel sample was determined spectrophotometrically by measuring the absorbance of the $\\text{MnO}_4^-$ formed during oxidation. The following calibration data were obtained:\n\n| $\\text{Mn}$ mass (mg) | Absorbance |\n|---|---|\n| $1.0$ | $0.060$ |\n| $2.0$ | $0.140$ |\n| $3.3$ | $0.217$ |\n| $5.3$ | $0.331$ |\n| $6.8$ | $0.430$ |\n| $8.6$ | $0.542$ |\n\nCalculate:\na) the slope and intercept of the calibration line obtained by least-squares regression.\nb) the mass percentage of $\\text{Mn}$ in a $0.9620\\ \\text{g}$ steel sample that gives an instrumental response of $0.438$ when analysed using the same procedure.\nc) the uncertainty of the result, assuming that only one measurement of the sample has been performed.\n\n*R: $0.7 \\pm 0.3\\%$ manganese*',
            timeLimitMinutes: 14,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ana-t05-p13',
            title: 'Topic 5 · P13: Calibration curve diagnostics, revision and Ni in an alloy',
            statement:
              '$\\text{Ni}^{2+}$ forms a red-brown complex with dimethylglyoxime. Nickel in an alloy is determined colorimetrically by measuring the absorbance of this complex. Calibration standards were prepared, and the following results were obtained (initial linear fit over all points: $y = 0.0424x + 0.0518$, $R^2 = 0.9642$):\n\n| $[\\text{Ni}^{2+}]$ (ppm) | Absorbance |\n|---|---|\n| $0$ | $0.000$ |\n| $2$ | $0.100$ |\n| $4$ | $0.230$ |\n| $6$ | $0.340$ |\n| $10$ | $0.567$ |\n| $15$ | $0.723$ |\n| $20$ | $0.820$ |\n\na) Evaluate the calibration curve. Identify any potential problems and propose changes to improve the calibration.\nb) Calculate the revised calibration line, taking into account your proposed changes.\nc) A $0.4937\\ \\text{g}$ alloy sample was digested in acid and diluted to $250\\ \\text{mL}$. Three $10.00\\ \\text{mL}$ aliquots were taken, treated with $\\text{Br}_2$ and dimethylglyoxime, and diluted to a final volume of $25.00\\ \\text{mL}$. The absorbances obtained were $0.315$, $0.320$, and $0.299$.\n\nCalculate the mass percentage of $\\text{Ni}$ in the alloy and estimate the uncertainty.\n\n*R: $0.699 \\pm 0.024\\%$ nickel*',
            timeLimitMinutes: 16,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },
    ],
  };
}
