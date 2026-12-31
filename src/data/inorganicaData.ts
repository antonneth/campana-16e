import { SubjectConfig } from '../types/campaign';

/**
 * Inorganic Chemistry I (URV)
 * Topics and Problem Sheets strictly from Oxygen (Topic 7 / Sheet 7) to the end (Topic 13 / Sheet 10).
 * Statements only — dynamic step-by-step resolution via Gemini API.
 */
export function buildInorganicaSubject(): SubjectConfig {
  return {
    subjectId: 'inorganica',
    subjectName: 'Química Inorgánica I',
    shortCode: 'INO',
    priorityLabel: 'ALTA',
    studyMode: 'mixed_structured',
    generalInfo:
      'Presentaciones y hojas de problemas en Moodle (Topics 7–13: Química descriptiva de los elementos desde Oxígeno hasta Grupos 1 y 2).\nBibliografía: **Housecroft & Sharpe / Shriver & Atkins**.\nExamen: **18 ene (15:00)** (1ª Conv).',
    doctrineNote: 'Química descriptiva, reactividad y redox (desde Oxígeno hasta Grupos 1 y 2).',
    calendarRuleNote: 'Regular hasta el 13 ene y refuerzo del 14 al 17 ene.',
    weight: 20,
    firstExamDate: '2027-01-18',
    requiresMandatoryBriefing: false,
    accentHex: '#DC2626',
    formulaSheet: [
      'Born-Landé: $U_0 = -\\dfrac{N_A M z^+ z^- e^2}{4\\pi\\varepsilon_0 r_0}\\left(1 - \\dfrac{1}{n}\\right)$',
      'Orden de enlace OM: $\\text{BO} = \\dfrac{n_b - n_{a}}{2} \\qquad \\Delta G^\\circ = -n F E^\\circ$',
      'Potencial equivalente de Latimer: $E^\\circ_{1\\to 3} = \\dfrac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_1 + n_2}$',
    ],
    bookChapters: [],
    topics: [
      // =========================================================================
      // TOPIC 7: OXYGEN (Sheet 7)
      // =========================================================================
      {
        id: 'ino-t07-oxygen',
        title: '7. Oxygen (Sheet 7)',
        briefing: {
          whatIs:
            'Especies dioxígeno ($\\text{O}_2^+, \\text{O}_2, \\text{O}_3, \\text{O}_2^-, \\text{O}_2^{2-}$), clasificación ácido-base y estructural de óxidos, agua y peróxido de hidrógeno ($\\text{H}_2\\text{O}_2$).',
          meaning:
            'El orden de enlace OM explica distancias $\\text{O–O}$ y paramagnetismo; la relación carga/radio ($q/r$) determina covalencia, puntos de fusión y acidez de los óxidos.',
          usedFor:
            'Justificar propiedades de especies de oxígeno, ordenar acidez y puntos de fusión de óxidos y ajustar reacciones redox de $\\text{H}_2\\text{O}_2$.',
          examples: [
            'Orden de enlace: $\\text{O}_2^+(2.5) > \\text{O}_2(2.0) > \\text{O}_3(1.5) = \\text{O}_2^-(1.5) > \\text{O}_2^{2-}(1.0)$',
          ],
        },
        exercises: [
          {
            id: 'ino-s07-p01',
            title: 'Sheet 7 · P1: Fundamental properties and ionization of oxygen',
            statement:
              'Reason the following statements about oxygen:\na) It is a gas and not a solid under normal conditions of pressure and temperature.\nb) It forms divalent and not monovalent anions.\nc) It is more difficult to ionize the atomic element ($\\text{O}$) than the diatomic molecule ($\\text{O}_2$).',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s07-p02',
            title: 'Sheet 7 · P2: Paramagnetism and O–O internuclear distances in oxygen species',
            statement:
              'Given the following $\\text{O–O}$ internuclear distances:\n\n| Species | $\\text{O}_2^+$ | $\\text{O}_2$ | $\\text{O}_3$ | $\\text{O}_2^-$ | $\\text{O}_3^-$ | $\\text{O}_2^{2-}$ |\n|---|---|---|---|---|---|---|\n| $d(\\text{O–O})$ (Å) | $1.123$ | $1.207$ | $1.278$ | $1.300$ | $1.340$ | $1.490$ |\n\na) Which of these species are paramagnetic?\nb) Explain the order of internuclear distances throughout the series.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s07-p03',
            title: 'Sheet 7 · P3: Classification of oxides in growing order of acidity',
            statement:
              'Classify the following oxides in growing order of acidity:\n\n$$\\text{N}_2\\text{O}_5, \\quad \\text{BaO}, \\quad \\text{FeO}, \\quad \\text{P}_2\\text{O}_3, \\quad \\text{Cl}_2\\text{O}_7, \\quad \\text{P}_4\\text{O}_{10}$$',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s07-p04',
            title: 'Sheet 7 · P4: Variation of melting points across oxide series',
            statement:
              'Justify the variation of the melting points ($^\\circ\\text{C}$) of the following groups of oxides:\n\n**a)** $\\text{MgO}$ ($2800\\ ^\\circ\\text{C}$), $\\text{CaO}$ ($2580\\ ^\\circ\\text{C}$), $\\text{SrO}$ ($2430\\ ^\\circ\\text{C}$), $\\text{BaO}$ ($1923\\ ^\\circ\\text{C}$)\n**b)** $\\text{V}_2\\text{O}_5$ ($690\\ ^\\circ\\text{C}$), $\\text{Nb}_2\\text{O}_5$ ($1500\\ ^\\circ\\text{C}$), $\\text{Ta}_2\\text{O}_5$ ($1800\\ ^\\circ\\text{C}$)\n**c)** $\\text{Cr}_2\\text{O}_3$ ($2400\\ ^\\circ\\text{C}$), $\\text{CrO}_3$ ($197\\ ^\\circ\\text{C}$)',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s07-p05',
            title: 'Sheet 7 · P5: Redox reactions of H₂O₂ with NO₂⁻ and MnO₄⁻ in acidic medium',
            statement:
              'Write, balance, and give the global standard potentials of all possible redox reactions of $\\text{H}_2\\text{O}_2$ with $\\text{NO}_2^-$ and $\\text{MnO}_4^-$ in acidic medium. Indicate which ones are thermodynamically most favourable.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 8: S, Se, Te & Po (Sheet 8)
      // =========================================================================
      {
        id: 'ino-t08-chalcogens',
        title: '8. S, Se, Te & Po (Sheet 8)',
        briefing: {
          whatIs:
            'Alotropía (anillos $\\text{S}_8$ frente a cadenas helicoidales $\\text{Se}_n, \\text{Te}_n$), hidruros $\\text{H}_2\\text{E}$, haluros $\\text{EX}_4/\\text{EX}_6$, oxohaluros, óxidos y oxoácidos del Grupo 16.',
          meaning:
            'La disponibilidad de orbitales $d$ y el radio atómico controlan la hidrólisis cinética ($\\text{SF}_6$ inerte vs $\\text{SF}_4, \\text{TeF}_6$) y el carácter redox de $\\text{SO}_2, \\text{SO}_3^{2-}, \\text{S}_2\\text{O}_3^{2-}$.',
          usedFor:
            'Justificar ángulos de enlace en calcogenuros de hidrógeno, reactividad frente a hidrólisis, acidez de dióxidos/trióxidos y reacciones del grupo del azufre.',
          examples: [
            '$\\text{SF}_4 + 2\\,\\text{H}_2\\text{O} \\to \\text{SO}_2 + 4\\,\\text{HF} \\qquad \\text{TeF}_6 + 6\\,\\text{H}_2\\text{O} \\to \\text{Te(OH)}_6 + 6\\,\\text{HF}$',
          ],
        },
        exercises: [
          {
            id: 'ino-s08-p01',
            title: 'Sheet 8 · P1: Bond angles of H₂E, hydrolysis of SF₆/SF₄/TeF₆, and even oxidation states',
            statement:
              'Justify the following statements:\na) The variation of the bond angles between atoms of the following compounds is: $\\text{H}_2\\text{O} > \\text{H}_2\\text{S} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{Te}$.\nb) The $\\text{SF}_6$ compound does not hydrolyze while $\\text{SF}_4$ and $\\text{TeF}_6$ react with water. Give the reaction products.\nc) Oxidation states that predominate in the sulfur group are even.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s08-p02',
            title: 'Sheet 8 · P2: Redox behaviour of SO₂ in aqueous solution',
            statement:
              'Discuss the redox behaviour of $\\text{SO}_2$ in aqueous solution (comparing acidic and basic media). Give representative examples.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s08-p03',
            title: 'Sheet 8 · P3: Acidity order of SO₂, SO₃, SeO₂ and TeO₂',
            statement:
              'Classify the following oxides in order of acidity:\n\n$$\\text{SO}_2, \\quad \\text{SO}_3, \\quad \\text{SeO}_2, \\quad \\text{TeO}_2$$',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s08-p04',
            title: 'Sheet 8 · P4: Reactions of sulfur compounds (SOCl₂, SO₃²⁻, S₂O₃²⁻, SO₄²⁻)',
            statement:
              'Complete and balance the following reactions:\na) $\\text{SOCl}_2 + \\text{H}_2\\text{O} \\rightarrow$\nb) $\\text{SO}_3^{2-} + \\text{Fe}^{3+} \\rightarrow$\nc) $\\text{Na}_2\\text{SO}_3 + \\text{HCl} \\rightarrow$\nd) $\\text{Pb(NO}_3)_2 + \\text{Na}_2\\text{SO}_4 \\rightarrow$\ne) $\\text{S}_2\\text{O}_3^{2-} + \\text{I}_2 \\rightarrow$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPICS 9 & 10: NITROGEN & P, As, Sb, Bi (Sheet 9)
      // =========================================================================
      {
        id: 'ino-t09-10-pnictogens',
        title: '9 & 10. Nitrogen and P, As, Sb & Bi (Sheet 9)',
        briefing: {
          whatIs:
            'Química del Grupo 15: diagramas de Latimer/Frost del nitrógeno, alótropos del fósforo ($\\text{P}_4$, rojo, negro), haluros, óxidos y oxoácidos ($\\text{H}_3\\text{PO}_4, \\text{H}_3\\text{PO}_3, \\text{H}_3\\text{PO}_2$).',
          meaning:
            'En los oxoácidos de fósforo los enlaces $\\text{P–H}$ directos no son ionizables (fijan la basicidad real y el poder reductor), mientras que al bajar en el grupo se estabiliza el estado $+3$ (efecto del par inerte en $\\text{Bi(V)}$).',
          usedFor:
            'Evaluar desproporciones en diagramas de Latimer, comparar basicidad de Lewis ($\\text{NF}_3$ vs $\\text{NCl}_3$), acidez de oxoácidos de P y reactividad del Grupo 15.',
          examples: [
            '$\\text{H}_3\\text{PO}_4$ (triprótico, $0\\text{ P–H}$), $\\text{H}_3\\text{PO}_3$ (diprótico, $1\\text{ P–H}$), $\\text{H}_3\\text{PO}_2$ (monoprótico, $2\\text{ P–H}$)',
          ],
        },
        exercises: [
          {
            id: 'ino-s09-p01',
            title: 'Sheet 9 · P1: Latimer diagram of nitrogen species in acidic solution',
            statement:
              'The diagram below gives the standard reduction potentials ($\\text{V}$) of nitrogen compounds in acidic solution:\n\n$$\\text{NO}_3^- \\xrightarrow{0.810} \\text{NO}_2 \\xrightarrow{1.07} \\text{HNO}_2 \\xrightarrow{0.99} \\text{NO} \\xrightarrow{1.59} \\text{N}_2\\text{O} \\xrightarrow{1.77} \\text{N}_2 \\xrightarrow{-1.87} \\text{NH}_3\\text{OH}^+ \\xrightarrow{1.46} \\text{N}_2\\text{H}_5^+ \\xrightarrow{1.24} \\text{NH}_4^+$$\n\na) Prove that hydroxylammonium cations ($\\text{NH}_3\\text{OH}^+$) in acid solution show a strong tendency to disproportionate into hydrazinium ($\\text{N}_2\\text{H}_5^+$) and dinitrogen ($\\text{N}_2$).\nb) Which other species in the table are unstable with respect to disproportionation into their neighbours? Write the balanced equations and calculate the potential for these disproportionation reactions.\nc) Given $E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = 1.36\\ \\text{V}$, predict whether chlorine can oxidize: (i) $\\text{NO}_2$ to $\\text{NO}_3^-$; (ii) $\\text{N}_2$ to $\\text{N}_2\\text{O}$.\nd) Calculate the standard potential of the reaction:\n\n$$2\\,\\text{NH}_3\\text{OH}^+ \\rightarrow \\text{N}_2 + \\text{H}_2 + 2\\,\\text{H}_2\\text{O} + 2\\,\\text{H}^+$$\n\nDoes this reaction take place spontaneously in the indicated direction?',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s09-p02',
            title: 'Sheet 9 · P2: Reactivity, Lewis basicity and periodic trends in Group 15',
            statement:
              'Explain the following facts:\na) Phosphorus forms $\\text{PCl}_5$ whereas nitrogen does not form $\\text{NCl}_5$.\nb) $\\text{NF}_3$ has less tendency to react with Lewis acids than $\\text{NCl}_3$.\nc) Bismuth(V) compounds and bismuth(V) oxide are very strong oxidizing agents.\nd) Decrease in the acidic character of $\\text{M}_2\\text{O}_3$ oxides ($\\text{M} = \\text{P, As, Sb, Bi}$) when going down the group.\ne) Nitric acid ($\\text{HNO}_3$) is stored in dark bottles.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s09-p03',
            title: 'Sheet 9 · P3: Structural and chemical comparison of Group 15 pairs',
            statement:
              'Compare the structure, bonding, physical state, and chemical reactivity of the following pairs of substances:\na) $\\text{As}$ and $\\text{Bi}$\nb) $\\text{PCl}_5$ and $\\text{PCl}_3$\nc) $\\text{Sb}_2\\text{O}_3$ and $\\text{Sb}_2\\text{O}_5$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s09-p04',
            title: 'Sheet 9 · P4: Structure and acidity of phosphoric, phosphorous and hypophosphorous acids',
            statement:
              'Compare the molecular structure, proticity (number of ionizable protons), and relative acid strength ($\\text{p}K_{a1}$) of the following phosphorus oxoacids: phosphoric acid ($\\text{H}_3\\text{PO}_4$), phosphorous acid ($\\text{H}_3\\text{PO}_3$), and hypophosphorous acid ($\\text{H}_3\\text{PO}_2$).',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s09-p05',
            title: 'Sheet 9 · P5: Reactions of nitrogen and phosphorus compounds',
            statement:
              'Complete, balance, and explain the following reactions:\na) $\\text{NH}_4\\text{NO}_3 + \\Delta \\rightarrow$\nb) $\\text{PCl}_5 + \\text{AsF}_3 \\rightarrow$\nc) $\\text{NH}_3(g) + \\Delta \\rightarrow$\nd) $\\text{NH}_3(g) + \\text{O}_2 \\rightarrow$ (with and without catalyst)\ne) $\\text{H}_3\\text{PO}_3 + \\text{CuCl} \\rightarrow$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPICS 11, 12 & 13: GROUP 14, GROUP 13 & GROUPS 1–2 (Sheet 10)
      // =========================================================================
      {
        id: 'ino-t11-12-13-main-groups',
        title: '11, 12 & 13. Groups 14 (C–Pb), 13 (B–Tl) & Groups 1–2 (Sheet 10)',
        briefing: {
          whatIs:
            'Grupo 14 ($\\text{C, Si, Ge, Sn, Pb}$), Grupo 13 ($\\text{B, Al, Ga, In, Tl}$: boranos y enlaces $3c\\text{–}2e$) y metales alcalinos/alcalinotérreos (Grupos 1 y 2).',
          meaning:
            'Contraste entre redes covalentes 3D ($\\text{SiO}_2$) y metales, hidrólisis rápida de $\\text{SiCl}_4/\\text{SiF}_4$ frente a inercia de $\\text{CCl}_4/\\text{CF}_4$, efecto del par inerte ($\\text{Pb(II)}, \\text{Tl(I)}$) y poder reductor de s-block.',
          usedFor:
            'Comparar pares del Grupo 14, justificar estabilidad de dihaluros $\\text{MX}_2$, separar mezclas gaseosas por hidrólisis selectiva y completar reacciones de los Grupos 14, 13 y 1–2.',
          examples: [
            '$\\text{SiX}_4 + 2\\,\\text{H}_2\\text{O} \\to \\text{SiO}_2 + 4\\,\\text{HX}$ (mientras $\\text{CX}_4$ no hidroliza)',
          ],
        },
        exercises: [
          {
            id: 'ino-s10-p01',
            title: 'Sheet 10 · P1: Comparison of Group 14 pairs (Si/Sn, SiO₂/GeO₂, SiCl₄/CCl₄)',
            statement:
              'Compare the structure, bonding, physical properties, and reactivity of the following pairs of substances:\na) $\\text{Si}$ and $\\text{Sn}$\nb) $\\text{SiO}_2$ and $\\text{GeO}_2$\nc) $\\text{SiCl}_4$ and $\\text{CCl}_4$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s10-p02',
            title: 'Sheet 10 · P2: Stability of Group 14 dichlorides (inert pair effect)',
            statement:
              '$\\text{CCl}_2$ is only known as an unstable reactive intermediate.\na) What other elements of the carbon group (Group 14) form stable dichlorides ($\\text{MX}_2$), and why?\nb) How does the stability of the $+2$ oxidation state vary with increasing atomic number down the group?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s10-p03',
            title: 'Sheet 10 · P3: Separation of CF₄(g) from SiF₄(g)',
            statement:
              'The $\\text{CF}_4$ formation reaction is:\n\n$$\\text{SiC} + \\text{fluorinating agent} \\rightarrow \\text{CF}_4(g) + \\text{SiF}_4(g)$$\n\nHow can $\\text{CF}_4(g)$ be chemically separated from the other reaction product $\\text{SiF}_4(g)$? Write the corresponding chemical reaction(s).',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'ino-s10-p04',
            title: 'Sheet 10 · P4: Complete and explain reactions across Groups 14, 13, 15, 17 and Groups 1–2',
            statement:
              'Complete, balance, and explain the following reactions:\na) $\\text{P}_2\\text{O}_5 + \\text{C} \\rightarrow$\nb) $\\text{SiO}_2 + \\text{NaOH} \\rightarrow$\nc) $\\text{PbCO}_3 + \\Delta \\rightarrow$\nd) $\\text{HNO}_3 + \\text{Bi} \\rightarrow$\ne) $\\text{PbO}_2 + \\text{HCl} \\rightarrow$\nf) $\\text{B}_2\\text{H}_6 + \\text{O}_2 \\rightarrow$\ng) $\\text{SiO}_2 + \\text{Al} \\rightarrow$\nh) $\\text{Na} + \\text{H}_2\\text{O} \\rightarrow$\ni) $\\text{CaH}_2 + \\text{H}_2\\text{O} \\rightarrow$\nj) $\\text{Cl}_2 + \\text{NaOH} \\rightarrow$ (cold vs hot)',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },
    ],
  };
}
