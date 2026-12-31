import { SubjectConfig } from '../types/campaign';

/**
 * Organic Chemistry I (URV — Dr. Will C. Hartley & IR Spectroscopy Problem Set 7 DEF)
 * Covers Problem Sets 6 (Alkyl Halides), 7 (Aromatics), 7 DEF (IR Spectroscopy),
 * 8 (Alcohols & Phenols), and 9 (Ethers, Epoxides, Thiols & Sulfides).
 * Statements only — dynamic step-by-step resolution via Gemini API.
 */
export function buildOrganicaSubject(): SubjectConfig {
  return {
    subjectId: 'organica',
    subjectName: 'Química Orgánica I',
    shortCode: 'ORG',
    priorityLabel: 'MUY ALTA',
    studyMode: 'problems_reactions',
    generalInfo:
      'Boletines de problemas de Química Orgánica I (URV): **Problem Set 6 (Alkyl Halides)**, **Problem Set 7 (Aromatic Chemistry)**, **Problem Set 7 DEF (IR Spectroscopy)**, **Problem Set 8 (Alcohols & Phenols)** y **Problem Set 9 (Ethers, Thiols & Sulfides)**.\nBibliografía recomendada: **McMurry / Clayden / Wade / Klein**.\nExámenes: **13 ene (15:00)** (1ª Conv) · **01 feb (15:00)** (2ª Conv — Reserva).',
    doctrineNote: 'Mecanismos, estereoquímica, espectroscopía IR y reactividad orgánica.',
    calendarRuleNote: 'Intensa hasta el 13 ene; después en reserva.',
    weight: 26,
    firstExamDate: '2027-01-13',
    secondExamDate: '2027-02-01',
    isReserveAfterFirst: true,
    requiresMandatoryBriefing: false,
    accentHex: '#16A34A',
    formulaSheet: [
      '$S_N2$: sustrato $1^\\circ$/metilo + $\\text{Nu}^-$ fuerte + disolvente aprótico polar (DMSO, DMF, acetona) $\\to$ **inversión de configuración** ($v = k[\\text{RX}][\\text{Nu}]$).',
      '$S_N1$ / $E1$: sustrato $3^\\circ$/alílico/bencílico + $\\text{Nu}$/base débil + disolvente prótico polar $\\to$ carbocatión (racemización + posibles transposiciones 1,2).',
      '$E2$: base fuerte ($\\text{NaOEt}$ da Zaitsev; $t\\text{-BuOK}$ da Hofmann) + geometría **anti-periplanar** ($180^\\circ$, *trans*-diaxial en ciclohexanos).',
      'EAS: activantes ($-\\text{OH}, -\\text{OR}, -\\text{NHCOR}, -\\text{R}$) dirigen *o/p*; halógenos ($-\\text{X}$) desactivan pero dirigen *o/p*; desactivantes fuertes ($-\\text{NO}_2, -\\text{CN}, -\\text{COR}$) dirigen *meta*.',
      'IR clave: $\\text{O–H}$ alcohol $3400\\text{–}3200\\;\\text{cm}^{-1}$ (ancha); $\\text{O–H}$ ácido $3300\\text{–}2500\\;\\text{cm}^{-1}$; $\\equiv\\text{C–H}$ $3300\\;\\text{cm}^{-1}$; $\\text{C}\\equiv\\text{C}/\\text{C}\\equiv\\text{N}$ $2260\\text{–}2100\\;\\text{cm}^{-1}$; $\\text{C=O}$ $1750\\text{–}1680\\;\\text{cm}^{-1}$.',
      'Epóxidos: apertura con $\\text{Nu}^-$/base ataca al carbono **menos sustituido** ($S_N2$, inversión); en medio ácido ($\\text{H}^+$) ataca al **más sustituido** (carácter $S_N1$, inversión).',
    ],
    formulaSections: [
      {
        id: 'org-fs-halides',
        title: 'PS6 · Alkyl Halides (SN1 / SN2 / E1 / E2 & Organometallics)',
        formulas: [
          'Halogenación radicalaria: $\\text{Cl}_2/h\\nu$ (poco selectiva, $1^\\circ:2^\\circ:3^\\circ \\approx 1:3.5:5$) vs $\\text{Br}_2/h\\nu$ (muy selectiva a $3^\\circ$/alílico/bencílico).',
          'Alcohol $\\to$ haluro: $\\text{PBr}_3$/éter o $\\text{SOCl}_2$/piridina ($1^\\circ/2^\\circ$, inversión $S_N2$); $\\text{HBr}$ ($3^\\circ$, $S_N1$); $\\text{TsCl}$/piridina (retiene configuración).',
          'Organometálicos: $\\text{R–Br} + \\text{Mg/éter} \\to \\text{RMgBr}$ (incompatible con $-\\text{OH}, -\\text{NH}, -\\text{CO}_2\\text{H}$); Gilman $\\text{R}_2\\text{CuLi} + \\text{R\'–Br} \\to \\text{R–R\'}$.',
          'Competencia $S_N2/E2$: $1^\\circ + \\text{Nu}$ fuerte $\\to S_N2$; $1^\\circ + t\\text{-BuOK} \\to E2$; $3^\\circ +$ base fuerte $\\to E2$ exclusivo.',
        ],
      },
      {
        id: 'org-fs-aromatics',
        title: 'PS7 · Aromatic Chemistry (EAS & Side-Chain Reactions)',
        formulas: [
          'EAS sobre benceno: $\\text{Br}_2/\\text{FeBr}_3$ ($\\text{Br}^+$), $\\text{HNO}_3/\\text{H}_2\\text{SO}_4$ ($\\text{NO}_2^+$), $\\text{SO}_3/\\text{H}_2\\text{SO}_4$ (reversible con $\\text{H}_2\\text{O}/\\text{H}^+/\\Delta$), $\\text{RCOCl}/\\text{AlCl}_3$ (acilación sin polialquilación ni transposición).',
          'Limitaciones Friedel–Crafts: falla con anillos muy desactivados ($-\\text{NO}_2, -\\text{CN}, -\\text{COR}$) y con haluros vinílicos/arílicos.',
          'Cadena lateral: $\\text{KMnO}_4/\\text{H}_2\\text{O}/\\Delta$ oxida alquilos con $\\text{H}$ bencílico a $-\\text{CO}_2\\text{H}$ (no reacciona $t\\text{-Bu}$); $\\text{NBS}/(\\text{PhCO}_2)_2$ broma posición bencílica.',
          'Reducción selectiva: $\\text{H}_2/\\text{Pd/C}$ reduce alquenos, $-\\text{NO}_2 \\to -\\text{NH}_2$ y cetonas bencílicas sin tocar el anillo (anillo requiere $\\text{H}_2$ alta presión, $\\text{Pt}$ o $\\text{Rh/C}$).',
        ],
      },
      {
        id: 'org-fs-ir',
        title: 'PS7 DEF · Infrared Spectroscopy (Key Absorptions)',
        formulas: [
          'Zona $3600\\text{–}3200\\;\\text{cm}^{-1}$: $\\text{O–H}$ alcohol/fenol (ancha, fuerte); $\\text{N–H}$ amina/amida (1 o 2 bandas); $\\equiv\\text{C–H}$ alquino terminal ($\\sim 3300\\;\\text{cm}^{-1}$, aguda).',
          'Zona $3100\\text{–}2700\\;\\text{cm}^{-1}$: $=\\text{C–H}$ ($>3000$); $\\text{C}_{sp^3}\\text{–H}$ ($2960\\text{–}2850$); aldehído $\\text{O=C–H}$ (doblete Fermi $2820$ y $2720\\;\\text{cm}^{-1}$).',
          'Zona $2260\\text{–}2100\\;\\text{cm}^{-1}$: $\\text{C}\\equiv\\text{N}$ ($\\sim 2250\\;\\text{cm}^{-1}$); $\\text{C}\\equiv\\text{C}$ ($2150\\text{–}2100\\;\\text{cm}^{-1}$, débil/ausente si simétrico).',
          'Zona $1750\\text{–}1600\\;\\text{cm}^{-1}$: éster $\\sim 1735$, aldehído $\\sim 1725$, cetona saturada $\\sim 1715$, cetona conjugada $\\sim 1690\\text{–}1680$, alqueno $\\text{C=C}$ $\\sim 1650$, aromático $1600$ y $1500\\;\\text{cm}^{-1}$.',
        ],
      },
      {
        id: 'org-fs-alcohols',
        title: 'PS8 · Alcohols & Phenols',
        formulas: [
          'Síntesis desde alquenos: $\\text{BH}_3\\cdot\\text{THF}/\\text{H}_2\\text{O}_2,\\text{OH}^-$ (*syn*, anti-Markovnikov); $\\text{Hg(OAc)}_2,\\text{H}_2\\text{O}/\\text{NaBH}_4$ (Markovnikov sin transposición); $\\text{OsO}_4$ (*syn*-diol); *m*CPBA/$\\text{H}_3\\text{O}^+$ (*anti*-diol).',
          'Reducción/Grignard: $\\text{NaBH}_4$ reduce aldehídos/cetonas (no ésteres); $\\text{RMgBr}$ da $2^\\circ$ con aldehídos, $3^\\circ$ con cetonas y $3^\\circ$ (2 equiv) con ésteres.',
          'Oxidación: $\\text{PCC}/\\text{CH}_2\\text{Cl}_2$ o Dess–Martin detienen $1^\\circ$ en aldehído; $\\text{CrO}_3/\\text{H}_3\\text{O}^+$ o $\\text{Na}_2\\text{Cr}_2\\text{O}_7/\\text{H}_2\\text{SO}_4$ oxidan $1^\\circ \\to \\text{RCO}_2\\text{H}$ y $2^\\circ \\to$ cetona ($3^\\circ$ no reacciona).',
          'Deshidratación y protección: $\\text{H}_2\\text{SO}_4/\\Delta$ ($E1$, Zaitsev); $\\text{POCl}_3$/piridina ($E2$, *anti*-periplanar); protección $\\text{TMSCl}/\\text{Et}_3\\text{N}$, desprotección $\\text{Bu}_4\\text{N}^+\\text{F}^-$/THF.',
        ],
      },
      {
        id: 'org-fs-ethers',
        title: 'PS9 · Ethers, Epoxides, Thiols & Sulfides',
        formulas: [
          'Síntesis de éteres: Williamson ($\\text{RO}^- + \\text{R\'X}$ con $\\text{R\'X}$ $1^\\circ$/metilo/bencílico); alcoximercuración $\\text{Hg(O}_2\\text{CCF}_3)_2,\\text{ROH}/\\text{NaBH}_4$.',
          'Ruptura ácida ($\\text{HI/HBr}$): $1^\\circ/2^\\circ \\to S_N2$ (ataca al menos impedido); $3^\\circ$/bencílico $\\to S_N1/E1$; enlaces $\\text{Ar–O}$ no se rompen por $S_N2$.',
          'Epóxidos: *m*CPBA (adición *syn* estereoespecífica); halohidrina ($\\text{Br}_2/\\text{H}_2\\text{O}$) + $\\text{NaOH}$ (ciclación $S_N2$ intramolecular *anti*).',
          'Tioles y sulfuros: tiourea + $\\text{NaOH}$ evita sobrealquilación; $\\text{RSH} \\xrightarrow{\\text{I}_2} \\text{RSSR} \\xrightarrow{\\text{Zn/HCl}} 2\\,\\text{RSH}$; $\\text{R}_2\\text{S} \\xrightarrow{\\text{H}_2\\text{O}_2} \\text{R}_2\\text{SO} \\xrightarrow{\\text{RCO}_3\\text{H}} \\text{R}_2\\text{SO}_2$.',
        ],
      },
    ],
    bookChapters: [],
    topics: [
      // =========================================================================
      // PROBLEM SET 6: ALKYL HALIDES
      // =========================================================================
      {
        id: 'org-ps06-alkyl-halides',
        title: 'PS6. Alkyl Halides (SN1, SN2, E1, E2 & Organometallics)',
        briefing: {
          whatIs:
            'Nomenclatura $R/S$, halogenación radicalaria, preparación de haluros desde alcoholes, reactivos de Grignard/Gilman y competencia $S_N1 / S_N2 / E1 / E2$.',
          meaning:
            'La estructura del sustrato ($1^\\circ, 2^\\circ, 3^\\circ$, alílico), la fuerza del nucleófilo/base y el disolvente (prótico vs aprótico) determinan mecanismo, regioselectividad y estereoquímica.',
          usedFor:
            'Predecir productos mayoritarios con configuración $R/S$ o $E/Z$, justificar velocidades relativas y diseñar síntesis con control estereoquímico.',
          examples: [
            '$S_N2$ con $\\text{NaN}_3$/DMF invierte el estereocentro; $\\text{TsCl}$/piridina lo retiene.',
            'En ciclohexanos, la eliminación $E2$ exige disposición *trans*-diaxial entre $\\text{Br}$ y $\\text{H}_\\beta$.',
          ],
          keyReactions: [
            'Halogenación radicalaria ($\\text{Cl}_2, h\\nu$ vs $\\text{Br}_2, h\\nu$): selectividad por estabilidad radicalaria y postulado de Hammond.',
            'Alcohol $\\to$ haluro: $\\text{PBr}_3$/éter y $\\text{SOCl}_2$/piridina ($S_N2$, inversión) vs $\\text{HBr}$ ($3^\\circ$, $S_N1$).',
            'Grignard ($\\text{Mg/éter}$) y Gilman ($\\text{R}_2\\text{CuLi}$): formación de enlaces $\\text{C–C}$ y deuteración con $\\text{D}_2\\text{O}$.',
            '$E2$ Zaitsev ($\\text{NaOEt/EtOH}$) vs Hofmann ($t\\text{-BuOK}/t\\text{-BuOH}$) y estereoespecificidad *anti*-periplanar.',
          ],
        },
        exercises: [
          {
            id: 'org-ps06-q01',
            title: 'PS6 · Q1: IUPAC nomenclature and R/S stereochemistry of alkyl halides',
            statement:
              'Give the IUPAC name of (a)–(d), including $R/S$ labels where needed. Draw the structures of (e) and (f).\n\n(a) $\\text{CH}_3\\text{CH(Cl)CH}_2\\text{CH(CH}_3)_2$\n(b) $\\text{BrCH}_2\\text{CH}_2\\text{CH(CH}_3)\\text{CH}_2\\text{Cl}$\n(c) $\\text{CH}_3\\text{CH}_2\\text{CH(Br)CH=CH}_2$\n(d) Cyclohexane ring bearing a wedged $-\\text{Br}$ at C1 (bottom-left) and a dashed $-\\text{CH}_3$ at C2 (top-left)\n(e) 2-bromo-3,3-dimethylbutane\n(f) $(R)$-3-chloro-3-methylhexane',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps06-q02',
            title: 'PS6 · Q2: Radical chlorination vs bromination of 2-methylbutane',
            statement:
              'Radical chlorination of 2-methylbutane ($\\text{Cl}_2, h\\nu$) gives four constitutional isomers of formula $\\text{C}_5\\text{H}_{11}\\text{Cl}$.\n\n(a) Draw and name them and mark the chiral ones.\n(b) Using the relative reactivity ratios $1^\\circ : 2^\\circ : 3^\\circ\\;\\text{C–H} = 1.0 : 3.5 : 5.0$, estimate the percentage of each isomer.\n(c) Radical bromination of the same alkane gives almost only 2-bromo-2-methylbutane. Explain why bromination is so much more selective.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps06-q03',
            title: 'PS6 · Q3: Converting alcohols into alkyl halides (HBr, PBr3, SOCl2)',
            statement:
              'Give the reagent(s) for (a)–(c). For (d), draw the product with its configuration. Why is $\\text{HBr}$ a good choice for (a) whereas $\\text{PBr}_3$ or $\\text{SOCl}_2$ is preferred for primary and secondary alcohols?\n\n(a) 2-methylbutan-2-ol $\\xrightarrow{?}$ 2-bromo-2-methylbutane\n(b) butan-1-ol $\\xrightarrow{?}$ 1-chlorobutane\n(c) cyclopentanol $\\xrightarrow{?}$ bromocyclopentane\n(d) $(R)$-pentan-2-ol $\\xrightarrow{\\text{PBr}_3,\\;\\text{ether}}$ [ ? ]',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps06-q04',
            title: 'PS6 · Q4: Grignard, organolithium and Gilman reagents',
            statement:
              '(a) Predict the products of:\n- (i) bromocyclohexane $\\xrightarrow{1.\\;\\text{Mg, ether} \\quad 2.\\;\\text{D}_2\\text{O}}$ [ ? ]\n- (ii) 1-bromobutane $\\xrightarrow{2\\;\\text{Li},\\;\\text{pentane}}$ [ ? ]\n\n(b) Show how 2-methylhexane can be made by coupling a Gilman reagent (lithium diorganocopper) with an alkyl bromide; give all reagents, starting from alkyl bromides.\n(c) Use $\\text{p}K_a$ values to explain why a Grignard reagent cannot be made from 4-bromobutan-1-ol ($\\text{p}K_a$: $\\text{ROH} \\approx 16$, alkane $\\text{C–H} \\approx 50$).',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps06-q05',
            title: 'PS6 · Q5: Oxidation levels of carbon in organic reactions',
            statement:
              'Classify each reaction as an oxidation, a reduction or neither, by comparing the oxidation levels of the carbon atoms involved:\n\n(a) $\\text{CH}_4 \\xrightarrow{\\text{Cl}_2,\\;h\\nu} \\text{CH}_3\\text{Cl}$\n(b) $\\text{CH}_3\\text{CH}_2\\text{Br} \\xrightarrow{1.\\;\\text{Mg, ether} \\quad 2.\\;\\text{H}_2\\text{O}} \\text{CH}_3\\text{CH}_3$\n(c) $\\text{CH}_2=\\text{CH}_2 \\xrightarrow{\\text{HBr}} \\text{CH}_3\\text{CH}_2\\text{Br}$\n(d) cyclohexene $\\xrightarrow{\\text{Br}_2,\\;\\text{CH}_2\\text{Cl}_2}$ *trans*-1,2-dibromocyclohexane\n(e) 2-bromopropane $\\xrightarrow{\\text{NaOEt},\\;\\text{EtOH}}$ propene',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps06-q06',
            title: 'PS6 · Q6: Stereochemistry of SN2 reactions',
            statement:
              'Each reaction goes by an $S_N2$ mechanism. Draw the product with its stereochemistry and give its $R/S$ (or *cis*/*trans*) label:\n\n(a) $(R)$-2-bromobutane $\\xrightarrow{\\text{NaCN},\\;\\text{DMSO}}$ [ ? ]\n(b) $(S)$-2-bromopentane $\\xrightarrow{\\text{NaN}_3,\\;\\text{DMF}}$ [ ? ]\n(c) *cis*-1-bromo-4-methylcyclohexane $\\xrightarrow{\\text{NaSCH}_3,\\;\\text{DMF}}$ [ ? ]\n(d) 1-bromobutane $\\xrightarrow{\\text{NaI},\\;\\text{acetone}}$ [ ? ]\n(e) $(R)$-butan-2-ol $\\xrightarrow{1.\\;\\text{TsCl, pyridine} \\quad 2.\\;\\text{NaOAc, DMF}}$ [ ? ]',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps06-q07',
            title: 'PS6 · Q7: Relative rates in SN2 reactions',
            statement:
              'In each pair, which alkyl halide (or reaction condition) undergoes $S_N2$ faster? Explain your answer.\n\n(a) 1-bromopentane or 2-bromopentane with $\\text{NaI}$, acetone\n(b) 1-chlorobutane or 1-iodobutane with $\\text{NaN}_3$, DMF\n(c) 1-bromo-2,2-dimethylpropane (neopentyl bromide) or 1-bromobutane with $\\text{NaI}$, acetone\n(d) 1-bromobutane with $\\text{NaOCH}_3$ or with $\\text{CH}_3\\text{OH}$\n(e) 1-bromobutane + $\\text{KCN}$ in DMSO or in $\\text{CH}_3\\text{OH}$\n(f) bromoethane + $\\text{NaSCH}_3$ or + $\\text{NaOCH}_3$, both in $\\text{CH}_3\\text{OH}$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps06-q09',
            title: 'PS6 · Q9: SN1 stereochemistry, rearrangements and allylic cations',
            statement:
              '(a) $(S)$-3-Bromo-3-methylhexane is warmed in aqueous acetone ($\\text{H}_2\\text{O}$, acetone, $50\\;^\\circ\\text{C}$). Draw the substitution product(s) with stereochemistry and explain the outcome.\n(b) Draw the major product and give a curly-arrow mechanism for: 2-bromo-3-methylbutane $\\xrightarrow{\\text{H}_2\\text{O},\\;\\text{heat}}$ [ ? ].\n(c) Draw the major product and give a curly-arrow mechanism for: 3,3-dimethylbutan-2-ol $\\xrightarrow{\\text{HBr}}$ [ ? ].\n(d) 3-Bromobut-1-ene and 1-bromobut-2-ene react with water by $S_N1$ at similar rates and give the same two alcohols. Explain.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps06-q10',
            title: 'PS6 · Q10: E2 regioselectivity, anti-periplanar stereospecificity & KIE',
            statement:
              '(a) Draw the major alkene from 2-bromo-2-methylbutane with (i) $\\text{NaOEt}$ in $\\text{EtOH}$, heat, and (ii) $t\\text{-BuOK}$ in $t\\text{-BuOH}$, heat, and explain the difference.\n(b) *meso*-1,2-Dibromo-1,2-diphenylethane reacts with $\\text{KOH}$ in $\\text{EtOH}$ by $E2$. Using a Newman projection with $\\text{H}$ and $\\text{Br}$ *anti*-periplanar, show that only one stereoisomer of 1-bromo-1,2-diphenylethene forms, and say whether it is $E$ or $Z$.\n(c) *cis*- and *trans*-1-Bromo-2-methylcyclohexane react with $\\text{NaOEt}$ in $\\text{EtOH}$ by $E2$. Using chair conformations, predict the major alkene from each.\n(d) $\\text{PhCD}_2\\text{CH}_2\\text{Br}$ eliminates about 7 times more slowly than $\\text{PhCH}_2\\text{CH}_2\\text{Br}$ with $\\text{NaOEt}$. What does this show about the $E2$ mechanism?',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps06-q11',
            title: 'PS6 · Q11: Predicting SN1, SN2, E1 or E2 pathways',
            statement:
              'For each reaction, decide whether the main pathway is $S_N1$, $S_N2$, $E1$ or $E2$, and draw the major organic product (with stereochemistry where relevant):\n\n(a) 1-bromobutane $\\xrightarrow{\\text{NaN}_3,\\;\\text{DMF}}$ [ ? ]\n(b) 1-bromobutane $\\xrightarrow{t\\text{-BuOK},\\;t\\text{-BuOH}}$ [ ? ]\n(c) 2-bromopropane $\\xrightarrow{\\text{NaOEt},\\;\\text{EtOH},\\;55\\;^\\circ\\text{C}}$ [ ? ]\n(d) 2-bromo-2-methylpropane $\\xrightarrow{\\text{H}_2\\text{O},\\;25\\;^\\circ\\text{C}}$ [ ? ]\n(e) 2-bromo-2-methylpropane $\\xrightarrow{\\text{NaOMe},\\;\\text{MeOH}}$ [ ? ]\n(f) $(R)$-2-bromopentane $\\xrightarrow{\\text{NaSCH}_3,\\;\\text{DMF}}$ [ ? ]\n(g) 2-bromo-2-methylbutane $\\xrightarrow{\\text{EtOH},\\;\\text{reflux}}$ [ ? ]\n(h) 3-bromocyclohex-1-ene $\\xrightarrow{\\text{H}_2\\text{O},\\;25\\;^\\circ\\text{C}}$ [ ? ]',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps06-q12',
            title: 'PS6 · Q12: Stereocontrolled synthesis from (R)-butan-2-ol',
            statement:
              'Starting from $(R)$-butan-2-ol, show how to make:\n(a) $(S)$-2-azidobutane\n(b) $(R)$-2-azidobutane\nGive the reagents and the configuration of every intermediate.\n\n(c, extension) $\\text{NaH}$ then $\\text{CH}_3\\text{I}$ converts $(R)$-butan-2-ol into 2-methoxybutane with retention of configuration, but $\\text{TsCl}$/pyridine then $\\text{NaOCH}_3$ gives the other enantiomer, together with butenes. Explain both observations.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
        ],
      },

      // =========================================================================
      // PROBLEM SET 7: AROMATIC CHEMISTRY (WCH)
      // =========================================================================
      {
        id: 'org-ps07-aromatics',
        title: 'PS7. Aromatic Chemistry (EAS, Directing Effects & Synthesis)',
        briefing: {
          whatIs:
            'Sustitución electrófila aromática (EAS), reacciones de Friedel–Crafts, efectos activantes/desactivantes y directores *ortho/para* vs *meta*, química de cadena lateral y diseño de síntesis aromáticas.',
          meaning:
            'La estabilidad del complejo $\\sigma$ (intermedio de Wheland) por efectos inductivos y de resonancia dicta tanto la velocidad relativa como la regioselectividad de la sustitución.',
          usedFor:
            'Predecir productos en bencenos mono- y disustituidos, planificar el orden correcto de etapas sintéticas y emplear grupos protectores/bloqueantes (acetamida, sulfonación reversible).',
          examples: [
            'Acilación de Friedel–Crafts + reducción de Clemmensen/Wolff–Kishner evita transposiciones de carbocationes.',
            'En disustituidos enfrentados, manda siempre el grupo **más activante**.',
          ],
          keyReactions: [
            'Halogenación ($\\text{Br}_2/\\text{FeBr}_3$), nitración ($\\text{HNO}_3/\\text{H}_2\\text{SO}_4$), sulfonación reversible ($\\text{SO}_3/\\text{H}_2\\text{SO}_4$).',
            'Friedel–Crafts: alquilación ($\\text{RCl}/\\text{AlCl}_3$, transposición y polialquilación) vs acilación ($\\text{RCOCl}/\\text{AlCl}_3$, limpia).',
            'Oxidación bencílica ($\\text{KMnO}_4/\\text{H}_2\\text{O}/\\Delta \\to \\text{ArCO}_2\\text{H}$) y bromación bencílica ($\\text{NBS}/\\text{peróxido}$).',
            'Protección de anilina con $(\\text{CH}_3\\text{CO})_2\\text{O}$ y bloqueo en *para* mediante sulfonación reversible.',
          ],
        },
        exercises: [
          {
            id: 'org-ps07-q01',
            title: 'PS7 · Q1: Electrophilic aromatic substitution reactions of benzene',
            statement:
              'Draw the product of each reaction of benzene and identify the electrophile ($\\text{E}^+$) that attacks the ring:\n\n(a) $\\text{Br}_2,\\;\\text{FeBr}_3$\n(b) $\\text{Cl}_2,\\;\\text{FeCl}_3$\n(c) $\\text{I}_2,\\;\\text{CuCl}_2$\n(d) $\\text{SO}_3,\\;\\text{H}_2\\text{SO}_4$\n(e) $\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4$\n(f) $(\\text{CH}_3)_2\\text{CHCl},\\;\\text{AlCl}_3$\n(g) $\\text{CH}_3\\text{COCl},\\;\\text{AlCl}_3$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps07-q02',
            title: 'PS7 · Q2: Mechanism of nitration and reversible sulfonation',
            statement:
              '(a) Show how the nitronium ion ($\\text{NO}_2^+$) is formed from $\\text{HNO}_3$ and $\\text{H}_2\\text{SO}_4$.\n(b) Give a curly-arrow mechanism for the nitration of benzene, and draw the three resonance forms of the carbocation (Wheland) intermediate.\n(c) Why does this intermediate lose $\\text{H}^+$ (substitution) instead of adding a nucleophile (addition, as an alkene would)?\n(d) Sulfonation is reversible. What is formed when benzenesulfonic acid is heated with dilute aqueous $\\text{H}_2\\text{SO}_4$, and why can this be useful?',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps07-q03',
            title: 'PS7 · Q3: Friedel–Crafts alkylation and acylation',
            statement:
              'Friedel–Crafts reactions. (a)–(e) Draw the main product of each reaction, or write "no reaction", and explain:\n\n(a) benzene + 1-chloro-2-methylpropane ($(\\text{CH}_3)_2\\text{CHCH}_2\\text{Cl}$), $\\text{AlCl}_3$\n(b) benzene + $(\\text{CH}_3)_3\\text{CCl}$ (excess), $\\text{AlCl}_3$\n(c) benzene + propanoyl chloride ($\\text{CH}_3\\text{CH}_2\\text{COCl}$), $\\text{AlCl}_3$\n(d) nitrobenzene + $\\text{CH}_3\\text{Cl}$, $\\text{AlCl}_3$\n(e) benzene + chloroethene ($\\text{CH}_2=\\text{CHCl}$), $\\text{AlCl}_3$\n\n(f) Why does Friedel–Crafts *acylation* stop cleanly after one substitution, while *alkylation* often does not?\n(g) Propylbenzene cannot be made directly from benzene and 1-chloropropane. Explain why, and use (c) to show how it can be made.',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps07-q04',
            title: 'PS7 · Q4: Directing effects and relative nitration rates',
            statement:
              '(a)–(f) For each compound, say whether the substituent is activating or deactivating and whether it directs *ortho/para* or *meta*, and draw the main product(s) of mononitration ($\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4$):\n\n(a) anisole ($\\text{PhOCH}_3$)\n(b) toluene ($\\text{PhCH}_3$)\n(c) chlorobenzene ($\\text{PhCl}$)\n(d) benzaldehyde ($\\text{PhCHO}$)\n(e) acetanilide ($\\text{PhNHCOCH}_3$)\n(f) benzonitrile ($\\text{PhCN}$)\n\n(g) The relative rates of nitration of phenol, benzene, chlorobenzene and nitrobenzene are $1000$, $1$, $0.033$ and $6 \\times 10^{-8}$. Explain this order in terms of inductive and resonance effects.',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps07-q05',
            title: 'PS7 · Q5: Resonance explanation of ortho/para vs meta direction',
            statement:
              'Use resonance structures of the carbocation (Wheland) intermediate to explain:\n(a) why the methoxy group of anisole directs *ortho/para*;\n(b) why the nitro group in nitrobenzene directs *meta*, drawing the unfavourable resonance form for *ortho* (or *para*) attack;\n(c) why halogens are deactivating yet *ortho/para*-directing.',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps07-q06',
            title: 'PS7 · Q6: EAS on disubstituted benzenes',
            statement:
              'Disubstituted benzenes. Predict the main monosubstitution product of each reaction. In each case say whether the directing effects of the two groups reinforce or oppose each other, and which group controls the outcome:\n\n(a) 4-methylanisole (1-methoxy-4-methylbenzene) $\\xrightarrow{\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4}$ [ ? ]\n(b) *m*-xylene (1,3-dimethylbenzene) $\\xrightarrow{\\text{Br}_2,\\;\\text{FeBr}_3}$ [ ? ]\n(c) 4-bromophenol $\\xrightarrow{\\text{HNO}_3\\;(\\text{dilute})}$ [ ? ]\n(d) 4-methylbenzoic acid (*p*-toluic acid) $\\xrightarrow{\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4}$ [ ? ]\n(e) 4-methylacetanilide (*N*-(4-methylphenyl)acetamide) $\\xrightarrow{\\text{Br}_2,\\;\\text{FeBr}_3}$ [ ? ]',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps07-q07',
            title: 'PS7 · Q7: Benzylic oxidation, NBS bromination and catalytic hydrogenation',
            statement:
              'Draw the product of each reaction, or write "no reaction". Explain (b) and (d):\n\n(a) 4-isopropyltoluene (*p*-cymene) $\\xrightarrow{\\text{KMnO}_4,\\;\\text{H}_2\\text{O},\\;\\text{heat}}$ [ ? ]\n(b) *tert*-butylbenzene $\\xrightarrow{\\text{KMnO}_4,\\;\\text{H}_2\\text{O},\\;\\text{heat}}$ [ ? ]\n(c) propylbenzene $\\xrightarrow{\\text{NBS},\\;(\\text{PhCO}_2)_2,\\;\\text{CCl}_4}$ [ ? ]\n(d) (*E*)-cinnamic acid ($\\text{PhCH=CHCO}_2\\text{H}$) $\\xrightarrow{\\text{H}_2,\\;\\text{Pd/C},\\;\\text{ethanol}}$ [ ? ]\n(e) 4-nitroacetophenone $\\xrightarrow{\\text{H}_2,\\;\\text{Pd/C},\\;\\text{ethanol}}$ [ ? ]\n(f) toluene $\\xrightarrow{\\text{H}_2\\;(\\text{high pressure}),\\;\\text{Pt or Rh/C}}$ [ ? ]',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps07-q08',
            title: 'PS7 · Q8: Multi-step aromatic syntheses and step order',
            statement:
              'Propose a synthesis of each compound from the starting material given. Explain the order in which you carry out the steps. You may assume that a mixture of *o*- and *p*-nitrotoluene can be separated:\n\n(a) 3-bromoacetophenone from benzene\n(b) 4-nitrobenzoic acid from toluene\n(c) 3-nitrobenzoic acid from toluene\n(d) 4-bromoaniline from benzene',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps07-q09',
            title: 'PS7 · Q9: Synthesis of 2-nitroaniline via acetylation and sulfonation blocking',
            statement:
              '2-Nitroaniline is made from aniline by the four-step route:\n\n$$\\text{aniline} \\xrightarrow{1.\\;(\\text{CH}_3\\text{CO})_2\\text{O},\\;\\text{pyridine}} \\text{acetanilide} \\xrightarrow{2.\\;\\text{H}_2\\text{SO}_4\\;(\\text{SO}_3)} \\text{4-acetamidobenzenesulfonic acid} \\xrightarrow{3.\\;\\text{HNO}_3,\\;\\text{H}_2\\text{SO}_4} \\text{4-acetamido-3-nitrobenzenesulfonic acid} \\xrightarrow{4.\\;\\text{H}_2\\text{O},\\;\\text{H}^+,\\;\\text{heat}} \\text{2-nitroaniline}$$\n\nExplain the purpose of each step, including why the reaction in step 2 is needed even though step 3 introduces only one nitro group.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps07-q10',
            title: 'PS7 · Q10: Diagnosing failed aromatic syntheses',
            statement:
              'Each of these proposed syntheses fails. Explain why, and suggest an alternative route:\n\n(a) benzene + 1-chloropropane $\\xrightarrow{\\text{AlCl}_3}$ target: propylbenzene\n(b) nitrobenzene + $\\text{CH}_3\\text{COCl}$ $\\xrightarrow{\\text{AlCl}_3}$ target: 3-nitroacetophenone\n(c) aniline $\\xrightarrow{\\text{Br}_2\\;(1\\;\\text{equiv}),\\;\\text{H}_2\\text{O}}$ target: 4-bromoaniline\n(d) toluene $\\xrightarrow{1.\\;\\text{Cl}_2,\\;\\text{FeCl}_3 \\quad 2.\\;\\text{KMnO}_4}$ target: 3-chlorobenzoic acid',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
        ],
      },

      // =========================================================================
      // PROBLEM SET 7 (DEF): INFRARED SPECTROSCOPY
      // =========================================================================
      {
        id: 'org-ps07-ir-spectroscopy',
        title: 'PS7 (DEF). Infrared Spectroscopy (McMurry Ch. 12)',
        briefing: {
          whatIs:
            'Identificación de grupos funcionales mediante espectroscopía infrarroja (IR): frecuencias de tensión y flexión, efectos de conjugación, simetría molecular y estereoisomería.',
          meaning:
            'La frecuencia de absorción sigue la ley de Hooke ($\\bar{\\nu} \\propto \\sqrt{k/\\mu}$): enlaces más fuertes y átomos más ligeros absorben a mayores números de onda; solo vibraciones con cambio en el momento dipolar son activas en IR.',
          usedFor:
            'Distinguir isómeros constitucionales, proponer estructuras a partir de fórmula molecular + bandas IR y monitorizar el avance de reacciones orgánicas.',
          examples: [
            'Enantiómeros tienen espectros IR idénticos; diastereómeros tienen espectros IR diferentes.',
            'Conjugación reduce el orden de enlace $\\text{C=O}$ y baja su frecuencia $\\sim 25\\text{–}30\\;\\text{cm}^{-1}$ ($1715 \\to 1690\\;\\text{cm}^{-1}$).',
          ],
          keyReactions: [
            'Alquino terminal: $\\equiv\\text{C–H}$ aguda a $\\sim 3300\\;\\text{cm}^{-1}$ y $\\text{C}\\equiv\\text{C}$ a $\\sim 2120\\;\\text{cm}^{-1}$ (alquino interno simétrico carece de banda $\\text{C}\\equiv\\text{C}$).',
            'Aldehído vs cetona: ambos $\\text{C=O}$ cerca de $1725/1715\\;\\text{cm}^{-1}$, pero el aldehído muestra doblete $\\text{C–H}$ en $2820$ y $2720\\;\\text{cm}^{-1}$.',
            'Ácido carboxílico: banda $\\text{O–H}$ muy ancha ($3300\\text{–}2500\\;\\text{cm}^{-1}$) + $\\text{C=O}$ intensa a $\\sim 1710\\;\\text{cm}^{-1}$.',
          ],
        },
        exercises: [
          {
            id: 'org-ir-p01',
            title: 'PS7 IR · P1: Matching IR spectra to candidate compounds',
            statement:
              'Match each IR spectrum description with one of the four candidate molecules in each set:\n\n**Set 1** — Candidates: pent-2-yne ($\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{CCH}_3$), butan-1-ol ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_2\\text{OH}$), pent-1-yne ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{C}\\equiv\\text{CH}$), butanoic acid ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CO}_2\\text{H}$).\n*Spectrum 1 key absorptions*: sharp strong band at $\\sim 3300\\;\\text{cm}^{-1}$, strong $\\text{C–H}$ stretches at $2960\\text{–}2870\\;\\text{cm}^{-1}$, sharp medium band at $\\sim 2120\\;\\text{cm}^{-1}$, strong sharp bend near $630\\;\\text{cm}^{-1}$; no $\\text{C=O}$ and no broad $\\text{O–H}$.\n\n**Set 2** — Candidates: propanoic acid ($\\text{CH}_3\\text{CH}_2\\text{CO}_2\\text{H}$), methyl propanoate ($\\text{CH}_3\\text{CH}_2\\text{CO}_2\\text{CH}_3$), propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$), butan-2-one ($\\text{CH}_3\\text{CH}_2\\text{COCH}_3$).\n*Spectrum 2 key absorptions*: $\\text{C}_{sp^3}\\text{–H}$ stretches at $2980\\text{–}2880\\;\\text{cm}^{-1}$ (no broad $\\text{O–H}$, no aldehyde bands at $2820/2720\\;\\text{cm}^{-1}$), very strong $\\text{C=O}$ stretch at $\\sim 1740\\;\\text{cm}^{-1}$, and strong $\\text{C–O}$ stretches near $1200$ and $1080\\;\\text{cm}^{-1}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-p02',
            title: 'PS7 IR · P2: Identifying functional groups from IR diagnostic zones',
            statement:
              'Study the functional-group region ($4000\\text{–}1500\\;\\text{cm}^{-1}$) of each IR spectrum and state which functional group(s) are present:\n\n(a) $\\text{C}_{sp^3}\\text{–H}$ stretches ($2960\\text{–}2870\\;\\text{cm}^{-1}$), characteristic medium doublet at $\\sim 2820$ and $\\sim 2720\\;\\text{cm}^{-1}$, very strong sharp band at $\\sim 1725\\;\\text{cm}^{-1}$; no $\\text{O–H}$.\n(b) Strong sharp band at $\\sim 3310\\;\\text{cm}^{-1}$, $\\text{C}_{sp^3}\\text{–H}$ stretches ($2960\\text{–}2860\\;\\text{cm}^{-1}$), sharp medium/weak band at $\\sim 2120\\;\\text{cm}^{-1}$, strong band at $\\sim 630\\;\\text{cm}^{-1}$.\n(c) Medium band at $\\sim 3080\\;\\text{cm}^{-1}$, strong $\\text{C}_{sp^3}\\text{–H}$ stretches ($2960\\text{–}2860\\;\\text{cm}^{-1}$), medium/strong sharp band at $\\sim 1640\\;\\text{cm}^{-1}$, strong out-of-plane bends at $\\sim 990$ and $\\sim 910\\;\\text{cm}^{-1}$.\n(d) Very broad intense absorption spanning $3400\\text{–}2500\\;\\text{cm}^{-1}$ (overlapping $\\text{C–H}$ stretches) and a very strong band at $\\sim 1710\\;\\text{cm}^{-1}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-27',
            title: 'PS7 IR · 12-27: Distinguishing 1-butyne, 1,3-butadiene and 2-butyne',
            statement:
              'How might you use IR spectroscopy to distinguish among the three isomers 1-butyne, 1,3-butadiene, and 2-butyne?',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-28',
            title: 'PS7 IR · 12-28: IR spectra of enantiomers',
            statement:
              'Would you expect two enantiomers such as $(R)$-2-bromobutane and $(S)$-2-bromobutane to have identical or different IR spectra? Explain.',
            timeLimitMinutes: 5,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-29',
            title: 'PS7 IR · 12-29: IR spectra of diastereomers',
            statement:
              'Would you expect two diastereomers such as *meso*-2,3-dibromobutane and $(2R,3R)$-dibromobutane to have identical or different IR spectra? Explain.',
            timeLimitMinutes: 5,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-30',
            title: 'PS7 IR · 12-30: Proposing structures from molecular formula & IR bands',
            statement:
              'Propose structures for compounds that meet the following descriptions:\n\n(a) $\\text{C}_5\\text{H}_8$, with IR absorptions at $3300$ and $2150\\;\\text{cm}^{-1}$\n(b) $\\text{C}_4\\text{H}_8\\text{O}$, with a strong IR absorption at $3400\\;\\text{cm}^{-1}$\n(c) $\\text{C}_4\\text{H}_8\\text{O}$, with a strong IR absorption at $1715\\;\\text{cm}^{-1}$\n(d) $\\text{C}_8\\text{H}_{10}$, with IR absorptions at $1600$ and $1500\\;\\text{cm}^{-1}$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ir-12-31',
            title: 'PS7 IR · 12-31: Distinguishing isomer pairs by IR',
            statement:
              'How could you use infrared spectroscopy to distinguish between the following pairs of isomers?\n\n(a) $\\text{HC}\\equiv\\text{CCH}_2\\text{NH}_2$ and $\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{N}$\n(b) $\\text{CH}_3\\text{COCH}_3$ and $\\text{CH}_3\\text{CH}_2\\text{CHO}$',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-32',
            title: 'PS7 IR · 12-32: Identifying cyclohexane vs cyclohexene IR spectra',
            statement:
              'Two infrared spectra are shown: one is the spectrum of cyclohexane and the other is the spectrum of cyclohexene.\n\n- **Spectrum (a)**: simple spectrum showing only strong $\\text{C–H}$ stretches below $3000\\;\\text{cm}^{-1}$ ($2930, 2855\\;\\text{cm}^{-1}$) and $\\text{CH}_2$ bending at $\\sim 1450\\;\\text{cm}^{-1}$, with no bands above $3000\\;\\text{cm}^{-1}$ and no band near $1650\\;\\text{cm}^{-1}$.\n- **Spectrum (b)**: shows a distinct band just above $3000\\;\\text{cm}^{-1}$ ($\\sim 3025\\;\\text{cm}^{-1}$), strong $\\text{C–H}$ stretches below $3000\\;\\text{cm}^{-1}$, a weak/medium band at $\\sim 1650\\;\\text{cm}^{-1}$, and strong alkene $\\text{C–H}$ out-of-plane bends in the $720\\text{–}640\\;\\text{cm}^{-1}$ region.\n\nIdentify them, and explain your answer.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-33',
            title: 'PS7 IR · 12-33: Predicting IR absorption positions (set 1)',
            statement:
              'At what approximate positions might the following compounds show IR absorptions?\n\n(a) cyclohexanecarboxylic acid ($\\text{C}_6\\text{H}_{11}\\text{CO}_2\\text{H}$)\n(b) methyl cyclohexanecarboxylate ($\\text{C}_6\\text{H}_{11}\\text{CO}_2\\text{CH}_3$)\n(c) 4-hydroxybenzonitrile ($\\text{HO–C}_6\\text{H}_4\\text{–C}\\equiv\\text{N}$)\n(d) cyclohex-2-en-1-one\n(e) methyl 4-oxopentanoate ($\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{CO}_2\\text{CH}_3$)',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-34',
            title: 'PS7 IR · 12-34: Distinguishing constitutional isomers by IR',
            statement:
              'How would you use infrared spectroscopy to distinguish between the following pairs of constitutional isomers?\n\n(a) $\\text{CH}_3\\text{C}\\equiv\\text{CCH}_3$ and $\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{CH}$\n(b) $\\text{CH}_3\\text{COCH=CHCH}_3$ and $\\text{CH}_3\\text{COCH}_2\\text{CH=CH}_2$\n(c) $\\text{H}_2\\text{C=CHOCH}_3$ and $\\text{CH}_3\\text{CH}_2\\text{CHO}$',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-35',
            title: 'PS7 IR · 12-35: Predicting IR absorption positions (set 2)',
            statement:
              'At what approximate positions might the following compounds show IR absorptions?\n\n(a) $\\text{CH}_3\\text{CH}_2\\text{COCH}_3$ (butan-2-one)\n(b) $\\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{C}\\equiv\\text{CH}$ (4-methylpent-1-yne)\n(c) $\\text{CH}_3\\text{CH(CH}_3)\\text{CH}_2\\text{CH=CH}_2$ (4-methylpent-1-ene)\n(d) $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CO}_2\\text{CH}_3$ (methyl butanoate)\n(e) acetophenone ($\\text{PhCOCH}_3$)\n(f) 4-hydroxybenzaldehyde ($\\text{HO–C}_6\\text{H}_4\\text{–CHO}$)',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-36',
            title: 'PS7 IR · 12-36: Monitoring dehydration of 1-methylcyclohexanol by IR',
            statement:
              'Assume that you are carrying out the dehydration of 1-methylcyclohexanol to yield 1-methylcyclohexene. How could you use infrared spectroscopy to determine when the reaction is complete?',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-37',
            title: 'PS7 IR · 12-37: Identifying E2 elimination products of 3-bromo-3-methylpentane',
            statement:
              'Assume that you are carrying out the base-induced dehydrobromination of 3-bromo-3-methylpentane to yield an alkene. How could you use IR spectroscopy to tell which of three possible elimination products is formed, if one includes $E/Z$ isomers?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-38',
            title: 'PS7 IR · 12-38: Bond strength of C=O in ester vs saturated ketone',
            statement:
              'Which is stronger, the $\\text{C=O}$ bond in an ester ($1735\\;\\text{cm}^{-1}$) or the $\\text{C=O}$ bond in a saturated ketone ($1715\\;\\text{cm}^{-1}$)? Explain.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-39',
            title: 'PS7 IR · 12-39: Molecular formula of carvone from MS and unsaturation',
            statement:
              'Carvone is an unsaturated ketone responsible for the odor of spearmint. If carvone has $\\text{M}^+ = 150$ in its mass spectrum and contains three double bonds and one ring, what is its molecular formula?',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-40',
            title: 'PS7 IR · 12-40: Carbonyl environment in carvone from IR (1690 cm⁻¹)',
            statement:
              'Carvone (Problem 12-39) has an intense infrared absorption at $1690\\;\\text{cm}^{-1}$. What kind of ketone does carvone contain?',
            timeLimitMinutes: 5,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ir-12-43',
            title: 'PS7 IR · 12-43: Structure determination with chirality and IR data',
            statement:
              'Propose structures for compounds that meet the following descriptions:\n\n(a) An optically active compound $\\text{C}_5\\text{H}_{10}\\text{O}$ with an IR absorption at $1730\\;\\text{cm}^{-1}$\n(b) A non-optically active compound $\\text{C}_5\\text{H}_9\\text{N}$ with an IR absorption at $2215\\;\\text{cm}^{-1}$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
        ],
      },

      // =========================================================================
      // PROBLEM SET 8: ALCOHOLS AND PHENOLS (WCH)
      // =========================================================================
      {
        id: 'org-ps08-alcohols',
        title: 'PS8. Alcohols & Phenols (Synthesis, Oxidation, Dehydration & Protection)',
        briefing: {
          whatIs:
            'Nomenclatura y acidez de alcoholes/fenoles, síntesis desde alquenos y carbonilos (reducción con $\\text{NaBH}_4$, adición de Grignard), conversión a haluros, deshidratación ($\\text{H}_2\\text{SO}_4$ vs $\\text{POCl}_3$), oxidación selectiva, protección con TMS y reactividad de fenoles.',
          meaning:
            'El grupo $-\\text{OH}$ es un mal grupo saliente que requiere activación ($\\text{H}^+$, $\\text{TsCl}$, $\\text{PBr}_3$, $\\text{SOCl}_2$, $\\text{POCl}_3$) o protección (silil éter TMS) cuando convive con bases fuertes/Grignard.',
          usedFor:
            'Planificar síntesis multietapa controlando regioquímica (Markovnikov vs anti-Markovnikov), estereoquímica (*syn* vs *anti*, retención vs inversión) y nivel de oxidación.',
          examples: [
            'Acidez: $\\text{4-nitrofenol} > \\text{fenol} > \\text{CF}_3\\text{CH}_2\\text{OH} > \\text{PhCH}_2\\text{OH} > \\text{EtOH} > t\\text{-BuOH}$.',
            '$\\text{PCC}$ o Dess–Martin detienen un alcohol $1^\\circ$ en aldehído; $\\text{CrO}_3/\\text{H}_3\\text{O}^+$ lo lleva a ácido carboxílico.',
          ],
          keyReactions: [
            'Hidroboración-oxidación (*syn*, anti-Markovnikov) vs oximercuración-reducción (Markovnikov sin transposición).',
            'Adición de Grignard a aldehídos ($2^\\circ$), cetonas ($3^\\circ$) y ésteres (2 equiv $\\to 3^\\circ$); reducción selectiva de cetona frente a éster con $\\text{NaBH}_4$.',
            'Deshidratación: $\\text{POCl}_3$/piridina ($E2$ *anti*-periplanar) vs $\\text{H}_2\\text{SO}_4/\\Delta$ ($E1$ Zaitsev).',
            'Protección con $\\text{TMSCl}/\\text{Et}_3\\text{N}$ y desprotección con $\\text{Bu}_4\\text{N}^+\\text{F}^-$/THF.',
            'Fenoles: bromación polibromada sin catalizador ($\\text{Br}_2/\\text{H}_2\\text{O}$), oxidación a quinona y eterificación de Williamson.',
          ],
        },
        exercises: [
          {
            id: 'org-ps08-q01',
            title: 'PS8 · Q1: IUPAC nomenclature and classification of alcohols & phenols',
            statement:
              '(a)–(f) Give the IUPAC name of each compound and classify each $-\\text{OH}$ group as primary ($1^\\circ$), secondary ($2^\\circ$), tertiary ($3^\\circ$), or as a phenol. (g), (h) Draw the structures.\n\n(a) $(\\text{CH}_3)_2\\text{CHCH}_2\\text{CH(OH)CH}_3$\n(b) $\\text{HOCH}_2\\text{C(CH}_3)_2\\text{CH}_2\\text{CH}_3$\n(c) *trans*-4-methylcyclohexan-1-ol (cyclohexane ring with dashed $-\\text{OH}$ at C1 and wedged $-\\text{CH}_3$ at C4)\n(d) 1-ethylcyclohexan-1-ol\n(e) benzene ring with $-\\text{OH}$ at C1, $-\\text{Cl}$ at C2, and $-\\text{NO}_2$ at C4\n(f) $\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_2\\text{C(OH)(CH}_3)_2$\n(g) pent-4-en-2-ol\n(h) 2,4,6-trinitrophenol (picric acid)',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps08-q02',
            title: 'PS8 · Q2: Acidity of alcohols and phenols',
            statement:
              '(a) Arrange these six compounds in order of increasing acidity, and explain the order:\n- ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$)\n- phenol ($\\text{C}_6\\text{H}_5\\text{OH}$)\n- *tert*-butyl alcohol ($(\\text{CH}_3)_3\\text{COH}$)\n- 4-nitrophenol ($4\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–OH}$)\n- 2,2,2-trifluoroethanol ($\\text{CF}_3\\text{CH}_2\\text{OH}$)\n- benzyl alcohol ($\\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH}$)\n\n(b) Draw the resonance forms of 4-nitrophenoxide that explain why 4-nitrophenol is so much more acidic than phenol.\n(c) Which of $\\text{NaOH}$, $\\text{NaHCO}_3$ and $\\text{NaH}$ will convert phenol completely into its sodium salt? ($\\text{p}K_a$ values: $\\text{H}_2\\text{O}\\;15.7$, $\\text{H}_2\\text{CO}_3\\;6.4$, $\\text{H}_2\\;35$.) Why does picric acid (2,4,6-trinitrophenol, $\\text{p}K_a\\;0.4$) dissolve in aqueous $\\text{NaHCO}_3$ although phenol does not?',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps08-q03',
            title: 'PS8 · Q3: Regio- and stereoselective alcohol/diol synthesis from 1-methylcyclopentene',
            statement:
              'Draw the product of each reaction of 1-methylcyclopentene, showing regiochemistry and stereochemistry:\n\n(a) $1.\\;\\text{BH}_3,\\;\\text{THF}; \\quad 2.\\;\\text{H}_2\\text{O}_2,\\;\\text{NaOH}$\n(b) $1.\\;\\text{Hg(OAc)}_2,\\;\\text{H}_2\\text{O}; \\quad 2.\\;\\text{NaBH}_4$\n(c) $1.\\;\\text{OsO}_4,\\;\\text{pyridine}; \\quad 2.\\;\\text{NaHSO}_3,\\;\\text{H}_2\\text{O}$\n(d) $1.\\;\\textit{m}\\text{CPBA},\\;\\text{CH}_2\\text{Cl}_2; \\quad 2.\\;\\text{H}_3\\text{O}^+$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps08-q04',
            title: 'PS8 · Q4: Carbonyl reductions (NaBH4) and Grignard additions',
            statement:
              'Draw the product of each reaction:\n\n(a) cyclohexanone $\\xrightarrow{\\text{NaBH}_4,\\;\\text{ethanol}}$ [ ? ]\n(b) ethyl 4-oxopentanoate ($\\text{CH}_3\\text{CH}_2\\text{O}_2\\text{CCH}_2\\text{CH}_2\\text{COCH}_3$) $\\xrightarrow{\\text{NaBH}_4,\\;\\text{ethanol}}$ [ ? ]\n(c) benzaldehyde ($\\text{PhCHO}$) $\\xrightarrow{1.\\;\\text{CH}_3\\text{MgBr, ether} \\quad 2.\\;\\text{H}_3\\text{O}^+}$ [ ? ]\n(d) cyclohexanone $\\xrightarrow{1.\\;\\text{CH}_3\\text{CH}_2\\text{MgBr, ether} \\quad 2.\\;\\text{H}_3\\text{O}^+}$ [ ? ]\n(e) ethanal ($\\text{CH}_3\\text{CHO}$) $\\xrightarrow{1.\\;\\text{PhMgBr, ether} \\quad 2.\\;\\text{H}_3\\text{O}^+}$ [ ? ]\n(f) methyl benzoate ($\\text{PhCO}_2\\text{CH}_3$) $\\xrightarrow{1.\\;\\text{PhMgBr (2 equiv)} \\quad 2.\\;\\text{H}_3\\text{O}^+}$ [ ? ]\n\nThen:\n(g) Give the mechanism of part (a).\n(h) Parts (c) and (e) give the same product. Identify the bond made in each case.\n(i) Why does part (f) need two equivalents of Grignard reagent?',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps08-q05',
            title: 'PS8 · Q5: Stereochemical pathways from (R)-butan-2-ol',
            statement:
              '$(R)$-Butan-2-ol (and 2-methylbutan-2-ol in part e) is converted into the products below. Draw each product with its stereochemistry and assign it as $R$ or $S$:\n\n(a) $(R)$-butan-2-ol $\\xrightarrow{\\text{PBr}_3,\\;\\text{ether}}$ [ ? ]\n(b) $(R)$-butan-2-ol $\\xrightarrow{\\text{SOCl}_2,\\;\\text{pyridine}}$ [ ? ]\n(c) $(R)$-butan-2-ol $\\xrightarrow{\\text{TsCl, pyridine}}$ [ ? ] $\\xrightarrow{\\text{NaCN, DMSO}}$ [ ? ]\n(d) $(R)$-butan-2-ol $\\xrightarrow{\\text{PBr}_3,\\;\\text{ether}}$ [ ? ] $\\xrightarrow{\\text{NaCN, DMSO}}$ [ ? ]\n(e) 2-methylbutan-2-ol $\\xrightarrow{\\text{HBr (aq)}}$ [ ? ]\n\nExplain why routes (c) and (d) give opposite enantiomers of the same nitrile. Give a mechanism for (e). What would happen to the configuration if the carbon bearing $-\\text{OH}$ in (e) were a stereocentre?',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps08-q06',
            title: 'PS8 · Q6: Dehydration of alcohols (H2SO4 vs POCl3/pyridine)',
            statement:
              'Dehydration:\n(a) 2-methylbutan-2-ol $\\xrightarrow{\\text{H}_2\\text{SO}_4,\\;\\text{heat}}$ [ ? ]\n(b) 1-methylcyclohexan-1-ol $\\xrightarrow{\\text{H}_2\\text{SO}_4,\\;\\text{heat}}$ [ ? ]\nPredict the major and minor products of (a) and (b), and give a curly-arrow mechanism for (a).\n\n(c) *trans*-2-methylcyclohexanol ($\\pm$) $\\xrightarrow{\\text{POCl}_3,\\;\\text{pyridine}}$ [ ? ]\n(d) *cis*-2-methylcyclohexanol ($\\pm$) $\\xrightarrow{\\text{POCl}_3,\\;\\text{pyridine}}$ [ ? ]\nThe two diastereomers of 2-methylcyclohexanol give different major products with $\\text{POCl}_3$ in pyridine. Draw the products and explain the difference using chair conformations. What would you expect if *trans*-2-methylcyclohexanol were heated with $\\text{H}_2\\text{SO}_4$ instead?',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps08-q07',
            title: 'PS8 · Q7: Oxidation of alcohols (PCC, CrO3, Na2Cr2O7, Dess–Martin)',
            statement:
              'Oxidation. (a)–(e) Draw the product of each reaction, or write "no reaction":\n\n(a) hexan-1-ol $\\xrightarrow{\\text{PCC},\\;\\text{CH}_2\\text{Cl}_2}$ [ ? ]\n(b) hexan-1-ol $\\xrightarrow{\\text{CrO}_3,\\;\\text{H}_3\\text{O}^+}$ [ ? ]\n(c) cyclohexanol $\\xrightarrow{\\text{Na}_2\\text{Cr}_2\\text{O}_7,\\;\\text{CH}_3\\text{CO}_2\\text{H}}$ [ ? ]\n(d) 1-methylcyclohexan-1-ol $\\xrightarrow{\\text{Na}_2\\text{Cr}_2\\text{O}_7,\\;\\text{CH}_3\\text{CO}_2\\text{H}}$ [ ? ]\n(e) (*E*)-cinnamyl alcohol ($\\text{PhCH=CHCH}_2\\text{OH}$) $\\xrightarrow{\\text{Dess–Martin periodinane},\\;\\text{CH}_2\\text{Cl}_2}$ [ ? ]\n\n(f) Assign an oxidation state to carbon in $\\text{CH}_4$, $\\text{CH}_3\\text{OH}$, $\\text{H}_2\\text{C=O}$, $\\text{HCO}_2\\text{H}$ and $\\text{CO}_2$. Which of the reactions in this question and in Q4 are oxidations, and which are reductions?',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps08-q08',
            title: 'PS8 · Q8: TMS protecting group strategy for Grignard synthesis',
            statement:
              '3-Bromopropan-1-ol cannot be converted directly into a Grignard reagent.\n(a) Explain why.\n(b) Fill in the boxes in the route below, which uses a TMS protecting group to make 1-(3-hydroxypropyl)cyclohexan-1-ol:\n\n$$\\text{HOCH}_2\\text{CH}_2\\text{CH}_2\\text{Br} \\xrightarrow{(\\text{CH}_3)_3\\text{SiCl},\\;\\text{Et}_3\\text{N}} [\\;\\text{A}\\;] \\xrightarrow{\\text{Mg},\\;\\text{ether}} [\\;\\text{B}\\;] \\xrightarrow{1.\\;\\text{cyclohexanone} \\quad 2.\\;\\text{NH}_4\\text{Cl},\\;\\text{H}_2\\text{O}} [\\;\\text{C}\\;] \\xrightarrow{\\text{Bu}_4\\text{N}^+\\text{F}^-,\\;\\text{THF}} [\\;\\text{D}\\;]$$\n\n(c) Give a mechanism for removal of the TMS group by fluoride ion.',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps08-q09',
            title: 'PS8 · Q9: Reactivity of phenols and quinones',
            statement:
              'Phenols. Draw the product(s) of each reaction:\n\n(a) phenol $\\xrightarrow{\\text{Br}_2\\;(\\text{excess}),\\;\\text{H}_2\\text{O}}$ [ ? ]\n(b) phenol $\\xrightarrow{\\text{dilute HNO}_3}$ [ ? ]\n(c) 4-methylphenol (*p*-cresol) $\\xrightarrow{(\\text{CH}_3)_2\\text{C=CH}_2\\;(2\\;\\text{equiv}),\\;\\text{H}_3\\text{PO}_4}$ [ ? ]\n(d) phenol $\\xrightarrow{\\text{Na}_2\\text{Cr}_2\\text{O}_7,\\;\\text{H}_2\\text{SO}_4}$ [ ? ]\n(e) *p*-benzoquinone $\\xrightarrow{\\text{NaBH}_4}$ [ ? ]\n(f) phenol $\\xrightarrow{1.\\;\\text{NaOH} \\quad 2.\\;\\text{CH}_3\\text{I}}$ [ ? ]\n\nThen:\n(g) Explain why phenol reacts with bromine without a Lewis acid catalyst.\n(h) Give a mechanism for (c), explaining where the *tert*-butyl groups go.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps08-q10',
            title: 'PS8 · Q10: Multi-step syntheses involving alcohols',
            statement:
              'Show how each compound could be made from the starting material given. More than one step is needed:\n\n(a) 2-methylheptan-2-ol from hexan-1-ol\n(b) *cis*- and *trans*-cyclohexane-1,2-diol from cyclohexanol\n(c) *trans*-2-methylcyclohexan-1-ol from 1-methylcyclohexan-1-ol\n(d) 1-phenylethanol from benzene',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps08-q11',
            title: 'PS8 · Q11: Diagnosing failed alcohol reactions',
            statement:
              'Each of these proposed reactions fails to give the target compound as the main product. Explain why, and suggest a better method:\n\n(a) hexan-1-ol $\\xrightarrow{\\text{Na}_2\\text{Cr}_2\\text{O}_7,\\;\\text{H}_2\\text{SO}_4,\\;\\text{H}_2\\text{O}}$ target: hexanal\n(b) butan-2-ol $\\xrightarrow{\\text{H}_2\\text{SO}_4,\\;\\text{heat}}$ target: but-1-ene\n(c) 2-methylpropene $\\xrightarrow{\\text{H}_2\\text{O},\\;\\text{H}_2\\text{SO}_4}$ target: 2-methylpropan-1-ol\n(d) *trans*-2-methylcyclohexanol $\\xrightarrow{\\text{H}_2\\text{SO}_4,\\;\\text{heat}}$ target: ($\\pm$)-3-methylcyclohex-1-ene',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // PROBLEM SET 9: ETHERS, EPOXIDES, THIOLS & SULFIDES (WCH)
      // =========================================================================
      {
        id: 'org-ps09-ethers',
        title: 'PS9. Ethers, Epoxides, Crown Ethers, Thiols & Sulfides',
        briefing: {
          whatIs:
            'Síntesis de Williamson y alcoximercuración, ruptura ácida de éteres, síntesis y apertura regio-/estereoselectiva de epóxidos (ácida vs básica/nucleófila), éteres corona y química de tioles y sulfuros.',
          meaning:
            'La tensión de anillo de los epóxidos permite aperturas $S_N2$ con inversión de configuración; el medio (ácido vs básico) invierte la regioselectividad en epóxidos asimétricos.',
          usedFor:
            'Elegir la combinación óptima en Williamson, predecir productos *meso* vs racémicos desde alquenos $(Z)/(E)$ y diseñar rutas con epóxidos, tioles y sulfuros.',
          examples: [
            'MTBE debe hacerse con $t\\text{-BuO}^- + \\text{CH}_3\\text{I}$ (no $\\text{CH}_3\\text{O}^- + t\\text{-BuBr}$, que da $E2$).',
            '2,2-dimetiloxirano + $\\text{NaOCH}_3/\\text{MeOH}$ ataca el $\\text{CH}_2$; con $\\text{MeOH}/\\text{H}_2\\text{SO}_4$ ataca el carbono $3^\\circ$.',
          ],
          keyReactions: [
            'Williamson ($\\text{RO}^- + \\text{R\'X}$ $1^\\circ$/Me) y ciclación intramolecular de halohidrinas/haloalcoholes.',
            'Ruptura ácida con $\\text{HI/HBr}$: $S_N2$ en $1^\\circ/2^\\circ$, $S_N1$ en $3^\\circ$, nunca rompe $\\text{C}_{sp^2}\\text{–O}$ arílico.',
            'Epoxidación (*m*CPBA, *syn*) y apertura con $\\text{H}_3\\text{O}^+$, $\\text{HX}$, $\\text{RO}^-$, $\\text{RMgBr}$, $\\text{NH}_3$, $\\text{RS}^-$.',
            'Éteres corona (12-crown-4 $\\to \\text{Li}^+$, 15-crown-5 $\\to \\text{Na}^+$, 18-crown-6 $\\to \\text{K}^+$) para activar aniones desnudos.',
            'Tioles vía tiourea, oxidación $\\text{RSH} \\leftrightarrow \\text{RSSR}$ y oxidación de sulfuros a sulfóxidos/sulfonas.',
          ],
        },
        exercises: [
          {
            id: 'org-ps09-q01',
            title: 'PS9 · Q1: Nomenclature of ethers, epoxides, thiols and sulfides',
            statement:
              '(a)–(h) Name each compound. (i)–(l) Draw the structures.\n\n(a) $(\\text{CH}_3)_2\\text{CH–O–CH(CH}_3)_2$\n(b) $\\text{CH}_3\\text{CH}_2\\text{–O–CH=CH}_2$\n(c) cyclohexyl methyl ether ($\\text{C}_6\\text{H}_{11}\\text{OCH}_3$)\n(d) $(\\text{CH}_3)_3\\text{C–O–CH}_3$\n(e) 1-methoxy-4-nitrobenzene ($4\\text{-O}_2\\text{N–C}_6\\text{H}_4\\text{–OCH}_3$)\n(f) 2-ethyloxirane (1,2-epoxybutane)\n(g) $(\\text{CH}_3)_2\\text{CHSH}$\n(h) $\\text{C}_6\\text{H}_5\\text{SCH}_3$\n(i) tetrahydrofuran (THF)\n(j) 1,4-dioxane\n(k) diethyl disulfide\n(l) dimethyl sulfoxide (DMSO)',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps09-q02',
            title: 'PS9 · Q2: Williamson ether synthesis & reactivity ranking',
            statement:
              '(a)–(d) Each ether could in principle be made from two different combinations of alkoxide and alkyl halide. Choose the better combination and explain why the other one fails:\n\n(a) *tert*-butyl ethyl ether\n(b) ethyl phenyl ether\n(c) cyclohexyl methyl ether\n(d) benzyl isopropyl ether\n\n(e) Draw the product of the reaction of 4-chlorobutan-1-ol with $\\text{NaH}$ in THF.\n(f) Rank iodomethane, 1-bromobutane, 2-bromo-2-methylpropane and bromobenzene in order of reactivity in the Williamson synthesis.',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps09-q03',
            title: 'PS9 · Q3: Alternative ether syntheses (acid dehydration, alkoxymercuration, Ag2O)',
            statement:
              'Draw the product of each reaction. For (a), give a mechanism and explain why the method is limited to symmetrical ethers of primary alcohols:\n\n(a) ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) $\\xrightarrow{\\text{H}_2\\text{SO}_4,\\;140\\;^\\circ\\text{C}}$ [ ? ]\n(b) 1-methylcyclopentene $\\xrightarrow{1.\\;\\text{Hg(O}_2\\text{CCF}_3)_2,\\;\\text{CH}_3\\text{OH} \\quad 2.\\;\\text{NaBH}_4}$ [ ? ]\n(c) styrene ($\\text{PhCH=CH}_2$) $\\xrightarrow{1.\\;\\text{Hg(OAc)}_2,\\;\\text{CH}_3\\text{CH}_2\\text{OH} \\quad 2.\\;\\text{NaBH}_4}$ [ ? ]\n(d) cyclohexanol $\\xrightarrow{\\text{CH}_3\\text{I},\\;\\text{Ag}_2\\text{O}}$ [ ? ]',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps09-q04',
            title: 'PS9 · Q4: Acidic cleavage of ethers (HI, HBr, CF3CO2H)',
            statement:
              'Acidic cleavage of ethers. Draw the products of each reaction and say whether the $\\text{C–O}$ bond is broken by an $S_N1$, $S_N2$ or $E1$ reaction:\n\n(a) $(R)$-2-methoxybutane $\\xrightarrow{\\text{HI (1 equiv)}}$ [ ? ]\n(b) anisole ($\\text{PhOCH}_3$) $\\xrightarrow{\\text{HBr},\\;\\text{heat}}$ [ ? ]\n(c) *tert*-butyl ethyl ether $\\xrightarrow{\\text{HBr}}$ [ ? ]\n(d) *tert*-butyl ethyl ether $\\xrightarrow{\\text{CF}_3\\text{CO}_2\\text{H},\\;0\\;^\\circ\\text{C}}$ [ ? ]\n(e) tetrahydrofuran (THF) $\\xrightarrow{\\text{HBr (excess)},\\;\\text{heat}}$ [ ? ]\n\n(f) Explain why the alcohol in (a) has the same configuration as the starting ether, and why (b) gives no bromobenzene.',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps09-q05',
            title: 'PS9 · Q5: Stereospecific epoxide formation (mCPBA & halohydrin cyclisation)',
            statement:
              '(a), (b) Draw the epoxide formed from each isomer of hex-3-ene, and say whether each is chiral:\n- (a) $(Z)$-hex-3-ene $\\xrightarrow{\\textit{m}\\text{CPBA},\\;\\text{CH}_2\\text{Cl}_2}$ [ ? ]\n- (b) $(E)$-hex-3-ene $\\xrightarrow{\\textit{m}\\text{CPBA},\\;\\text{CH}_2\\text{Cl}_2}$ [ ? ]\n\n(c) Fill in the boxes: cyclopentene $\\xrightarrow{\\text{Br}_2,\\;\\text{H}_2\\text{O}}$ [ ? ] $\\xrightarrow{\\text{NaOH},\\;\\text{H}_2\\text{O}}$ [ ? ]\n(d) *trans*-2-Chlorocyclohexan-1-ol gives cyclohexene oxide rapidly with $\\text{NaOH}$, but the *cis* isomer does not. Explain.',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps09-q06',
            title: 'PS9 · Q6: Acid-catalysed ring opening of epoxides',
            statement:
              'Acid-catalysed ring opening. Draw the main product(s), showing stereochemistry:\n\n(a) cyclopentene oxide $\\xrightarrow{\\text{H}_3\\text{O}^+}$ [ ? ]\n(b) 1-methylcyclopentene oxide $\\xrightarrow{\\text{HCl},\\;\\text{ether}}$ [ ? ]\n(c) 2,2-dimethyloxirane $\\xrightarrow{\\text{HBr},\\;\\text{ether}}$ [ ? ]\n(d) 2-methyloxirane $\\xrightarrow{\\text{HCl},\\;\\text{ether}}$ [ ? ]\n\n(e) The two epoxides from Q5(a) and (b) are each treated with dilute aqueous acid. Which gives a *meso* diol and which a racemic diol? Explain.',
            timeLimitMinutes: 14,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps09-q07',
            title: 'PS9 · Q7 (Sheet Q6b): Epoxide ring opening by bases and nucleophiles',
            statement:
              'Ring opening by bases and nucleophiles. Draw the product of each reaction (showing stereochemistry where relevant):\n\n(a) cyclohexene oxide $\\xrightarrow{\\text{NaOCH}_3,\\;\\text{CH}_3\\text{OH}}$ [ ? ]\n(b) 2,2-dimethyloxirane $\\xrightarrow{\\text{NaOCH}_3,\\;\\text{CH}_3\\text{OH}}$ [ ? ]\n(c) 2,2-dimethyloxirane $\\xrightarrow{\\text{CH}_3\\text{OH},\\;\\text{H}_2\\text{SO}_4\\;(\\text{cat.})}$ [ ? ]\n(d) oxirane (ethylene oxide) $\\xrightarrow{1.\\;\\text{PhMgBr, ether} \\quad 2.\\;\\text{H}_3\\text{O}^+}$ [ ? ]\n(e) $(S)$-2-methyloxirane $\\xrightarrow{1.\\;\\text{CH}_3\\text{MgBr, ether} \\quad 2.\\;\\text{H}_3\\text{O}^+}$ [ ? ]\n(f) 2-methyloxirane $\\xrightarrow{\\text{NH}_3,\\;\\text{H}_2\\text{O}}$ [ ? ]\n(g) cyclohexene oxide $\\xrightarrow{\\text{NaSCH}_3,\\;\\text{CH}_3\\text{OH}}$ [ ? ]\n\n(h) Compare (b) and (c): why do they give different regioisomers?\n(i) Why is the configuration retained in (e)?\n(j) Why is reaction (d) useful in synthesis?',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps09-q08',
            title: 'PS9 · Q8: Crown ethers and phase-transfer / naked-anion catalysis',
            statement:
              'Crown ethers:\n(a) Draw 18-crown-6. Which alkali-metal ion does it bind most strongly, and which crown ethers would you choose for $\\text{Li}^+$ and $\\text{Na}^+$?\n(b) Potassium permanganate ($\\text{KMnO}_4$) is insoluble in benzene, but dissolves when 18-crown-6 is added. Explain.\n(c) $\\text{KF}$ reacts very slowly with 1-bromooctane in acetonitrile ($\\text{CH}_3\\text{CN}$), but rapidly when 18-crown-6 is added. Draw the product and explain the rate increase.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps09-q09',
            title: 'PS9 · Q9: Thiols, disulfides, sulfides, sulfoxides and sulfones',
            statement:
              'Thiols and sulfides. Fill in the boxes and draw the products:\n\n(a) 1-bromobutane $\\xrightarrow{\\text{NaSH},\\;\\text{ethanol}}$ [ ? ]\n(b) 1-bromobutane $\\xrightarrow{(\\text{H}_2\\text{N})_2\\text{C=S}}$ [ ? ] $\\xrightarrow{\\text{NaOH},\\;\\text{H}_2\\text{O}}$ [ ? ]\n(c) butane-1-thiol $\\xrightarrow{\\text{I}_2}$ [ ? ]\n(d) dipropyl disulfide ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{SSCH}_2\\text{CH}_2\\text{CH}_3$) $\\xrightarrow{\\text{Zn},\\;\\text{HCl}}$ [ ? ]\n(e) benzenethiol ($\\text{PhSH}$) $\\xrightarrow{1.\\;\\text{NaH} \\quad 2.\\;\\text{CH}_3\\text{I}}$ [ ? ]\n(f) dimethyl sulfide ($\\text{CH}_3\\text{SCH}_3$) $\\xrightarrow{\\text{CH}_3\\text{I}}$ [ ? ]\n(g) methyl phenyl sulfide ($\\text{PhSCH}_3$) $\\xrightarrow{\\text{H}_2\\text{O}_2\\;(1\\;\\text{equiv}),\\;25\\;^\\circ\\text{C}}$ [ ? ] $\\xrightarrow{\\text{CH}_3\\text{CO}_3\\text{H}}$ [ ? ]\n\nThen:\n(h) Explain why route (b) is often preferred to (a) for making a thiol.\n(i) $\\text{CH}_3\\text{SH}$ has $\\text{p}K_a\\;10.3$ and $\\text{CH}_3\\text{OH}$ has $\\text{p}K_a\\;15.5$. Explain the difference, and explain why $\\text{CH}_3\\text{S}^-$ is a better nucleophile but a weaker base than $\\text{CH}_3\\text{O}^-$.',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'org-ps09-q10',
            title: 'PS9 · Q10: Multi-step syntheses with ethers, epoxides and disulfides',
            statement:
              'Show how each compound could be made from the starting material given. More than one step is needed:\n\n(a) *trans*-2-methoxycyclohexan-1-ol from cyclohexene\n(b) 2-phenylethan-1-ol from bromobenzene\n(c) 1-methoxy-2-methylpropan-2-ol from 2-methylpropene\n(d) dibutyl disulfide from butan-1-ol',
            timeLimitMinutes: 16,
            hint: '',
            solution: '',
            examPattern: '',
            isKeyExercise: true,
          },
          {
            id: 'org-ps09-q11',
            title: 'PS9 · Q11: Diagnosing failed ether, epoxide and thiol reactions',
            statement:
              'Each of these proposed reactions fails to give the target as the main product. Explain why, and suggest a better method:\n\n(a) $\\text{CH}_3\\text{O}^-\\text{Na}^+ + \\text{2-bromo-2-methylpropane} \\xrightarrow{\\text{CH}_3\\text{OH}}$ target: MTBE (*tert*-butyl methyl ether)\n(b) 2,2-dimethyloxirane $\\xrightarrow{\\text{CH}_3\\text{OH},\\;\\text{H}_2\\text{SO}_4\\;(\\text{cat.})}$ target: 1-methoxy-2-methylpropan-2-ol\n(c) cyclohexene $\\xrightarrow{1.\\;\\textit{m}\\text{CPBA} \\quad 2.\\;\\text{H}_3\\text{O}^+}$ target: *cis*-cyclohexane-1,2-diol\n(d) 1-bromopropane $\\xrightarrow{\\text{NaSH (1 equiv)}}$ target: propane-1-thiol',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },
    ],
  };
}
