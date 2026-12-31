import { SubjectConfig } from '../types/campaign';

/**
 * Crystallography (URV — Prof. M. Aguiló / Dr. J. J. Carvajal)
 * Complete 5-unit URV syllabus + all Problems and Practices (Sets 1–15 + Practices 1–4).
 * Statements only — dynamic step-by-step resolution via Gemini API.
 * Exercises requiring symmetry element drawing, stereographic projections, crystal plane projections,
 * or Ewald/Wulff constructions carry `requiresSymmetryDrawing: true`.
 */
export function buildCristalografiaSubject(): SubjectConfig {
  return {
    subjectId: 'cristalografia',
    subjectName: 'Cristalografía',
    shortCode: 'CRIS',
    priorityLabel: 'ALTA',
    studyMode: 'pattern_factory',
    generalInfo:
      'Material de prácticas, tablas de los 32 grupos puntuales / 14 redes de Bravais y boletines (Sets 1–15 y Prácticas 1–4) en Moodle.\nBibliografía: **M. Aguiló (URV), C. Hammond, J.J. Rousseau, International Tables Vol. I**.\nExámenes: **11 ene (15:00)** (1ª Conv — 55%) · **03 feb (15:30)** (2ª Conv — 100%, **Objetivo 10**).',
    doctrineNote: 'Fábrica de patrones repetitivos y proyecciones de simetría rumbo al 10.',
    calendarRuleNote: 'Constante hasta el 11 ene y refuerzo del 21 ene al 3 feb.',
    weight: 24,
    firstExamDate: '2027-01-11',
    secondExamDate: '2027-02-03',
    requiresMandatoryBriefing: false,
    accentHex: '#FACC15',
    formulaSheet: [
      '$n\\lambda = 2d_{hkl}\\sin\\theta \\qquad \\sin^2\\theta = \\dfrac{\\lambda^2}{4a^2}(h^2+k^2+l^2)$',
      '$\\dfrac{1}{d_{hkl}^2} = \\dfrac{h^2+k^2+l^2}{a^2} \\;(\\text{cúbico}) \\qquad \\dfrac{1}{d_{hkl}^2} = \\dfrac{h^2+k^2}{a^2} + \\dfrac{l^2}{c^2} \\;(\\text{tetragonal})$',
      '$\\dfrac{1}{d_{hkl}^2} = \\dfrac{4}{3}\\dfrac{h^2+hk+k^2}{a^2} + \\dfrac{l^2}{c^2} \\;(\\text{hexagonal}) \\qquad \\dfrac{1}{d_{hkl}^2} = \\dfrac{h^2}{a^2\\sin^2\\beta} + \\dfrac{k^2}{b^2} + \\dfrac{l^2}{c^2\\sin^2\\beta} - \\dfrac{2hl\\cos\\beta}{ac\\sin^2\\beta} \\;(\\text{monoclínico})$',
      '$\\rho = \\dfrac{Z \\cdot M}{N_A \\cdot V_{\\text{celda}}} \\qquad F_{hkl} = \\sum_{j=1}^{N} f_j\\,e^{2\\pi i(hx_j + ky_j + lz_j)}$',
    ],
    formulaSections: [
      {
        id: 'cris-sec-1',
        title: 'Red Directa, Red Recíproca y Espaciado d(hkl)',
        formulas: [
          '$V_c = abc\\sqrt{1 - \\cos^2\\alpha - \\cos^2\\beta - \\cos^2\\gamma + 2\\cos\\alpha\\cos\\beta\\cos\\gamma}$',
          '$\\text{Cúbico: } \\dfrac{1}{d_{hkl}^2} = \\dfrac{h^2+k^2+l^2}{a^2} \\qquad \\text{Tetragonal: } \\dfrac{1}{d_{hkl}^2} = \\dfrac{h^2+k^2}{a^2} + \\dfrac{l^2}{c^2} \\qquad \\text{Ortorrómbico: } \\dfrac{1}{d_{hkl}^2} = \\dfrac{h^2}{a^2} + \\dfrac{k^2}{b^2} + \\dfrac{l^2}{c^2}$',
          '$\\text{Hexagonal: } \\dfrac{1}{d_{hkl}^2} = \\dfrac{4}{3}\\left(\\dfrac{h^2+hk+k^2}{a^2}\\right) + \\dfrac{l^2}{c^2} \\qquad \\text{Monoclínico: } \\dfrac{1}{d_{hkl}^2} = \\dfrac{h^2}{a^2\\sin^2\\beta} + \\dfrac{k^2}{b^2} + \\dfrac{l^2}{c^2\\sin^2\\beta} - \\dfrac{2hl\\cos\\beta}{ac\\sin^2\\beta}$',
        ],
      },
      {
        id: 'cris-sec-2',
        title: 'Ley de Bragg, Empaquetamiento, Densidad y Factor de Estructura',
        formulas: [
          '$n\\lambda = 2d_{hkl}\\sin\\theta \\qquad \\rho = \\dfrac{Z \\cdot M}{N_A \\cdot V_{\\text{celda}}}, \\quad N_A = 6.023\\times 10^{23}\\ \\text{mol}^{-1}$',
          '$\\text{Contacto esferas cúbicas: } P \\implies a = 2R; \\quad I\\text{ (BCC)} \\implies a\\sqrt{3} = 4R; \\quad F\\text{ (FCC)} \\implies a\\sqrt{2} = 4R$',
          '$F_{hkl} = \\sum_{j=1}^{N} f_j\\,e^{2\\pi i(hx_j + ky_j + lz_j)}$',
          '$\\text{Presencia: } P \\to \\text{todos}; \\quad I \\to h+k+l = 2n; \\quad F \\to h,k,l \\text{ igual paridad}; \\quad C \\to h+k = 2n$',
        ],
      },
    ],
    bookChapters: [
      {
        id: 'cris-cap-1',
        title: 'Indexación rápida de polvo cúbico (P, BCC, FCC)',
        status: 'pending',
        notes:
          'Secuencias de $N = h^2+k^2+l^2$:\n- **Cúbica $P$:** $1, 2, 3, 4, 5, 6, 8$ (falta el $7$).\n- **Cúbica $I$ (BCC):** $2, 4, 6, 8, 10, 12, 14$ (cocientes $1,2,3,4,5,6,7$ — ¡sí aparece el 7º término!).\n- **Cúbica $F$ (FCC):** $3, 4, 8, 11, 12, 16$ (cocientes $1 : 1.333 : 2.667 : 3.667$).',
      },
    ],
    topics: [
      // =========================================================================
      // TOPIC 1: CRYSTALLINE STATE, DIRECT & RECIPROCAL LATTICE (Sets 1, 2 & 15.4)
      // =========================================================================
      {
        id: 'cris-t01-direct-reciprocal-lattice',
        title: '1. Crystalline State, Direct and Reciprocal Lattice (Sets 1 & 2)',
        briefing: {
          whatIs:
            'Vectores periódicos de la red directa $(\\vec{a}, \\vec{b}, \\vec{c})$ y recíproca $(\\vec{a}^*, \\vec{b}^*, \\vec{c}^*)$, índices de filas $[uvw]$ y planos de Miller $(hkl)$, zonas, ángulos y distancias $d_{hkl}$.',
          meaning:
            'El vector recíproco $\\vec{r}^*_{hkl} = h\\vec{a}^* + k\\vec{b}^* + l\\vec{c}^*$ es siempre perpendicular al plano $(hkl)$ y su módulo vale $1/d_{hkl}$.',
          usedFor:
            'Calcular volúmenes de celda, parámetros recíprocos, índices de Miller, ejes de zona $[uvw] = (h_1 k_1 l_1)\\times(h_2 k_2 l_2)$ y ángulos entre direcciones y planos.',
          examples: [
            'Condición de zona: $hu + kv + lw = 0 \\qquad |\\vec{r}^*_{hkl}| = \\dfrac{1}{d_{hkl}}$',
          ],
        },
        exercises: [
          {
            id: 'cris-01-01',
            title: 'Set 1 · 1.1: Vector product and scalar triple product in non-orthogonal lattices',
            statement:
              'The vectors that define the crystalline network, $\\vec{a}, \\vec{b}, \\vec{c}$, are not unit vectors and in general are not orthogonal.\na) Find the analytical expression of the **vector product** of two direct-lattice vectors $[u_1\\ v_1\\ w_1]$ and $[u_2\\ v_2\\ w_2]$.\nb) Find the analytical expression of the **scalar triple product** of 3 vectors $\\vec{t}_1, \\vec{t}_2, \\vec{t}_3$ and explain its geometrical meaning.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-02',
            title: 'Set 1 · 1.2: Angle between [100] and [111] in the cubic system',
            statement:
              'Calculate the angle between $[1\\ 0\\ 0]$ and $[1\\ 1\\ 1]$ in the cubic system ($a = b = c$, $\\alpha = \\beta = \\gamma = 90^\\circ$).',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-03',
            title: 'Set 1 · 1.3: Angle between [100] and [111] in the tetragonal system',
            statement:
              'Calculate the angle between $[1\\ 0\\ 0]$ and $[1\\ 1\\ 1]$ in the tetragonal system ($a = b \\neq c$, $\\alpha = \\beta = \\gamma = 90^\\circ$).',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-04',
            title: 'Set 1 · 1.4: Row [uvw] through two points and Miller indices (hkl) through three points',
            statement:
              'a) Which is the direction or row $[u\\ v\\ w]$ passing through the points of coordinates $(7, 5, 2)$ and $(5, 8, 2)$?\nb) Find the Miller indices $(h\\ k\\ l)$ of the plane passing through the points $(2, 0, 0)$, $(0, 3, 0)$ and $(0, 0, 5)$.\nc) Is the row $[1\\ 0\\ 0]$ always parallel to the normal (director vector) of the plane $(1\\ 0\\ 0)$?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-05',
            title: 'Set 1 · 1.5: Plane containing [110] and [001] in tetragonal and hexagonal systems',
            statement:
              'a) Calculate the Miller indices of the reticular plane containing the reticular rows $[110]$ and $[001]$. Give the answer for the tetragonal and for the hexagonal system.\nb) What angle is there between the normal vector of the found plane and the direction $[100]$, in the tetragonal system and in the hexagonal system?',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-06',
            title: 'Set 1 · 1.6: Angle between [100] and [110] and cell volume in a hexagonal crystal',
            statement:
              'In the hexagonal system with $a = 6\\ \\text{\\AA}$, $b = 6\\ \\text{\\AA}$, $c = 4\\ \\text{\\AA}$, $\\alpha = \\beta = 90^\\circ$ and $\\gamma = 120^\\circ$: calculate the angle between $[1\\ 0\\ 0]$ and $[1\\ 1\\ 0]$, and calculate the volume of the unit cell.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-07',
            title: 'Set 1 · 1.7: Volume of parallelepiped defined by [110], [1̅10] and [001] in monoclinic system',
            statement:
              'Determine the volume of the parallelepiped defined by the vectors $[110]$, $[\\bar{1}10]$ and $[001]$ in the monoclinic system with $a = 3\\ \\text{\\AA}$, $b = 6\\ \\text{\\AA}$, $c = 9\\ \\text{\\AA}$, and $\\beta = 100^\\circ$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-08',
            title: 'Set 1 · 1.8: Reciprocal parameters and d₁₁₀, d₁₀₀ in hexagonal lattice',
            statement:
              'In the hexagonal system with $a = 6\\ \\text{\\AA}$, $b = 6\\ \\text{\\AA}$, $c = 4\\ \\text{\\AA}$, $\\alpha = \\beta = 90^\\circ$, $\\gamma = 120^\\circ$:\na) Determine $a^*, b^*, c^*$ and $\\alpha^*, \\beta^*, \\gamma^*$.\nb) Determine the distance between parallel planes $d_{110}$ and $d_{100}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-09',
            title: 'Set 1 · 1.9: Reciprocal parameters and d₀₁₀, d₀₀₁ in monoclinic lattice',
            statement:
              'In the monoclinic system with $a = 3\\ \\text{\\AA}$, $b = 6\\ \\text{\\AA}$, $c = 9\\ \\text{\\AA}$, and $\\beta = 100^\\circ$:\na) Determine $a^*, b^*, c^*$ and $\\alpha^*, \\beta^*, \\gamma^*$.\nb) Determine the distance between parallel planes $d_{010}$ and $d_{001}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-10',
            title: 'Set 1 · 1.10: Reciprocal lattice parameters in orthorhombic system',
            statement:
              'In the orthorhombic system with $a = 7\\ \\text{\\AA}$, $b = 5\\ \\text{\\AA}$, $c = 12\\ \\text{\\AA}$, $\\alpha = \\beta = \\gamma = 90^\\circ$, determine the parameters of the reciprocal lattice.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-11',
            title: 'Set 1 · 1.11: Reciprocal vs direct lattice parameters in the tetragonal system',
            statement:
              'Determine the parameters of the reciprocal lattice as a function of the parameters of the direct lattice in the tetragonal system.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-12',
            title: 'Set 1 · 1.12: Reciprocal vs direct lattice parameters in the cubic system',
            statement:
              'Determine the parameters of the reciprocal lattice as a function of the parameters of the direct lattice in the cubic system.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-13',
            title: 'Set 1 · 1.13: Miller indices of plane passing through (2,0,0), (1,1,0) and (0,0,1)',
            statement:
              'Calculate the Miller indices of the reticular plane that passes through the points $(2, 0, 0)$, $(1, 1, 0)$ and $(0, 0, 1)$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-14',
            title: 'Set 1 · 1.14: Plane containing [111] and [110] and angle with [001] (cubic, tetragonal, hexagonal)',
            statement:
              'Calculate the Miller indices of the reticular plane containing the rows $[111]$ and $[110]$. Give the answer in the cubic, tetragonal, and hexagonal systems, and calculate the angle between the normal vector of the plane and the row $[001]$ in each case.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-15',
            title: 'Set 1 · 1.15: Pairwise intersection directions of planes (100), (120) and (211)',
            statement:
              'Calculate the directions $[uvw]$ defined by the pairwise intersections of planes $(100)$, $(120)$ and $(211)$. Are these three planes parallel to the same zone direction? Why?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-16',
            title: 'Set 1 · 1.16: Angle between faces (111) and (1̅11) in the cubic system',
            statement:
              'Calculate the angle between the faces $(111)$ and $(\\bar{1}11)$ in the cubic system.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-17',
            title: 'Set 1 · 1.17: Angle between planes (110) and (1̅10) in three crystal systems',
            statement:
              'Calculate the angle between the planes $(110)$ and $(\\bar{1}10)$ in the systems:\na) $a = b \\neq c,\\; \\alpha = \\beta = 90^\\circ,\\; \\gamma = 120^\\circ$\nb) $a \\neq b \\neq c,\\; \\alpha = \\beta = 90^\\circ,\\; \\gamma = 114^\\circ$\nc) $a = b = c,\\; \\alpha = \\beta = \\gamma = 90^\\circ$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-18',
            title: 'Set 1 · 1.18: Volume enclosed by rows [110], [100] and [001] in hexagonal system',
            statement:
              'Calculate the volume of the parallelepiped enclosed by the rows $[110]$, $[100]$ and $[001]$ in the hexagonal system with $a = b = 3\\ \\text{\\AA}$, $c = 6\\ \\text{\\AA}$, $\\alpha = \\beta = 90^\\circ$, $\\gamma = 120^\\circ$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-01-19',
            title: 'Set 1 · 1.19: Common edge of (110) and (1̅10) and plane containing [111] and [110]',
            statement:
              'a) Which is the common edge (zone axis) to $(110)$ and $(\\bar{1}10)$?\nb) Which is the plane that contains the rows $[111]$ and $[110]$?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-01',
            title: 'Set 2 · 2.1: Analytical reciprocal parameters and d_hkl formula in the monoclinic system',
            statement:
              'In the monoclinic system ($a \\neq b \\neq c$, $\\alpha = \\gamma = 90^\\circ$, $\\beta > 90^\\circ$):\na) Calculate the parameters of the reciprocal lattice $a^*, b^*, c^*$ and $\\alpha^*, \\beta^*, \\gamma^*$ as functions of the direct lattice parameters.\nb) Find the expression of $d_{hkl}$ as a function of the direct lattice parameters and Miller indices $h, k, l$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-02',
            title: 'Set 2 · 2.2: Miller indices and perpendicular reciprocal vector in a triclinic crystal',
            statement:
              'In a triclinic crystal ($a \\neq b \\neq c$, $\\alpha \\neq \\beta \\neq \\gamma$), find the Miller indices of the plane passing through $(2,0,0)$, $(0,1,0)$ and $(0,0,3)$. Find also a reciprocal-lattice vector perpendicular to that plane.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-03',
            title: 'Set 2 · 2.3: Angle between [001] and normal to (001) in orthorhombic vs monoclinic crystals',
            statement:
              'Calculate the angle between $[0\\ 0\\ 1]$ and the normal to the plane $(0\\ 0\\ 1)$ in:\na) Orthorhombic crystals ($a \\neq b \\neq c$, $\\alpha = \\beta = \\gamma = 90^\\circ$).\nb) Monoclinic crystals ($a \\neq b \\neq c$, $\\alpha = \\gamma = 90^\\circ$, $\\beta = 106^\\circ$).',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-04',
            title: 'Set 2 · 2.4: Determination of Miller indices (hkl) from interfacial angles in orthorhombic crystal',
            statement:
              'In an orthorhombic crystal with axial ratio $a : b : c = 0.813 : 1 : 1.003$, a plane $(h\\ k\\ l)$ forms interfacial angles $(001)\\wedge(hkl) = 53.5^\\circ$, $(010)\\wedge(hkl) = 77.55^\\circ$, and $(100)\\wedge(hkl) = 39.25^\\circ$. Determine the Miller indices $(h\\ k\\ l)$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-05',
            title: 'Set 2 · 2.5: Zone axis of (112) and (341) and common face between two zones',
            statement:
              'a) Find the indices of the zone defined by the faces $(1\\ 1\\ 2)$ and $(3\\ 4\\ 1)$.\nb) Indicate whether the face $(1\\ 1\\ 2)$ belongs to the zone $[\\bar{2}\\ 0\\ 1]$.\nc) Which face $(h\\ k\\ l)$ is common to both zones $[\\bar{7}\\ 5\\ 1]$ and $[2\\ 0\\ \\bar{1}]$?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-06',
            title: 'Set 2 · 2.6: Reciprocal lattice parameters and d_hkl expression in a cubic crystal',
            statement:
              'In a cubic lattice ($a = b = c$, $\\alpha = \\beta = \\gamma = 90^\\circ$):\na) Calculate the reciprocal lattice parameters as a function of $a$.\nb) Derive the expression of $d_{hkl}$ in terms of $a$ and $(h\\ k\\ l)$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-07',
            title: 'Set 2 · 2.7: Angle between direction [111] and plane (111) in cubic vs tetragonal crystals',
            statement:
              'Find the angle between the direction $[111]$ and the plane $(111)$ (or its normal) in:\na) A cubic crystal.\nb) A tetragonal crystal with $a = 5.67\\ \\text{\\AA}$ and $c = 12.70\\ \\text{\\AA}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-08',
            title: 'Set 2 · 2.8: Basis transformation matrices between two crystallographic settings',
            statement:
              'An investigator (II) reviewing the results of another investigator (I) concludes that:\n- Axis $\\vec{a}_{\\text{I}}$ corresponds to axis $\\vec{b}_{\\text{II}}$\n- Axis $\\vec{b}_{\\text{I}}$ corresponds to axis $\\vec{c}_{\\text{II}}$\n- Axis $\\vec{c}_{\\text{I}}$ corresponds to axis $\\vec{a}_{\\text{II}}$\n\nFind the transformation matrix from reference system I to II, and its inverse from II to I.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-09',
            title: 'Set 2 · 2.9: Cozonal demonstration for (111), (231) and (12̅4) and angle with [100]',
            statement:
              'Demonstrate that the faces $(111)$, $(231)$ and $(1\\bar{2}4)$ belong to the same zone. Find the indices of this zone axis and calculate the angle it forms with $[100]$ in the cubic system.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-10',
            title: 'Set 2 · 2.10 ( & 4.4): Determination of (hk0) and (hk̅0) from 53°10\' angle in tetragonal crystal',
            statement:
              'In the tetragonal system ($a = b \\neq c$, $\\alpha = \\beta = \\gamma = 90^\\circ$), the angle between the normals to the faces $(hk0)$ and $(h\\bar{k}0)$ is $53^\\circ 10\'$ ($53.2^\\circ$). Calculate the integer Miller indices $h$ and $k$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-11',
            title: 'Set 2 · 2.11: Distances |AB| and |BC| in fractional hexagonal coordinates',
            statement:
              'In the hexagonal system ($a = b \\neq c$, $\\alpha = \\beta = 90^\\circ$, $\\gamma = 120^\\circ$), consider the fractional coordinate points $A(0,0,0)$, $B(1/3, 2/3, 0)$ and $C(1,1,0)$. Calculate the distances $|AB|$ and $|BC|$ in terms of $a$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-02-12',
            title: 'Set 2 · 2.12: Interplanar spacings d₁₀₀ and d₁₁₀ in the hexagonal system',
            statement:
              'In a crystal of the hexagonal system ($a = b \\neq c$, $\\alpha = \\beta = 90^\\circ$, $\\gamma = 120^\\circ$), derive the interplanar distances $d_{100}$ and $d_{110}$ in terms of $a$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-04-02',
            title: 'Set 4 · 4.2: Angle between (110) and [110] in monoclinic (β = 140°) vs orthorhombic',
            statement:
              'Calculate the angle between the plane $(110)$ (or its normal) and the direction $[110]$:\na) In the monoclinic system (2nd setting) with $a = 2b$, $c = 3b$ and $\\beta = 140^\\circ$.\nb) In the orthorhombic system with $a = 2b$ and $c = 3b$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-15-04',
            title: 'Set 15 · 15.4: Angle between [001] and [113] in hexagonal Be and common face of zones [113] & [213]',
            statement:
              'Calculate the angle between $[001]$ and $[113]$ in a hexagonal beryllium crystal with $a = b = 2.28\\ \\text{\\AA}$, $c = 3.57\\ \\text{\\AA}$, $\\alpha = \\beta = 90^\\circ$, $\\gamma = 120^\\circ$. Also find the face $(hkl)$ that belongs to both zones $[113]$ and $[213]$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: SYMMETRY OPERATIONS & POINT GROUPS (Sets 3, 4, 9.3, 15.5 & Practice 1)
      // =========================================================================
      {
        id: 'cris-t02-point-groups',
        title: '2. Symmetry Operations and Crystallographic Point Groups (Sets 3, 4 & Practice 1)',
        briefing: {
          whatIs:
            'Operaciones de simetría puntual (ejes propios $1,2,3,4,6$, inversión $\\bar{1}$, reflexión $m$, ejes de inversión $\\bar{3}, \\bar{4}, \\bar{6}$), los 32 grupos puntuales, proyección estereográfica y formas cristalinas $\{hkl\}$.',
          meaning:
            'La multiplicidad del grupo puntual fija el número máximo de caras equivalentes en posición general; en posiciones especiales (sobre planos $m$ o ejes) el número de caras se divide.',
          usedFor:
            'Dibujar proyecciones estereográficas paso a paso, deducir grupos generados al combinar ejes/planos/centro de inversión e indexar todas las caras de una forma $\{hkl\}$.',
          examples: [
            'Teorema de Euler/combinación: dos planos $m$ a ángulo $\\alpha$ generan un eje de rotación de ángulo $2\\alpha$',
          ],
        },
        exercises: [
          {
            id: 'cris-p1-01',
            title: 'Practice 1 · P1.1: Stereographic projection of point group mmm and forms {hkl}, {110}',
            statement:
              'Represent the point group $mmm$ and make its stereographic projection. Indicate the multiplicity (order) of the group.\na) Applying the symmetry elements to a general face $(hkl)$, obtain the number of equivalent faces and their indices.\nb) Applying the symmetry elements to $(110)$, obtain the number of equivalent faces, give all their indices, and explain the relationship with the group multiplicity.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-02',
            title: 'Practice 1 · P1.2: Stereographic projection of point group 222 and forms {110}, {111}',
            statement:
              'Represent the point group $222$ and make its stereographic projection. Indicate the multiplicity of the group.\na) Apply the symmetry elements to $(110)$ and give the indices of all faces obtained.\nb) Apply the symmetry elements to $(111)$ to obtain all faces of $\{111\}$, give their indices, and explain the relationship between group multiplicity and number of faces.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-03',
            title: 'Practice 1 · P1.3: Stereographic projection of point group 2/m and form {111}',
            statement:
              'Represent the point group $2/m$ and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to $\{111\}$, give the indices of all faces obtained, and explain the relationship with the group multiplicity.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-04',
            title: 'Practice 1 · P1.4: Stereographic projection of point group 3m and form (110)',
            statement:
              'Represent the point group $3m$ and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to $(110)$, give the indices of all faces obtained, and explain the relationship between group multiplicity and number of faces.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-05',
            title: 'Practice 1 · P1.5: Stereographic projection of point group 6mm and form {100}',
            statement:
              'Represent the point group $6mm$ and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to obtain the faces of $\{100\}$, give all their indices, and explain the relationship between group multiplicity and number of faces.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-06',
            title: 'Practice 1 · P1.6: Stereographic projection of point group m3̅ and forms (110), (111)',
            statement:
              'Represent the cubic point group $m\\bar{3}$ ($m3$) and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to $(110)$ and $(111)$, give the indices of all faces obtained, and explain the relationship with the group multiplicity.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-07',
            title: 'Practice 1 · P1.7: Stereographic projection of point group m3̅m and forms (110), (100)',
            statement:
              'Represent the cubic point group $m\\bar{3}m$ ($m3m$) and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to $(110)$ and $(100)$, give the indices of all faces obtained, and explain the relationship with the group multiplicity.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-08',
            title: 'Practice 1 · P1.8: Stereographic projection of point group 4mm and forms (110), (111)',
            statement:
              'Represent the tetragonal point group $4mm$ and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to $(110)$ and $(111)$, give the indices of all faces obtained, and explain the relationship with the group multiplicity.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-09',
            title: 'Practice 1 · P1.9: Stereographic projection of point group 4/m and forms (110), (111)',
            statement:
              'Represent the tetragonal point group $4/m$ and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to $(110)$ and $(111)$, give the indices of all faces obtained, and explain the relationship with the group multiplicity.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p1-10',
            title: 'Practice 1 · P1.10: Stereographic projection of point group 422 and forms (110), (111)',
            statement:
              'Represent the tetragonal point group $422$ and make its stereographic projection. Indicate the multiplicity of the group. Apply the symmetry elements to $(110)$ and $(111)$, give the indices of all faces obtained, and explain the relationship with the group multiplicity.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-02',
            title: 'Set 3 · 3.2: Equivalent faces to (111) in point group m3̅m and polyhedron shape',
            statement:
              'How many faces are equivalent to $(111)$ in the crystallographic point group $m\\bar{3}m$? Give the Miller indices of all faces and name the resulting geometrical polyhedron.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-03',
            title: 'Set 3 · 3.3: Forms {110} and {112} and stereographic projections in 422, 2/m, mmm and 432',
            statement:
              'a) Calculate the number of faces of the form $\{110\}$ in the point groups $422$, $2/m$, $2/m2/m2/m$ ($mmm$) and $432$. Project the symmetry elements and face poles on their stereographic projections.\nb) Calculate the number of faces of the form $\{112\}$ in the same four point groups and project them on their stereographic projections.',
            timeLimitMinutes: 18,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-04',
            title: 'Set 3 · 3.4: Point groups generated by two 2-fold axes at 60°, 30°, 45° and 90°',
            statement:
              'Find the crystallographic point groups generated by combining two 2-fold rotation axes intersecting at an angle of:\na) $60^\\circ$,\nb) $30^\\circ$,\nc) $45^\\circ$, and\nd) $90^\\circ$.',
            timeLimitMinutes: 10,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-05',
            title: 'Set 3 · 3.5: Point groups generated by two mirror planes m at 60°, 30°, 45° and 90°',
            statement:
              'Find the crystallographic point groups generated by combining two reflection planes ($m$) intersecting at an angle of:\na) $60^\\circ$,\nb) $30^\\circ$,\nc) $45^\\circ$, and\nd) $90^\\circ$.',
            timeLimitMinutes: 10,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-06',
            title: 'Set 3 · 3.6: Point group and stereographic projection generated from 4̅ and perpendicular 2-fold axes',
            statement:
              'Start from a 4-fold rotoinversion axis ($\\bar{4}$) and two mutually perpendicular 2-fold axes perpendicular to the $\\bar{4}$ axis. Apply this symmetry to a point in general position, find the new symmetry operations generated, identify the resulting crystallographic point group, and project all elements and points on a stereographic projection.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-07',
            title: 'Set 3 · 3.7: Point groups obtained by adding an inversion center 1̅',
            statement:
              'Find what specific crystallographic point group is obtained when adding an inversion center ($\\bar{1}$) to each of the following point groups:\na) $1$, b) $2$, c) $3$, d) $4$, e) $\\bar{4}$, f) $6$, g) $\\bar{6}$, h) $X$ (where $X$ is an even rotation axis), i) $222$, j) $m$, k) $2mm$, l) $432$, m) $23$, n) $\\bar{3}m$, o) $422$, and p) $32$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-08',
            title: 'Set 3 · 3.8: Conventional Hermann–Mauguin notation for 3/m2, 43̅2 and 22̅2',
            statement:
              'The symbols $3/m2$, $4\\bar{3}2$, and $2\\bar{2}2$ denote three crystallographic point groups written in a non-conventional way. Identify these three point groups and write their conventional Hermann–Mauguin notation.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-09',
            title: 'Set 3 · 3.9: Stereographic projections and general/special crystalline forms of m, 222, 3m, 2/m, 6, m3̅',
            statement:
              'Use the stereographic projection of the point groups $m$, $222$, $3m$, $2/m$, $6$, and $m\\bar{3}$ to find the crystalline forms generated by a general position and by special positions in each group. How many faces does each crystalline form have?',
            timeLimitMinutes: 18,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-03-10',
            title: 'Set 3 · 3.10: Equivalent faces to (111) and resulting polyhedra in 23 vs m3̅',
            statement:
              'How many faces are equivalent to the face $(111)$ in the cubic point groups $23$ and $m\\bar{3}$? List all face indices obtained and name the resulting geometric polyhedra in each case.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-04-01',
            title: 'Set 4 · 4.1: Stereographic projection of (110) equivalent faces in 23, m3̅ and 3m',
            statement:
              'How many faces are equivalent to $(110)$ in the crystallographic point groups $23$, $m\\bar{3}$, and $3m$? Use the stereographic projection to project the symmetry elements and the face poles with their indices, and explain the relationship between group multiplicity and number of equivalent faces.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-04-03',
            title: 'Set 4 · 4.3: Equivalent faces to (hk0) in tetragonal 4/m and angle between (111) normal and [001]',
            statement:
              'A crystal of the tetragonal system belongs to point group $4/m$.\na) How many faces are equivalent to $(hk0)$? Index all faces obtained and draw the symmetry elements and faces on a stereographic projection.\nb) Express the angle between the normal to the plane $(111)$ and the direction $[001]$.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-04-05',
            title: 'Set 4 · 4.5: Crystalline form {111} in point groups 222, 23, m3̅ and m3̅m',
            statement:
              'Find all faces of the crystalline form $\{111\}$ in the point groups $222$, $23$, $m\\bar{3}$, and $m\\bar{3}m$. Write their indices and explain the relationship between the number of faces and the multiplicity of each group.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-04-06',
            title: 'Set 4 · 4.6: Point groups generated by adding symmetry elements to 4̅',
            statement:
              'What specific crystallographic point group is generated, in each case, when adding to the group $\\bar{4}$:\na) A perpendicular 2-fold axis.\nb) A mirror plane $m$ containing the $\\bar{4}$ axis.\nc) A center of symmetry ($\\bar{1}$).\nd) A perpendicular mirror plane $m$.',
            timeLimitMinutes: 10,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-04-07',
            title: 'Set 4 · 4.7: Equivalent faces to (111) in point groups 4/m, 23 and 3m',
            statement:
              'How many faces are equivalent to $(111)$ in the point groups $4/m$, $23$, and $3m$? Write all their Miller indices.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-04-08',
            title: 'Set 4 · 4.8: Equivalent directions to [011] in point group 23',
            statement:
              'In a crystal belonging to the cubic point group $23$, determine all directions equivalent to $[011]$ generated by symmetry.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-09-03',
            title: 'Set 9 · 9.3: Point groups and stereographic projections of planar benzene, p-C₆H₄Cl₂ and 1,3,5-C₆H₃Cl₃',
            statement:
              'Determine the crystallographic/molecular point group (in Hermann–Mauguin notation) and draw the corresponding stereographic projection for each of the three planar molecules:\n1) Benzene ($\\text{C}_6\\text{H}_6$, regular $D_{6h}$ hexagon)\n2) *para*-Dichlorobenzene ($1,4\\text{-C}_6\\text{H}_4\\text{Cl}_2$)\n3) $1,3,5$-Trichlorobenzene ($\\text{C}_6\\text{H}_3\\text{Cl}_3$)',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-15-05',
            title: 'Set 15 · 15.5: General (hkl) and special-position faces in point group 4/m on stereographic projection',
            statement:
              'If a crystal has point group $4/m$:\na) Determine the faces equivalent to a general face $(hkl)$, give their indices, and plot them on the stereographic projection.\nb) Indicate all types of faces occupying special positions, give their indices, and plot them on the stereographic projection.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: SPACE GROUPS, BRAVAIS LATTICES & CRYSTAL PROJECTIONS (Sets 5–9, 15.1–15.3, Practice 2)
      // =========================================================================
      {
        id: 'cris-t03-space-groups-structures',
        title: '3. Space Groups, Bravais Lattices and Crystal Projections (Sets 5–9 & 15)',
        briefing: {
          whatIs:
            'Las 14 redes de Bravais, elementos con traslación (ejes helicoidales $2_1, 3_1, 4_1, 4_2, 6_3$ y planos de deslizamiento $a, b, c, n, d$), los 230 grupos espaciales, proyecciones sobre $(001)/(010)$ y empaquetamientos compactos (CCP/HCP).',
          meaning:
            'Las coordenadas equivalentes revelan el centrado de red (ej. $+(1/2, 1/2, 0) \\implies C$; $+(1/2, 1/2, 1/2) \\implies I$) y los operadores de deslizamiento/helicoidales que definen el símbolo Hermann–Mauguin del grupo espacial.',
          usedFor:
            'Proyectar estructuras y elementos de simetría sobre $(001)$, identificar el grupo espacial, relacionar $Z$ con la multiplicidad de posiciones generales/especiales y calcular densidades y huecos octaédricos/tetraédricos.',
          examples: [
            'Huecos en empaquetamiento compacto de $N$ esferas ($R$): $N$ octaédricos ($r/R = 0.414$) y $2N$ tetraédricos ($r/R = 0.225$)',
          ],
        },
        exercises: [
          {
            id: 'cris-p2-01',
            title: 'Practice 2 · P2.1: Orthorhombic monoatomic (001) projection — (x,y,z), (-x,y,z), (x,-y,z), (-x,-y,z)',
            statement:
              'A monoatomic substance crystallizes in the orthorhombic system with atoms at: $(x, y, z)$; $(-x, y, z)$; $(x, \\bar{y}, z)$; $(\\bar{x}, \\bar{y}, z)$.\na) Project the atomic positions on the plane $(001)$.\nb) Identify and draw the elements of symmetry.\nc) Identify the Bravais lattice type, the space group, and its multiplicity.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p2-02',
            title: 'Practice 2 · P2.2: C-centered orthorhombic monoatomic (001) projection',
            statement:
              'A monoatomic substance crystallizes in the orthorhombic system with atoms at: $(x, y, z)$; $(-x, y, z)$; $(x, \\bar{y}, z)$; $(\\bar{x}, \\bar{y}, z)$; $(x+\\frac{1}{2}, y+\\frac{1}{2}, z)$; $(\\frac{1}{2}-x, \\frac{1}{2}-y, z)$; $(\\frac{1}{2}+x, \\frac{1}{2}-y, z)$; $(\\frac{1}{2}-x, \\frac{1}{2}+y, z)$.\na) Project the atomic positions on the plane $(001)$.\nb) Identify and draw all symmetry elements.\nc) Identify the Bravais lattice type, the space group, and its multiplicity.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-01',
            title: 'Set 5 · 5.1: Orthorhombic space group identification and (001) projection from 4 equivalent positions',
            statement:
              'A monoatomic substance crystallizes in the orthorhombic system with atoms at:\n\n$$(x, y, z); \\quad \\left(\\tfrac{1}{2}-x, \\tfrac{1}{2}-y, \\tfrac{1}{2}+z\\right); \\quad \\left(\\tfrac{1}{2}+x, \\bar{y}, \\tfrac{1}{2}-z\\right); \\quad \\left(\\bar{x}, \\tfrac{1}{2}+y, \\bar{z}\\right)$$\n\nProject the atomic positions on the plane $(001)$, identify and project the symmetry elements, determine the Bravais lattice type, the space group symbol, and its multiplicity.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-02',
            title: 'Set 5 · 5.2: (001) symmetry projections and equivalent positions of P2₁, Pna2₁ and Pbcn',
            statement:
              'Project the symmetry of the space groups $P2_1$, $Pna2_1$, and $Pbcn$ on the plane $(001)$:\na) Place the defining symmetry elements in positions compatible with the standard origin.\nb) Give all equivalent positions to $(x, y, z)$.\nc) Find all additional generated symmetry elements and project them on the unit cell.\nd) State the general multiplicity of each space group.',
            timeLimitMinutes: 20,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-03',
            title: 'Set 5 · 5.3 (& P3.1): Projection of space group C2/c on plane (001)',
            statement:
              'Project the symmetry of the monoclinic space group $C2/c$ on the plane $(001)$. Find all generated symmetry elements, list all positions equivalent to a general $(x, y, z)$, and indicate the special positions with their multiplicities.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-04',
            title: 'Set 5 · 5.4: Projection of space group C2/c on plane (010)',
            statement:
              'Project the symmetry of the monoclinic space group $C2/c$ on the plane $(010)$ ($ac$ plane, showing angle $\\beta$). Find all generated symmetry elements and list all positions equivalent to $(x, y, z)$.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-05',
            title: 'Set 5 · 5.5 (& P2.3): Crystal structure of PdS₂ — (001) projection, space group Pbca, density and Pd–S distance',
            statement:
              'The orthorhombic unit cell of $\\text{PdS}_2$ has $a = 5.460\\ \\text{\\AA}$, $b = 5.541\\ \\text{\\AA}$, $c = 7.531\\ \\text{\\AA}$, $\\alpha = \\beta = \\gamma = 90^\\circ$. Atomic coordinates ($x = 0.107, y = 0.112, z = 0.425$):\n- **Pd:** $(0,0,0)$; $(\\frac{1}{2},\\frac{1}{2},0)$; $(\\frac{1}{2},0,\\frac{1}{2})$; $(0,\\frac{1}{2},\\frac{1}{2})$\n- **S:** $(x,y,z)$; $(\\frac{1}{2}+x,\\frac{1}{2}-y,\\bar{z})$; $(\\bar{x},\\frac{1}{2}+y,\\frac{1}{2}-z)$; $(\\frac{1}{2}-x,\\bar{y},\\frac{1}{2}+z)$; $(\\bar{x},\\bar{y},\\bar{z})$; $(\\frac{1}{2}-x,\\frac{1}{2}+y,z)$; $(x,\\frac{1}{2}-y,\\frac{1}{2}+z)$; $(\\frac{1}{2}+x,y,\\frac{1}{2}-z)$\n\na) Project the structure and all symmetry elements on the plane $(001)$.\nb) Identify the Bravais lattice type, the space group, and its multiplicity.\nc) Find the number of atoms of each class per cell, $Z$, and their relation to space-group multiplicity.\nd) Calculate the density of $\\text{PdS}_2$ ($M_{\\text{Pd}} = 106.4$, $M_{\\text{S}} = 32.1$, $N_A = 6.023\\times 10^{23}$).\ne) Calculate the distance between $\\text{Pd}(\\frac{1}{2},\\frac{1}{2},0)$ and the nearest $\\text{S}$ atoms.',
            timeLimitMinutes: 20,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-06',
            title: 'Set 5 · 5.6 (& P2.4 / P3.2): Monoclinic AgO — (001) projection, Bravais lattice and space group',
            statement:
              '$\\text{AgO}$ crystallizes in the monoclinic system with $a = 5.85\\ \\text{\\AA}$, $b = 3.45\\ \\text{\\AA}$, $c = 5.50\\ \\text{\\AA}$, and $\\beta = 107^\\circ$. Atomic coordinates ($x = 0.30, y = 0.35, z = 0.23$):\n- **Ag:** $(0,0,0)$; $(0,\\frac{1}{2},\\frac{1}{2})$; $(\\frac{1}{2},0,\\frac{1}{2})$; $(\\frac{1}{2},\\frac{1}{2},0)$\n- **O:** $(x,y,z)$; $(\\bar{x},\\bar{y},\\bar{z})$; $(x,\\frac{1}{2}-y,\\frac{1}{2}+z)$; $(\\bar{x},\\frac{1}{2}+y,\\frac{1}{2}-z)$\n\na) Project the crystalline structure on the plane $(001)$.\nb) Identify the symmetry elements, the Bravais lattice type, and the space group.\nc) Explain the relationship between the number of atoms of each class, $Z$, and the multiplicity of the space group.',
            timeLimitMinutes: 18,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-07',
            title: 'Set 5 · 5.7 (& P2.5): Projection of space group P2₁/c on (001), general and special positions',
            statement:
              'Project the symmetry of the space group $P2_1/c$ on the plane $(001)$.\na) Give all equivalent positions to $(x, y, z)$.\nb) Find all special positions and indicate the multiplicity in each case.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-08',
            title: 'Set 5 · 5.8 (& P2.6): Projection of space group C222 on (001), general and special positions',
            statement:
              'Project the symmetry of the space group $C222$ on the plane $(001)$.\na) Give all equivalent positions to $(x, y, z)$.\nb) Find all special positions and indicate the multiplicity in each case.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-09',
            title: 'Set 5 · 5.9 (& P2.7): Aragonite CaCO₃ — (001) projection, space group, special positions and density',
            statement:
              'Aragonite, $\\text{CaCO}_3$, crystallizes in the orthorhombic system with $a = 4.94\\ \\text{\\AA}$, $b = 7.94\\ \\text{\\AA}$, $c = 5.72\\ \\text{\\AA}$. Atomic positions:\n- **Ca:** $(0, \\frac{1}{12}, \\frac{1}{2})$; $(\\frac{1}{2}, \\frac{7}{12}, \\frac{1}{2})$; $(0, \\frac{5}{12}, 0)$; $(\\frac{1}{2}, \\frac{11}{12}, 0)$\n- **C:** $(\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{6})$; $(0, \\frac{3}{4}, \\frac{1}{3})$; $(\\frac{1}{2}, \\frac{1}{4}, \\frac{2}{3})$; $(0, \\frac{3}{4}, \\frac{5}{6})$\n- **O:** $(\\frac{1}{4}, \\frac{1}{6}, \\frac{1}{6})$; $(\\frac{3}{4}, \\frac{1}{6}, \\frac{1}{6})$; $(\\frac{1}{2}, \\frac{5}{12}, \\frac{1}{6})$; $(\\frac{1}{4}, \\frac{5}{6}, \\frac{1}{3})$; $(\\frac{3}{4}, \\frac{5}{6}, \\frac{1}{3})$; $(0, \\frac{7}{12}, \\frac{1}{3})$; $(\\frac{1}{4}, \\frac{1}{3}, \\frac{2}{3})$; $(\\frac{3}{4}, \\frac{1}{3}, \\frac{2}{3})$; $(\\frac{1}{2}, \\frac{1}{12}, \\frac{2}{3})$; $(\\frac{1}{4}, \\frac{2}{3}, \\frac{5}{6})$; $(\\frac{3}{4}, \\frac{2}{3}, \\frac{5}{6})$; $(0, \\frac{11}{12}, \\frac{5}{6})$\n\na) Project the crystalline structure on the plane $(001)$.\nb) Identify the space group.\nc) Indicate which atoms occupy special positions and justify using $Z$ and the multiplicity of the space group.\nd) Calculate the density of aragonite ($M_{\\text{Ca}} = 40.08$, $M_{\\text{C}} = 12.01$, $M_{\\text{O}} = 16.00$).',
            timeLimitMinutes: 20,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-10',
            title: 'Set 5 · 5.10: Tetragonal HgI₂ — (001) projection, Bravais lattice and space group (4/mmm)',
            statement:
              '$\\text{HgI}_2$ crystallizes in the tetragonal system with $a = 4.36\\ \\text{\\AA}$, $c = 12.34\\ \\text{\\AA}$, $\\alpha = \\beta = \\gamma = 90^\\circ$. Atomic coordinates ($u = 0.14$):\n- **Hg:** $(0,0,0)$; $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$\n- **I:** $(0,\\frac{1}{2},u)$; $(\\frac{1}{2},0,\\bar{u})$; $(0,\\frac{1}{2},\\frac{1}{2}+u)$; $(\\frac{1}{2},0,\\frac{1}{2}-u)$\n\na) Project the crystalline structure on the plane $(001)$.\nb) Identify the elements of symmetry, the Bravais lattice type, and the space group knowing that the point group is $4/mmm$.\nc) Explain the relationship between the number of atoms of each class, $Z$, and the multiplicity of the space group.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-05-11',
            title: 'Set 5 · 5.11: Tetragonal AuI — (001) projection, Bravais lattice and space group (4/mmm)',
            statement:
              '$\\text{AuI}$ crystallizes in the tetragonal system with $a = 4.35\\ \\text{\\AA}$, $c = 13.73\\ \\text{\\AA}$. Atomic coordinates ($z = 0.153$):\n- **Au:** $(0,0,0)$; $(\\frac{1}{2},\\frac{1}{2},0)$; $(\\frac{1}{2},0,\\frac{1}{2})$; $(0,\\frac{1}{2},\\frac{1}{2})$\n- **I:** $(\\frac{1}{4},\\frac{1}{4},z)$; $(\\frac{1}{4},\\frac{1}{4},\\frac{1}{2}+z)$; $(\\frac{3}{4},\\frac{3}{4},\\bar{z})$; $(\\frac{3}{4},\\frac{3}{4},\\frac{1}{2}-z)$\n\na) Project the crystalline structure on the plane $(001)$.\nb) Identify the elements of symmetry, the Bravais lattice type, and the space group knowing that the point group is $4/mmm$.\nc) Explain the relationship between the number of atoms of each class, $Z$, and the multiplicity of the space group.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-06-01',
            title: 'Set 6 · 6.1 (& P3.3): Rutile TiO₂ — (001) projection, space group P4₂/mnm and Ti–O coordination',
            statement:
              'Rutile, $\\text{TiO}_2$, crystallizes in the tetragonal system with $a = 4.59\\ \\text{\\AA}$ and $c = 2.96\\ \\text{\\AA}$. Atomic positions ($x = 0.30$):\n- **Ti:** $(0,0,0)$; $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$\n- **O:** $(x,x,0)$; $(\\bar{x},\\bar{x},0)$; $(\\frac{1}{2}-x,\\frac{1}{2}+x,\\frac{1}{2})$; $(\\frac{1}{2}+x,\\frac{1}{2}-x,\\frac{1}{2})$\n\na) Project the crystalline structure on the plane $(001)$.\nb) Determine the Bravais lattice type.\nc) Knowing that $\\text{TiO}_2$ belongs to point group $4/m2/m2/m$, determine the space group.\nd) Calculate the $\\text{Ti–O}$ bond distances and describe the coordination polyhedron of $\\text{Ti}$.',
            timeLimitMinutes: 18,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-06-02',
            title: 'Set 6 · 6.2 (& P3.4 / P4.1): Cuprite Cu₂O — (001) projection, ternary axes, space group Pn3̅m, Cu–O distance & d_hkl list',
            statement:
              'Cuprite crystallizes in the cubic system with $a = 4.296\\ \\text{\\AA}$ and atoms at:\n- **Cu:** $(\\frac{1}{4},\\frac{1}{4},\\frac{1}{4})$; $(\\frac{3}{4},\\frac{3}{4},\\frac{1}{4})$; $(\\frac{3}{4},\\frac{1}{4},\\frac{3}{4})$; $(\\frac{1}{4},\\frac{3}{4},\\frac{3}{4})$\n- **O:** $(0,0,0)$; $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$\n\na) Project the structure on the plane $(001)$.\nb) Find the symmetry elements parallel to $\\vec{c}$ and the characteristic 3-fold axes of the cubic system.\nc) Knowing that cuprite belongs to point group $m\\bar{3}m$, deduce its space group symbol.\nd) Give the stoichiometric formula, $Z$, $\\text{Cu–O}$ distance, coordination figure of $\\text{Cu}$, and the sorted list of largest $d_{hkl}$ spacings.',
            timeLimitMinutes: 18,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-06-03',
            title: 'Set 6 · 6.3: Monoclinic NaBr·2H₂O (P2₁/a) — Z from density, equivalent positions and special positions',
            statement:
              'Goniometric study of $\\text{NaBr}\\cdot 2\\text{H}_2\\text{O}$ indicates point group $2/m$, with cell parameters $a = 6.59\\ \\text{\\AA}$, $b = 10.20\\ \\text{\\AA}$, $c = 6.50\\ \\text{\\AA}$, and $\\beta = 112^\\circ$.\na) How many formula units $Z$ are in the unit cell knowing that $\\rho = 2.17\\ \\text{g cm}^{-3}$ ($M_{\\text{Na}} = 23$, $M_{\\text{Br}} = 80$, $M_{\\text{H}_2\\text{O}} = 18$)?\nb) Given space group $P2_1/a$, list its symmetry elements and all positions equivalent to $(x, y, z)$.\nc) Compare a) and b) and deduce whether the ions/molecules occupy general or special positions.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-07-01',
            title: 'Set 7 · 7.1: Cubic diamond (Fd3̅m) — density, C–C bond length, C–C–C angle and packing fraction',
            statement:
              'Diamond crystallizes in the cubic system with $a = 3.567\\ \\text{\\AA}$ and space group $Fd\\bar{3}m$, with carbon atoms at $(0,0,0)$ and $(\\frac{1}{4},\\frac{1}{4},\\frac{1}{4})$ plus face-centering translations.\na) Calculate the density of diamond ($M_{\\text{C}} = 12.01\\ \\text{g mol}^{-1}$).\nb) Calculate the $\\text{C–C}$ bond distance and $\\text{C–C–C}$ bond angle.\nc) Calculate the packing efficiency (packing index) assuming $R_{\\text{C}} = d(\\text{C–C})/2$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-07-02',
            title: 'Set 7 · 7.2: Hexagonal graphite (P6₃mc) — density, packing fraction, intralayer C–C and interlayer spacing',
            statement:
              'Graphite crystallizes in the hexagonal system ($P6_3mc$) with $a = 2.456\\ \\text{\\AA}$ and $c = 6.696\\ \\text{\\AA}$, with carbon atoms at $(0,0,z)$, $(0,0,\\frac{1}{2}+z)$, $(\\frac{1}{3},\\frac{2}{3},z)$, $(\\frac{2}{3},\\frac{1}{3},\\frac{1}{2}+z)$ ($z \\approx 0$).\na) Calculate the density of graphite.\nb) Calculate the packing index.\nc) Calculate the $\\text{C–C}$ bond distance within a layer.\nd) Calculate the distance between adjacent graphene layers.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-07-03',
            title: 'Set 7 · 7.3: Cubic Ag₂O (Pn3̅m) — coordination numbers, bond distance and O–Ag–O angle',
            statement:
              '$\\text{Ag}_2\\text{O}$ crystallizes in the cubic system ($Pn\\bar{3}m$) with:\n- **Ag:** $(\\frac{1}{4},\\frac{1}{4},\\frac{1}{4})$; $(\\frac{3}{4},\\frac{3}{4},\\frac{1}{4})$; $(\\frac{1}{4},\\frac{3}{4},\\frac{3}{4})$; $(\\frac{3}{4},\\frac{1}{4},\\frac{3}{4})$\n- **O:** $(0,0,0)$; $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$\n\nDetermine:\na) Coordination number and coordination geometry of $\\text{Ag}$ and $\\text{O}$.\nb) $\\text{Ag–O}$ bond distance as a function of cell parameter $a$.\nc) Bond angle $\\text{O–Ag–O}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-07-04',
            title: 'Set 7 · 7.4: Perovskite ABX₃ (Pm3̅m) — coordination numbers and cation charge balance',
            statement:
              'The perovskite structural type $ABX_3$ ($Pm\\bar{3}m$, e.g. $\\text{NaNbO}_3, \\text{CaTiO}_3, \\text{YAlO}_3, \\text{KHgF}_3$) has cation $A$ at the cube center $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$, cation $B$ at the vertices $(0,0,0)$, and anion $X$ at the midpoints of all edges.\na) What are the coordination numbers of cation $A$, cation $B$, and anion $X$?\nb) What electrical charges must cations $A$ and $B$ have when $X$ is divalent ($\\text{O}^{2-}$) and when $X$ is monovalent ($\\text{F}^-$)? Compare with the given examples.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-07-05',
            title: 'Set 7 · 7.5: Fluorite CaF₂ (Fm3̅m) — (001) projection, coordination geometry and Ca–F distance',
            statement:
              'Fluorite, $\\text{CaF}_2$, is cubic ($Fm\\bar{3}m$) with $a = 5.462\\ \\text{\\AA}$. $\\text{Ca}^{2+}$ cations occupy the vertices and face centers, and $\\text{F}^-$ anions occupy $(\\frac{1}{4},\\frac{1}{4},\\frac{1}{4})$ and $(\\frac{3}{4},\\frac{3}{4},\\frac{3}{4})$ plus FCC translations.\na) Project the crystalline structure on the plane $(001)$.\nb) Determine the coordination number and coordination geometry of $\\text{Ca}^{2+}$ and $\\text{F}^-$.\nc) Calculate the $\\text{Ca–F}$ bond distance.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-08-01',
            title: 'Set 8 · 8.1: Hexagonal close-packed (HCP) spheres — unit cell, 6₃ axes and coordination geometry',
            statement:
              'For a hexagonal close-packed (HCP) arrangement of equal spheres of radius $R$:\na) Define the unit cell parameters in terms of $R$.\nb) Locate the 6-fold axes and indicate what specific type of crystallographic axis they are ($6$ vs $6_3$).\nc) Determine the coordination number and coordination geometry around each atom.',
            timeLimitMinutes: 12,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-08-02',
            title: 'Set 8 · 8.2: Atomic radius vs cubic cell parameter a in FCC (Au, Pt) and BCC metals',
            statement:
              'Express the atomic radius $R$ in terms of the cubic cell parameter $a$:\na) When metal atoms pack in an $F$ (FCC) lattice.\nb) When metal atoms pack in an $I$ (BCC) lattice.\nc) The atomic radius of gold is $1.44\\ \\text{\\AA}$ (FCC). Find its cell parameter $a$.\nd) Platinum ($Fm\\bar{3}m$, $Z=4$) has $a = 3.91\\ \\text{\\AA}$. Obtain the atomic radius of $\\text{Pt}$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-08-03',
            title: 'Set 8 · 8.3: Octahedral and tetrahedral interstitial holes in CCP and HCP with (001) projections',
            statement:
              'Find all interstitial positions (octahedral and tetrahedral holes), their coordinates, coordination numbers, and maximum interstitial radius $r/R$ in both cubic close packing (CCP) and hexagonal close packing (HCP). Project both structures and their interstitial sites on the plane $(001)$.',
            timeLimitMinutes: 18,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-08-04',
            title: 'Set 8 · 8.4: Interstitial occupancy and radius ratio in NaCl (CCP of Cl⁻)',
            statement:
              'In the $\\text{NaCl}$ structure ($Fm\\bar{3}m$), $\\text{Cl}^-$ anions form a cubic closest packing (CCP) with $\\text{Na}^+$ cations in interstitial sites. Given $r(\\text{Cl}^-) = 1.81\\ \\text{\\AA}$ and $r(\\text{Na}^+) = 0.95\\ \\text{\\AA}$, determine which type of interstices are occupied by $\\text{Na}^+$ and what fraction of them is filled.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-08-05',
            title: 'Set 8 · 8.5: Interstitial occupancy and radius ratio in corundum Fe₂O₃ (HCP of O²⁻)',
            statement:
              '$\\text{Fe}_2\\text{O}_3$ can be described as a hexagonal closest packing (HCP) of $\\text{O}^{2-}$ anions with $\\text{Fe}^{3+}$ cations in interstitial positions. Given $r(\\text{O}^{2-}) = 1.40\\ \\text{\\AA}$ and $r(\\text{Fe}^{3+}) = 0.64\\ \\text{\\AA}$, determine what kind of interstitial sites are occupied by $\\text{Fe}^{3+}$ and what fraction of those sites is occupied.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-09-01',
            title: 'Set 9 · 9.1: HCP spacing d₁₁₀, cell volume in terms of R, and density of HCP Cobalt',
            statement:
              'Consider a hexagonal close packing (HCP) of rigid spheres of radius $R$:\na) Express the interplanar spacing $d_{110}$ in terms of $R$.\nb) Express the unit-cell volume $V_c$ as a function of $R$.\nc) Calculate the density of metallic cobalt ($\\text{Co}$), knowing that it crystallizes in HCP with $R = 1.25\\ \\text{\\AA}$ ($M_{\\text{Co}} = 58.933\\ \\text{g mol}^{-1}$, $N_A = 6.023\\times 10^{23}$).',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-09-02',
            title: 'Set 9 · 9.2: Distance from an octahedral interstitial site to surrounding spheres in HCP',
            statement:
              'In a hexagonal close packing (HCP) of equal spheres of radius $R$, calculate the distance from the center of an octahedral interstitial site to the centers of the 6 surrounding spheres.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-15-01',
            title: 'Set 15 · 15.1: High-pressure orthorhombic Gallium — (001) projection and space group',
            statement:
              'High-pressure gallium crystallizes in the orthorhombic system with $a = 2.90\\ \\text{\\AA}$, $b = 8.13\\ \\text{\\AA}$, $c = 3.17\\ \\text{\\AA}$, and $\\text{Ga}$ atoms ($u = 0.13$) at:\n\n$$(0, u, \\tfrac{1}{4}); \\quad (0, \\bar{u}, \\tfrac{3}{4}); \\quad (\\tfrac{1}{2}, \\tfrac{1}{2}+u, \\tfrac{1}{4}); \\quad (\\tfrac{1}{2}, \\tfrac{1}{2}-u, \\tfrac{3}{4})$$\n\nProject the structure and its symmetry elements on the plane $(001)$ and determine the Hermann–Mauguin symbol of the space group.',
            timeLimitMinutes: 15,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-15-02',
            title: 'Set 15 · 15.2: Equivalent positions to (0.25, 0.25, 0.15) in space group P2₁2₁2',
            statement:
              'A substance crystallizes in space group $P2_12_12$. Give all positions equivalent to $(0.25, 0.25, 0.15)$ inside the unit cell. Is it a special position? Why?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-15-03',
            title: 'Set 15 · 15.3: Monoclinic AₓBᵧ crystal — (001) projection, space group, stoichiometry, extinctions & first 3 peaks',
            statement:
              'A substance crystallizes with $a = 6.53\\ \\text{\\AA}$, $b = 4.24\\ \\text{\\AA}$, $c = 6.56\\ \\text{\\AA}$, $\\alpha = \\gamma = 90^\\circ$, $\\beta = 104^\\circ$. Atomic coordinates ($u = 0.20$; $x = 0.30, y = 0.15, z = 0.10$):\n- **A:** $(0,u,\\frac{1}{4})$; $(0,\\bar{u},\\frac{3}{4})$; $(\\frac{1}{2},\\frac{1}{2}+u,\\frac{1}{4})$; $(\\frac{1}{2},\\frac{1}{2}-u,\\frac{3}{4})$\n- **B:** $(x,y,z)$; $(\\bar{x},y,\\frac{1}{2}-z)$; $(\\frac{1}{2}+x,\\frac{1}{2}+y,z)$; $(\\frac{1}{2}-x,\\frac{1}{2}+y,\\frac{1}{2}-z)$; $(\\bar{x},\\bar{y},\\bar{z})$; $(x,\\bar{y},\\frac{1}{2}+z)$; $(\\frac{1}{2}-x,\\frac{1}{2}-y,\\bar{z})$; $(\\frac{1}{2}+x,\\frac{1}{2}-y,\\frac{1}{2}+z)$\n\na) Find the space group and project all symmetry elements on the plane $(001)$.\nb) What is the stoichiometric formula of the compound and $Z$?\nc) Deduce all systematic extinction conditions.\nd) Find the Miller indices $(hkl)$ of the first three allowed reflections (lowest Bragg angles) in its powder diffractogram.',
            timeLimitMinutes: 20,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: X-RAY DIFFRACTION, BRAGG'S LAW & STRUCTURE FACTOR (Sets 10, 11, 12, 14)
      // =========================================================================
      {
        id: 'cris-t04-xrd-structure-factor',
        title: '4. X-Ray Diffraction, Bragg\'s Law and Structure Factor (Sets 10, 11, 12 & 14)',
        briefing: {
          whatIs:
            'Interacción elástica de rayos X con cristales: esfera de Ewald, ley de Bragg ($2d_{hkl}\\sin\\theta = \\lambda$), factor de difusión atómico $f_j(\\sin\\theta/\\lambda)$, factor de estructura $F_{hkl}$ y extinciones sistemáticas.',
          meaning:
            'La geometría de la celda fija las posiciones angulares $2\\theta$, mientras que la distribución de átomos dentro de la celda modula las intensidades $|F_{hkl}|^2$ y anula familias enteras por centrado o deslizamiento.',
          usedFor:
            'Calcular listas de $d_{hkl}$ y $2\\theta$, deducir expresiones de $F_{hkl}$ y condiciones de extinción, indexar difractogramas cúbicos/tetragonales/ortorrómbicos y construir el diagrama de Ewald.',
          examples: [
            'Factoriza siempre $F_{hkl} = F_{\\text{red}} \\cdot F_{\\text{base}}$ usando $e^{\\pi i n} = (-1)^n$',
          ],
        },
        exercises: [
          {
            id: 'cris-10-01',
            title: 'Set 10 · 10.1 (& P4.4 / 4BIS.1): BCC α-Fe (Im3̅m) — d_hkl list, Bragg angles, F_hkl extinctions and f_Fe curve',
            statement:
              'At $25\\ ^\\circ\\text{C}$, $\\alpha\\text{-Fe}$ crystallizes in the cubic system ($Im\\bar{3}m$) with $a = 2.86\\ \\text{\\AA}$ and atoms at $(0,0,0)$ and $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$.\na) Prepare the list of interplanar distances $d_{hkl}$ sorted from largest to smallest.\nb) Calculate the Bragg angle $\\theta$ (and $2\\theta$) for each reflection using $\\text{Cu } K\\alpha$ radiation ($\\lambda = 1.542\\ \\text{\\AA}$).\nc) Calculate the structure factors $F_{hkl}$ and state the systematic extinction condition ($F_{hkl} = 0$).\nd) Using the tabulated atomic scattering factors $f_{\\text{Fe}}$ vs $\\sin\\theta/\\lambda$ ($Z = 26$), describe/plot $f_{\\text{Fe}}(\\sin\\theta/\\lambda)$:\n\n| $\\sin\\theta/\\lambda$ ($\\text{\\AA}^{-1}$) | 0.00 | 0.10 | 0.20 | 0.30 | 0.40 | 0.50 | 0.60 | 0.80 | 1.00 | 1.20 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| $f_{\\text{Fe}}$ | 26.00 | 23.68 | 20.09 | 16.77 | 13.84 | 11.47 | 9.71 | 7.60 | 6.51 | 5.79 |',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-11-01',
            title: 'Set 11 · 11.1: FCC γ-Fe (Fm3̅m) — d_hkl list, Bragg angles and F_hkl systematic extinctions',
            statement:
              'Iron ($\\gamma\\text{-Fe}$) also crystallizes in the cubic system ($Fm\\bar{3}m$) with $a = 3.59\\ \\text{\\AA}$ and atoms at $(0,0,0)$, $(\\frac{1}{2},\\frac{1}{2},0)$, $(\\frac{1}{2},0,\\frac{1}{2})$, and $(0,\\frac{1}{2},\\frac{1}{2})$. Repeat all sections of Problem 10.1 ($d_{hkl}$ list, Bragg angles with $\\lambda = 1.542\\ \\text{\\AA}$, $F_{hkl}$, and systematic extinctions) for this FCC structure.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-11-02',
            title: 'Set 11 · 11.2: Numerical f_Fe and structure factors F_hkl for (200), (110), (111) and (321) in α-Fe',
            statement:
              'For BCC $\\alpha\\text{-Fe}$ ($a = 2.86\\ \\text{\\AA}$, $\\lambda = 1.542\\ \\text{\\AA}$, using the $f_{\\text{Fe}}$ table from Problem 10.1):\na) Interpolate the atomic scattering factors $f_{\\text{Fe}}$ for the planes $(200)$, $(110)$, $(111)$, and $(321)$.\nb) Calculate the numerical structure factors $F_{hkl}$ for $(200)$, $(110)$, $(111)$, and $(321)$, indicating any systematic extinction.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-11-03',
            title: 'Set 11 · 11.3: Lowest-angle allowed Bragg reflection in orthorhombic Pbca',
            statement:
              'For an orthorhombic crystal with $a = 16.35\\ \\text{\\AA}$, $b = 7.67\\ \\text{\\AA}$, $c = 6.12\\ \\text{\\AA}$ ($\\alpha = \\beta = \\gamma = 90^\\circ$) and space group $Pbca$:\na) Determine the Miller indices $(hkl)$ of the allowed reflection with the lowest Bragg angle in a powder diffractogram.\nb) Calculate its interplanar spacing $d_{hkl}$ and diffraction angle $2\\theta$ using $\\text{Cu } K\\alpha$ ($\\lambda = 1.5406\\ \\text{\\AA}$).',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-11-04',
            title: 'Set 11 · 11.4: Bragg diffraction angles of (210) and (321) in cubic pyrite FeS₂',
            statement:
              'Pyrite, $\\text{FeS}_2$, belongs to the cubic system with $a = 5.417\\ \\text{\\AA}$. Determine at what Bragg angles ($\\theta$ and $2\\theta$) the planes $(2\\ 1\\ 0)$ and $(3\\ 2\\ 1)$ diffract when using X-rays of wavelength $\\lambda = 1.5418\\ \\text{\\AA}$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-11-05',
            title: 'Set 11 · 11.5: First three powder diffraction peaks of CsCl polymorphs (Pm3̅m vs Fm3̅m)',
            statement:
              '$\\text{CsCl}$ has two polymorphic forms: one with the $\\text{CsCl}$-type structure ($Pm\\bar{3}m$, $a = 4.10\\ \\text{\\AA}$) and the other with the $\\text{NaCl}$-type structure ($Fm\\bar{3}m$, $a = 6.94\\ \\text{\\AA}$). Determine the Miller indices $(hkl)$ (and spacings $d_{hkl}$) of the first three peaks appearing in the powder diffraction pattern of each polymorph.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-12-01',
            title: 'Set 12 · 12.1: Indexing a 19-peak cubic powder diffractogram (Bravais lattice and parameter a)',
            statement:
              'Determine the cell parameter $a$ and the Bravais lattice type ($P$, $I$, or $F$) of a cubic crystal whose powder diffractogram obtained with $\\text{Cu } K\\alpha$ ($\\lambda = 1.542\\ \\text{\\AA}$) presents peaks at $2\\theta\\ (^\\circ)$:\n\n$$16.38;\\; 23.24;\\; 28.58;\\; 32.10;\\; 37.16;\\; 40.84;\\; 44.28;\\; 47.52;\\; 50.60;\\; 53.56;\\; 56.40;\\; 59.14;\\; 61.82;\\; 66.98;\\; 69.48;\\; 71.94;\\; 74.38;\\; 76.78;\\; 79.16$$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-12-02',
            title: 'Set 12 · 12.2: Cassiterite SnO₂ (P4₂/mnm) — structure factor F_hkl, extinctions and first 5 reflections',
            statement:
              '$\\text{SnO}_2$ crystallizes in the tetragonal system ($P4_2/mnm$) with $a = 4.74\\ \\text{\\AA}$ and $c = 3.10\\ \\text{\\AA}$. Atomic positions ($u = 0.307$):\n- **Sn:** $(0,0,0)$; $(\\frac{1}{2},\\frac{1}{2},\\frac{1}{2})$\n- **O:** $(u,u,0)$; $(\\bar{u},\\bar{u},0)$; $(u+\\frac{1}{2},\\frac{1}{2}-u,\\frac{1}{2})$; $(\\frac{1}{2}-u,\\frac{1}{2}+u,\\frac{1}{2})$\n\na) Derive the general expression of $F_{hkl}$ and deduce all systematic extinction conditions.\nb) Determine the interplanar spacings $d_{hkl}$ and $(hkl)$ indices of the first 5 allowed reflections in a powder diffractogram, and compute the Bragg angle of the first reflection for $\\lambda = 1.5418\\ \\text{\\AA}$.',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-14-01',
            title: 'Set 14 · 14.1: Bragg angle of NaCl (200) and Mo Kα₁ / Kα₂ doublet splitting Δθ',
            statement:
              'The cubic unit-cell parameter of $\\text{NaCl}$ is $a = 5.64\\ \\text{\\AA}$.\na) Calculate the Bragg angle $\\theta$ corresponding to the $(200)$ reflection using $\\text{Mo } K\\alpha_1$ radiation ($\\lambda_1 = 0.709\\ \\text{\\AA}$).\nb) For the same $(200)$ reflection, calculate the angular separation $\\Delta\\theta$ between the $\\text{Mo } K\\alpha_1$ ($0.709\\ \\text{\\AA}$) and $\\text{Mo } K\\alpha_2$ ($\\lambda_2 = 0.713\\ \\text{\\AA}$) components.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-14-02',
            title: 'Set 14 · 14.2: Proof that the maximum number of observable reflections is proportional to Vc / λ³',
            statement:
              'Using Ewald\'s limiting sphere of radius $2/\\lambda$ in reciprocal space, prove that the maximum number of $hkl$ reflections observable with a given X-ray wavelength $\\lambda$ is proportional to $V_c / \\lambda^3$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-14-03',
            title: 'Set 14 · 14.3: Ewald sphere construction for a 30° c-axis oscillation of tetragonal zirconia',
            statement:
              'Using Ewald\'s construction (taking scale $1/\\lambda = 8.5\\ \\text{cm}$ with $\\text{Cu } K\\alpha$, $\\lambda = 1.542\\ \\text{\\AA}$) for a tetragonal zirconia crystal ($a = 6.60\\ \\text{\\AA}$, $c = 5.98\\ \\text{\\AA}$):\na) Draw to scale the $(hk0)$ reciprocal-lattice net.\nb) Superpose the reciprocal net onto Ewald\'s circle so that the reciprocal origin $(000)$ lies at the exit of the direct X-ray beam diameter and the $h00$ row coincides with that diameter.\nc) Simulate a $30^\\circ$ crystal oscillation around the $c$ axis and determine: (1) under what condition diffracted rays occur, (2) their direction, and (3) the Miller indices $(hk0)$ and Bragg angles $\\theta$ of the reflections excited during the $30^\\circ$ oscillation.',
            timeLimitMinutes: 20,
            requiresSymmetryDrawing: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cristal-01',
            title: 'Extra Patrón · Indexación completa de difractograma de polvo cúbico',
            statement:
              'Un metal cúbico con radiación $\\text{Cu } K\\alpha$ ($\\lambda = 1.5418\\text{ \\AA}$) presenta sus cuatro primeras reflexiones en $2\\theta = 38.47^\\circ,\\; 44.72^\\circ,\\; 65.10^\\circ,\\; 78.23^\\circ$.\n1. Identifica la red cúbica ($P, I, F$) e indexa los 4 picos.\n2. Calcula $a$, el radio atómico $r$ y la densidad para $M = 26.98\\ \\text{g mol}^{-1}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'Divide cada $2\\theta$ entre 2 antes de calcular $\\sin^2\\theta$. Los cocientes dan $1 : 1.333 : 2.667 : 3.667 \\implies$ multiplica por 3.',
            solution:
              'Cocientes $\\times 3 \\implies N = 3, 4, 8, 11 \\implies$ **FCC ($Z=4$)**: $(111), (200), (220), (311)$.\n$a = 4.053\\text{ \\AA}$, $r = a\\sqrt{2}/4 = 1.433\\text{ \\AA}$, $\\rho = 2.69\\ \\text{g cm}^{-3}$.',
            examPattern:
              'Si $\\sin^2\\theta_2 / \\sin^2\\theta_1 \\approx 1.333$ ($4/3$), es SIEMPRE red FCC y el primer pico es $(111)$.',
          },
          {
            id: 'cristal-02',
            title: 'Extra Patrón · Estructura tipo NaCl (LiF): Factor de estructura y densidad',
            statement:
              'El $\\text{LiF}$ ($M = 25.94\\ \\text{g mol}^{-1}$) cristaliza tipo $\\text{NaCl}$ (FCC, $Z=4$) con $d(\\text{Li}^+-\\text{F}^-) = 2.013\\text{ \\AA}$.\n1. Calcula $a$ y $\\rho$.\n2. Deduce $F_{hkl}$ según la paridad de $(hkl)$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'En tipo NaCl $a = 2\\,d$. Factoriza $F_{hkl} = F_{\\text{FCC}} \\cdot [f_{\\text{F}^-} + f_{\\text{Li}^+}(-1)^{h+k+l}]$.',
            solution:
              '$a = 4.026\\text{ \\AA}$, $\\rho = 2.64\\ \\text{g cm}^{-3}$. Paridad mixta $\\implies F=0$; todos pares $\\implies 4(f_{\\text{F}^-} + f_{\\text{Li}^+})$; todos impares $\\implies 4(f_{\\text{F}^-} - f_{\\text{Li}^+})$.',
            examPattern:
              'Separa siempre $F_{hkl} = F_{\\text{centrado}} \\times F_{\\text{motivo}}$ usando $e^{\\pi i n} = (-1)^n$.',
          },
        ],
      },

      // =========================================================================
      // TOPIC 5: POWDER DIFFRACTION CHARACTERIZATION, MIXTURES & POLYMORPHS (Set 13 & P4.3)
      // =========================================================================
      {
        id: 'cris-t05-powder-mixtures-polymorphs',
        title: '5. Powder Diffraction Characterization, Mixtures and Polymorphs (Set 13 & Practice 4)',
        briefing: {
          whatIs:
            'Caracterización de materiales policristalinos por difracción de polvo: identificación de fases en mezclas multifásicas y seguimiento de transiciones polimórficas con la temperatura (desdoblamiento de picos).',
          meaning:
            'En una mezcla cada fase genera su propio conjunto independiente de espaciados $d_{hkl}$; al bajar la simetría de cúbica a tetragonal u ortorrómbica los picos degenerados (como $\{100\}$ o $\{110\}$) se desdoblan.',
          usedFor:
            'Separar e indexar difractogramas de mezclas binarias de sólidos cúbicos y calcular el desdoblamiento $2\\theta$ en polimorfos de $\\text{BaTiO}_3$.',
          examples: [
            'En red $F$: $d_{111} / d_{200} = \\sqrt{4/3} = 1.1547$; en red $P$: $d_{100} / d_{110} = \\sqrt{2} = 1.4142$; en red $I$: $d_{110} / d_{200} = \\sqrt{2}$',
          ],
        },
        exercises: [
          {
            id: 'cris-13-01',
            title: 'Set 13 · 13.1 (& 4BIS.2): Identification and indexing of a binary mixture of two cubic phases',
            statement:
              'The powder diffractogram of a sample consisting of a mixture of two cubic substances yields the following interplanar spacings $d_{hkl}$ ($\\text{\\AA}$):\n\n$$3.24,\\; 3.13,\\; 2.81,\\; 2.21,\\; 1.98,\\; 1.81,\\; 1.69,\\; 1.62,\\; 1.56,\\; 1.40\\ \\text{\\AA}$$\n\nKnowing that one of the substances has an $F$-centered cubic cell:\na) Determine the Bravais lattice type of the second cubic substance and the cell parameter $a$ of each phase.\nb) Assign each $d_{hkl}$ spacing to its corresponding substance and give its Miller indices $(hkl)$.',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-13-02',
            title: 'Set 13 · 13.2 (& P4.2 / 4BIS.3): Polymorphism of BaTiO₃ (cubic Pm3̅m, tetragonal P4mm, orthorhombic Bmm2)',
            statement:
              '$\\text{BaTiO}_3$ exhibits three polymorphic phases:\na) High temperature ($>120\\ ^\\circ\\text{C}$): **Cubic**, $Pm\\bar{3}m$, $a = 4.00\\ \\text{\\AA}$, $Z = 1$.\nb) Below $120\\ ^\\circ\\text{C}$: **Tetragonal**, $P4mm$, $a = 3.99\\ \\text{\\AA}$, $c = 4.03\\ \\text{\\AA}$, $Z = 1$.\nc) At $0\\ ^\\circ\\text{C}$: **Orthorhombic**, $Bmm2$, $a = 5.669\\ \\text{\\AA}$, $b = 3.990\\ \\text{\\AA}$, $c = 5.682\\ \\text{\\AA}$, $Z = 2$.\n\nPrepare the list of the **first 5 allowed $d_{hkl}$ spacings** for each polymorph (sorted from largest to smallest, accounting for $B$-centering extinctions $h + l = 2n$ in $Bmm2$), and calculate their $2\\theta$ angles for $\\text{Cu } K\\alpha$ ($\\lambda = 1.5406\\ \\text{\\AA}$).',
            timeLimitMinutes: 20,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-p4-03',
            title: 'Practice 4 · P4.3: Reference d_hkl database for eight Fm3̅m cubic crystals',
            statement:
              'Prepare the list of allowed $d_{hkl}$ spacings (ordered from largest to smallest) for the following $Fm\\bar{3}m$ crystalline structures:\n- **Halides/Oxides:** $\\text{NaCl}$ ($a = 5.642\\ \\text{\\AA}$), $\\text{LiCl}$ ($a = 5.129\\ \\text{\\AA}$), $\\text{NaF}$ ($a = 4.623\\ \\text{\\AA}$), $\\text{MgO}$ ($a = 4.203\\ \\text{\\AA}$)\n- **Metals:** $\\text{Pb}$ ($a = 4.939\\ \\text{\\AA}$), $\\text{Al}$ ($a = 4.041\\ \\text{\\AA}$), $\\text{Pt}$ ($a = 3.916\\ \\text{\\AA}$), $\\text{Cu}$ ($a = 3.608\\ \\text{\\AA}$)',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'cris-13-03',
            title: 'Set 13 · 13.3 (& 4BIS.4): Identification and complete peak indexing of a two-phase Fm3̅m powder mixture (A + B)',
            statement:
              'A crystalline powder diffractogram of a mixture of two cubic compounds $A$ and $B$ presents peaks at the following $d_{hkl}$ spacings ($\\text{\\AA}$):\n\n$$3.257,\\; 2.821,\\; 2.333,\\; 2.020,\\; 1.995,\\; 1.701,\\; 1.629,\\; 1.429,\\; 1.411,\\; 1.262,\\; 1.218,\\; 1.167,\\; 1.152,\\; 1.010\\ \\text{\\AA}$$\n\nIdentify compounds $A$ and $B$ knowing that:\n- **$A$** is one of: $\\text{NaCl}$ ($a = 5.642\\ \\text{\\AA}$), $\\text{LiCl}$ ($a = 5.129\\ \\text{\\AA}$), $\\text{NaF}$ ($a = 4.623\\ \\text{\\AA}$), $\\text{MgO}$ ($a = 4.203\\ \\text{\\AA}$)\n- **$B$** is one of: $\\text{Pb}$ ($a = 4.939\\ \\text{\\AA}$), $\\text{Al}$ ($a = 4.041\\ \\text{\\AA}$), $\\text{Pt}$ ($a = 3.916\\ \\text{\\AA}$), $\\text{Cu}$ ($a = 3.608\\ \\text{\\AA}$)\n\nIndex every peak $(hkl)$ of the diffractogram indicating whether it belongs to $A$, $B$, or an overlap of both.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },
    ],
  };
}
