import { SubjectConfig } from '../types/campaign';

/**
 * Mathematics — Bachelor's Degree in Chemistry (URV)
 * Complete official Problems List 2026-27 (Topics 1–10, P1–P184)
 * plus Recent English Past Exams (2023-24 & 2024-25: Test 1, Test 2, 2nd Call).
 * Statements only — dynamic step-by-step resolution via Gemini API.
 */
export function buildMatematicasSubject(): SubjectConfig {
  return {
    subjectId: 'matematicas',
    subjectName: 'Matemáticas',
    shortCode: 'MAT',
    priorityLabel: 'CRÍTICA',
    studyMode: 'problems_mandatory_briefing',
    generalInfo:
      'Lista oficial de problemas 2026-27 (Temas 1–10, P1–P184) y exámenes reales en inglés (2023–25).\nExámenes: **20 ene (08:00)** (1ª Conv) · **01 feb (08:30)** (2ª Conv — Objetivo).\nProtocolo: revisar briefing táctico y resumen del tema antes de lanzar problemas.',
    doctrineNote: '1 bloque diario mínimo hasta el 1 feb (2 bloques/día tras el 18 ene).',
    calendarRuleNote: 'Diaria innegociable hasta el 1 de febrero.',
    weight: 30,
    firstExamDate: '2027-01-20',
    secondExamDate: '2027-02-01',
    requiresMandatoryBriefing: true,
    accentHex: '#3B82F6',
    formulaSheet: [
      'Determinante y escalado: $\\det(kA) = k^n \\det(A)$ para $A \\in M_{n\\times n}(\\mathbb{R})$; $A^{-1}$ existe $\\iff \\det(A) \\neq 0$.',
      'Fórmula de Grassmann: $\\dim(U + V) = \\dim(U) + \\dim(V) - \\dim(U \\cap V)$.',
      'Teorema rango-nulidad: $\\dim(\\mathbb{R}^n) = \\dim(\\operatorname{Ker} f) + \\dim(\\operatorname{Im} f)$.',
      'Diagonalización: $A = P D P^{-1} \\implies A^k = P D^k P^{-1}$; diagonalizable $\\iff \\sum m_g(\\lambda_i) = n$.',
      'Derivada direccional y plano tangente: $D_{\\vec{u}}f(p) = \\nabla f(p)\\cdot \\vec{u}$ ($\\|\\vec{u}\\|=1$); $z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$.',
      'Criterio Hessiano 2D: $d = f_{xx}f_{yy} - f_{xy}^2$; $d>0, f_{xx}>0 \\to$ mín; $d>0, f_{xx}<0 \\to$ máx; $d<0 \\to$ silla.',
      'Jacobianos: Polares $|J|=r$; Cilíndricas $|J|=r$; Esféricas $|J|=r^2\\sin\\theta$.',
      'EDO lineal 1er orden: $y\' + P(t)y = Q(t) \\implies y = K(t) y_h(t)$ (variación de constantes) o $\\mu(t)=e^{\\int P(t)\\,dt}$.',
      'EDO lineal 2º orden coef. cte.: $ar^2+br+c=0$; reales distintas $C_1 e^{r_1 t}+C_2 e^{r_2 t}$, doble $(C_1+C_2 t)e^{rt}$, complejas $e^{\\alpha t}(C_1\\cos\\beta t+C_2\\sin\\beta t)$.',
    ],
    formulaSections: [
      {
        id: 'mat-sec-algebra',
        title: 'Álgebra Lineal (Temas 1–4)',
        formulas: [
          'Producto de matrices: $(AB)_{ij} = \\sum_k A_{ik} B_{kj}$ (requiere $m\\times p$ por $p\\times n$).',
          'Determinantes: $\\det(AB)=\\det(A)\\det(B)$, $\\det(A^T)=\\det(A)$, $\\det(kA)=k^n\\det(A)$.',
          'Rouché-Frobenius: compatible determinado $\\iff \\operatorname{rg}(A)=\\operatorname{rg}(A|b)=n$; indeterminado si $<n$; incompatible si $\\operatorname{rg}(A)<\\operatorname{rg}(A|b)$.',
          'Grassmann: $\\dim(U+V) = \\dim(U) + \\dim(V) - \\dim(U\\cap V)$.',
          'Cambio de base en aplicaciones lineales: $M_{B_1,B_2}(f) = P_{B_2\\leftarrow C} \\, M_{C,C}(f) \\, P_{C\\leftarrow B_1}$.',
          'Polinomio característico: $p(\\lambda) = \\det(A - \\lambda I) = 0$; $A^k = P D^k P^{-1}$.',
        ],
      },
      {
        id: 'mat-sec-multivariable',
        title: 'Funciones de Varias Variables y Extremos (Temas 5–6)',
        formulas: [
          'Cónicas $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$: elipse si $B^2-4AC<0$, parábola si $=0$, hipérbola si $>0$.',
          'Gradiente y derivada direccional: $\\nabla f = (f_x, f_y)$, $D_{\\vec{u}}f(p) = \\nabla f(p)\\cdot \\dfrac{\\vec{v}}{\\|\\vec{v}\\|}$.',
          'Crecimiento máximo: dirección $+\\nabla f(p)$ con tasa $\\|\\nabla f(p)\\|$; descenso máximo $-\\nabla f(p)$.',
          'Taylor orden 2 en $p_0$: $T_2(p) = f(p_0) + \\nabla f(p_0)\\cdot \\Delta p + \\dfrac{1}{2}\\left(f_{xx}\\Delta x^2 + 2f_{xy}\\Delta x\\Delta y + f_{yy}\\Delta y^2\\right)$.',
          'Hessiano 2D: $H_f(p_0) = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{xy} & f_{yy} \\end{pmatrix}$, $d = \\det H_f(p_0) = f_{xx}f_{yy}-f_{xy}^2$.',
        ],
      },
      {
        id: 'mat-sec-integrals',
        title: 'Integración Múltiple y Cambios de Variable (Tema 7)',
        formulas: [
          'Cambio de variable: $\\iint_D f(x,y)\\,dx\\,dy = \\iint_{D\'} f(x(u,v), y(u,v))\\left|\\dfrac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv$.',
          'Polares: $x=r\\cos\\phi,\\; y=r\\sin\\phi,\\; dA = r\\,dr\\,d\\phi$.',
          'Cilíndricas: $x=r\\cos\\phi,\\; y=r\\sin\\phi,\\; z=z,\\; dV = r\\,dr\\,d\\phi\\,dz$.',
          'Esféricas: $x=r\\cos\\phi\\sin\\theta,\\; y=r\\sin\\phi\\sin\\theta,\\; z=r\\cos\\theta,\\; dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$.',
        ],
      },
      {
        id: 'mat-sec-odes',
        title: 'EDOs, Modelización y Sistemas Planos (Temas 8–10)',
        formulas: [
          'Separable: $y\' = f(t)g(y) \\implies \\int \\dfrac{dy}{g(y)} = \\int f(t)\\,dt$.',
          'Lineal 1er orden: $y\' = f(t)y + g(t) \\implies y_h = K e^{\\int f(t)\\,dt}$, variación de constantes $y = K(t)y_h(t)$.',
          'Malthus / Radiactividad: $P\'=kP \\implies P(t)=P_0 e^{kt}$; $M\'=-\\lambda M \\implies \\lambda\\, t_{1/2} = \\ln 2$.',
          'Logístico: $P\'=kP\\left(1-\\dfrac{P}{K}\\right) \\implies P(t) = \\dfrac{K}{1 + (K/P_0 - 1)e^{-kt}}$.',
          'Enfriamiento de Newton: $T\' = -k(T - Q_0) \\implies T(t) = Q_0 + (T_0 - Q_0)e^{-kt}$.',
          'Caída libre con rozamiento: $m v\' = -mg - kv \\implies v(t) = -\\dfrac{mg}{k} + C e^{-(k/m)t}$ ($v_{\\text{term}} = -mg/k$).',
          'Vibraciones mecánicas: $m x\'\' + \\delta x\' + k x = f(t)$ (oscila si $\\delta^2 < 4mk$).',
          'Cinética química: $v(t) = -\\dfrac{1}{n_A}\\dfrac{d[A]}{dt} = \\dfrac{1}{n_C}\\dfrac{d[C]}{dt} = k[A]^a[B]^b$.',
          'Sistema plano $X\' = A X$: diagonalizando $A$ o buscando autovalores $\\lambda_{1,2}$ de $A$ para clasificar nodos, sillas, focos y centros.',
        ],
      },
    ],
    bookChapters: [],
    topics: [
      // =========================================================================
      // TOPIC 1: LINEAR SYSTEMS AND MATRICES (P1–P23)
      // =========================================================================
      {
        id: 'mat-t01-linear-systems',
        title: '1. Linear systems and matrices',
        briefing: {
          whatIs:
            'Operaciones matriciales, determinantes, inversión de matrices, cálculo de rango con parámetros y resolución de sistemas lineales por eliminación de Gauss.',
          meaning:
            'El rango mide cuántas ecuaciones/columnas son independientes; el determinante decide si una matriz cuadrada es invertible y cómo escala volúmenes.',
          usedFor:
            'Discutir sistemas con parámetros (Rouché-Frobenius / Gauss), calcular rangos en exámenes parciales y resolver ecuaciones matriciales $AX=B$ o $XA=B$.',
          examples: [
            '$\\det(kA) = k^n \\det(A)$ para $A \\in M_{n\\times n}(\\mathbb{R})$',
            'En $XA=B \\implies X = B A^{-1}$ (¡el orden del producto importa!)',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-01',
            title: 'Resumen: Matrices, Determinantes, Rango y Gauss',
            status: 'pending',
            notes:
              '1) Multiplicación $A_{m\\times p} B_{p\\times n}$ solo existe si columnas de $A$ = filas de $B$.\n2) Inversa $A^{-1}$ existe $\\iff \\det(A)\\neq 0$; calcula por Gauss-Jordan $(A|I)\\to(I|A^{-1})$ o adjunta.\n3) Para rango con parámetros: calcula $\\det(A)=0$ (si es cuadrada) para hallar valores críticos y sustituye cada uno en la matriz.\n4) Gauss: pivota sin dividir por expresiones que puedan anularse; discute los valores del parámetro que anulan pivotes.',
          },
        ],
        exercises: [
          {
            id: 'mat-p001',
            title: 'P1: Matrix multiplication (I)',
            statement:
              'Multiply whenever it is possible the following matrices:\n\n(a) $\\begin{pmatrix} 1 & -1 & 1 \\\\ -1 & 0 & 2 \\\\ -1 & 1 & 1 \\end{pmatrix} \\begin{pmatrix} 0 & 1 & -1 \\\\ -1 & 1 & 2 \\\\ 2 & 0 & -2 \\end{pmatrix}$\n\n(b) $\\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix} \\begin{pmatrix} 7 & 8 \\\\ 9 & 0 \\\\ 1 & 2 \\end{pmatrix}$\n\n(c) $\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix} \\begin{pmatrix} 1 & 4 \\\\ -1 & 3 \\\\ -2 & 2 \\end{pmatrix}$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p002',
            title: 'P2: Matrix multiplication (II)',
            statement:
              'Multiply whenever it is possible the following matrices:\n\n(a) $\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix} \\begin{pmatrix} 1 & 4 \\\\ -1 & 3 \\end{pmatrix} \\begin{pmatrix} 0 & 1 \\\\ -1 & 3 \\end{pmatrix}$\n\n(b) $\\begin{pmatrix} 0 & 2 & 1 \\\\ 1 & 3 & 2 \\end{pmatrix} \\begin{pmatrix} 0 & 1 \\\\ 3 & 5 \\end{pmatrix}$\n\n(c) $\\begin{pmatrix} 1 & 0 & 0 \\\\ 1 & 1 & 0 \\\\ 1 & 1 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix} \\begin{pmatrix} -1 & 0 \\\\ -10 & 1 \\\\ 0 & 7 \\end{pmatrix}$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p003',
            title: 'P3: Matrix expressions & dimensions (I)',
            statement:
              'Let us consider the matrices\n\n$$A = \\begin{pmatrix} 1 & 0 \\\\ 1 & 0 \\end{pmatrix}, \\quad B = \\begin{pmatrix} 1 & 0 & 1 \\\\ -1 & 0 & -1 \\end{pmatrix}, \\quad C = \\begin{pmatrix} 83 & e & \\pi/2 \\\\ -11 & 0 & 11 \\\\ e^2 & 2 & 1/11 \\end{pmatrix}.$$\n\nWhich of the following expressions do not make sense? Perform the computations for the ones that do make sense.\n(a) $AB$\n(b) $BA$\n(c) $(AB)^T$\n(d) $A^{-1}$\n(e) $BC$\n(f) $CB$\n(g) $(A + B)C^{-1}$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p004',
            title: 'P4: Matrix expressions & dimensions (II)',
            statement:
              'Let $A, B, C$ be the matrices from Exercise 3:\n\n$$A = \\begin{pmatrix} 1 & 0 \\\\ 1 & 0 \\end{pmatrix}, \\quad B = \\begin{pmatrix} 1 & 0 & 1 \\\\ -1 & 0 & -1 \\end{pmatrix}, \\quad C = \\begin{pmatrix} 83 & e & \\pi/2 \\\\ -11 & 0 & 11 \\\\ e^2 & 2 & 1/11 \\end{pmatrix}.$$\n\nWhich of the following expressions do not make sense? Perform the computations for the ones that do make sense.\n(a) $B^T A$\n(b) $AB^T$\n(c) $B^{-1}$\n(d) $CC$\n(e) $CA$\n(f) $ABC$\n(g) $B + C$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p005',
            title: 'P5: Determinant scaling properties (I)',
            statement:
              'Prove the following assertions:\n(a) If $A$ is a $5\\times 5$ matrix then $\\det(3A) = 243\\det(A)$.\n(b) If $A$ is a $6\\times 6$ matrix then $\\det(-A) = \\det(A)$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p006',
            title: 'P6: Determinant scaling properties (II)',
            statement:
              'Prove the following assertions:\n(a) If $A$ is a $6\\times 6$ matrix then $\\det(2A) = 2^6\\det(A)$.\n(b) If $A$ is a $5\\times 5$ matrix then $\\det(-A) = -\\det(A)$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p007',
            title: 'P7: 4×4 Determinants (I)',
            statement:
              'Compute:\n\n(a) $\\begin{vmatrix} 4 & -7 & 9 & 1 \\\\ 6 & 2 & 7 & 0 \\\\ 3 & 6 & -3 & 3 \\\\ 0 & 7 & 4 & -1 \\end{vmatrix}$\n\n(b) $\\begin{vmatrix} 0 & 1 & 1 & 1 \\\\ 1 & 0 & x & x \\\\ 1 & x & 0 & x \\\\ 1 & x & x & 0 \\end{vmatrix}$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p008',
            title: 'P8: 4×4 Determinants (II)',
            statement:
              'Compute, or prove:\n\n(a) $\\begin{vmatrix} 1 & -2 & 7 & 9 \\\\ 3 & -4 & 5 & 5 \\\\ 3 & 6 & 1 & -1 \\\\ 4 & 5 & 3 & 2 \\end{vmatrix}$\n\n(b) $\\begin{vmatrix} 0 & a & b & c \\\\ a & 0 & c & b \\\\ b & b & 0 & a \\\\ c & c & a & 0 \\end{vmatrix} = -a^2(a + b + c)(b + c - a)$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p009',
            title: 'P9: Inverse of 3×3 matrices (I)',
            statement:
              'Whenever it is possible, compute the inverse of the following matrices:\n\n(a) $\\begin{pmatrix} -1 & 3 & 2 \\\\ 1 & 0 & 1 \\\\ 2 & 1 & 3 \\end{pmatrix}$, (b) $\\begin{pmatrix} 1 & 8 & 4 \\\\ 7 & 6 & 2 \\\\ 9 & 5 & 3 \\end{pmatrix}$, (c) $\\begin{pmatrix} 2 & 5 & -1 \\\\ 4 & -1 & 2 \\\\ 6 & 4 & 2 \\end{pmatrix}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p010',
            title: 'P10: Inverse of 3×3 matrices (II)',
            statement:
              'Whenever it is possible, compute the inverse of the following matrices:\n\n(a) $\\begin{pmatrix} 3 & -1 & 5 \\\\ 2 & 4 & 1 \\\\ -4 & 2 & -9 \\end{pmatrix}$, (b) $\\begin{pmatrix} -1 & 3 & -4 \\\\ 2 & 4 & 1 \\\\ -4 & 2 & -9 \\end{pmatrix}$, (c) $\\begin{pmatrix} 1 & 0 & 1 \\\\ -1 & 1 & 1 \\\\ 0 & 1 & 0 \\end{pmatrix}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p011',
            title: 'P11: Inverse of an upper unitriangular matrix',
            statement:
              'Show that the inverse of the matrix\n\n$$\\begin{pmatrix} 1 & a & b \\\\ 0 & 1 & c \\\\ 0 & 0 & 1 \\end{pmatrix} \\quad (a,b,c\\in\\mathbb{R})$$\n\nis of the form $\\begin{pmatrix} 1 & x & y \\\\ 0 & 1 & z \\\\ 0 & 0 & 1 \\end{pmatrix}$. Give $x, y$ and $z$ in terms of $a, b$ and $c$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p012',
            title: 'P12: Inverse of a lower unitriangular matrix',
            statement:
              'Show that the inverse of the matrix\n\n$$\\begin{pmatrix} 1 & 0 & 0 \\\\ a & 1 & 0 \\\\ b & c & 1 \\end{pmatrix} \\quad (a,b,c\\in\\mathbb{R})$$\n\nis of the form $\\begin{pmatrix} 1 & 0 & 0 \\\\ x & 1 & 0 \\\\ y & z & 1 \\end{pmatrix}$. Give $x, y$ and $z$ in terms of $a, b$ and $c$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p013',
            title: 'P13: Matrix equation XA = B',
            statement:
              'Find the matrix $X$ verifying:\n\n$$X \\begin{pmatrix} 3 & -2 \\\\ 5 & -4 \\end{pmatrix} = \\begin{pmatrix} -1 & 2 \\\\ -5 & 6 \\end{pmatrix}$$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p014',
            title: 'P14: Matrix equation AX = B (3×3)',
            statement:
              'Find the matrix $X$ verifying:\n\n$$\\begin{pmatrix} 1 & 2 & -3 \\\\ 3 & 2 & -4 \\\\ 2 & -1 & 0 \\end{pmatrix} X = \\begin{pmatrix} 1 & -3 & 0 \\\\ 10 & 2 & 7 \\\\ 10 & 7 & 8 \\end{pmatrix}$$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p015',
            title: 'P15: Rank of matrices (I)',
            statement:
              'Compute the rank of the following matrices:\n\n(a) $\\begin{pmatrix} 1 & -10 & 2 \\\\ 4 & -3 & 5 \\\\ 1 & -1 & 0 \\end{pmatrix}$, (b) $\\begin{pmatrix} 3 & -5 & -3 \\\\ 4 & 8 & 15 \\\\ -1 & -13 & 18 \\end{pmatrix}$, (c) $\\begin{pmatrix} 2 & 3 & -4 \\\\ 2 & 0 & 8 \\end{pmatrix}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p016',
            title: 'P16: Rank of matrices (II)',
            statement:
              'Compute the rank of the following matrices:\n\n(a) $\\begin{pmatrix} 2 & 5 & 8 \\\\ 3 & 7 & 0 \\\\ 8 & 19 & 8 \\end{pmatrix}$, (b) $\\begin{pmatrix} 2 & 0 & \\pi \\\\ 2 & e & 1 \\\\ 1 & 10 & 0 \\end{pmatrix}$, (c) $\\begin{pmatrix} 0 & 1 \\\\ -3 & 2 \\\\ 5 & 10 \\end{pmatrix}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p017',
            title: 'P17: Rank depending on parameters (I · Jun 2012)',
            statement:
              'Compute the rank of the following matrices in terms of the parameter(s) $a, b \\in \\mathbb{R}$:\n\n(a) $\\begin{pmatrix} a & 1 & 1 \\\\ 1 & a & 1 \\\\ 1 & 1 & a \\end{pmatrix}$, (b) $\\begin{pmatrix} 1 & -2 & 4 \\\\ -2 & 4 & a \\end{pmatrix}$, (c) *(Jun 2012)* $\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & a+3 & 6 \\\\ 1 & b+3 & 3 \\end{pmatrix}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p018',
            title: 'P18: Rank depending on parameters a, b (II · Jun 2012)',
            statement:
              'Compute the rank of the following matrices in terms of the parameters $a, b \\in \\mathbb{R}$:\n\n(a) $\\begin{pmatrix} b & 1 \\\\ 2 & 0 \\end{pmatrix}$, (b) $\\begin{pmatrix} b & b & a \\\\ 2 & 0 & 2 \\\\ 1 & a & 1 \\end{pmatrix}$, (c) *(Jun 2012)* $\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & a+3 & 6 \\\\ 1 & b+3 & 3 \\end{pmatrix}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p019',
            title: 'P19: Gaussian elimination (I)',
            statement:
              'Use Gaussian elimination to solve the following linear systems:\n\n(a) $\\begin{cases} x + y + 2z = 8 \\\\ -x - 2y + 3z = 1 \\\\ 3x - 7y + 4z = 10 \\end{cases}$\n\n(b) $\\begin{cases} 2x - y + 3z = 4 \\\\ x + y - 5z = 1 \\\\ x - y - z = 0 \\end{cases}$\n\n(c) $\\begin{cases} x - y + 2z - w = -1 \\\\ 2x + y - 2z - 2w = -2 \\\\ -x + 2y - 4z + w = 1 \\\\ 3x - 3w = -3 \\end{cases}$\n\n(d) $\\begin{cases} -2x + 3y = 1 \\\\ 3x + 6y - 3z = -2 \\end{cases}$',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p020',
            title: 'P20: Gaussian elimination (II)',
            statement:
              'Use Gaussian elimination to solve the following linear systems:\n\n(a) $\\begin{cases} 5x - 2y + 6z = 0 \\\\ -2x + y + 3z = 1 \\\\ x + z = 0 \\end{cases}$\n\n(b) $\\begin{cases} x - 2y + z - 4t = 1 \\\\ x + 3y + 7z + 2t = 2 \\\\ x - 12y - 11z - 16t = 5 \\end{cases}$\n\n(c) $\\begin{cases} w + 2x - y = 4 \\\\ x - y = 3 \\\\ w + 3x - 2y = 7 \\\\ 2u + 4v + w + 7x = 7 \\end{cases}$\n\n(d) $\\begin{cases} 4x - 8y = 12 \\\\ 3x - 6y = 9 \\\\ -2x + 4y = -6 \\end{cases}$',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p021',
            title: 'P21: Parametric linear systems by Gauss (I)',
            statement:
              'Use Gaussian elimination to solve, in terms of the parameters, the following linear systems:\n\n(a) $\\begin{cases} ax + 2z = 2 \\\\ 5x + 2y = 1 \\\\ x - 2y + bz = 3 \\end{cases}$\n\n(b) $\\begin{cases} 2x - ay + bz = 4 \\\\ x + z = 2 \\\\ x + y + z = 2 \\end{cases}$',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p022',
            title: 'P22: Parametric linear systems by Gauss (II)',
            statement:
              'Use Gaussian elimination to solve, in terms of the parameters, the following linear systems:\n\n(a) $\\begin{cases} ax + y + z = 1 \\\\ x + ay + z = 1 \\\\ x + y + az = 1 \\end{cases}$\n\n(b) $\\begin{cases} ax + y = 2 \\\\ 2x + y = b \\end{cases}$',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p023',
            title: 'P23: Gaussian elimination 4×4 (Video exercise)',
            statement:
              '*(Video exercise)* Use Gaussian elimination to solve the following linear systems:\n\n(a) $\\begin{cases} x - y + z + w = 4 \\\\ 2x + y - 3z + w = 4 \\\\ x - 2y + 2z - w = 3 \\\\ x - 3y + 3z - 3w = 2 \\end{cases}$\n\n(b) $\\begin{cases} x + y + 2w = 3 \\\\ 3x - y + z - w = 1 \\\\ 5x - 3y + 2z - 4w = -2 \\\\ 2x + y + z + w = 2 \\end{cases}$',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 2: VECTOR SPACES (P24–P37)
      // =========================================================================
      {
        id: 'mat-t02-vector-spaces',
        title: '2. Vector spaces',
        briefing: {
          whatIs:
            'Subespacios vectoriales (en $\\mathbb{R}^n$, matrices $M_{2\\times 2}$ y polinomios $P_2$), independencia lineal, bases, coordenadas y operaciones con subespacios ($U+V$, $U\\cap V$).',
          meaning:
            'Un subespacio pasa siempre por el origen ($\\vec{0}\\in E$) y es cerrado bajo combinaciones lineales ($\\alpha u + \\beta v \\in E$). Toda base fija un sistema único de coordenadas.',
          usedFor:
            'Calcular bases de $U$, $V$, $U+V$ y $U\\cap V$ (pregunta fija de Test 1), verificar subespacios y expresar vectores en nuevas bases.',
          examples: [
            'Para $U\\cap V$: junta las ecuaciones implícitas de $U$ y de $V$ y resuelve el sistema homogéneo.',
            'Para $U+V$: junta los generadores de $U$ y de $V$ y elimina vectores dependientes por Gauss.',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-02',
            title: 'Resumen: Subespacios, Bases, Suma e Intersección',
            status: 'pending',
            notes:
              '1) Test de subespacio: comprueba primero $\\vec{0}\\in E$; luego $\\lambda u + \\mu v \\in E$.\n2) Paso de paramétricas a implícitas: elimina parámetros o exige que el vector sea combinación lineal de la base.\n3) $U+V$: pon las bases de $U$ y $V$ como filas/columnas y escalona para extraer una base.\n4) $U\\cap V$: une las ecuaciones implícitas de $U$ y $V$ (o sustituye la paramétrica de $U$ en las implícitas de $V$) y comprueba con Grassmann: $\\dim(U+V) + \\dim(U\\cap V) = \\dim U + \\dim V$.',
          },
        ],
        exercises: [
          {
            id: 'mat-p024',
            title: 'P24: Subspaces of R² (I)',
            statement:
              'Decide whether the following sets are subspaces of $\\mathbb{R}^2$ with the inherited operations of vector addition and scalar multiplication:\n(a) $E = \\{(x, y) \\in \\mathbb{R}^2 : (x - 1)(y + 2) = 0\\}$,\n(b) $E = \\{(x, y) \\in \\mathbb{R}^2 : e^x = 1\\}$,\n(c) $E = \\{v \\in \\mathbb{R}^2 : v = (2t, t) \\text{ for some } t \\in \\mathbb{R}\\}$,\n(d) $E = \\{(x, y) \\in \\mathbb{R}^2 : 2x + y = 0\\}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p025',
            title: 'P25: Subspaces of R² (II)',
            statement:
              'Decide whether the following sets are subspaces of $\\mathbb{R}^2$ with the inherited operations of vector addition and scalar multiplication:\n(a) $E = \\{(x, y) \\in \\mathbb{R}^2 : (x + 1)(y - 3) = 0\\}$,\n(b) $E = \\{(x, y) \\in \\mathbb{R}^2 : e^{x-y} = 1\\}$,\n(c) $E = \\{v \\in \\mathbb{R}^2 : v = (t, -3t) \\text{ for some } t \\in \\mathbb{R}\\}$,\n(d) $E = \\{(x, y) \\in \\mathbb{R}^2 : 6x - y = 0\\}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p026',
            title: 'P26: Subspaces of M₂ₓ₂(R) (I)',
            statement:
              'Let $M_{2\\times 2}(\\mathbb{R})$ be the vector space of $2\\times 2$ matrices with the standard vector addition and scalar multiplication. Decide whether the following subsets are linear subspaces of $M_{2\\times 2}(\\mathbb{R})$:\n(a) $E = \\{A \\in M_{2\\times 2}(\\mathbb{R}) : \\det(A) = 2\\}$,\n(b) $E = \\{A \\in M_{2\\times 2}(\\mathbb{R}) : \\operatorname{trace}(A) = 0\\}$,\n(c) $E = \\left\\{A \\in M_{2\\times 2}(\\mathbb{R}) : A^2 = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}\\right\\}$,\n(d) $E = \\left\\{A \\in M_{2\\times 2}(\\mathbb{R}) : A = \\begin{pmatrix} a & -a \\\\ b & c \\end{pmatrix} \\text{ for some } a, b, c \\in \\mathbb{R}\\right\\}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p027',
            title: 'P27: Subspaces of M₂ₓ₂(R) (II)',
            statement:
              'Let $M_{2\\times 2}(\\mathbb{R})$ be the vector space of $2\\times 2$ matrices with the standard vector addition and scalar multiplication. Decide whether the following subsets are linear subspaces of $M_{2\\times 2}(\\mathbb{R})$:\n(a) $E = \\{A \\in M_{2\\times 2}(\\mathbb{R}) : BA = AB\\}$ with $B = \\begin{pmatrix} 2 & 1 \\\\ 0 & 2 \\end{pmatrix}$,\n(b) $E = \\{A \\in M_{2\\times 2}(\\mathbb{R}) : \\operatorname{trace}(A) = 1\\}$,\n(c) $E = \\left\\{A \\in M_{2\\times 2}(\\mathbb{R}) : A^2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}\\right\\}$,\n(d) $E = \\left\\{A \\in M_{2\\times 2}(\\mathbb{R}) : A = \\begin{pmatrix} a & b \\\\ -a & c \\end{pmatrix} \\text{ for some } a, b, c \\in \\mathbb{R}\\right\\}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p028',
            title: 'P28: Subspaces of P₂(R) (I)',
            statement:
              'Let $P_2(\\mathbb{R})$ be the vector space of polynomials of degree $\\leqslant 2$ with the standard vector addition and scalar multiplication. Decide whether the following subsets are linear subspaces of $P_2(\\mathbb{R})$:\n(a) $E = \\{p \\in P_2(\\mathbb{R}) : p(3) = 0\\}$,\n(b) $E = \\{p \\in P_2(\\mathbb{R}) : p(1) = 2\\}$,\n(c) $E = \\{p \\in P_2(\\mathbb{R}) : 3p(0) + p(1) = 1\\}$,\n(d) $E = \\{p \\in P_2(\\mathbb{R}) : p\'(0) + p\'\'(0) = 0\\}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p029',
            title: 'P29: Subspaces of P₂(R) (II)',
            statement:
              'Let $P_2(\\mathbb{R})$ be the vector space of polynomials of degree $\\leqslant 2$ with the standard vector addition and scalar multiplication. Decide whether the following subsets are linear subspaces of $P_2(\\mathbb{R})$:\n(a) $E = \\{p \\in P_2(\\mathbb{R}) : p(1) = 0\\}$,\n(b) $E = \\{p \\in P_2(\\mathbb{R}) : \\deg(p) = 1\\}$,\n(c) $E = \\{p \\in P_2(\\mathbb{R}) : \\deg(p) \\leqslant 1\\}$,\n(d) $E = \\{p \\in P_2(\\mathbb{R}) : 2p\'(0) + 3p\'\'(0) = 0\\}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p030',
            title: 'P30: Linear independence & bases in R⁴ (I)',
            statement:
              'Decide whether the following assertions are true:\n(a) A set of 4 vectors of $\\mathbb{R}^4$ is either linearly dependent or linearly independent.\n(b) A set of 4 vectors of $\\mathbb{R}^4$ can be linearly independent.\n(c) A set of 4 vectors of $\\mathbb{R}^4$ is either a basis of $\\mathbb{R}^4$ or linearly dependent.\n(d) A set of 4 vectors of $\\mathbb{R}^4$ is a basis of $\\mathbb{R}^4$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p031',
            title: 'P31: Linear independence & bases in R⁴ (II)',
            statement:
              'Decide whether the following assertions are true:\n(a) A set of 4 vectors of $\\mathbb{R}^4$ is both a basis of $\\mathbb{R}^4$ and linearly dependent.\n(b) A set of 4 vectors of $\\mathbb{R}^4$ can be linearly dependent.\n(c) A set of 4 vectors of $\\mathbb{R}^4$ is either linearly independent or a basis of $\\mathbb{R}^4$.\n(d) A set of 5 vectors of $\\mathbb{R}^4$ can be both linearly independent and linearly dependent.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p032',
            title: 'P32: Bases for U, V, U ∩ V and U + V in R⁴ (I)',
            statement:
              'Consider the following linear subspaces of $\\mathbb{R}^4$:\n\n$$U = \\{(\\alpha, \\beta, \\alpha - \\beta + \\gamma, \\gamma) \\in \\mathbb{R}^4 : \\alpha, \\beta, \\gamma \\in \\mathbb{R}\\}$$\n$$V = \\{(x, y, z, t) \\in \\mathbb{R}^4 : x - y + 2z = 0,\\; x = y\\}.$$\n\nFind bases for $U$, $V$, $U \\cap V$ and $U + V$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p033',
            title: 'P33: Bases for U, V, U ∩ V and U + V in R⁴ (II)',
            statement:
              'Consider the following linear subspaces of $\\mathbb{R}^4$:\n\n$$U = \\{(\\alpha, \\beta, \\alpha - \\beta + \\gamma, \\gamma) : \\alpha, \\beta, \\gamma \\in \\mathbb{R}\\}$$\n$$V = \\{(x, y, z, t) \\in \\mathbb{R}^4 : x - y + 2z = 0,\\; x = t\\}.$$\n\nFind bases for $U$, $V$, $U + V$ and $U \\cap V$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p034',
            title: 'P34: Bases for E ∩ F and E + F (Nov 2018 · I)',
            statement:
              '*(Nov 2018)* Compute bases for $E \\cap F$ and $E + F$, where $E, F$ are the subspaces of $\\mathbb{R}^4$:\n\n$$E = \\langle (3, 1, 0, -2),\\; (1, -1, 1, 0),\\; (2, 2, -1, -2) \\rangle$$\n$$F = \\{(x, y, z, t) : x + y - 2z = 0,\\; -2x + 6z + t = 0,\\; -x + y + 4z + t = 0\\}.$$',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p035',
            title: 'P35: Bases for E ∩ F and E + F (Nov 2018 · II)',
            statement:
              '*(Nov 2018)* Compute bases for $E \\cap F$ and $E + F$, where $E, F$ are the subspaces of $\\mathbb{R}^4$:\n\n$$E = \\langle (1, -1, 0, 2),\\; (2, 0, 1, -2),\\; (1, 1, 1, -4) \\rangle$$\n$$F = \\{(x, y, z, t) : x + y + 2t = 0,\\; -2x + 2z - 3t = 0,\\; -x + y + 2z - t = 0\\}.$$',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p036',
            title: 'P36: Coordinate vector relative to a basis (I)',
            statement:
              'Find the coordinate vector corresponding to $(1, -2, 3)$ relative to the basis $B = \\{(1, 0, 0),\\; (1, 1, 0),\\; (1, 1, 1)\\}$. Do the same for an arbitrary vector $(x, y, z)$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p037',
            title: 'P37: Coordinate vector relative to a basis (II)',
            statement:
              'Find the coordinate vector corresponding to $(2, -2, 2)$ relative to the basis $B = \\{(1, 1, 0),\\; (1, 0, -1),\\; (1, -1, 0)\\}$. Do the same for an arbitrary vector $(x, y, z)$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 3: LINEAR MAPPINGS (P38–P57)
      // =========================================================================
      {
        id: 'mat-t03-linear-mappings',
        title: '3. Linear mappings',
        briefing: {
          whatIs:
            'Aplicaciones lineales $f:\\mathbb{R}^n\\to\\mathbb{R}^m$, matriz asociada respecto a bases, núcleo $\\operatorname{Ker}(f)$, imagen $\\operatorname{Im}(f)$, inyectividad/sobreyectividad y composición.',
          meaning:
            'Las columnas de la matriz de $f$ son las imágenes de los vectores de la base de salida expresadas en la base de llegada; $\\operatorname{Ker}(f)$ mide lo que se colapsa a cero y $\\operatorname{Im}(f)$ el subespacio alcanzado.',
          usedFor:
            'Determinar bases de $\\operatorname{Ker}(f)$ e $\\operatorname{Im}(f)$, discutir rangos con parámetros, cambiar de base la matriz de $f$ y construir aplicaciones con condiciones dadas.',
          examples: [
            '$f$ inyectiva $\\iff \\operatorname{Ker}(f) = \\{\\vec{0}\\} \\iff \\operatorname{rg}(A) = n$.',
            '$f$ sobreyectiva (exhaustiva) $\\iff \\operatorname{Im}(f) = \\mathbb{R}^m \\iff \\operatorname{rg}(A) = m$.',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-03',
            title: 'Resumen: Aplicaciones Lineales, Núcleo, Imagen y Cambio de Base',
            status: 'pending',
            notes:
              '1) $\\operatorname{Ker}(f) = \\{v : Av = 0\\}$; $\\operatorname{Im}(f)$ está generada por las columnas de $A$ (escalona para extraer base).\n2) Teorema rango-nulidad: $\\dim(\\operatorname{Ker} f) + \\dim(\\operatorname{Im} f) = n$.\n3) Una aplicación lineal queda unívocamente determinada dando las imágenes de los vectores de una base del dominio.\n4) Cambio de base: si conocemos $M_{B_1,B_2}(f)$, entonces $M_{C,C}(f) = P_{B_2} \\, M_{B_1,B_2}(f) \\, P_{B_1}^{-1}$ (donde las columnas de $P_B$ son los vectores de $B$).',
          },
        ],
        exercises: [
          {
            id: 'mat-p038',
            title: 'P38: Matrices of endomorphisms and composition (I)',
            statement:
              'Consider the $\\mathbb{R}^3$ endomorphisms $f$ and $g$ given by:\n\n$$f(x, y, z) = (x + y,\\; x + z,\\; y + z)$$\n$$g(x, y, z) = (2x + y + z,\\; 2x - y - 2z,\\; x + y - 4z)$$\n\nCompute the matrices of $f$, $g$, $f \\circ g$ and $g \\circ f$ relative to the canonical basis.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p039',
            title: 'P39: Matrices of endomorphisms and composition (II)',
            statement:
              'Consider the $\\mathbb{R}^3$ endomorphisms $f$ and $g$ given by:\n\n$$f(x, y, z) = (x - y,\\; x - z,\\; y - z)$$\n$$g(x, y, z) = (2x - y - z,\\; 2x + y + 2z,\\; x - y + 4z)$$\n\nCompute the matrices of $f$, $g$, $f \\circ g$ and $g \\circ f$ relative to the canonical basis.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p040',
            title: 'P40: Injectivity and surjectivity of linear maps (I)',
            statement:
              'Study the injectivity and exhaustivity (surjectivity) of the following linear maps:\n(a) $f(x, y) = (x - y,\\; x + y)$,\n(b) $g(x, y, z) = (2x + y + z,\\; x - 3y - 3z,\\; 3x - 2y - 2z)$,\n(c) $h(x, y, z) = (x + y,\\; y + z,\\; z + x,\\; 0)$,\n(d) $l(x, y) = (x - 2y,\\; -x + y)$,\n(e) $j(x, y, z) = (x - y + 2z,\\; -2x + 2y - 2z)$,\n(f) $k(x, y, z) = (2x,\\; 3y,\\; 4z)$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p041',
            title: 'P41: Injectivity and surjectivity of linear maps (II)',
            statement:
              'Study the injectivity and exhaustivity (surjectivity) of the following linear maps:\n(a) $f(x, y) = (2x - y,\\; 2x + y)$,\n(b) $g(x, y, z) = (-2x - y - 2z,\\; x + 3y + 3z,\\; -x + 2y + z)$,\n(c) $h(x, y, z) = (x - y,\\; y - z,\\; z - x,\\; 0)$,\n(d) $l(x, y) = (3x - y,\\; x - y)$,\n(e) $j(x, y, z) = (x + y,\\; x - y,\\; 2x + 3y)$,\n(f) $k(x, y, z) = (-x + 2y + z)$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p042',
            title: 'P42: Basis for kernel and image (I)',
            statement:
              'Find a basis for the kernel and image of the linear maps given by the following matrices:\n\n(a) $A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 3 & 1 & 0 \\\\ 1 & -3 & 2 \\\\ 3 & 6 & -3 \\end{pmatrix}$, \\quad (b) $B = \\begin{pmatrix} 2 & 1 & -1 & 3 \\\\ 1 & 0 & 3 & 1 \\\\ 1 & 1 & -4 & 2 \\end{pmatrix}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p043',
            title: 'P43: Basis for kernel and image (II)',
            statement:
              'Find a basis for the kernel and image of the linear maps given by the following matrices:\n\n(a) $A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 3 & 1 & 2 \\\\ 4 & -1 & 5 \\\\ 0 & 2 & -1 \\end{pmatrix}$, \\quad (b) $B = \\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & -1 & 3 \\\\ 1 & 2 & -3 \\end{pmatrix}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p044',
            title: 'P44: Rank–nullity theorem and non-injectivity',
            statement:
              'Let $f : \\mathbb{R}^n \\to \\mathbb{R}^m$ be any linear mapping. Prove, using the rank–nullity theorem, that $f$ cannot be injective in case that $n > m$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p045',
            title: 'P45: Rank–nullity theorem and non-surjectivity',
            statement:
              'Let $f : \\mathbb{R}^n \\to \\mathbb{R}^m$ be any linear mapping. Prove, using the rank–nullity theorem, that $f$ cannot be exhaustive (surjective) in case that $n < m$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p046',
            title: 'P46: Kernel and range dimensions with parameter d (Nov 2017)',
            statement:
              '*(Nov 2017)* Let $f$ be a linear map whose matrix relative to standard bases is:\n\n$$D_f = \\begin{pmatrix} d & 1 & -1 \\\\ 1 & 1 & 1 \\\\ 2 & 1 & 1 - d \\\\ 0 & 1 & d + 1 \\end{pmatrix}, \\quad d \\in \\mathbb{R}.$$\n\nCompute the dimensions of its Kernel and Range, depending on the values of $d$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p047',
            title: 'P47: Kernel and range dimensions with parameter b (Nov 2017)',
            statement:
              '*(Nov 2017)* Let $f$ be a linear map whose matrix relative to standard bases is:\n\n$$B_f = \\begin{pmatrix} b & 1 & -1 \\\\ 1 & 1 & 1 \\\\ 2 & 1 & 1 - b \\\\ -1 & 0 & b \\end{pmatrix}, \\quad b \\in \\mathbb{R}.$$\n\nCompute the dimensions of its Kernel and Range, depending on the values of $b$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p048',
            title: 'P48: Construct an endomorphism with given Im and Ker',
            statement:
              'Give an endomorphism $g$ of $\\mathbb{R}^3$ such that $\\operatorname{Im}(g) = \\langle (1, 2, 3),\\; (2, 3, 4) \\rangle$ and $\\operatorname{Ker}(g) = \\langle (0, 1, 1) \\rangle$.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p049',
            title: 'P49: Domain, codomain and matrix of composition f ∘ g',
            statement:
              'Let $f$ and $g$ be the linear mappings given respectively by the matrices:\n\n$$A_f = \\begin{pmatrix} 1 & 3 \\\\ 0 & -1 \\end{pmatrix} \\quad \\text{and} \\quad A_g = \\begin{pmatrix} 1 & 0 & -1 \\\\ 2 & -2 & 0 \\end{pmatrix}.$$\n\nGive the domain and codomain spaces for the map $f \\circ g$ and compute the matrix for it.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p050',
            title: 'P50: Matrix of f relative to non-standard bases B₁ and B₂',
            statement:
              'Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ be defined by $f(x, y, z) = (3x - 2y + z,\\; 5x + y - z,\\; x + 3y + 4z)$. Find the matrix for $f$ with respect to the bases $B_1 = \\{(1, 2, 1),\\; (-1, 1, 3),\\; (2, 1, 1)\\}$ (domain space) and $B_2 = \\{(1, 1, 0),\\; (1, 2, 3),\\; (-1, 3, 1)\\}$ (codomain space).',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p051',
            title: 'P51: Linear map defined on a basis of R³',
            statement:
              'Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^2$ be a linear mapping verifying that $f(1, 0, 1) = (0, 1)$, $f(0, 0, -1) = (1, 1)$ and $f(2, 1, 1) = (1, 0)$.\n(a) Show that we can compute the image of any vector of $\\mathbb{R}^3$ with this information.\n(b) Compute the matrix of $f$ relative to the bases $B_1 = \\{(1, 0, 1),\\; (0, 0, -1),\\; (2, 1, 1)\\}$ and $B_2 = \\{(0, 1),\\; (1, 0)\\}$.\n(c) Compute the matrix of $f$ relative to the canonical bases.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p052',
            title: 'P52: Sufficiency of data to determine a linear map',
            statement:
              'Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ be a linear map with $f(1, 1, 1) = (1, 1, 1)$, $f(0, 1, 2) = (2, 2, 4)$ and $f(1, 2, 3) = (3, 3, 5)$. Is this information enough to determine the image of any vector of $\\mathbb{R}^3$?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p053',
            title: 'P53: Nilpotent endomorphism on R⁴',
            statement:
              'Consider $e_1 = (1, 2, 0, 3)$, $e_2 = (0, 0, 1, 1)$, $e_3 = (0, 1, 2, 0)$, $e_4 = (0, 0, 0, 1)$ and a linear mapping $f : \\mathbb{R}^4 \\to \\mathbb{R}^4$ verifying $f(e_1) = e_2$, $f(e_3) = e_4$ and such that $f \\circ f$ is the null endomorphism.\n(a) Prove that $\\{e_1, e_2, e_3, e_4\\}$ is a basis of $\\mathbb{R}^4$.\n(b) Compute the matrix of $f$ relative to the canonical basis of $\\mathbb{R}^4$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p054',
            title: 'P54: Recover canonical matrix from non-standard bases',
            statement:
              'Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ be the linear mapping that has the matrix\n\n$$\\begin{pmatrix} 1 & 1 & 1 \\\\ 2 & 0 & 1 \\\\ 0 & 2 & 1 \\end{pmatrix}$$\n\nrelative to the bases $\\{(1, 1, 0),\\; (1, 0, -1),\\; (1, -1, 0)\\}$ (domain) and $\\{(0, 1, 1),\\; (1, 0, 1),\\; (1, 0, 0)\\}$ (codomain). Compute the matrix for $f$ relative to the canonical basis.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p055',
            title: 'P55: Matrix of an R⁴ linear mapping in two bases',
            statement:
              'Given the linear mapping $f : \\mathbb{R}^4 \\to \\mathbb{R}^4$, $(x, y, z, t) \\mapsto (x + y,\\; y + z,\\; z + t,\\; t + x)$, compute the matrix of $f$ relative to the bases $\\{e_1, e_2, e_3, e_4\\}$ and $\\{u_1, u_2, u_3, u_4\\}$, where:\n\n$$e_1 = (1, 0, 0, 0),\\; e_2 = (0, 1, 0, 0),\\; e_3 = (0, 0, 1, 0),\\; e_4 = (0, 0, 0, 1)$$\n$$u_1 = (1, 1, 0, 0),\\; u_2 = (1, 0, 1, 0),\\; u_3 = (1, 0, 0, 1),\\; u_4 = (0, 0, 1, 1).$$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p056',
            title: 'P56: Determine endomorphism from images of three vectors',
            statement:
              'Let $f$ be an endomorphism of $\\mathbb{R}^3$ such that $f(1, 0, 0) = (2, 1, 2)$, $f(1, 1, 0) = (3, 1, 2)$ and $f(1, 1, 1) = (6, 2, 3)$. Is this information enough to determine the image of any vector of $\\mathbb{R}^3$? If this is the case, compute its matrix relative to the canonical basis of $\\mathbb{R}^3$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p057',
            title: 'P57: Ker(f), Im(f) and linear combination (Video exercise)',
            statement:
              '*(Video exercise)* Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ be an endomorphism defined by\n\n$$f(x, y, z) = (x + y + 3z,\\; -x + 5y + 9z,\\; x - 3y - 5z).$$\n\n(a) Find a basis for $\\operatorname{Ker}(f)$ and $\\operatorname{Im}(f)$.\n(b) Find the expression of $f(v)$ for $v = a(2, 3, 0) + b(1, 2, 1) + c(1, 0, 1)$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 4: DIAGONALIZATION OF ENDOMORPHISMS (P58–P71)
      // =========================================================================
      {
        id: 'mat-t04-diagonalization',
        title: '4. Diagonalization of endomorphisms',
        briefing: {
          whatIs:
            'Valores propios (autovalores), vectores propios (autovectores), criterio de diagonalización, potencias $A^n$ y cadenas de Markov (distribuciones estacionarias).',
          meaning:
            'Diagonalizar $A = P D P^{-1}$ consiste en encontrar una base de autovectores donde la transformación solo estira o encoge cada eje por su autovalor $\\lambda_i$.',
          usedFor:
            'Discutir diagonalización según un parámetro (fijo en Test 1), calcular $A^n$ y hallar el estado límite en modelos discretos de población/audiencias.',
          examples: [
            'Multiplicidad geométrica $m_g(\\lambda) = n - \\operatorname{rg}(A - \\lambda I) \\leqslant m_a(\\lambda)$.',
            'En cadenas de Markov con matriz estocástica $M$: $x_{n} = M^n x_0 = P D^n P^{-1} x_0$; estado estable = autovector de $\\lambda = 1$.',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-04',
            title: 'Resumen: Autovalores, Diagonalización, Potencias y Markov',
            status: 'pending',
            notes:
              '1) Halla autovalores resolviendo $\\det(A - \\lambda I) = 0$.\n2) Para cada $\\lambda_i$, halla el subespacio propio $V_{\\lambda_i} = \\operatorname{Ker}(A - \\lambda_i I)$.\n3) $A$ es diagonalizable en $\\mathbb{R}$ $\\iff$ todas las raíces son reales y $m_g(\\lambda_i) = m_a(\\lambda_i)$ para todo $i$.\n4) Si $A = P D P^{-1}$, entonces $A^n = P D^n P^{-1}$.\n5) En problemas de Markov, el estado estacionario $v$ cumple $Mv = v$ y $\\sum v_i = 1$ (o población total).',
          },
        ],
        exercises: [
          {
            id: 'mat-p058',
            title: 'P58: Eigenvalues and eigenvectors (I)',
            statement:
              'Find the eigenvalues and eigenvectors of the following matrices:\n\n(a) $A = \\begin{pmatrix} 2 & 0 & 0 \\\\ 1 & 2 & -1 \\\\ 1 & 3 & -2 \\end{pmatrix}$, (b) $B = \\begin{pmatrix} 1 & 2 & -3 \\\\ 1 & 1 & 2 \\\\ 2 & 2 & 2 \\end{pmatrix}$,\n\n(c) $C = \\begin{pmatrix} 3 & 1 & 1 \\\\ -4 & -2 & -5 \\\\ 2 & 2 & 5 \\end{pmatrix}$, (d) $D = \\begin{pmatrix} -1 & 4 & 6 \\\\ -3 & 7 & 9 \\\\ 1 & -2 & -2 \\end{pmatrix}$.',
            timeLimitMinutes: 20,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p059',
            title: 'P59: Eigenvalues and eigenvectors (II)',
            statement:
              'Find the eigenvalues and eigenvectors of the following matrices:\n\n(a) $A = \\begin{pmatrix} 3 & 1 & 1 \\\\ -4 & -2 & -5 \\\\ 2 & 2 & 5 \\end{pmatrix}$, (b) $B = \\begin{pmatrix} 2 & 1 & 1 \\\\ 0 & 1 & 0 \\\\ 1 & -1 & 2 \\end{pmatrix}$,\n\n(c) $C = \\begin{pmatrix} -3 & 4 & 4 \\\\ 2 & -1 & 0 \\\\ -8 & 8 & 7 \\end{pmatrix}$, (d) $D = \\begin{pmatrix} 3 & -6 & -4 \\\\ 1 & -2 & -2 \\\\ -1 & 3 & 3 \\end{pmatrix}$.',
            timeLimitMinutes: 20,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p060',
            title: 'P60: Parametric diagonalization (Nov 2016 · I)',
            statement:
              '*(Nov 2016)* Study the diagonalization of matrix $A$ depending on the values of $a$:\n\n$$A = \\begin{pmatrix} 5 & 0 & -6 \\\\ -2 - a & a & 3 + 2a \\\\ 3 & 0 & -4 \\end{pmatrix}.$$',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p061',
            title: 'P61: Parametric diagonalization (Nov 2016 · II)',
            statement:
              '*(Nov 2016)* Study the diagonalization of matrix $A$ depending on the values of $a$:\n\n$$A = \\begin{pmatrix} -3 & 0 & 4 \\\\ 2 - a & a & -3 + 2a \\\\ -2 & 0 & 3 \\end{pmatrix}.$$',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p062',
            title: 'P62: Parametric diagonalization for a ≥ 0',
            statement:
              'Study, in terms of the parameter $a \\geqslant 0$, the diagonalization of the matrix:\n\n$$A = \\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 3 & 0 \\\\ a & 0 & 0 \\end{pmatrix}.$$',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p063',
            title: 'P63: Matrix power A²⁰⁵⁴',
            statement:
              'Compute $A^{2054}$ where:\n\n$$A = \\begin{pmatrix} 33 & 24 \\\\ -40 & -29 \\end{pmatrix}.$$',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p064',
            title: 'P64: Matrix power A²⁰¹⁷',
            statement:
              'Compute $A^{2017}$ where:\n\n$$A = \\begin{pmatrix} 0 & 2 \\\\ -3 & 5 \\end{pmatrix}.$$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p065',
            title: 'P65: Markov chain — Blood donors',
            statement:
              'In a certain population with $10{,}000$ individuals, around $80\\%$ of the blood donors remain being donors the next year, whereas around $70\\%$ of the people that are not blood donors do not donate either the next year. Assuming that initially there were $2{,}000$ blood donors, find the number of donors ten years after.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p066',
            title: 'P66: Markov chain — TV3 vs 8TV audience rates',
            statement:
              'News bulletins from TV3 and 8TV compete for audience rates in the evening slot. Each has had $50\\%$ audience rate today. A study predicts that $60\\%$ of TV3 spectators will remain the evening after, whereas $40\\%$ will switch to 8TV. It also predicts that $70\\%$ of 8TV spectators will remain the evening after and $30\\%$ will switch to TV3. Assuming that these predictions fulfill and the next few days audiences change according to the same law:\n(a) What would be the audience rates tomorrow?\n(b) What would they be in a week?\n(c) What would they be after $n$ days?\n(d) To what distribution of percentages do the audience rates tend?',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p067',
            title: 'P67: Markov chain — Income distribution (3 states)',
            statement:
              'A study carried out in a certain community has shown that in a certain year $20\\%$ of the population is low-income, $70\\%$ is middle-income and $10\\%$ is high-income. Predictions expect that after one year:\n- among low-income population, $70\\%$ will remain the same, $20\\%$ will become middle-income and $10\\%$ high-income;\n- among middle-income, $60\\%$ will remain, $30\\%$ will be low-income and $10\\%$ high-income;\n- among high-income, $60\\%$ will remain, $30\\%$ will be middle-income and $10\\%$ low-income.\n\nAssuming that this predicted trend is maintained through the following years, prove that the percentages of low, middle and high income population tend to stabilize. Compute this stable percentage distribution.',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p068',
            title: 'P68: Markov chain — Lab organisms feeding spots',
            statement:
              'A certain population of living organisms is being studied in a lab. They are provided three kinds of nourishments at three different spots. Observation has found a pattern in their behaviour:\n- among those that go to A to feed, $60\\%$ repeat next time, whereas $30\\%$ opt for B and $10\\%$ for C;\n- among those that go to B to feed, $70\\%$ repeat next time, whereas $10\\%$ opt for A and $20\\%$ for C;\n- among those that go to C to feed, $70\\%$ repeat next time, whereas $30\\%$ opt for B.\n\nProve that the percentages of organisms that go to A, B or C tend to a stable distribution and compute it.',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p069',
            title: 'P69: Diagonalizability of a parametric R⁴ endomorphism',
            statement:
              'Consider the linear mapping given by $f(x, y, z, t) = (x,\\; 2x,\\; x,\\; x + ay)$. Find the values of $a$, if any, such that $f$ is diagonalizable. For these values, find a basis of $\\mathbb{R}^4$ that is composed of eigenvectors of $f$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p070',
            title: 'P70: Rank-1 endomorphisms and diagonal form',
            statement:
              'Let $f$ and $g$ be two endomorphisms of $\\mathbb{R}^3$ whose associated matrices are:\n\n$$A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 2 & 3 \\end{pmatrix} \\quad \\text{and} \\quad B = \\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 8 & 12 \\\\ -3 & -6 & -9 \\end{pmatrix}$$\n\nrespectively. Is there a basis such that the matrix relative to $f$ with respect to it is of the form $\\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & \\alpha \\end{pmatrix}$? In that case, what are the possible values for $\\alpha$? Answer the same questions for $g$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p071',
            title: 'P71: Diagonalization of two 3×3 matrices (Video exercise)',
            statement:
              '*(Video exercise)* Study the diagonalization of the matrices:\n\n$$\\begin{pmatrix} 1 & 2 & 4 \\\\ 2 & 1 & -4 \\\\ 0 & 0 & 3 \\end{pmatrix}, \\qquad \\begin{pmatrix} 3 & 1 & -1 \\\\ 2 & 2 & -1 \\\\ 2 & 2 & 0 \\end{pmatrix}.$$',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 5: FUNCTIONS OF SEVERAL VARIABLES (P72–P95)
      // =========================================================================
      {
        id: 'mat-t05-functions',
        title: '5. Functions of several variables',
        briefing: {
          whatIs:
            'Dominios en $\\mathbb{R}^2$, curvas de nivel (cónicas), derivadas parciales, gradiente $\\nabla f$, derivadas direccionales, plano tangente y aproximaciones de Taylor de 1er y 2º orden.',
          meaning:
            'El gradiente $\\nabla f(p)$ apunta en la dirección de máximo crecimiento y es perpendicular a la curva de nivel que pasa por $p$; $T_1$ da el plano tangente y $T_2$ añade curvatura.',
          usedFor:
            'Esbozar dominios y curvas de nivel (círculos, hipérbolas, parábolas), hallar tasas máximas de cambio, planos tangentes y aproximaciones numéricas.',
          examples: [
            '$D_{\\vec{v}}f(p) = \\nabla f(p) \\cdot \\dfrac{\\vec{v}}{\\|\\vec{v}\\|}$ (¡normaliza siempre $\\vec{v}$!)',
            'Plano tangente: $z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)$',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-05',
            title: 'Resumen: Dominios, Curvas de Nivel, Gradiente, Plano Tangente y Taylor',
            status: 'pending',
            notes:
              '1) Dominios: denominadores $\\neq 0$, radicandos pares $\\geqslant 0$, argumentos de $\\ln > 0$, argumentos de $\\arcsin/\\arccos \\in [-1,1]$.\n2) Curva de nivel $k$: $f(x,y) = k$. Para que una cónica $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$ sea círculo se requiere $A=C\\neq 0$ y $B=0$ (y radio real $>0$).\n3) Derivada direccional: $D_{\\vec{u}}f(p) = \\nabla f(p)\\cdot \\vec{u}$ con $\\|\\vec{u}\\|=1$. Máx. crecimiento: $+\\nabla f(p)$ con tasa $\\|\\nabla f(p)\\|$; máx. descenso: $-\\nabla f(p)$.\n4) Taylor orden 2: $T_2(p) = f(p_0) + f_x\\Delta x + f_y\\Delta y + \\frac{1}{2}(f_{xx}\\Delta x^2 + 2f_{xy}\\Delta x\\Delta y + f_{yy}\\Delta y^2)$.',
          },
        ],
        exercises: [
          {
            id: 'mat-p072',
            title: 'P72: Real-line inequalities (I)',
            statement:
              'Solve the following inequalities and plot the result on the real line:\n(a) $x^3 - 2x^2 + x \\ge 0$\n(b) $\\dfrac{3}{x - 2} - \\dfrac{5}{x - 6} < 0$\n(c) $\\dfrac{1}{x} < x$\n(d) $\\dfrac{2}{\\pi}x - \\sin x \\ge 0$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p073',
            title: 'P73: Real-line inequalities (II)',
            statement:
              'Solve the following inequalities and plot the result on the real line:\n(a) $\\dfrac{x^2 - 9}{x + 1} > 0$\n(b) $\\dfrac{2\\sqrt{2}}{\\pi}x - \\cos x \\ge 0$\n(c) $x^2(x - 2)(x + 6) > 0$\n(d) $\\dfrac{x - 1}{x} \\le 0$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p074',
            title: 'P74: Domains in R² (I)',
            statement:
              'Determine the domain of the following functions and sketch this set in the plane:\n(a) $f(x, y) = \\dfrac{1}{x + x^2 - y}$\n(b) $f(x, y) = \\ln\\left(\\dfrac{xy}{x - 1}\\right)$\n(c) $f(x, y) = \\arcsin(xy)$\n(d) $f(x, y) = \\dfrac{xy}{\\sqrt{x^2 + y^2 - 1}}$',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p075',
            title: 'P75: Domains in R² (II)',
            statement:
              'Determine the domain of the following functions and sketch this set in the plane:\n(a) $f(x, y) = \\dfrac{x}{x + y}$\n(b) $f(x, y) = \\ln\\left(\\dfrac{y}{\\sqrt{x} - 1}\\right)$\n(c) $f(x, y) = \\arccos(x + y + 1)$\n(d) $f(x, y) = \\dfrac{1}{\\sqrt{x^2 + y^2 + 1}} \\cos\\left(\\dfrac{1}{x}\\right)$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p076',
            title: 'P76: Level curves (I)',
            statement:
              'Identify the level curves of the following functions. Sketch a few of them.\n(a) $f(x, y) = xy$\n(b) $f(x, y) = x^2 - y^2$\n(c) $f(x, y) = \\ln\\left(\\dfrac{y}{x}\\right)$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p077',
            title: 'P77: Level curves (II)',
            statement:
              'Identify the level curves of the following functions. Sketch a few of them.\n(a) $f(x, y) = \\dfrac{y}{x^2}$\n(b) $f(x, y) = e^{x+y}$\n(c) $f(x, y) = \\dfrac{x - y}{x + y}$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p078',
            title: 'P78: Level curves that are circles (Jun 2013)',
            statement:
              '*(Jun 2013)* Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be the function given by:\n\n$$f(x, y) = \\frac{x^2 - y^2 - \\frac{8}{3}xy + 4x}{(x + 2y)^2 + 1}$$\n\nWhat level curves are circles?',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p079',
            title: 'P79: Parameter for a circular level curve',
            statement:
              'Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be the function given by:\n\n$$f(x, y) = \\frac{x^2 + y^2 + axy + 2x}{(x + y)^2 + 1/6}$$\n\nObtain for what values of $a$ there is a level curve which is a circle.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p080',
            title: 'P80: Partial derivatives (I)',
            statement:
              'Compute the partial derivatives of the following functions:\n(a) $f(x, y) = 3x^2y - 5y^3 - 4x + 1$,\n(b) $f(x, y) = \\dfrac{x}{x^2 - y^2}$,\n(c) $f(x, y, z) = \\sin(xyz)$,\n(d) $f(x, y) = (1 + x)e^{x^2 - 3y^2}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p081',
            title: 'P81: Partial derivatives (II)',
            statement:
              'Compute the partial derivatives of the following functions:\n(a) $f(x, y) = x^2y - xy^3 + x^2 - 3y^4 + 1$,\n(b) $f(x, y) = xe^y + ye^x$,\n(c) $f(x, y, z) = \\arctan(xyz)$,\n(d) $f(x, y) = \\sqrt{x^2 + \\ln(xy)}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p082',
            title: 'P82: Marginal productivity of labor and capital (I)',
            statement:
              'The productivity $P$ of a factory is given by $P = L^{0.75} K^{0.25}$, where $L$ is the labor input and $K$ is the capital input. The marginal productivity of labor and the marginal productivity of capital are determined by $\\dfrac{\\partial P}{\\partial L}(\\ell_0, k_0)$ and $\\dfrac{\\partial P}{\\partial K}(\\ell_0, k_0)$. Compute these marginal productivities at the points $(1, 1)$ and $(10, 2)$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p083',
            title: 'P83: Marginal productivity of labor and capital (II)',
            statement:
              'The productivity $P$ of a factory is given by $P = \\sqrt{LK}$, where $L$ is the labor input and $K$ is the capital input. Compute the marginal productivities $\\dfrac{\\partial P}{\\partial L}(\\ell_0, k_0)$ and $\\dfrac{\\partial P}{\\partial K}(\\ell_0, k_0)$ at the points $(1, 1)$ and $(2, 3)$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p084',
            title: 'P84: Partial differential identities via chain rule',
            statement:
              'Let $f$ be a differentiable function of one real variable. Prove that:\n(a) $x\\dfrac{\\partial z}{\\partial x} + 2y\\dfrac{\\partial z}{\\partial y} = nz$, on $z = x^n f\\left(\\dfrac{y}{x^2}\\right)$\n(b) $y^2\\dfrac{\\partial z}{\\partial x} + xy\\dfrac{\\partial z}{\\partial y} = xz$, on $z = y f(x^2 - y^2)$\n(c) $y\\dfrac{\\partial z}{\\partial x} - x\\dfrac{\\partial z}{\\partial y} = 0$, on $z = f(x^2 + y^2)$\n(d) $-x^2\\dfrac{\\partial z}{\\partial x} + xy\\dfrac{\\partial z}{\\partial y} = y^2$, on $z = f(xy) + \\dfrac{y^2}{3x}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p085',
            title: 'P85: Laplace’s equation',
            statement:
              'A function $u = f(x, y)$ with continuous second derivatives is said to satisfy Laplace’s equation if\n\n$$\\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = 0.$$\n\nFind which of the following functions satisfy Laplace’s equation:\n- $f(x, y) = x^2 - y^2$\n- $f(x, y) = x^2 + y^2$\n- $f(x, y) = xy$\n- $f(x, y) = y^3 + 3x^2y$\n- $f(x, y) = \\sin x \\cosh y$\n- $f(x, y) = e^x \\sin y$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p086',
            title: 'P86: Evaluating partial and mixed derivatives (I)',
            statement:
              'Let $f$ be the function $f(s, t) = s^2 \\tan t$. Find the following values:\n(a) $f_s(0, \\pi/4)$,\n(b) $f_t(3, 0)$,\n(c) $f_{ts}(1, -\\pi/4)$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p087',
            title: 'P87: Evaluating partial and mixed derivatives (II)',
            statement:
              'Let $f$ be the function $f(s, t) = s + \\ln(st)$. Find the following values:\n(a) $f_s(1, \\pi)$,\n(b) $f_t(3, 1)$,\n(c) $f_{ts}(1, e)$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p088',
            title: 'P88: Directional derivatives (I)',
            statement:
              'Compute $D_v f(p)$, the directional derivative of $f$ at the point $p$ along the vector $v$, in the following cases:\n(a) $p = (0, 1)$, $v = (-2, 3)$, $f(x, y) = \\dfrac{1}{(x - y)^2}$\n(b) $p = (1, -1, 2)$, $v = (1, 2, -3)$, $f(x, y, z) = e^{x + y^2 + z^2}$',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p089',
            title: 'P89: Directional derivatives (II)',
            statement:
              'Compute $D_v f(p)$, the directional derivative of $f$ at the point $p$ along the vector $v$, in the following cases:\n(a) $p = (2, 1)$, $v = (2, -1)$, $f(x, y) = \\sqrt{x^2 + y^2 - 3}$\n(b) $p = (3, 2, 1)$, $v = (1, 0, -1)$, $f(x, y, z) = (x + 2y + 3z)^2$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p090',
            title: 'P90: Temperature gradient on a metal plate',
            statement:
              'We denote by $T(x, y)$ the temperature at the point $(x, y)$ in a flat metal plate, given by\n\n$$T(x, y) = \\frac{10}{x^2 + y^2 + 1} + \\frac{10}{(x - 1)^2 + y^2 + 1}, \\quad x, y \\in [-10, 10].$$\n\n(a) We are located at the point $(0, 0)$: in what direction is the temperature increasing fastest? What is the maximum rate of change of the temperature at this point?\n(b) Assume that we are now at the point $(1, 1)$: in what direction is the temperature decreasing fastest? What is the minimum rate of change of the temperature at this point?\n(c) We are located at the point $(-1, 1)$: what is the direction such that the rate of change of the temperature is equal to $\\dfrac{650}{153}$?',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p091',
            title: 'P91: Pressure gradient of a solid on the floor',
            statement:
              'Pressure $P$ exerted by a certain solid on the floor is given by\n\n$$P(x, y) = e^{-x - 2y} + e^{-3x - y}, \\quad x, y \\in [0, 10].$$\n\n(a) In what direction and sense does pressure around point $(1, 2)$ grow more rapidly? Compute the variation per unit length in this case.\n(b) Assume that we are now at the point $(0.5, 0.5)$: is there any direction such that the rate of change of the pressure equals $0.5$?\n(c) We are located at the point $(4, 3)$: in what direction does pressure decrease more rapidly? At what rate per unit length?',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p092',
            title: 'P92: Level curve, gradient derivative & tangent plane',
            statement:
              'Consider the map $f(x, y) = x e^{y^2 - x^2} - 1$.\n(a) Find a point $(x, y)$ in the same level curve of $f$ as the point $(1, -1)$.\n(b) Compute the directional derivative of $f$ at the point $(1, 1)$ along the direction given by the gradient of $f$ at this point.\n(c) Compute the tangent plane of the graph of $f$ at the point $(1, 1)$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p093',
            title: 'P93: Taylor expansion of 1st and 2nd order (I)',
            statement:
              'Consider the function $f(x, y) = e^x \\cos(x + y)$.\n(a) Compute the Taylor expansion of first and second order of $f$ about $(0, 0)$.\n(b) Using the above Taylor polynomials, compute an approximate value of $f(0.1, 0.2)$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p094',
            title: 'P94: Taylor expansion of 1st and 2nd order (II)',
            statement:
              'Consider the function $f(x, y) = e^{-2y} \\sin(x + y)$.\n(a) Compute the Taylor expansion of first and second order of $f$ about $(0, 0)$.\n(b) Using the above Taylor polynomials, compute an approximate value of $f(-0.2, 0.1)$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p095',
            title: 'P95: Level curve, gradient & tangent plane (Video exercise)',
            statement:
              '*(Video exercise)* Consider the map $f(x, y) = x^2 - 4xy + y^3 + 4y$.\n(a) Find a point $(x, y)$ in the same level curve of $f$ as the point $(1, -1)$.\n(b) Compute the directional derivative of $f$ at the point $(1, 1)$ along the direction given by the gradient of $f$ at this point.\n(c) Compute the tangent plane of the graph of $f$ at the point $(1, 1)$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 6: EXTREMA FOR FUNCTIONS OF SEVERAL VARIABLES (P96–P102)
      // =========================================================================
      {
        id: 'mat-t06-extrema',
        title: '6. Extrema for functions of several variables',
        briefing: {
          whatIs:
            'Puntos críticos ($\\nabla f = 0$), matriz Hessiana $H_f(p_0)$ y clasificación de extremos locales (mínimo relativo, máximo relativo, punto de silla) y problemas con parámetros.',
          meaning:
            'En un extremo local suave el plano tangente es horizontal ($f_x=0, f_y=0$); el determinante del Hessiano $d = f_{xx}f_{yy}-f_{xy}^2$ decide si la superficie curva hacia arriba, hacia abajo o en silla.',
          usedFor:
            'Localizar y clasificar todos los puntos críticos (pregunta fija de Test 2) y determinar parámetros para garantizar un mínimo/máximo en un punto dado.',
          examples: [
            '$d = f_{xx}(p_0)f_{yy}(p_0) - f_{xy}(p_0)^2 > 0$ y $f_{xx}(p_0) > 0 \\implies$ mínimo local',
            '$d > 0$ y $f_{xx}(p_0) < 0 \\implies$ máximo local; $d < 0 \\implies$ punto de silla',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-06',
            title: 'Resumen: Puntos Críticos, Matriz Hessiana y Criterio de Clasificación',
            status: 'pending',
            notes:
              '1) Resuelve el sistema $\\nabla f(x,y) = (0,0)$, es decir $f_x = 0$ y $f_y = 0$, teniendo cuidado de no perder ramas al factorizar.\n2) Construye la matriz Hessiana $H_f(x,y) = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{xy} & f_{yy} \\end{pmatrix}$ y evalúala en cada punto crítico $p_0$.\n3) Calcula $d = \\det H_f(p_0) = f_{xx}f_{yy} - f_{xy}^2$:\n   - $d > 0, f_{xx} > 0$: mínimo local.\n   - $d > 0, f_{xx} < 0$: máximo local.\n   - $d < 0$: punto de silla.\n   - $d = 0$: criterio no concluyente (analizar el signo de $f(p) - f(p_0)$ directamente).',
          },
        ],
        exercises: [
          {
            id: 'mat-p096',
            title: 'P96: Critical points and classification (I)',
            statement:
              'Determine the critical (or stationary) points and classify them (relative minimum, relative maximum or saddle point) of the following functions:\n(a) $f(x, y) = 2y^3 + 2x^2 + 3y^2 - 5$\n(b) $f(x, y) = x^2 + 2xy^2 + 2y^2$\n(c) $f(x, y) = xy e^{x + 2y}$\n(d) $f(x, y) = (1 + 2x^2)e^{y^2 - x^2}$\n(e) $f(x, y) = y^3 - 3yx^2 - 3y^2 - 3x^2 + 1$\n(f) $f(x, y) = (x - y)(xy - 1)$',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p097',
            title: 'P97: Critical points and classification (II)',
            statement:
              'Determine the critical (or stationary) points and classify them (relative minimum, relative maximum or saddle point) of the following functions:\n(a) $f(x, y) = x^3 + y^3 - 9xy + 27$\n(b) $f(x, y) = xy - x - 2y + 3$\n(c) $f(x, y) = x^3 + 3xy^2 - 3x^2 - 3y^2 + 4$\n(d) $f(x, y) = 3(x - 1)^2 + y^2 - e^{-y^2}$\n(e) $f(x, y) = (x^2 - 2y^2)e^{x - y}$\n(f) $f(x, y) = x^3 + y^3 - 3x - 3y$',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p098',
            title: 'P98: Parameter k for extremum at (0, 0)',
            statement:
              'Find the values of $k \\in \\mathbb{R}$ such that the map\n\n$$f(x, y) = \\frac{3}{2}(x^2 + y^2) + kxy$$\n\nexhibits a relative minimum, relative maximum or a saddle point at $(0, 0)$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p099',
            title: 'P99: Parameter k for relative minimum at (1/4, 2)',
            statement:
              'Find the values of $k \\in \\mathbb{R}$ such that the map\n\n$$f(x, y) = xy + \\frac{k}{x} + \\frac{1}{y}$$\n\nexhibits a relative minimum at $(1/4,\\; 2)$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p100',
            title: 'P100: Whole Foods revenue maximization',
            statement:
              'The Whole Foods market sells two different products with prices $p$ and $q$, respectively. Whole Foods’s revenue for these two products is given by the function:\n\n$$R(p, q) = -5p^2 - 2q^2 + pq + 8p + 7q$$\n\nFind the prices for a relative maximum revenue for this company. Is it also a global maximum?',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p101',
            title: 'P101: Parameters a, b, c for a prescribed local minimum',
            statement:
              'Find values for $a, b, c \\in \\mathbb{R}$ such that the function\n\n$$f(x, y) = ax^2y + bxy + 2xy^2 + c$$\n\nexhibits a local minimum at $(2/3,\\; 1/3)$ and $f(2/3,\\; 1/3) = -1/9$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p102',
            title: 'P102: Critical points of a cubic function (Video exercise)',
            statement:
              '*(Video exercise)* Study the critical points of the function:\n\n$$f(x, y) = -8x^3 + 9x^2y + 3y^3 - 225y.$$',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 7: INTEGRATION OF FUNCTIONS OF SEVERAL VARIABLES (P103–P130)
      // =========================================================================
      {
        id: 'mat-t07-multiple-integrals',
        title: '7. Integration of functions of several variables',
        briefing: {
          whatIs:
            'Integrales dobles y triples iteradas (teorema de Fubini), inversión del orden de integración, cambios de variable con Jacobiano (polares, cilíndricas, esféricas y afines) y cálculo de áreas/volúmenes.',
          meaning:
            'Dibuja SIEMPRE el dominio antes de escribir límites; un cambio de variable transforma un recinto curvo en un rectángulo a cambio de multiplicar por $|J|$.',
          usedFor:
            'Evaluar integrales dobles y volúmenes en Test 2 y 2ª convocatoria, elegir el orden óptimo de integración y aplicar coordenadas polares/cilíndricas/esféricas.',
          examples: [
            'Polares: $x=r\\cos\\phi,\\; y=r\\sin\\phi \\implies dx\\,dy = r\\,dr\\,d\\phi$',
            'Cilíndricas: $dV = r\\,dr\\,d\\phi\\,dz$; Esféricas: $dV = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-07',
            title: 'Resumen: Fubini, Orden de Integración, Jacobiano y Coordenadas',
            status: 'pending',
            notes:
              '1) Dibuja siempre el dominio $D$: identifica puntos de intersección de las curvas frontera antes de fijar límites.\n2) Orden $dy\\,dx$: barre $x\\in[a,b]$ constante y para cada $x$, $y$ va de la curva inferior $g_1(x)$ a la superior $g_2(x)$. Si hay cambio de frontera superior/inferior, fragmenta el dominio en suma de integrales.\n3) Cambio de variable: $\\iint_D f(x,y)\\,dx\\,dy = \\iint_{D\'} f(x(u,v),y(u,v))\\,|\\det J|\\,du\\,dv$. Recuerda que $|\\partial(x,y)/\\partial(u,v)| = 1/|\\partial(u,v)/\\partial(x,y)|$.\n4) Polares ($|J|=r$), Cilíndricas ($|J|=r$), Esféricas ($x=r\\cos\\phi\\sin\\theta, y=r\\sin\\phi\\sin\\theta, z=r\\cos\\theta, |J|=r^2\\sin\\theta$).',
          },
        ],
        exercises: [
          {
            id: 'mat-p103',
            title: 'P103: Repeated double integrals (I)',
            statement:
              'Compute the following repeated integrals:\n\n(a) $\\displaystyle\\int_1^2 \\int_0^{2x} xy^3\\,dy\\,dx$\n\n(b) $\\displaystyle\\int_0^1 \\int_{2x}^{3x} e^{x+y}\\,dy\\,dx$\n\n(c) $\\displaystyle\\int_0^2 \\int_{\\sqrt{4-x^2}}^{3e^{x^2}} x\\,dy\\,dx$\n\n(d) $\\displaystyle\\int_0^1 \\int_{-1}^2 xy^2\\,dy\\,dx$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p104',
            title: 'P104: Repeated double integrals (II)',
            statement:
              'Compute the following repeated integrals:\n\n(a) $\\displaystyle\\int_0^1 \\int_0^{\\sqrt{1-y^2}} (x + y)\\,dx\\,dy$\n\n(b) $\\displaystyle\\int_0^2 \\int_0^4 (x^2 - 2y^2 + 1)\\,dx\\,dy$\n\n(c) $\\displaystyle\\int_0^1 \\int_{x^2}^{\\sqrt{x}} xy^3\\,dy\\,dx$\n\n(d) $\\displaystyle\\int_0^1 \\int_0^y y^2 e^{xy}\\,dx\\,dy$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p105',
            title: 'P105: Setting up double integrals in both orders',
            statement:
              'Write down the double integral $\\iint_D dA$ as an iterated double integral (or as a sum of iterated double integrals depending on the domain) using the two possible orders:\n(a) $D = \\{(x, y) \\mid 4 \\ge x \\ge 0,\\; 0 \\le y \\le 2x^2\\}$,\n(b) $D = \\{(x, y) \\mid y^2 - x^2 \\ge 1,\\; 0 \\le y \\le 2\\}$,\n(c) $D = \\{(x, y) \\mid \\frac{\\pi}{2} \\ge x \\ge 0,\\; \\frac{\\pi}{2} \\ge y \\ge 0,\\; y \\le \\cos x\\}$,\n(d) $D = \\{(x, y) \\mid 4 \\ge x \\ge 0,\\; 0 \\le y \\le 2x + 1\\}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p106',
            title: 'P106: Setting up double integrals in the most convenient order',
            statement:
              'Write down the double integral $\\iint_D dA$ as an iterated double integral (or as a sum of iterated double integrals depending on the domain) using the most convenient of the two possible orders:\n(a) $D = \\{(x, y) \\mid 4 \\ge x \\ge 0,\\; 0 \\le y \\le 2x\\}$,\n(b) $D = \\{(x, y) \\mid y^2 - x^2 \\ge 1,\\; y^2 + x^2 \\le 2\\}$,\n(c) $D = \\{(x, y) \\mid 0 \\le y \\le 3,\\; \\ln x \\le y,\\; x > 0\\}$,\n(d) $D = \\{(x, y) \\mid \\frac{\\pi}{2} \\ge x \\ge 0,\\; \\frac{\\pi}{2} \\ge y \\ge 0,\\; y \\ge \\sin x,\\; y \\le \\cos x\\}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p107',
            title: 'P107: Double integral and domain sketch (I)',
            statement:
              'Compute the double integral and sketch the integration domain:\n\n$$\\int_0^1 \\int_{1-y}^1 (x + y^2)\\,dx\\,dy.$$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p108',
            title: 'P108: Double integral and domain sketch (II)',
            statement:
              'Compute the double integral and sketch the integration domain:\n\n$$\\int_{-1}^1 \\int_{-x-1}^{-x+1} xy\\,dy\\,dx.$$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p109',
            title: 'P109: Double integral over a triangular region (Jan 2018)',
            statement:
              '*(Jan 2018)* Sketch the integration domain and compute\n\n$$\\iint_{\\Omega} (-x)\\,dA$$\n\nwhere $\\Omega = \\{(x, y) \\in \\mathbb{R}^2 : 1 < y < 2,\\; y - 1 < x < 3 - y\\}$.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p110',
            title: 'P110: Double integral bounded by hyperbola and line',
            statement:
              'Compute $\\iint_D x\\,dA$ where $D$ is the domain in $\\mathbb{R}^2$ bounded by $x = 2$ and $x^2 - y^2 = 1$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p111',
            title: 'P111: Double integral change of variables (I)',
            statement:
              'Write down the double integral $\\iint_D f(x, y)\\,dA$ as an iterated double integral using the proposed change of variables:\n(a) $f(x, y) = xy^2$, $D = \\{(x, y) \\mid x \\ge 0,\\; x > y \\ge 0,\\; x^2 + y^2 < 8\\}$, polar coordinates.\n(b) $f(x, y) = x - y$, $D = \\{(x, y) \\mid y \\ge 0,\\; 3x^2 + 2y^2 < 1\\}$, change of variables $\\left\\{x = \\dfrac{r\\cos\\alpha}{\\sqrt{3}},\\; y = \\dfrac{r\\sin\\alpha}{\\sqrt{2}}\\right\\}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p112',
            title: 'P112: Double integral change of variables (II)',
            statement:
              'Write down the double integral $\\iint_D f(x, y)\\,dA$ as an iterated double integral using the proposed change of variables:\n(a) $f(x, y) = \\dfrac{x}{x^2 + y^2}$, $D = \\{(x, y) \\mid 3 > x \\ge 0,\\; x > y \\ge 0\\}$, polar coordinates.\n(b) $f(x, y) = y - x$, $D = \\{(x, y) \\mid y \\ge 0,\\; 3x^2 + 2y^2 < 1\\}$, change of variables $\\left\\{x = \\dfrac{r\\cos\\alpha}{\\sqrt{3}},\\; y = \\dfrac{r\\sin\\alpha}{\\sqrt{2}}\\right\\}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p113',
            title: 'P113: Double integral over a rotated square via Jacobian',
            statement:
              'Compute the double integral of $f(x, y) = e^{(x-y)/(x+y)}$ over the square with vertices located at $(1, 0)$, $(2, 1)$, $(0, 1)$ and $(1, 2)$.\n*Hint:* You can use the change of variables $u = x - y$ and $v = x + y$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p114',
            title: 'P114: Area bounded by hyperbolas and lines via Jacobian',
            statement:
              'Using a double integral, calculate the area bounded by the curves $xy = 2a^2$, $xy = a^2/2$, $y = x/2$ and $y = 2x$ (in the first quadrant).\n*Hint:* You can use the change of variables $xy = u$ and $y = vx$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p115',
            title: 'P115: Reverse order of integration (I)',
            statement:
              'Reverse the order of integration in the following integral and sketch the integration domain:\n\n$$\\int_{1/2}^1 \\int_{x^3}^x dy\\,dx.$$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p116',
            title: 'P116: Reverse order of integration (II)',
            statement:
              'Reverse the order of integration in the following integral and sketch the integration domain:\n\n$$\\int_1^2 \\int_{y^2}^{y^3} dx\\,dy.$$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p117',
            title: 'P117: Iterated triple integrals (I)',
            statement:
              'Write down the triple integral $\\iiint_D dV$ as an iterated triple integral (or as a sum of iterated triple integrals depending on the domain) using your favourite order of integration:\n(a) $D = \\{(x, y, z) \\mid 0 \\le z \\le 4,\\; 0 \\le x,\\; z \\ge y^2 + x^2\\}$,\n(b) $D = \\{(x, y, z) \\mid 0 \\le x,\\; 0 \\le y,\\; 0 \\le z,\\; x^2 + y^2 + z^2 \\le 5\\}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p118',
            title: 'P118: Iterated triple integrals (II)',
            statement:
              'Write down the triple integral $\\iiint_D dV$ as an iterated triple integral (or as a sum of iterated triple integrals depending on the domain) using your favourite order of integration:\n(a) $D = \\{(x, y, z) \\mid 0 \\le x,\\; 0 \\le y,\\; 0 \\le z \\le 3,\\; x^2 + y^2 \\le z^2\\}$,\n(b) $D = \\{(x, y, z) \\mid 0 \\le x,\\; 0 \\le y,\\; 0 \\le z,\\; x^2 + y^2 + z^2 \\le 6\\}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p119',
            title: 'P119: Triple integral over a tetrahedron',
            statement:
              'Compute\n\n$$\\iiint_D \\frac{dV}{(x + y + z + 1)^3}$$\n\nwhere $D$ is the region in the first octant bounded by the coordinate planes and the plane $x + y + z = 1$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p120',
            title: 'P120: Triple integral over an off-center cylinder',
            statement:
              'Compute the triple integral of $f(x, y, z) = z\\sqrt{x^2 + y^2}$ over the domain limited by the planes $z = 0$ and $z = 2$ and the cylinder $x^2 + y^2 = 2x$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p121',
            title: 'P121: Triple integral over a sphere of radius R',
            statement:
              'Calculate the triple integral of $f(x, y, z) = x^2 + y^2$ over the sphere of radius $R$ centered at the origin.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p122',
            title: 'P122: Triple integral change of variables (I)',
            statement:
              'Write down the triple integral $\\iiint_D f(x, y, z)\\,dV$ as an iterated triple integral using the proposed change of variables:\n(a) $f(x, y, z) = e^{-x^2 - y^2}$, $D = \\{(x, y, z) : x \\ge 0,\\; 2 > z \\ge y^2 + x^2\\}$, cylindrical coordinates.\n(b) $f(x, y, z) = 1$, $D = \\{(x, y, z) : 3 > x \\ge y,\\; x > -y,\\; 0 < x,\\; z \\in (-1, 2)\\}$, change of variables $\\{u = x - y,\\; v = x + y,\\; w = z\\}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p123',
            title: 'P123: Triple integral change of variables (II)',
            statement:
              'Write down the triple integral $\\iiint_D f(x, y, z)\\,dV$ as an iterated triple integral using the proposed change of variables:\n(a) $f(x, y, z) = 1$, $D = \\{(x, y, z) : x \\ge y,\\; x > -y,\\; 0 < x < 3,\\; 2 > z \\ge -1\\}$, cylindrical coordinates.\n(b) $f(x, y, z) = x - 2y + 3z$, $D = \\{(x, y, z) : 2 > z^2 + y^2 + x^2 > 3/2,\\; z \\ge 0\\}$, spherical coordinates.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p124',
            title: 'P124: Triple integral in cylindrical coordinates',
            statement:
              'Convert the following integral to cylindrical coordinates and then compute it:\n\n$$\\iiint_Q z\\sqrt{x^2 + y^2}\\,dV$$\n\nwith $Q = \\{(x, y, z) \\in \\mathbb{R}^3 : 0 \\le z \\le 2,\\; 0 \\le y \\le x,\\; x^2 + y^2 \\le 4\\}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p125',
            title: 'P125: Iterated triple integral over a prism',
            statement:
              'Write down the triple integral $\\iiint_T dV$ as an iterated triple integral, where:\n\n$$T = \\{(x, y, z) \\in \\mathbb{R}^3 : 0 \\le x,\\; y \\le -x + 1,\\; y \\ge x - 1,\\; 0 \\le z \\le 1\\}.$$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p126',
            title: 'P126: Volume bounded by paraboloid and plane',
            statement:
              'Calculate the volume of the solid bounded by the paraboloid $z = x^2 + y^2 + 1$ and the plane $z = 2$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p127',
            title: 'P127: Volume bounded by cylinder and tilted plane',
            statement:
              'Compute the volume of the solid bounded by the cylinder $x^2 + y^2 = b^2$ and the planes $y + z = a^2$ and $z = 0$, assuming that the condition $a^2 \\ge b > 0$ holds.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p128',
            title: 'P128: Volume bounded by sphere and cone',
            statement:
              'Compute the volume of the solid bounded by the sphere $x^2 + y^2 + z^2 = 8z$ and the cone $z^2 = x^2 + y^2$ containing the point $(0, 0, 4)$.',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p129',
            title: 'P129: Volume bounded by cylinder and sphere',
            statement:
              'Compute the volume of the solid bounded by the cylinder $x^2 + y^2 = 1$ and the sphere $x^2 + y^2 + z^2 = 4$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p130',
            title: 'P130: Volume bounded by paraboloid z = x² + y² and z = 2 (Video exercise)',
            statement:
              '*(Video exercise)* Calculate the volume of the solid bounded by $z = x^2 + y^2$ and the plane $z = 2$.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 8: ORDINARY DIFFERENTIAL EQUATIONS (P131–P146)
      // =========================================================================
      {
        id: 'mat-t08-odes',
        title: '8. Ordinary differential equations (ODE)',
        briefing: {
          whatIs:
            'Verificación de soluciones, EDOs inmediatas, de variables separables, lineales de primer orden (variación de constantes / factor integrante) y lineales de segundo orden con coeficientes constantes.',
          meaning:
            'Una EDO de orden $k$ tiene una familia general con $k$ constantes arbitrarias; las condiciones iniciales fijan una trayectoria única.',
          usedFor:
            'Resolver problemas de valor inicial en 1er y 2º orden (base directa para los modelos químicos/físicos del Tema 9 y los exámenes de enero/febrero).',
          examples: [
            'Lineal 1er orden: $y\' = f(t)y + g(t) \\to$ resuelve homogénea $y_h = K e^{\\int f}$, luego $y = K(t)y_h$.',
            '2º orden $ay\'\'+by\'+cy = f(t)$: $y = y_h + y_p$, multiplicando el ansatz $y_p$ por $t^m$ si $\\alpha+\\beta i$ es raíz de multiplicidad $m$.',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-08',
            title: 'Resumen: Clasificación y Métodos de Resolución de EDOs',
            status: 'pending',
            notes:
              '1) Inmediatas $y\'=f(t)$: integra directamente.\n2) Separables $y\'=f(t)g(y)$: $\\int dy/g(y) = \\int f(t)\\,dt$.\n3) Lineales 1er orden $y\' = f(t)y + g(t)$: despeja primero $y\'$ (coeficiente 1). Resuelve la homogénea $y_h = K e^{\\int f(t)\\,dt}$ y aplica variación de constantes $y = K(t)y_h(t)$ (los términos en $K(t)$ siempre se cancelan!).\n4) Lineales 2º orden coef. constantes $ay\'\'+by\'+cy=f(t)$: halla raíces de $ar^2+br+c=0$ para $y_h$, luego ansatz de coeficientes indeterminados para $y_p$ (multiplicando por $t^m$ en caso de resonancia) o variación de constantes si $f(t)$ es como $\\sec x$.',
          },
        ],
        exercises: [
          {
            id: 'mat-p131',
            title: 'P131: Verify solutions of ODEs (I)',
            statement:
              'Verify that the given function is a solution of the ODE:\n(a) $t^2 y\'\' - 3t y\' + 4y = 0$, \\quad $y = t^2(1 + \\ln t)$\n(b) $y\' = 25 + y^2$, \\quad $y = 5\\tan(5t)$\n(c) $y\' - 2y = e^{3t}$, \\quad $y = e^{3t} + 10e^{2t}$\n(d) $y\' = \\sqrt{y/t}$, \\quad $y = (\\sqrt{t} + c)^2$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p132',
            title: 'P132: Verify solutions of ODEs (II)',
            statement:
              'Verify that the given function is a solution of the ODE:\n(a) $y\'\' + 25y = 0$, \\quad $y = c_1\\cos(5t)$\n(b) $y\'\'\' - 3y\'\' + 3y\' - y = 0$, \\quad $y = t^2 e^t$\n(c) $t y\'\' + 2y\' = 0$, \\quad $y = c_1 + c_2/t$\n(d) $y\'\' - 4y\' + 4y = 0$, \\quad $y = e^{2t}(1 + t)$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p133',
            title: 'P133: Undetermined coefficients for particular solutions (I)',
            statement:
              'Find values of $\\alpha, \\beta$ and $\\gamma$ such that the given functions are particular solutions of the ODE:\n(a) $y = \\alpha e^{-4t}$, \\quad $y\'\' - 3y\' + 2y = 2e^{-4t}$\n(b) $y = \\alpha e^t + \\beta\\cos(2t) + \\gamma\\sin(2t)$, \\quad $y\'\'\' + 2y\'\' - y = 4e^t - 3\\cos(2t)$\n(c) $y = \\alpha t + t\\ln(\\tan t)$, \\quad $t y\' - y = 2t^2\\csc(2t)$, where $\\csc(t) = 1/\\sin(t)$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p134',
            title: 'P134: Undetermined coefficients for particular solutions (II)',
            statement:
              'Find values of $\\alpha, \\beta$ and $\\gamma$ such that the given functions are particular solutions of the ODE:\n(a) $y = \\alpha t^2 + \\beta t + \\gamma$, \\quad $2y\'\' + 5y\' - 3y = 2t^2 - t + 1$\n(b) $y = \\alpha t + \\dfrac{t}{\\tan(t)}$, \\quad $y\' + \\dfrac{1}{\\tan(t)}y + t = \\dfrac{\\cos(t)}{\\sin(t)}(1 + 4t) + 4$\n(c) $y = \\alpha\\cos(3t) + \\beta\\sin(3t)$, \\quad $y\'\' + 3y\' + 2y = 2\\cos(3t) - \\sin(3t)$',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p135',
            title: 'P135: Exponential trial solution y = eᵐᵗ (I)',
            statement:
              'Find $m$ such that $y = e^{mt}$ is a solution of $y\'\' - 5y\' + 6y = 0$.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p136',
            title: 'P136: Exponential trial solution y = eᵐᵗ (II)',
            statement:
              'Find $m$ such that $y = e^{mt}$ is a solution of $y\'\' + 10y\' + 25y = 0$.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p137',
            title: 'P137: Immediate ODEs (I)',
            statement:
              'Solve (give the general solution of) the following immediate ODEs:\n(a) $y\' + \\cos(t) = 0$\n(b) $y\' = \\ln(t)$\n(c) $y\' + t^2 + \\sqrt{t} = 0$\n(d) $y\' = \\dfrac{t}{2}e^{3t^2}$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p138',
            title: 'P138: Immediate ODEs (II)',
            statement:
              'Solve (give the general solution of) the following immediate ODEs:\n(a) $y\' + \\sin(t) = 0$\n(b) $y\' = t e^t$\n(c) $y\' + \\dfrac{1}{t} + 2\\dfrac{1}{1 + t^2} = 0$\n(d) $y\' = \\cos^2(t)\\sin(t)$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p139',
            title: 'P139: Separable ODEs (I)',
            statement:
              'Solve (give the general solution of) the following ODEs by separation of variables:\n(a) $y\' = e^{3t + 2y}$\n(b) $y\' = \\dfrac{y^3}{t^2}$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p140',
            title: 'P140: Separable ODEs (II)',
            statement:
              'Solve (give the general solution of) the following ODEs by separation of variables:\n(a) $t y\' = 4y$\n(b) $2y(t + 1)\\,dy = t\\,dt$',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p141',
            title: 'P141: First-order linear ODEs (I)',
            statement:
              'Solve (give the general solution of) the following first-order linear ODEs. Where initial conditions are provided, find the particular solution.\n(a) $(1 + e^t)y\' + e^t y = 0$\n(b) $y\' + y\\tan t = \\cos^2 t$, \\quad $y(0) = -1$\n(c) $t y\' + 4y = t^3 - t$\n(d) $t(t - 2)y\' + 2y = 0$, \\quad $y(3) = 6$\n(e) $\\cos^2 t \\sin t\\,dy + (y\\cos^3 t - 1)\\,dt = 0$\n(f) $\\dfrac{dT}{dt} = T - 50$, \\quad $T(0) = 200$.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p142',
            title: 'P142: First-order linear ODEs (II)',
            statement:
              'Solve (give the general solution of) the following first-order linear ODEs. Where initial conditions are provided, find the particular solution.\n(a) $y\' + 5y = 20$, \\quad $y(0) = 20$\n(b) $y\'\\cos t + y\\sin t = 1$\n(c) $(t + 1)y\' + y = \\ln t$, \\quad $y(1) = 10$\n(d) $t^2 y\' + t(t + 2)y = e^t$\n(e) $y\' = 0$, \\quad $y(5) = 2$\n(f) $y\' + \\cos(2t)y = 0$.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p143',
            title: 'P143: Second-order constant-coefficient linear ODEs (I)',
            statement:
              'Solve (give the general solution of) the following constant-coefficient linear second-order ODEs. Where initial conditions are provided, find the particular solution.\n(a) $y\'\' - 4y\' + 5y = 0$; \\quad $y(0) = 1,\\; y\'(0) = 2$\n(b) $3y\'\' + 2y\' + y = 0$\n(c) $y\'\' - y = t e^t$; \\quad $y(0) = e,\\; y\'(0) = 0$\n(d) $y\'\' + 2y\' - 8y = 2e^{-2t} - e^{-t}$.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p144',
            title: 'P144: Second-order constant-coefficient linear ODEs (II)',
            statement:
              'Solve (give the general solution of) the following constant-coefficient linear second-order ODEs. Where initial conditions are provided, find the particular solution.\n(a) $y\'\' - y = 0$; \\quad $y(0) = 1,\\; y\'(0) = 2$\n(b) $y\'\' - 2y\' + 2y = 0$\n(c) $y\'\'\' - 4y\'\' - 5y\' = t$; \\quad $y(0) = 0,\\; y\'(0) = 0,\\; y\'\'(0) = 0$\n(d) $3y\'\' + 2y\' + y = t^2 + \\sin(t)$.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p145',
            title: 'P145: Resonance and variation of parameters (I)',
            statement:
              'Solve (give the general solution of) the following constant-coefficient linear second-order ODEs:\n(a) $y\'\' - 4y\' + 4y = (x + 1)e^{2x}$\n(b) $y\'\' + y = \\sec x$.',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p146',
            title: 'P146: Resonance in second-order ODEs (II)',
            statement:
              'Solve (give the general solution of) the following constant-coefficient linear second-order ODEs:\n(a) $y\'\' - y = e^x$\n(b) $y\'\' - 2y\' + y = 6x e^x$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 9: MODELLING AND ODE (P147–P180)
      // =========================================================================
      {
        id: 'mat-t09-modelling',
        title: '9. Modelling and ODE',
        briefing: {
          whatIs:
            'Modelización con EDOs: crecimiento Malthusiano, desintegración radiactiva ($^{14}\\text{C}$), modelo logístico, enfriamiento de Newton, caída libre con rozamiento, vibraciones mecánicas y cinética química.',
          meaning:
            'En el examen NO basta con aplicar la fórmula de memoria: se exige plantear la EDO física/química, especificar variables, parámetros y condiciones iniciales, y resolverla.',
          usedFor:
            'Pregunta fija de Test 2 (enfriamiento de Newton, caída libre con resistencia del aire, cinética química y vibraciones amortiguadas/forzadas).',
          examples: [
            'Newton: $dT/dt = -k(T - Q_0) \\implies T(t) = Q_0 + (T_0 - Q_0)e^{-kt}$',
            'Caída libre: $m\\,dv/dt = -mg - kv \\implies v_{\\text{term}} = -mg/k$; Muelle: $mx\'\'+\\delta x\'+kx=f(t)$',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-09',
            title: 'Resumen: Los 7 Modelos Clásicos con EDOs',
            status: 'pending',
            notes:
              '1) Malthus: $P\'=kP \\implies P(t)=P_0 e^{kt}$.\n2) Radiactividad: $M\'=-\\lambda M \\implies M(t)=M_0 e^{-\\lambda t}$, con $\\lambda\\,t_{1/2}=\\ln 2$.\n3) Logístico: $P\'=kP(1-P/K) \\implies P(t) = \\dfrac{K}{1 + (K/P_0 - 1)e^{-kt}} \\to K$.\n4) Enfriamiento de Newton: $T\'=-k(T-Q_0) \\implies T(t)=Q_0 + (T_0-Q_0)e^{-kt}$.\n5) Caída libre con rozamiento: $m v\' = -mg - kv \\implies v(t)=-\\dfrac{mg}{k} + \\left(v_0+\\dfrac{mg}{k}\\right)e^{-(k/m)t}$; altura integrando $v(t)$.\n6) Vibraciones mecánicas: $mx\'\'+\\delta x\'+kx=f(t)$ (en vertical, el equilibrio absorbe el peso $mg$; subamortiguado si $\\delta^2<4mk$).\n7) Cinética química: $v(t) = \\dfrac{1}{n_C}\\dfrac{d[C]}{dt} = k\\left([A]_0 - \\dfrac{n_A}{n_C}[C]\\right)^a \\left([B]_0 - \\dfrac{n_B}{n_C}[C]\\right)^b$.',
          },
        ],
        exercises: [
          {
            id: 'mat-p147',
            title: 'P147: Malthusian model — Population doubling time (1.5%/yr)',
            statement:
              '*(Malthusian model: $\\frac{1}{P}\\frac{dP}{dt} = k$)* A certain population is estimated to grow at a growth rate of $1.5\\%$ per year. In how many years will this population double?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p148',
            title: 'P148: Malthusian model — Crystal growth doubling time (5%/day)',
            statement:
              'A certain crystal is estimated to grow at a growth rate of $5\\%$ per day. How long does that crystal need to double its size?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p149',
            title: 'P149: Malthusian model — Bacterial culture growth rate',
            statement:
              'A certain bacterial culture is observed to double its size in $8\\text{ h}$. What is its growth rate?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p150',
            title: 'P150: Malthusian model — Species growth rate',
            statement:
              'It is estimated that the population of a certain species will double in $30\\text{ years}$. What is its estimated growth rate?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p151',
            title: 'P151: Malthusian model — Virus reaching 10× population',
            statement:
              'In the past $3\\text{ years}$ a certain virus is thought to have doubled its population. How long will it take for this virus to reach a population of $10$ times its present value?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p152',
            title: 'P152: Malthusian model — Bacteria mass evolution',
            statement:
              'We had $0.1\\text{ g}$ of a certain bacteria in a container. There are $0.15\\text{ g}$ of it two hours later. When will there be $0.30\\text{ g}$ of it?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p153',
            title: 'P153: Radioactive decay — Radium-226 half-life',
            statement:
              '*(Radioactive decay: $\\frac{dM}{dt} = -\\lambda M$)* Radium-226 has a decay constant of $\\lambda = 0.00044\\text{ year}^{-1}$. Compute its half-life.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p154',
            title: 'P154: Radioactive decay — Cesium-137 half-life',
            statement:
              'Cesium-137 has a decay constant of $\\lambda = 0.023\\text{ year}^{-1}$. Compute its half-life.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p155',
            title: 'P155: Radioactive decay — Uranium-235 decay constant',
            statement:
              'The half-life of Uranium-235 is $7.038 \\times 10^8\\text{ years}$. Compute its decay constant.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p156',
            title: 'P156: Radioactive decay — Oxygen-15 decay constant',
            statement:
              'The half-life of Oxygen-15 is $122\\text{ seconds}$. Compute its decay constant.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p157',
            title: 'P157: Radiocarbon dating (63% ¹⁴C remaining)',
            statement:
              'The half-life of Carbon-14 ($^{14}\\text{C}$) is $5730\\text{ years}$. Compute the approximate age of a sample whose content of carbon-14 is $63\\%$ that of a living tissue.',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p158',
            title: 'P158: Radiocarbon dating (31% ¹⁴C remaining)',
            statement:
              'The half-life of Carbon-14 ($^{14}\\text{C}$) is $5730\\text{ years}$. Compute the approximate age of a sample whose content of carbon-14 is $31\\%$ that of a living tissue.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p159',
            title: 'P159: Logistic model — Integration constant C in terms of P(0)',
            statement:
              'Consider the logistic model $\\dfrac{dP}{dt} = kP\\left(1 - \\dfrac{P}{K}\\right)$ whose general solution is\n\n$$P(t) = \\frac{K}{1 + \\left(\\frac{K}{C} - 1\\right)e^{-kt}}.$$\n\nCompute the value of $C$ in terms of the initial population $P(0)$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p160',
            title: 'P160: Logistic model — Carrying capacity limit as t → +∞',
            statement:
              'For the logistic population model $P(t) = \\dfrac{K}{1 + \\left(\\frac{K}{C} - 1\\right)e^{-kt}}$ ($k > 0$), compute $\\lim_{t \\to +\\infty} P(t)$ and show that this limit is the carrying capacity $K$ of the system.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p161',
            title: 'P161: Logistic model — Graph and time to reach P = 160',
            statement:
              'Plot a graph of the logistic function $P(t)$ when $k = 5$ and $K = 200$. Compute, with respect to the initial population $P(0)$, the time $T$ at which $P(T) = 160$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p162',
            title: 'P162: Logistic model — Graph and time to reach P = 65',
            statement:
              'Plot a graph of the logistic function $P(t)$ when $k = 1$ and $K = 70$. Compute, with respect to the initial population $P(0)$, the time $T$ at which $P(T) = 65$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p163',
            title: 'P163: Newton’s law of cooling — Engine cooling time',
            statement:
              '*(Newton’s law of cooling: $\\frac{dT}{dt} = -k(T - Q_0)$)* An engine has a temperature of $200^\\circ$ at the moment it is switched off in an environment that is at a temperature of $30^\\circ$. After $10\\text{ minutes}$ the temperature of the engine surface is $180^\\circ$. How long will it take for the temperature to drop to $40^\\circ$?',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p164',
            title: 'P164: Newton’s law of cooling — Finding room temperature',
            statement:
              'After conducting some experiments, a certain component is known to cool in air with a constant $k = 0.2\\text{ min}^{-1}$. In a new experiment, it is left at $120^\\circ$ in a room and ten minutes later its surface temperature is observed to be $60^\\circ$. What is the room temperature?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p165',
            title: 'P165: Newton’s law of cooling — Finding cooling constant k',
            statement:
              'We place an object at $100^\\circ$ in a room whose temperature is $40^\\circ$. Which value must the constant $k$ have so that the object cools down to $60^\\circ$ in $10\\text{ minutes}$?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p166',
            title: 'P166: Newton’s law of cooling — Coffee cup initial temperature',
            statement:
              'Our office is at a room temperature of $22^\\circ$. We have observed that one cup of coffee cools down from $50^\\circ$ to $38^\\circ$ in ten minutes. What initial temperature should the cup of coffee have so that it needs $20\\text{ minutes}$ to drop to $38^\\circ$?',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p167',
            title: 'P167: Free fall without air resistance (k = 0)',
            statement:
              'Consider vertical free fall governed by $m\\dfrac{dv}{dt} = -mg - kv$. The simplest form of free fall happens when air resistance is negligible ($k = 0$). Obtain the general solution of the ODE in this case.',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p168',
            title: 'P168: Free fall with drag — Terminal velocity',
            statement:
              'In the case of non-negligible air resistance ($k \\neq 0$) for $m\\dfrac{dv}{dt} = -mg - kv$, show that $\\lim_{t \\to +\\infty} v(t)$ is a constant value (named *terminal velocity*). Show also that terminal velocity does not depend on the initial velocity.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p169',
            title: 'P169: Vertical projectile with drag (Feb 2017)',
            statement:
              '*(Feb 2017)* A projectile of mass $m = 2.4\\text{ g}$ is shot vertically from the Earth’s surface at an initial speed of $v_0 = 350\\text{ m/s}$. Compute the maximum height it will reach and the time it will need to do so. Friction and gravity constants are respectively $k = 0.6\\text{ g/s}$ and $g = 9.8\\text{ m/s}^2$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p170',
            title: 'P170: Skydiver with aerodynamic drag (Feb 2021)',
            statement:
              '*(Feb 2021)* A $50\\text{ kg}$ skydiver drops from a plane at a height of $4000\\text{ m}$. From previous jumps she knows that her speed tends to a value of $225\\text{ km/h}$ (terminal velocity). On the assumption that the forces involved are gravity and an aerodynamic friction force proportional to speed:\n(a) Obtain the formula for velocity with respect to time passed after drop and the value for the constant of aerodynamic friction.\n(b) Obtain the formula for height above ground with respect to time passed after drop.\n(c) How long does it take to reach a speed of $200\\text{ km/h}$?\n(d) What is the height at this moment?',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p171',
            title: 'P171: Undamped horizontal spring-mass (m = 10, k = 90)',
            statement:
              '*(Mechanical vibrations: $m\\frac{d^2x}{dt^2} + \\delta\\frac{dx}{dt} + kx = f(t)$)* On a horizontal frictionless surface, we attach a mass of $m = 10\\text{ kg}$ to a spring of constant $k = 90\\text{ N/m}$. Then we pull the mass $50\\text{ cm}$ away from the rest position and release it. Obtain the equation of the resulting motion.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p172',
            title: 'P172: Undamped horizontal spring-mass (m = 10, k = 40)',
            statement:
              'On a horizontal frictionless surface, we attach a mass of $m = 10\\text{ kg}$ to a spring of constant $k = 40\\text{ N/m}$. Then we pull the mass $10\\text{ cm}$ away from the rest position and release it. Obtain the equation of the resulting motion.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p173',
            title: 'P173: Damped vertical spring-mass in fluid (I)',
            statement:
              'We consider a mass of $m = 10\\text{ kg}$ and a spring of constant $k = 80\\text{ N/m}$ which is hanging vertically in a fluid medium. From previous experiments we know that this fluid exerts a damping force proportional to velocity with constant $\\delta = 60\\text{ N}\\cdot\\text{s/m}$. We attach the mass to the spring and release it from rest. Obtain the equation of the resulting motion.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p174',
            title: 'P174: Damped vertical spring-mass in fluid (II)',
            statement:
              'We consider a mass of $m = 10\\text{ kg}$ and a spring of constant $k = 50\\text{ N/m}$ which is hanging vertically in a fluid medium. From previous experiments we know that this fluid exerts a damping force proportional to velocity with constant $\\delta = 45\\text{ N}\\cdot\\text{s/m}$. We attach the mass to the spring and release it from rest. Obtain the equation of the resulting motion.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p175',
            title: 'P175: Forced damped harmonic oscillator (I)',
            statement:
              'We attach a mass of $m = 10\\text{ kg}$ to a spring of constant $k = 80\\text{ N/m}$ on a surface that exerts a damping force proportional to velocity ($\\delta = 40\\text{ N}\\cdot\\text{s/m}$). Then we pull the mass $50\\text{ cm}$ away from the rest position and release it at the moment that an external force $F_e = 3\\sin t$ starts. Obtain the equation of the resulting motion.',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p176',
            title: 'P176: Forced damped harmonic oscillator (II)',
            statement:
              'We attach a mass of $m = 10\\text{ kg}$ to a spring of constant $k = 50\\text{ N/m}$ on a surface that exerts a damping force proportional to velocity ($\\delta = 40\\text{ N}\\cdot\\text{s/m}$). Then we pull the mass $50\\text{ cm}$ away from the rest position and release it at the moment that an external force $F_e = 4\\sin t$ starts. Obtain the equation of the resulting motion.',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p177',
            title: 'P177: Chemical kinetics — 2A + B → C, order (2, 0) (I)',
            statement:
              'A certain reaction $2\\text{A} + \\text{B} \\to \\text{C}$ is of order $2$ with respect to $\\text{A}$ and of order $0$ with respect to $\\text{B}$. Its rate constant is $k = 0.025\\text{ mol}^{-1}\\text{L}\\,\\text{s}^{-1}$. If $\\text{A}$ and $\\text{B}$ are present with initial concentrations $0.3\\text{ M}$ and $0.5\\text{ M}$ (and $[\\text{C}]_0 = 0$), what is the concentration $[\\text{C}](t)$?',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p178',
            title: 'P178: Chemical kinetics — 2A + B → C, order (2, 0) (II)',
            statement:
              'A certain reaction $2\\text{A} + \\text{B} \\to \\text{C}$ is of order $2$ with respect to $\\text{A}$ and of order $0$ with respect to $\\text{B}$. Its rate constant is $k = 0.025\\text{ mol}^{-1}\\text{L}\\,\\text{s}^{-1}$. If $\\text{A}$ and $\\text{B}$ are present with initial concentrations $0.4\\text{ M}$ and $0.1\\text{ M}$ (and $[\\text{C}]_0 = 0$), what is the concentration $[\\text{C}](t)$? *(Watch for the limiting reactant!)*',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p179',
            title: 'P179: Chemical kinetics — 2A + B → C, order (1, 1) (I)',
            statement:
              'A certain reaction $2\\text{A} + \\text{B} \\to \\text{C}$ is of order $1$ with respect to both $\\text{A}$ and $\\text{B}$. Its rate constant is $k = 0.025\\text{ mol}^{-1}\\text{L}\\,\\text{s}^{-1}$. If $\\text{A}$ and $\\text{B}$ are present with initial concentrations $0.3\\text{ M}$ and $0.5\\text{ M}$ (and $[\\text{C}]_0 = 0$), what is the concentration $[\\text{C}](t)$?',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p180',
            title: 'P180: Chemical kinetics — 2A + B → C, order (1, 1) (II)',
            statement:
              'A certain reaction $2\\text{A} + \\text{B} \\to \\text{C}$ is of order $1$ with respect to both $\\text{A}$ and $\\text{B}$. Its rate constant is $k = 0.025\\text{ mol}^{-1}\\text{L}\\,\\text{s}^{-1}$. If $\\text{A}$ and $\\text{B}$ are present with initial concentrations $0.4\\text{ M}$ and $0.1\\text{ M}$ (and $[\\text{C}]_0 = 0$), what is the concentration $[\\text{C}](t)$?',
            timeLimitMinutes: 18,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 10: SYSTEMS OF LINEAR DIFFERENTIAL EQUATIONS ON THE PLANE (P181–P184)
      // =========================================================================
      {
        id: 'mat-t10-ode-systems',
        title: '10. Systems of linear differential equations on the plane',
        briefing: {
          whatIs:
            'Sistemas lineales autónomos $2\\times 2$ en el plano $X\' = A X$, resolución mediante autovalores/autovectores de $A$, retrato de fase en el plano $XY$ y comportamiento asintótico ($t\\to\\pm\\infty$).',
          meaning:
            'Combina directamente el Tema 4 (diagonalización) con el Tema 8 (EDOs): los autovectores marcan direcciones invariantes y el signo de $\\operatorname{Re}(\\lambda)$ decide estabilidad (atractor, repulsor, silla, foco o centro).',
          usedFor:
            'Encontrar soluciones generales de sistemas $2\\times 2$, dibujar retratos de fase y hallar condiciones iniciales con límites prefijados en $t\\to\\pm\\infty$.',
          examples: [
            'Reales distintos $\\lambda_1, \\lambda_2$: $X(t) = c_1 e^{\\lambda_1 t} v_1 + c_2 e^{\\lambda_2 t} v_2$',
            'Complejos $\\alpha \\pm \\beta i$: espiral estable si $\\alpha < 0$, inestable si $\\alpha > 0$, centro (elipses) si $\\alpha = 0$.',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-10',
            title: 'Resumen: Sistemas Lineales Planos X\' = AX y Retrato de Fase',
            status: 'pending',
            notes:
              '1) Escribe $X\' = AX$ y calcula autovalores de $A$ vía $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.\n2) Reales distintos $\\lambda_1, \\lambda_2$: $X(t) = c_1 e^{\\lambda_1 t} v_1 + c_2 e^{\\lambda_2 t} v_2$. Si ambos $<0$: nodo estable; ambos $>0$: nodo inestable; signos opuestos: punto de silla.\n3) Complejos $\\alpha \\pm i\\beta$: toma un autovector complejo $v = u + iw$; la solución real se forma con $\\operatorname{Re}$ e $\\operatorname{Im}$ de $e^{(\\alpha+i\\beta)t}(u+iw)$. $\\alpha<0$ foco estable, $\\alpha>0$ foco inestable, $\\alpha=0$ centro.\n4) Para límites $|x|,|y|\\to 0$ o $\\infty$ al variar $t\\to\\pm\\infty$, elige $X(0)$ en el subespacio propio cuyo autovalor tenga el signo requerido.',
          },
        ],
        exercises: [
          {
            id: 'mat-p181',
            title: 'P181: General solutions & phase portraits of planar ODE systems (I)',
            statement:
              'Find the general solution to these systems of linear ODEs on the plane and sketch their solutions in the $XY$ plane:\n\n(a) $\\begin{cases} x\' = x \\\\ y\' = x + 2y \\end{cases}$, \\quad (b) $\\begin{cases} x\' = 2x + 3y \\\\ y\' = 3x + 2y \\end{cases}$, \\quad (c) $\\begin{cases} x\' = -x + 4y \\\\ y\' = -4x - y \\end{cases}$,\n\n(d) $\\begin{cases} x\' = 2x - y \\\\ y\' = 3x - 2y \\end{cases}$, \\quad (e) $\\begin{cases} x\' = y \\\\ y\' = 2x + y \\end{cases}$, \\quad (f) $\\begin{cases} x\' = x - y \\\\ y\' = x + y \\end{cases}$.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p182',
            title: 'P182: Asymptotic initial conditions for systems in P181',
            statement:
              'For each of the systems of ODEs in Exercise 181, provide (if it exists) an initial condition $(x_0, y_0)$ such that the corresponding solution $(x(t), y(t))$ verifies:\n(a) $|x(t)| \\to \\infty$ and $|y(t)| \\to \\infty$, as $t \\to \\infty$.\n(b) $|x(t)| \\to \\infty$ and $|y(t)| \\to \\infty$, as $t \\to -\\infty$.\n(c) $|x(t)| \\to 0$ and $|y(t)| \\to 0$, as $t \\to \\infty$.\n(d) $|x(t)| \\to 0$ and $|y(t)| \\to 0$, as $t \\to -\\infty$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p183',
            title: 'P183: General solutions & phase portraits of planar ODE systems (II)',
            statement:
              'Find the general solution to these systems of linear ODEs on the plane and sketch their solutions in the $XY$ plane:\n\n(a) $\\begin{cases} x\' = -x - 5y \\\\ y\' = x + y \\end{cases}$, \\quad (b) $\\begin{cases} x\' = 2x - y \\\\ y\' = 2x + 5y \\end{cases}$, \\quad (c) $\\begin{cases} x\' = -2x + 2y \\\\ y\' = -x \\end{cases}$,\n\n(d) $\\begin{cases} x\' = -5x - 4y \\\\ y\' = 2x + y \\end{cases}$, \\quad (e) $\\begin{cases} x\' = x + 5y \\\\ y\' = -2x - y \\end{cases}$, \\quad (f) $\\begin{cases} x\' = -x - 2y \\\\ y\' = 2x - y \\end{cases}$.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-p184',
            title: 'P184: Asymptotic initial conditions for systems in P183',
            statement:
              'For each of the systems of ODEs in Exercise 183, provide (if it exists) an initial condition $(x_0, y_0)$ such that the corresponding solution $(x(t), y(t))$ verifies:\n(a) $|x(t)| \\to \\infty$ and $|y(t)| \\to \\infty$, as $t \\to \\infty$.\n(b) $|x(t)| \\to \\infty$ and $|y(t)| \\to \\infty$, as $t \\to -\\infty$.\n(c) $|x(t)| \\to 0$ and $|y(t)| \\to 0$, as $t \\to \\infty$.\n(d) $|x(t)| \\to 0$ and $|y(t)| \\to 0$, as $t \\to -\\infty$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // TOPIC 11: PAST EXAMS (2023–25) — ENGLISH OFFICIAL CALLS
      // =========================================================================
      {
        id: 'mat-t11-past-exams',
        title: '11. Past Exams (2023–25)',
        briefing: {
          whatIs:
            'Problemas reales en inglés de las convocatorias oficiales URV 2023-24 y 2024-25 (Test 1 de Álgebra Lineal, Test 2 de Cálculo/EDOs y 2ª Convocatoria global).',
          meaning:
            'Revelan el patrón exacto de evaluación del profesorado: rangos y subespacios con parámetros + diagonalización en Test 1; integral doble + modelo EDO (Newton/rozamiento) + extremos en Test 2; 4–5 problemas mixtos en 2ª convocatoria.',
          usedFor:
            'Simulacros cronometrados a tiempo real antes del 20 de enero (1ª Conv) y del 1 de febrero (2ª Conv).',
          examples: [
            'Test 1 típico: Rango con $(a,b)$ + Bases de $U\\cap V, U+V$ + Diagonalización o $A^n$.',
            'Test 2 típico: Integral doble con boceto + EDO de Newton/caída libre planteada desde cero + Puntos críticos y Hessiano.',
          ],
        },
        bookChapters: [
          {
            id: 'mat-ch-11',
            title: 'Guía Táctica de Exámenes URV (2023–25)',
            status: 'pending',
            notes:
              '1) En problemas de modelización (Test 2), escribe SIEMPRE la EDO, define cada variable/parámetro y plantea las condiciones iniciales explícitamente antes de resolver (lo exigen en el enunciado).\n2) En 2ª convocatoria (febrero), suelen entrar 4 o 5 problemas cubriendo todo el temario (a veces "Answer four of the five problems").\n3) Cronometra cada problema entre 20 y 25 minutos para simular la presión real del examen.',
          },
        ],
        exercises: [
          // --- 2023-24 Test 1 (10 Nov 2023, Version B - ENG) ---
          {
            id: 'mat-ex-2324-t1-p1',
            title: 'Exam 2023-24 · Test 1 · P1: Ranks of A and B with parameters (a, b)',
            statement:
              '*(Test 1 · 10 Nov 2023 · 4 pts)* Given the matrices $A$ and $B$:\n\n$$A = \\begin{pmatrix} 1 & 2 & -3 \\\\ a & 1 & b \\\\ -1 & 2 & 1 \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 2 & -1 & 1 \\\\ a & b & 1 \\\\ 1 & 3 & -2 \\end{pmatrix}$$\n\nObtain the values for parameters $a$ and $b$ such that:\n- $\\operatorname{Rank}(A) = \\operatorname{Rank}(B) = 2$\n- $\\operatorname{Rank}(A) = 3$ and $\\operatorname{Rank}(B) = 2$\n- $\\operatorname{Rank}(A) = 2$ and $\\operatorname{Rank}(B) = 3$\n- $\\operatorname{Rank}(A) = 3$ and $\\operatorname{Rank}(B) = 3$',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2324-t1-p2',
            title: 'Exam 2023-24 · Test 1 · P2: Bases for E, F, E ∩ F and E + F',
            statement:
              '*(Test 1 · 10 Nov 2023 · 3 pts)* Let $E$ and $F$ be the subspaces of $\\mathbb{R}^4$:\n\n$$E = \\{(x, y, z, t) \\in \\mathbb{R}^4 : x = 2y + 2z + t,\\; x = 2z + t\\}$$\n$$F = \\{(x, y, z, t) \\in \\mathbb{R}^4 : x + 2y = 2z + t,\\; x = y + 2z + t\\}$$\n\n- Calculate bases for $E$ and $F$.\n- Calculate one basis for $E \\cap F$.\n- Calculate one basis for $E + F$.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2324-t1-p3',
            title: 'Exam 2023-24 · Test 1 · P3: Parametric diagonalization',
            statement:
              '*(Test 1 · 10 Nov 2023 · 3 pts)* Discuss the diagonalization of the following matrix depending on the values of parameter $a$:\n\n$$\\begin{pmatrix} 4 & 0 & a \\\\ 0 & a & 0 \\\\ a & 0 & 4 \\end{pmatrix}$$',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          // --- 2023-24 Test 2 (22 Jan 2024, Version B - ENG) ---
          {
            id: 'mat-ex-2324-t2-p1',
            title: 'Exam 2023-24 · Test 2 · P1: Double integral between two parabolas',
            statement:
              '*(Test 2 · 22 Jan 2024)* Let $I$ and $D$ be:\n\n$$I = \\iint_D x\\,dA, \\qquad D = \\{(x, y) \\in \\mathbb{R}^2 : x \\le 0,\\; y \\ge 0,\\; y \\ge 1 - x^2,\\; y \\le 4 - x^2\\}.$$\n\n(a) Draw a sketch of the integration domain $D$.\n(b) Write $I$ as iterated integrals.\n(c) Compute $I$.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2324-t2-p2',
            title: 'Exam 2023-24 · Test 2 · P2: Newton’s law of cooling ODE model',
            statement:
              '*(Test 2 · 22 Jan 2024)* Assume that any cooling phenomenon described next follows Newton’s law. For a certain object we observed that it takes $7\\text{ minutes}$ to go from $85^\\circ\\text{C}$ to $37^\\circ\\text{C}$ as it is left on a table at $20^\\circ\\text{C}$ room temperature. How long would it take to go from $65^\\circ\\text{C}$ to $37^\\circ\\text{C}$ if left on the same table at the same room temperature?\n\n*Notice:* The answer must include writing and solving the differential equation that models Newton’s law, specifying all functions, parameters and initial conditions.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2324-t2-p3',
            title: 'Exam 2023-24 · Test 2 · P3: Critical points and classification',
            statement:
              '*(Test 2 · 22 Jan 2024)* Consider the function:\n\n$$f(x, y) = 2x^3 + 2y^2 - 12xy - 78x + 36y + 30$$\n\n(a) Find the critical points.\n(b) If possible, determine their kind.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          // --- 2023-24 2nd Call (5 Feb 2024, Version A - ENG) ---
          {
            id: 'mat-ex-2324-2c-p1',
            title: 'Exam 2023-24 · 2nd Call · P1: First-order linear IVP',
            statement:
              '*(2nd Call · 5 Feb 2024)* Obtain the solution of the differential equation:\n\n$$t^3 y\' + 3t^2 y + 1 = 0, \\qquad y(1) = 0.$$',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2324-2c-p2',
            title: 'Exam 2023-24 · 2nd Call · P2: Domain, level curve & tangent plane of ln(x²+y²−1)',
            statement:
              '*(2nd Call · 5 Feb 2024)* Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be the function $f(x, y) := \\ln(x^2 + y^2 - 1)$.\n(a) Sketch its domain.\n(b) Obtain one point that is in the same level curve as $(2, 2)$.\n(c) Compute the plane tangent to the graph of the function $f$ at the point $(1, 1)$.',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2324-2c-p3',
            title: 'Exam 2023-24 · 2nd Call · P3: Linear map matrix & change of basis',
            statement:
              '*(2nd Call · 5 Feb 2024)* We know that a certain linear mapping $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ verifies $f(1, 0, 1) = (1, 2, 3)$, $f(0, 1, 0) = (2, 3, 4)$ and $f(1, 0, -1) = (0, 1, 0)$.\n(a) Justify whether there is enough information to determine $f$ completely or not.\n(b) Obtain the matrix of $f$ relative to basis $B_1 = \\{(1, 0, 1),\\; (0, 1, 0),\\; (1, 0, -1)\\}$ in the domain space and to the standard basis in the codomain space.\n(c) Obtain the matrix of $f$ relative to the standard basis both in the domain and codomain spaces.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2324-2c-p4',
            title: 'Exam 2023-24 · 2nd Call · P4: Construct linear map from Ker, Im & eigenvector',
            statement:
              '*(2nd Call · 5 Feb 2024)* Obtain a linear mapping $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ having the properties:\n- $(1, 1, 0)$ is a vector in the Kernel of $f$.\n- $(-1, 1, 2)$ is a vector in the Image of $f$.\n- $(1, 2, 3)$ is an eigenvector of eigenvalue $-1$.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          // --- 2024-25 Test 1 (8 Nov 2024, Version A - ENG) ---
          {
            id: 'mat-ex-2425-t1-p1',
            title: 'Exam 2024-25 · Test 1 · P1: Parametric endomorphism, Ker and Ker ∩ Im',
            statement:
              '*(Test 1 · 8 Nov 2024 · 3 pts)* Let $f_a : \\mathbb{R}^3 \\to \\mathbb{R}^3$ be the endomorphism given by\n\n$$f_a(x, y, z) = (x + 2y + az,\\; x + ay - z,\\; x + 2y).$$\n\n- Find for what values of the parameter $a$ the map $f_a$ is bijective.\n- Find for what value of the parameter $a$ the vector $(2, -1, 2)$ is in $\\operatorname{Ker}(f_a)$.\n- Find for what value of the parameter $a$ the vector $(-2, 1, 0)$ is in $\\operatorname{Ker}(f_a) \\cap \\operatorname{Im}(f_a)$.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-t1-p2',
            title: 'Exam 2024-25 · Test 1 · P2: Eigenvalues, eigenvectors & Aⁿ',
            statement:
              '*(Test 1 · 8 Nov 2024 · 3 pts)* Let $A$ be the matrix:\n\n$$A = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 2 \\\\ 0 & 3 & 3 \\end{pmatrix}$$\n\n- Compute its eigenvalues and eigenvectors.\n- Compute $A^n$.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-t1-p3',
            title: 'Exam 2024-25 · Test 1 · P3: Parametric subspaces U + V and U ∩ V',
            statement:
              '*(Test 1 · 8 Nov 2024 · 4 pts)* Consider the following vector subspaces, where $a$ is a real parameter:\n\n$$U = \\{(\\alpha a,\\; \\beta,\\; \\alpha - \\beta + \\gamma,\\; \\gamma) \\mid \\alpha, \\beta, \\gamma \\in \\mathbb{R}\\}$$\n$$V = \\{(x, y, z, t) \\in \\mathbb{R}^4 \\mid x - y - 2z = 0,\\; x = at\\}$$\n\nObtain, as a function of parameter $a$, one basis for $U + V$ and one for $U \\cap V$.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          // --- 2024-25 Test 2 (21 Jan 2025, Version A - ENG) ---
          {
            id: 'mat-ex-2425-t2-p1',
            title: 'Exam 2024-25 · Test 2 · P1: Domain & local extrema of x√(1+y) + y√(1+x)',
            statement:
              '*(Test 2 · 21 Jan 2025 · 4 pts)* Given the function $f(x, y) = x\\sqrt{1 + y} + y\\sqrt{1 + x}$:\n(a) Compute its domain and sketch it graphically.\n(b) Find its local extrema.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-t2-p2',
            title: 'Exam 2024-25 · Test 2 · P2: Volume under z = y bounded by line and parabola',
            statement:
              '*(Test 2 · 21 Jan 2025 · 3 pts)* Compute the volume under the surface defined by the graph of the function $f(x, y) = y$ and the (bounded) domain of the plane limited by the line $y = x$ and the parabola $x = y^2 - 2$.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-t2-p3',
            title: 'Exam 2024-25 · Test 2 · P3: Vertical motion with aerodynamic drag',
            statement:
              '*(Test 2 · 21 Jan 2025 · 3 pts)* An object of mass $m$ moves vertically in the atmosphere under its weight and an aerodynamic resistance proportional to velocity (constant $k$), governed by:\n\n$$m\\frac{dv}{dt} = -mg - kv, \\qquad g = 9.8\\text{ m/s}^2.$$\n\nIt is known that in the long run the object tends to fall at a constant speed of $5\\text{ m/s}$.\n- What is the value of the quotient $m/k$ for this object?\n- If the object is shot vertically upwards at $v(0) = v_0$, obtain as a function of $v_0$ for how long it keeps moving upwards.\n- Assume $x(0) = 0$. Obtain height $x(t)$ as a function of time and $v_0$, and compute the maximum height reached.',
            timeLimitMinutes: 25,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          // --- 2024-25 2nd Call (3 Feb 2025 - ENG) ---
          {
            id: 'mat-ex-2425-2c-p1',
            title: 'Exam 2024-25 · 2nd Call · P1: Basis and subspace dimensions with parameter c',
            statement:
              '*(2nd Call · 3 Feb 2025)* Let $\\vec{u} = (c, 1, -2)$, $\\vec{v} = (1, c, 2)$ and $\\vec{w} = (2c, 1, 0)$ be three vectors of $\\mathbb{R}^3$.\n(a) Obtain for what values of $c$ the set $\\{\\vec{u}, \\vec{v}, \\vec{w}\\}$ is a basis of $\\mathbb{R}^3$.\n(b) Is there any value for $c$ such that $\\dim(\\langle \\vec{u}, \\vec{v}, \\vec{w} \\rangle) = 1$?\n(c) Express, depending on the values of $c$, the possible values of $\\dim(\\langle \\vec{v}, \\vec{w} \\rangle)$.',
            timeLimitMinutes: 18,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-2c-p2',
            title: 'Exam 2024-25 · 2nd Call · P2: Change of basis from M_{C,B}(f) to M_{B,C}(f)',
            statement:
              '*(2nd Call · 3 Feb 2025)* Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$ be a linear mapping whose matrix relative to bases $C = \\{(1, 0, 0),\\; (0, 1, 0),\\; (0, 0, 1)\\}$ (domain space) and $B = \\{(1, 2, -1),\\; (2, 1, 3),\\; (0, 1, 2)\\}$ (codomain space) is\n\n$$\\begin{pmatrix} 1 & 0 & 1 \\\\ 1 & 1 & 1 \\\\ 2 & 3 & 2 \\end{pmatrix}.$$\n\nCompute the matrix of $f$ relative to bases $B$ (domain space) and $C$ (codomain space).',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-2c-p3',
            title: 'Exam 2024-25 · 2nd Call · P3: Circular level curve, gradient & directional derivative',
            statement:
              '*(2nd Call · 3 Feb 2025)* Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$ be the function:\n\n$$f(x, y) = \\frac{2x^2 - 3y^2 + 13}{2x^2 + y^2 + 1}$$\n\n(a) Find a value $k$ such that the level curve $f(x, y) = k$ is a circle. Sketch it.\n(b) Compute the gradient of $f$ at the point $p = (1, -1)$.\n(c) Compute the directional derivative of $f$ at the point $p = (1, -1)$ in the direction of vector $v = (2, -1)$.',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-2c-p4',
            title: 'Exam 2024-25 · 2nd Call · P4: Area between four parabolas via Jacobian',
            statement:
              '*(2nd Call · 3 Feb 2025)* Compute the area of the finite region of the plane bounded by the parabolas $y = x^2$, $y = 2x^2$, $x = y^2$ and $x = 3y^2$ (all four of them).\n*(Hint: you can use the change of variables $u = y/x^2$ and $v = x/y^2$.)*',
            timeLimitMinutes: 20,
            isKeyExercise: true,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'mat-ex-2425-2c-p5',
            title: 'Exam 2024-25 · 2nd Call · P5: Second-order linear IVP x\'\' + x\' = t',
            statement:
              '*(2nd Call · 3 Feb 2025)* Obtain the function $x(t)$ that verifies:\n\n$$\\begin{cases} x\'\' + x\' = t \\\\ x(0) = 3 \\\\ x\'(0) = -3 \\end{cases}$$',
            timeLimitMinutes: 15,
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
