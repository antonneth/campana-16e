import { FormulaSection, SubjectConfig } from '../types/campaign';

/**
 * Transcribed verbatim from the official URV PDF:
 * "EXAM FORMULA SHEET — Thermodynamics and transport phenomena"
 */
export const TERMODINAMICA_OFFICIAL_FORMULA_SECTIONS: FormulaSection[] = [
  {
    id: 'sec-aux-ga',
    title: 'Auxiliary functions G and A',
    formulas: [
      '$dU = T\\,dS - P\\,dV \\qquad dH = T\\,dS + V\\,dP \\qquad \\dfrac{\\partial(G/T)}{\\partial T} = -\\dfrac{H}{T^2}$',
      '$dA = -S\\,dT - P\\,dV \\qquad dG = -S\\,dT + V\\,dP$',
      '$A = U - TS \\qquad G = H - TS = A + PV$',
    ],
  },
  {
    id: 'sec-partial-molar',
    title: 'Partial molar properties',
    formulas: [
      '$\\bar{Z}_i = \\left(\\dfrac{\\partial Z}{\\partial n_i}\\right)_{P,T,n_{j \\neq i}} \\qquad -S\\,dT + V\\,dP = \\sum_{i}^{c} n_i\\,d\\mu_i$',
    ],
  },
  {
    id: 'sec-phase-eq',
    title: 'Phase equilibrium',
    formulas: [
      '$L = C + 2 - F \\qquad \\dfrac{dP}{dT} = \\dfrac{\\Delta H}{T\\,\\Delta V} \\qquad \\dfrac{d(\\ln P)}{dT} = \\dfrac{\\Delta \\bar{H}}{RT^2}$',
    ],
  },
  {
    id: 'sec-mixtures',
    title: 'Mixtures and solutions',
    formulas: [
      '$\\mu_i^{\\text{dis,id}} = \\mu_i^*(l) + RT\\ln x_i \\qquad p_i(g) = p_i^*\\,x_i(\\text{dis}) \\qquad \\lim_{x_1 \\to 1} p_2 = \\lim_{x_2 \\to 0} p_2 = k_2\\,x_2$',
      '$\\mu_i(T,p) = \\mu_i^0(T,p^0) + RT\\ln a_i \\qquad d\\ln a = \\dfrac{\\bar{v}}{RT}\\,dp \\qquad \\ln\\dfrac{a}{p} = \\int_{0}^{p}\\left(\\dfrac{\\bar{v}}{RT} - \\dfrac{1}{p}\\right)dp$',
      '$\\overline{\\Delta G} = RT\\sum_{i=1}^{c}(x_i\\ln\\gamma_i + x_i\\ln x_i) \\qquad \\gamma_i = \\dfrac{y_i\\,p}{p_i^*\\,x_i(\\text{dis})}$',
      '$P = P_2^* + (P_1^* - P_2^*)x_1 \\qquad P = \\dfrac{P_1^*\\,P_2^*}{P_1^* + (P_2^* - P_1^*)y_1}$',
    ],
  },
  {
    id: 'sec-colligative',
    title: 'Colligative properties',
    formulas: [
      '$\\Delta T_c = K_c\\,m_2 \\qquad K_c = \\dfrac{R(T_c^*)^2 M_1}{1000\\,\\frac{\\text{g}}{\\text{kg}}\\,\\Delta\\bar{H}_{\\text{fus},1}^0} \\qquad \\pi = c\\,RT$',
    ],
  },
  {
    id: 'sec-chem-eq',
    title: 'Chemical equilibrium',
    formulas: [
      '$\\left(\\dfrac{\\partial G}{\\partial \\xi}\\right)_{T,P} = \\sum_i \\mu_i \\nu_i = \\Delta G_r \\qquad \\ln K_a = -\\dfrac{\\Delta G_r^0}{RT} \\qquad \\dfrac{d\\ln K_a}{dT} = \\dfrac{\\Delta H^0}{RT^2}$',
      '$p = \\text{const}: \\;\\dfrac{d\\xi_{\\text{eq}}}{dT} = \\dfrac{\\Delta H_r}{T G\'\'} \\qquad T = \\text{const}: \\;\\dfrac{d\\xi_{\\text{eq}}}{dP} = -\\dfrac{\\Delta V_r}{G\'\'}$',
    ],
  },
  {
    id: 'sec-electrochem',
    title: 'Electrochemistry',
    formulas: [
      '$\\log \\gamma_{\\pm} = -0.510\\,|z^+ z^-|\\sqrt{\\dfrac{I_m}{m_0}} \\qquad E = E^0 - \\dfrac{RT}{nF}\\ln \\prod a_i^{\\nu_i} \\qquad \\Delta G = -nFE$',
    ],
  },
  {
    id: 'sec-transport',
    title: 'Transport phenomena & Constants',
    formulas: [
      '$\\Lambda = \\Lambda_0 - A\\sqrt{c} \\qquad \\Lambda = \\Lambda_0 - (A + B\\Lambda_0)\\sqrt{c/c_0} \\qquad \\Lambda = \\nu_+ \\lambda_+ + \\nu_- \\lambda_-$',
      '$\\text{strong elect. } \\lambda_{\\text{ion}} = \\dfrac{\\kappa_{\\text{ion}}}{M^*} = \\nu_{\\text{ion}} z_{\\text{ion}} u_{\\text{ion}} F$',
      '$R = 0.082\\text{ atm L K}^{-1}\\text{mol}^{-1} = 8.314\\text{ J K}^{-1}\\text{mol}^{-1} = 1.987\\text{ cal K}^{-1}\\text{mol}^{-1}$',
    ],
  },
];

export function buildTermodinamicaSubject(): SubjectConfig {
  const flatFormulas = TERMODINAMICA_OFFICIAL_FORMULA_SECTIONS.flatMap(
    (s) => s.formulas
  );

  return {
    subjectId: 'termodinamica',
    subjectName: 'Thermodynamics and Transport Phenomena',
    shortCode: 'TTP',
    priorityLabel: 'MUY ALTA',
    studyMode: 'dual_theory_problems',
    generalInfo:
      'Lab guides, problem sheets and other information will be posted on Moodle.\nCheck recommended books: **Atkins & Levine** (check Educational Guide).\nExamen oficial: **15 ene (15:00)** — Teoría + Problemas (se entrega *Exam Formula Sheet* oficial).',
    doctrineNote:
      'Modo Dual: Teoría por temas + Boletines oficiales URV con Formulario de Examen.',
    calendarRuleNote:
      'Bloques constantes hasta el 15 de enero. Después queda cerrada.',
    weight: 26,
    firstExamDate: '2027-01-15',
    requiresMandatoryBriefing: false,
    accentHex: '#F97316',
    formulaSheet: flatFormulas,
    formulaSections: TERMODINAMICA_OFFICIAL_FORMULA_SECTIONS,
    bookChapters: [],
    topics: [
      // =========================================================================
      // 1. FUNCTIONS G AND A (Integrated verbatim from termodinamica_bloque01_tema1.json)
      // =========================================================================
      {
        id: 't01-funciones-g-a',
        title: '1. Functions G and A',
        briefing: {
          whatIs:
            'A = U − TS y G = H − TS son funciones de estado que incorporan el segundo principio usando solo propiedades del sistema.',
          meaning:
            'Indican hacia dónde va un proceso (A a T,V; G a T,P) y cuánto trabajo puede dar como máximo.',
          usedFor:
            'Calcular ΔG y ΔA de gases y cambios de fase, decidir espontaneidad, hallar trabajos máximos, T y P de transición y ΔG°(T).',
          examples: [
            '$\\Delta G = \\Delta H - T\\Delta S$; espontáneo a $T,P$ si $\\Delta G < 0$',
            'Gas ideal isotermo: $\\Delta G = \\Delta A = -nRT\\ln(V_2/V_1)$',
            'Trabajo máximo: total $= -\\Delta A$, útil $= -\\Delta G$',
          ],
        },
        bookChapters: [
          {
            id: 't01-cap-01',
            title: 'Segundo principio y desigualdad de Clausius',
            status: 'pending',
            notes:
              '- **Funciones de estado** ($U,H,S,A,G$): no dependen del camino (diferencial exacta). $q$ y $w$ sí dependen.\n- **Primer principio:** $dU=\\delta q+\\delta w$.\n- **Segundo principio:** $\\Delta S_{univ}=\\Delta S_{sis}+\\Delta S_{ent}\\ge 0$ ($=$ reversible, $>$ espontáneo). $\\Delta S_{sis}$ puede ser negativa.\n- **Clausius:** $dS \\ge \\delta q/T$; la igualdad solo si es reversible.\n- **Combinando ambos:** $dU \\le T\\,dS+\\delta w$.',
          },
          {
            id: 't01-cap-02',
            title: 'Definiciones de G y A, ecuaciones fundamentales y Maxwell',
            status: 'pending',
            notes:
              '$A = U-TS$ y $G = H-TS = A+PV$.\n\nSistema cerrado, solo trabajo PV, proceso reversible:\n\n| Función | Ecuación | Variables naturales | Relación de Maxwell |\n|---|---|---|---|\n| $U$ | $dU=TdS-PdV$ | $S,V$ | $(\\partial T/\\partial V)_S=-(\\partial P/\\partial S)_V$ |\n| $H$ | $dH=TdS+VdP$ | $S,P$ | $(\\partial T/\\partial P)_S=(\\partial V/\\partial S)_P$ |\n| $A$ | $dA=-SdT-PdV$ | $T,V$ | $(\\partial S/\\partial V)_T=(\\partial P/\\partial T)_V$ |\n| $G$ | $dG=-SdT+VdP$ | $T,P$ | $(\\partial S/\\partial P)_T=-(\\partial V/\\partial T)_P$ |\n\n**Método Maxwell:** en una diferencial exacta, las derivadas cruzadas son iguales.',
          },
          {
            id: 't01-cap-03',
            title: 'Condiciones de espontaneidad y equilibrio',
            status: 'pending',
            notes:
              'En un proceso espontáneo la función correspondiente **disminuye**; en equilibrio es mínima:\n\n- $S,V$ constantes: $dU_{S,V}\\le 0$\n- $S,P$ constantes: $dH_{S,P}\\le 0$\n- $T,V$ constantes: $dA_{T,V}\\le 0$\n- $T,P$ constantes: $dG_{T,P}\\le 0$\n- Sistema aislado: $dS\\ge 0$ (aquí la entropía **aumenta**)',
          },
          {
            id: 't01-cap-04',
            title: 'Significado físico: trabajo máximo y trabajo útil',
            status: 'pending',
            notes:
              'Trabajo total: $\\delta w=-P\\,dV+\\delta w_{\\text{útil}}$. Convenio: $w>0$ sobre el sistema.\n\n- **A (función trabajo):** a $T$ constante, $\\Delta A\\le w$. En reversible, $\\Delta A = w_{rev}$ (todo el trabajo).\n- **G:** a $T,P$ constantes, $\\Delta G\\le w_{\\text{útil}}$. En reversible, $\\Delta G = w_{\\text{útil,rev}}$ (eléctrico, químico...).\n- Trabajo máximo **obtenible** $=-\\Delta A$ (total) o $-\\Delta G$ (útil).\n- Ejemplo: en una pila reversible el trabajo eléctrico obtenido es $-\\Delta G$.',
          },
          {
            id: 't01-cap-05',
            title: 'Dependencia de G y A con T y P',
            status: 'pending',
            notes:
              '$$\\left(\\frac{\\partial G}{\\partial T}\\right)_P=-S \\qquad \\left(\\frac{\\partial G}{\\partial P}\\right)_T=V$$\n\n- Gas ideal isotermo: $\\Delta G = nRT\\ln(P_2/P_1)$.\n- Sólido o líquido ($V$ constante): $\\Delta G = V\\,\\Delta P$.\n\n**Gibbs-Helmholtz:**\n\n$$\\left[\\frac{\\partial (G/T)}{\\partial T}\\right]_P=-\\frac{H}{T^2} \\qquad \\frac{\\Delta G_2}{T_2}=\\frac{\\Delta G_1}{T_1}-\\int_{T_1}^{T_2}\\frac{\\Delta H}{T^2}dT$$\n\nAnáloga para $A$ (a $V$ constante), sustituyendo $H$ por $U$. Si $\\Delta H$ es constante:\n\n$$\\frac{\\Delta G_2}{T_2}-\\frac{\\Delta G_1}{T_1}=\\Delta H\\left(\\frac{1}{T_2}-\\frac{1}{T_1}\\right)$$',
          },
          {
            id: 't01-cap-06',
            title: 'Gases reales',
            status: 'pending',
            notes:
              '- **Factor de compresibilidad:** $Z=PV/nRT$ ($Z=1$ ideal). Las atracciones tienden a dar $Z<1$; el volumen propio, $Z>1$.\n- **Van der Waals:** $\\left(P+\\dfrac{a}{V_m^2}\\right)(V_m-b)=RT$, donde $a$ mide atracciones y $b$ el volumen excluido.\n- **Redlich-Kwong** (suele ser más precisa; sus $a,b$ son distintas):\n\n$$P=\\frac{RT}{V_m-b}-\\frac{a}{\\sqrt{T}\\,V_m(V_m+b)}$$\n\n- Si $V_m$ es grande, se recupera el gas ideal.',
          },
        ],
        exercises: [
          {
            id: 'termo-t01-p01',
            title: 'ΔG y ΔA en la expansión isoterma de N₂',
            statement:
              'Calculate $\\Delta G$ and $\\Delta A$ for the isothermal expansion of $1\\ \\text{mol}$ of $\\text{N}_2$ at $300\\ \\text{K}$, from $V_1 = 5.0\\ \\text{L}$ to $V_2 = 10.0\\ \\text{L}$. Assume that the gas behaves ideally.',
            timeLimitMinutes: 7,
            isKeyExercise: false,
            hint: 'En un gas ideal isotermo, ¿cuánto valen $\\Delta U$ y $\\Delta H$? Con eso, $G$ y $A$ dependen de un solo término. Calcula primero $\\Delta S$.',
            solution:
              '**1. Gas ideal a T constante**\n\n$U$ y $H$ solo dependen de $T$, así que $\\Delta U = 0$ y $\\Delta H = 0$.\n\n**2. Entropía**\n\n$$\\Delta S = nR\\ln\\frac{V_2}{V_1} = (1)(8.314)\\ln\\frac{10.0}{5.0} = 5.763\\ \\text{J K}^{-1}$$\n\n**3. Definiciones a T constante**\n\n$$\\Delta A = \\Delta U - T\\Delta S = 0 - (300)(5.763) = -1729\\ \\text{J}$$\n\n$$\\Delta G = \\Delta H - T\\Delta S = 0 - (300)(5.763) = -1729\\ \\text{J}$$\n\n**Comprobación:** desde $dA = -P\\,dV$ (con $dT=0$) se obtiene $\\Delta A = -nRT\\ln(V_2/V_1)$, el mismo valor.\n\n**Resultado: $\\Delta G = \\Delta A \\approx -1.73\\ \\text{kJ}$**',
            examPattern:
              'Gas ideal + isotermo ⇒ $\\Delta G = \\Delta A = -nRT\\ln(V_2/V_1) = nRT\\ln(P_2/P_1)$. La identidad del gas no importa.',
          },
          {
            id: 'termo-t01-p02',
            title: 'ΔG y ΔA en la vaporización reversible del agua',
            statement:
              'Calculate $\\Delta G$ and $\\Delta A$ for the reversible vaporization of $1\\ \\text{mol}$ of $\\text{H}_2\\text{O}$ at $100\\ ^\\circ\\text{C}$ and $1\\ \\text{atm}$. Assume that the water vapor behaves as an ideal gas. The density of liquid water at $100\\ ^\\circ\\text{C}$ is $\\rho \\approx 0.958\\ \\text{g mL}^{-1}$.',
            timeLimitMinutes: 10,
            isKeyExercise: false,
            hint: 'Cambio de fase reversible a $T$ y $P$ de equilibrio: una de las dos magnitudes sale sin calcular. Para la otra, usa $G = A + PV$.',
            solution:
              '**1. ΔG**\n\nA $100\\ ^\\circ\\text{C}$ y $1\\ \\text{atm}$ líquido y vapor están en equilibrio. Para un proceso reversible a $T$ y $P$ constantes:\n\n$$\\Delta G = 0$$\n\n**2. Relación entre A y G**\n\n$G = H - TS = A + PV$, por tanto, a $P$ constante:\n\n$$\\Delta A = \\Delta G - P\\Delta V = -P\\,(V_g - V_l)$$\n\n**3. Volúmenes molares**\n\n$$V_g = \\frac{nRT}{P} = \\frac{(1)(0.082057)(373.15)}{1} = 30.620\\ \\text{L}$$\n\n$$V_l = \\frac{M}{\\rho} = \\frac{18.015}{0.958} = 18.81\\ \\text{mL} = 0.0188\\ \\text{L}$$\n\n$$\\Delta V = 30.620 - 0.019 = 30.601\\ \\text{L}$$\n\n**4. ΔA** ($1\\ \\text{atm L} = 101.325\\ \\text{J}$)\n\n$$\\Delta A = -(1)(30.601)(101.325) = -3101\\ \\text{J}$$\n\nDespreciando $V_l$: $\\Delta A \\approx -RT = -3102\\ \\text{J}$ (error inferior al 0.1 %).\n\n**Resultado: $\\Delta G = 0$; $\\Delta A \\approx -3.10\\ \\text{kJ}$**',
            examPattern:
              'Cambio de fase en equilibrio ⇒ $\\Delta G = 0$ y $\\Delta A = -P\\Delta V \\approx -\\Delta n_g RT$.',
          },
          {
            id: 'termo-t01-p03',
            title: 'Trabajo reversible vs. irreversible (1 ↔ 5 atm)',
            statement:
              'An ideal gas undergoes an isothermal process between two equilibrium states corresponding to $1\\ \\text{atm}$ and $5\\ \\text{atm}$. Compare the work associated with the following processes and express the results in terms of $nRT$.\n\n**A. Compression from 1 atm to 5 atm:**\na) irreversible compression produced by suddenly increasing the external pressure to $P_{ext} = 5\\ \\text{atm}$, which remains constant throughout the process;\nb) reversible compression.\n\n**B. Expansion from 5 atm to 1 atm:**\na) irreversible expansion produced by suddenly decreasing the external pressure to $P_{ext} = 1\\ \\text{atm}$, which remains constant throughout the process;\nb) reversible expansion.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'Parte siempre de $w = -\\int P_{ext}\\,dV$. Pregúntate en cada caso si $P_{ext}$ es constante o igual a la presión del gas, y sustituye $V = nRT/P$.',
            solution:
              '**Convenio:** $w>0$ es trabajo hecho **sobre** el gas. En general $w = -\\int P_{ext}\\,dV$, y en los estados de equilibrio $V = nRT/P$.\n\n**A.a) Compresión irreversible** ($P_{ext} = 5$ atm constante)\n\n$$w = -P_{ext}(V_2 - V_1) = -5\\left(\\frac{nRT}{5} - \\frac{nRT}{1}\\right) = -nRT(1-5) = 4\\,nRT$$\n\n**A.b) Compresión reversible** ($P_{ext} = P = nRT/V$)\n\n$$w = -\\int_{V_1}^{V_2}\\frac{nRT}{V}dV = -nRT\\ln\\frac{V_2}{V_1} = nRT\\ln\\frac{P_2}{P_1} = nRT\\ln 5 = 1.609\\,nRT$$\n\n**B.a) Expansión irreversible** ($P_{ext} = 1$ atm constante)\n\n$$w = -1\\left(\\frac{nRT}{1} - \\frac{nRT}{5}\\right) = -nRT\\left(1-\\frac{1}{5}\\right) = -0.8\\,nRT$$\n\n**B.b) Expansión reversible**\n\n$$w = nRT\\ln\\frac{P_2}{P_1} = nRT\\ln\\frac{1}{5} = -1.609\\,nRT$$\n\n**Comparación**\n\n- Al comprimir, el camino reversible exige el **mínimo** trabajo: $1.609\\,nRT < 4\\,nRT$.\n- Al expandir, el camino reversible entrega el **máximo** trabajo: $1.609\\,nRT > 0.8\\,nRT$.\n- En ambos casos $w_{rev} < w_{irrev}$ (con signo).\n\n**Resultado: A) $w_{irrev}=4\\,nRT$, $w_{rev}=nRT\\ln 5$. B) $w_{irrev}=-0.8\\,nRT$, $w_{rev}=-nRT\\ln 5$**',
            examPattern:
              '«Suddenly» + $P_{ext}$ constante ⇒ $w=-P_{ext}\\Delta V$. «Reversible» ⇒ logaritmo. Comprueba que $w_{rev} \\le w_{irrev}$.',
          },
          {
            id: 'termo-t01-p04',
            title: 'Trabajo máximo de la oxidación de glucosa',
            statement:
              'When $1.0\\ \\text{mol}$ of $\\text{C}_6\\text{H}_{12}\\text{O}_6$ (glucose) is oxidized to carbon dioxide and water at $25\\ ^\\circ\\text{C}$ according to the reaction\n\n$$\\text{C}_6\\text{H}_{12}\\text{O}_6(s) + 6\\,\\text{O}_2(g) \\rightarrow 6\\,\\text{CO}_2(g) + 6\\,\\text{H}_2\\text{O}(l)$$\n\ncalorimetric measurements give $\\Delta U = -2808\\ \\text{kJ mol}^{-1}$ and $\\Delta S = +182.2\\ \\text{J K}^{-1}\\text{mol}^{-1}$. Calculate $\\Delta A$ and the maximum amount of work that can be obtained from the process at $25\\ ^\\circ\\text{C}$.',
            timeLimitMinutes: 8,
            isKeyExercise: false,
            hint: '«Trabajo máximo total» a $T$ constante apunta a una función concreta, $G$ o $A$. Vigila las unidades de $\\Delta S$.',
            solution:
              '*Nota: en el boletín la frase que pide los cálculos está cortada. Se ha reconstruido a partir del resultado que da.*\n\n**1. Función adecuada**\n\nA $T$ constante, el trabajo máximo **total** lo da $\\Delta A$: $w_{max} = \\Delta A$ (trabajo sobre el sistema).\n\n**2. Cálculo** ($\\Delta S = 0.1822\\ \\text{kJ K}^{-1}\\text{mol}^{-1}$, $T = 298.15$ K)\n\n$$\\Delta A = \\Delta U - T\\Delta S = -2808 - (298.15)(0.1822)$$\n\n$$\\Delta A = -2808 - 54.32 = -2862.3\\ \\text{kJ mol}^{-1}$$\n\n**3. Interpretación**\n\nSe obtiene más trabajo que $|\\Delta U|$ porque $\\Delta S>0$: en el proceso reversible el sistema absorbe $q_{rev}=T\\Delta S = +54.3$ kJ del entorno, que también se convierte en trabajo.\n\nAdemás $\\Delta n_{gas} = 6-6 = 0$, así que $\\Delta H \\approx \\Delta U$ y $\\Delta G \\approx \\Delta A$.\n\n**Resultado: $\\Delta A \\approx -2862\\ \\text{kJ mol}^{-1}$; trabajo máximo obtenible $\\approx 2862\\ \\text{kJ}$ por mol de glucosa**',
            examPattern:
              'Trabajo máximo **total** ⇒ $\\Delta A$. Trabajo máximo **útil** (no PV) a $T,P$ ⇒ $\\Delta G$. Pasa $\\Delta S$ a kJ antes de restar.',
          },
          {
            id: 'termo-t01-p05',
            title: 'ΔG, ΔA, ΔU y trabajos máximos entre dos estados',
            statement:
              'States 1 and 2 of a closed system are characterized by the following thermodynamic quantities:\n\n| Magnitude | State 1 | State 2 |\n|---|---|---|\n| $T$ (K) | 350 | 350 |\n| $P$ (atm) | 5 | 5 |\n| $H$ (kJ) | 87.01 | 85.01 |\n| $V$ (L) | 1.20 | 1.10 |\n| $S$ (J K⁻¹) | 105.6 | 87.7 |\n\nAssume that the transformation between the two states takes place at constant $T = 350\\ \\text{K}$ and $P = 5\\ \\text{atm}$.\n\na) Calculate $\\Delta G$, $\\Delta A$ and $\\Delta U$ for the process $1 \\rightarrow 2$.\nb) Determine the spontaneous direction of the transformation.\nc) Calculate the maximum amount of total work that can be obtained from the system in the spontaneous direction.\nd) Calculate the maximum amount of additional work (work other than expansion work) that can be obtained from the system in the spontaneous direction.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'Orden: $\\Delta H$ y $\\Delta S$ → $\\Delta G$ → $\\Delta U$ (con $\\Delta(PV)$) → $\\Delta A$. En c) y d), decide qué función mide cada tipo de trabajo.',
            solution:
              '**a) Proceso 1 → 2**\n\n$$\\Delta H = 85.01 - 87.01 = -2.000\\ \\text{kJ}$$\n\n$$\\Delta S = 87.7 - 105.6 = -17.9\\ \\text{J K}^{-1}$$\n\n$$T\\Delta S = (350)(-17.9) = -6265\\ \\text{J}$$\n\n$$\\Delta G = \\Delta H - T\\Delta S = -2000 + 6265 = +4265\\ \\text{J}$$\n\nA $P$ constante:\n\n$$P\\Delta V = (5)(1.10-1.20) = -0.50\\ \\text{atm L} = -50.7\\ \\text{J}$$\n\n$$\\Delta U = \\Delta H - P\\Delta V = -2000 + 50.7 = -1949\\ \\text{J}$$\n\n$$\\Delta A = \\Delta U - T\\Delta S = -1949 + 6265 = +4316\\ \\text{J}$$\n\n**b) Sentido espontáneo**\n\nA $T$ y $P$ constantes es espontáneo el sentido con $\\Delta G<0$. Como $\\Delta G_{1\\to2}>0$, el espontáneo es **2 → 1**.\n\n**c) Trabajo total máximo (2 → 1)**\n\n$\\Delta A_{2\\to1} = -4316$ J, así que se pueden obtener **4.316 kJ**.\n\n**d) Trabajo adicional (no PV) máximo (2 → 1)**\n\n$\\Delta G_{2\\to1} = -4265$ J, así que se pueden obtener **4.265 kJ**.\n\n**Comprobación:** la diferencia, $4316-4265 = 51$ J, es el trabajo de expansión $P\\Delta V_{2\\to1} = +50.7$ J.\n\n**Resultado: $\\Delta G_{1\\to2}=+4.265$ kJ, $\\Delta A_{1\\to2}=+4.316$ kJ, $\\Delta U_{1\\to2}=-1.949$ kJ; espontáneo 2 → 1; $W_{total}^{max}=4.316$ kJ; $W_{\\text{útil}}^{max}=4.265$ kJ**',
            examPattern:
              'Tabla de estados a $T,P$ fijos: $\\Delta G$ decide el sentido y el trabajo útil; $\\Delta A$ da el trabajo total. No olvides invertir signos si el espontáneo es el inverso.',
          },
          {
            id: 'termo-t01-p06',
            title: 'Equilibrio hielo–agua: T de fusión, sentido y presión',
            statement:
              'The table shows the standard enthalpies of formation, standard molar entropies, and densities of liquid water and ice at $P = 1\\ \\text{atm}$:\n\n| | $\\Delta_f H^\\circ$ (kJ mol⁻¹) | $S^\\circ$ (J K⁻¹ mol⁻¹) | $\\rho$ (g cm⁻³) |\n|---|---|---|---|\n| H₂O(l) | −285.83 | 69.86 | 1.000 |\n| H₂O(s) | −291.85 | 47.82 | 0.917 |\n\nAssume that $\\Delta H^\\circ$, $S^\\circ$, and the molar volumes of the two phases can be considered constant over the temperature and pressure ranges studied.\n\na) Calculate the melting temperature of ice at 1 atm.\nb) Determine the spontaneous direction of the transformation at $-0.5\\ ^\\circ\\text{C}$ and at $3\\ ^\\circ\\text{C}$.\nc) Determine the pressure at which ice and liquid water are in equilibrium at $-0.5\\ ^\\circ\\text{C}$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'Escribe el proceso como $s \\rightarrow l$ y calcula $\\Delta H$ y $\\Delta S$. Para c), integra $(\\partial \\Delta G/\\partial P)_T = \\Delta V$ desde 1 atm hasta que $\\Delta G$ se anule.',
            solution:
              'Proceso: $\\text{H}_2\\text{O}(s) \\rightarrow \\text{H}_2\\text{O}(l)$\n\n$$\\Delta H = -285.83-(-291.85) = 6.02\\ \\text{kJ mol}^{-1} = 6020\\ \\text{J mol}^{-1}$$\n\n$$\\Delta S = 69.86 - 47.82 = 22.04\\ \\text{J K}^{-1}\\text{mol}^{-1}$$\n\n**a) Temperatura de fusión** ($\\Delta G = 0$)\n\n$$T_{fus} = \\frac{\\Delta H}{\\Delta S} = \\frac{6020}{22.04} = 273.14\\ \\text{K}$$\n\n**b) Sentido espontáneo**, con $\\Delta G = \\Delta H - T\\Delta S$\n\n- A $-0.5\\ ^\\circ$C (272.65 K): $\\Delta G = 6020 - (272.65)(22.04) = +10.8\\ \\text{J mol}^{-1}$. Es positivo: espontáneo $l \\rightarrow s$ (congela).\n- A $3\\ ^\\circ$C (276.15 K): $\\Delta G = 6020 - (276.15)(22.04) = -66.3\\ \\text{J mol}^{-1}$. Es negativo: espontáneo $s \\rightarrow l$ (funde).\n\n**c) Presión de equilibrio a −0.5 °C**\n\nVolúmenes molares ($M = 18.015\\ \\text{g mol}^{-1}$):\n\n$$V_l = \\frac{18.015}{1.000} = 18.015\\ \\text{cm}^3\\text{mol}^{-1} \\qquad V_s = \\frac{18.015}{0.917} = 19.646\\ \\text{cm}^3\\text{mol}^{-1}$$\n\n$$\\Delta V = V_l - V_s = -1.631\\ \\text{cm}^3\\text{mol}^{-1} = -1.631\\times10^{-6}\\ \\text{m}^3\\text{mol}^{-1}$$\n\nCon $\\Delta V$ constante:\n\n$$\\Delta G(P) = \\Delta G(1\\ \\text{atm}) + \\Delta V\\,(P - P_0) = 0$$\n\n$$P - P_0 = -\\frac{\\Delta G(1\\ \\text{atm})}{\\Delta V} = \\frac{10.79}{1.631\\times10^{-6}} = 6.62\\times10^{6}\\ \\text{Pa} = 65.3\\ \\text{atm}$$\n\n$$P = 1 + 65.3 = 66.3\\ \\text{atm}$$\n\nTiene sentido: al subir la presión se favorece la fase más densa (el líquido).\n\n**Resultado: $T_{fus}=273.14$ K; $\\Delta G_{fus}(-0.5\\ ^\\circ\\text{C})=+10.8$ J mol⁻¹; $\\Delta G_{fus}(3\\ ^\\circ\\text{C})=-66.3$ J mol⁻¹; $P_{eq}=66.3$ atm**',
            examPattern:
              'Dos fases + $\\Delta H$, $S$, $\\rho$: $T_{tr}=\\Delta H/\\Delta S$; otra $T$ con $\\Delta H - T\\Delta S$; otra $P$ con $\\Delta G + \\Delta V\\Delta P = 0$, en J y m³ (resultado en Pa).',
          },
          {
            id: 'termo-t01-p07',
            title: 'Transición estaño blanco ↔ estaño gris',
            statement:
              'White tin (β-Sn) and grey tin (α-Sn) are two allotropes of tin, with molar mass $M = 118.69\\ \\text{g mol}^{-1}$. The table shows the enthalpies of formation, molar entropies, and specific volumes of each phase at $25\\ ^\\circ\\text{C}$ and 1 atm:\n\n| | $\\Delta_f H^\\circ$ (kJ mol⁻¹) | $S^\\circ$ (J K⁻¹ mol⁻¹) | $v$ (cm³ g⁻¹) |\n|---|---|---|---|\n| β-Sn (white) | 0.000 | 51.18 | 0.137 |\n| α-Sn (grey) | −2.016 | 44.14 | 0.173 |\n\nAssume that these quantities and the molar volumes of the two phases can be considered constant over the temperature and pressure ranges studied.\n\na) Calculate the transition temperature between the two forms of tin at $P = 1$ atm.\nb) Determine the spontaneous direction of the transformation at $5\\ ^\\circ\\text{C}$ and 1 atm.\nc) Determine the pressure at which the two forms of tin are in equilibrium at $5\\ ^\\circ\\text{C}$.',
            timeLimitMinutes: 12,
            isKeyExercise: false,
            hint: 'Mismo esquema que el hielo. Cuidado: el volumen que te dan es **específico** (por gramo); conviértelo a molar.',
            solution:
              'Proceso: $\\beta\\text{-Sn} \\rightarrow \\alpha\\text{-Sn}$\n\n$$\\Delta H = -2016 - 0 = -2016\\ \\text{J mol}^{-1}$$\n\n$$\\Delta S = 44.14 - 51.18 = -7.04\\ \\text{J K}^{-1}\\text{mol}^{-1}$$\n\n**a) Temperatura de transición**\n\n$$T_{tr} = \\frac{\\Delta H}{\\Delta S} = \\frac{-2016}{-7.04} = 286.36\\ \\text{K} = 13.21\\ ^\\circ\\text{C}$$\n\n**b) A 5 °C (278.15 K) y 1 atm**\n\n$$\\Delta G = -2016 - (278.15)(-7.04) = -2016 + 1958.2 = -57.8\\ \\text{J mol}^{-1}$$\n\nEs negativo: el espontáneo es **β → α** (el estaño blanco pasa a gris).\n\n**c) Presión de equilibrio a 5 °C**\n\n$$\\Delta V = M\\,(v_\\alpha - v_\\beta) = 118.69\\,(0.173 - 0.137) = 4.273\\ \\text{cm}^3\\text{mol}^{-1} = 4.273\\times10^{-6}\\ \\text{m}^3\\text{mol}^{-1}$$\n\n$$\\Delta G(1\\ \\text{atm}) + \\Delta V\\,(P-1\\ \\text{atm}) = 0$$\n\n$$P - 1\\ \\text{atm} = \\frac{57.8}{4.273\\times10^{-6}} = 1.353\\times10^{7}\\ \\text{Pa} = 133.6\\ \\text{atm}$$\n\n$$P \\approx 134.6\\ \\text{atm}$$\n\n**Resultado: $T_{tr}\\approx 286.36$ K (13.21 °C); a 5 °C β-Sn → α-Sn con $\\Delta G \\approx -57.8$ J mol⁻¹; $P_{eq}\\approx 135$ atm**',
            examPattern:
              'Alótropos = cambio de fase: $T_{tr}=\\Delta H/\\Delta S$ y $P_{eq}=P_0-\\Delta G/\\Delta V$. Si te dan $v$ (cm³/g), multiplica por $M$.',
          },
          {
            id: 'termo-t01-p08',
            title: 'Síntesis de NH₃: ΔH°(T) y ΔG°(T)',
            statement:
              'For the ammonia synthesis reaction\n\n$$\\text{N}_2(g, 1\\ \\text{atm}) + 3\\,\\text{H}_2(g, 1\\ \\text{atm}) \\rightarrow 2\\,\\text{NH}_3(g, 1\\ \\text{atm})$$\n\ndetermine $\\Delta_r H^\\circ(298.15)$, $\\Delta_r S^\\circ(298.15)$, $\\Delta_r G^\\circ(298.15)$, $\\Delta_r C_p^\\circ$, $\\Delta_r H^\\circ(T)$ and $\\Delta_r G^\\circ(T)$. Assume that the heat capacities are constant over the temperature range studied.\n\nData at 298.15 K:\n\n| | $\\Delta_f H^\\circ$ (kJ mol⁻¹) | $S^\\circ$ (J mol⁻¹ K⁻¹) | $C_p^\\circ$ (J mol⁻¹ K⁻¹) |\n|---|---|---|---|\n| H₂(g) | 0 | 130.680 | 28.84 |\n| N₂(g) | 0 | 191.609 | 29.12 |\n| NH₃(g) | −45.94 | 192.77 | 35.65 |',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'Productos menos reactivos, con coeficientes. Para la dependencia con $T$ usa Kirchhoff para $\\Delta H$ y el análogo para $\\Delta S$; luego combina $\\Delta G = \\Delta H - T\\Delta S$.',
            solution:
              '**1. Entalpía, Entropía y Gibbs a 298.15 K**\n\n$$\\Delta_r H^\\circ = 2(-45.94) = -91.88\\ \\text{kJ mol}^{-1}$$\n\n$$\\Delta_r S^\\circ = 2(192.77) - 191.609 - 3(130.680) = -198.11\\ \\text{J K}^{-1}\\text{mol}^{-1}$$\n\n$$\\Delta_r G^\\circ = -91880 - (298.15)(-198.11) = -32.81\\ \\text{kJ mol}^{-1}$$\n\n**2. Capacidad calorífica y Kirchhoff**\n\n$$\\Delta_r C_p^\\circ = 2(35.65) - 29.12 - 3(28.84) = -44.34\\ \\text{J K}^{-1}\\text{mol}^{-1}$$\n\n$$\\Delta_r H^\\circ(T) = -91880 - 44.34\\,(T-298.15) = -78660 - 44.34\\,T\\quad (\\text{J mol}^{-1})$$\n\n$$\\Delta_r S^\\circ(T) = -198.11 - 44.34\\ln\\frac{T}{298.15}$$\n\n$$\\Delta_r G^\\circ(T) = -78660 + 153.77\\,T + 44.34\\,T\\ln\\frac{T}{298.15}\\quad (\\text{J mol}^{-1})$$',
            examPattern:
              'Si $C_p$ es constante: $\\Delta H(T)=\\Delta H_0+\\Delta C_p(T-T_0)$, $\\Delta S(T)=\\Delta S_0+\\Delta C_p\\ln(T/T_0)$. **No** uses $\\Delta G(T)=\\Delta H_0-T\\Delta S_0$ cuando te dan $C_p$.',
          },
          {
            id: 'termo-t01-extra-01',
            title: 'Extra Unit 1 · P1: Work of Fe + HCl in closed vessel vs open beaker',
            statement:
              'Calculate the work done when $50\\ \\text{g}$ of iron reacts with hydrochloric acid in:\n(i) a closed vessel of fixed volume,\n(ii) an open beaker at $25\\ ^\\circ\\text{C}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-02',
            title: 'Extra Unit 1 · P2: Work and ΔU for vaporization of 2 mol H₂O at 100 °C',
            statement:
              'When $2\\ \\text{moles}$ of water are vaporized at $1\\ \\text{atm}$ pressure and $100\\ ^\\circ\\text{C}$ they absorb $19.4\\ \\text{kcal}$. Assume that water vapor is an ideal gas, and that the volume of liquid water at that temperature is $0.019\\ \\text{L mol}^{-1}$. Compute:\na) the work done,\nb) the internal energy change ($\\Delta U$) of the process.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-03',
            title: 'Extra Unit 1 · P3: Entropy changes of system, surroundings and Universe for N₂ expansion',
            statement:
              'Calculate the change in entropy of the system (in Joules/$\\text{K}$), the surroundings, and the Universe when a $14.00\\ \\text{g}$ sample of nitrogen gas at $298\\ \\text{K}$ and $1.00\\ \\text{atm}$ doubles its volume:\na) In an isothermal reversible expansion.\nb) In an isothermal irreversible expansion (free diffusion).\nc) In an adiabatic reversible expansion.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-04',
            title: 'Extra Unit 1 · P4: Internal pressure (∂U/∂V)T for ideal and van der Waals gases',
            statement:
              'Show that $(\\partial U / \\partial V)_T = 0$ for a) an ideal gas, and find $(\\partial U / \\partial V)_T$ for b) a van der Waals gas:\n\n$$P = \\frac{nRT}{V - nb} - \\frac{an^2}{V^2}$$',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-05',
            title: 'Extra Unit 1 · P5: Isothermal compression of H₂ (1.0 atm to 500 atm)',
            statement:
              'Calculate the change in Gibbs free energy of $1.0\\ \\text{mol}$ of hydrogen regarded as an ideal gas, when it is compressed isothermally from $1.0\\ \\text{atm}$ to $500\\ \\text{atm}$ at $298.15\\ \\text{K}$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-06',
            title: 'Extra Unit 1 · P6: Oxidation of H₂S to SO₂ — ΔH°(T), ΔS°(T) and ΔG°(T)',
            statement:
              'For the oxidation of $\\text{H}_2\\text{S}$ to $\\text{SO}_2$ the following data is known at $298\\ \\text{K}$: $\\Delta H^\\circ(298) = -1130.5\\ \\text{kJ}$, $\\Delta S^\\circ(298) = -388.3\\ \\text{J K}^{-1}$ and $\\Delta C_p^\\circ = 74.0\\ \\text{J K}^{-1}$. Assuming $\\Delta C_p^\\circ$ constant, find $\\Delta H^\\circ$, $\\Delta S^\\circ$ and $\\Delta G^\\circ$ for this reaction as a function of temperature $T$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-07',
            title: 'Extra G & A · P1: Classification of thermodynamic systems',
            statement:
              'Which type of thermodynamic system (open, closed, or isolated) is:\na) an ocean?\nb) an aquarium?\nc) a pizza delivery bag?\nd) a greenhouse?',
            timeLimitMinutes: 5,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-08',
            title: 'Extra G & A · P2: Spontaneity temperature for Br₂(l) → Br₂(g)',
            statement:
              'The vaporization of bromine\n\n$$\\text{Br}_2(l) \\rightarrow \\text{Br}_2(g)$$\n\nrequires $\\Delta H^\\circ = 31.0\\ \\text{kJ mol}^{-1}$ and has an increase in disorder $\\Delta S^\\circ = 93.0\\ \\text{J mol}^{-1}\\text{K}^{-1}$. At what temperature will this process become spontaneous? Also find the temperature at which $\\Delta G^\\circ = 3.14\\ \\text{kJ mol}^{-1}$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-09',
            title: 'Extra G & A · P3: Isothermal compression of H₂ (1.0 atm to 100 atm)',
            statement:
              'Calculate the change in Gibbs free energy of $1.0\\ \\text{mol}$ of hydrogen, regarded as an ideal gas, when it is compressed isothermally from $1.0\\ \\text{atm}$ to $100\\ \\text{atm}$ at $298.15\\ \\text{K}$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t01-extra-10',
            title: 'Extra G & A · P4: Rhombic vs monoclinic sulfur stability and transition pressure',
            statement:
              'Solid sulfur can exist in two forms, rhombic sulfur and monoclinic sulfur. The value of $\\Delta G$ for the conversion of rhombic to monoclinic sulfur is $18.0\\ \\text{cal mol}^{-1}$ at $298.15\\ \\text{K}$ and $1\\ \\text{atm}$. Which phase is more stable under these conditions? Find the minimum value of pressure at which the other phase becomes stable at the same temperature.\n\n**Data:** $\\rho(\\text{rhombic}) = 1.96\\ \\text{g cm}^{-3}$, $\\rho(\\text{monoclinic}) = 2.07\\ \\text{g cm}^{-3}$, $M(\\text{S}) = 32.06\\ \\text{g mol}^{-1}$, $1\\ \\text{cal} = 4.184\\ \\text{J}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // 2. MULTI-COMPONENT OPEN SYSTEMS (URV Unit 2)
      // =========================================================================
      {
        id: 't02-open-systems',
        title: '2. Multi-component open systems',
        briefing: {
          whatIs:
            'Extensión de las ecuaciones fundamentales a sistemas abiertos de composición variable mediante propiedades molares parciales $\\bar{Z}_i$ y el potencial químico $\\mu_i$.',
          meaning:
            'En mezclas reales los volúmenes y entalpías no son aditivos: $Z = \\sum n_i \\bar{Z}_i$, y las variaciones de $\\bar{Z}_i$ están acopladas por la ecuación de Gibbs-Duhem.',
          usedFor:
            'Calcular volúmenes molares parciales a partir de densidades, ajustes polinómicos con la molalidad o incrementos finitos, y hallar $\\Delta V_{\\text{mix}}$.',
          examples: [
            'Teorema de Euler: $V = n_1 \\bar{V}_1 + n_2 \\bar{V}_2$ a $T,P$ constantes',
            'Gibbs-Duhem ($T,P$ ctes): $\\sum_{i=1}^c n_i\\,d\\mu_i = 0$ (y en general $\\sum n_i\\,d\\bar{Z}_i = 0$)',
          ],
        },
        bookChapters: [
          {
            id: 't02-cap-01',
            title: 'Propiedades molares parciales y teorema de Euler',
            status: 'pending',
            notes:
              'Para cualquier propiedad extensiva $Z(T,P,n_1,\\dots,n_c)$:\n\n$$\\bar{Z}_i = \\left(\\frac{\\partial Z}{\\partial n_i}\\right)_{T,P,n_{j\\neq i}} \\qquad Z = \\sum_{i=1}^{c} n_i \\bar{Z}_i$$\n\nCambio de mezcla respecto a componentes puros ($Z_i^*$):\n\n$$\\Delta Z_{\\text{mix}} = Z - \\sum_{i=1}^c n_i Z_i^* = \\sum_{i=1}^c n_i (\\bar{Z}_i - Z_i^*)$$',
          },
          {
            id: 't02-cap-02',
            title: 'Potencial químico y ecuación de Gibbs-Duhem',
            status: 'pending',
            notes:
              'Ecuación fundamental abierta: $dG = -S\\,dT + V\\,dP + \\sum_i \\mu_i\\,dn_i$, donde $\\mu_i = \\bar{G}_i = (\\partial G/\\partial n_i)_{T,P,n_{j\\neq i}}$.\n\nRestando $dG$ de la diferencial de $G = \\sum n_i \\mu_i$ resulta **Gibbs-Duhem**:\n\n$$-S\\,dT + V\\,dP = \\sum_{i=1}^c n_i\\,d\\mu_i \\implies \\text{a } T,P\\text{ ctes: } \\sum_{i=1}^c x_i\\,d\\mu_i = 0$$',
          },
        ],
        exercises: [
          {
            id: 'termo-t02-p01',
            title: 'Volumen molar parcial del agua en mezcla etanol–agua (20% w/w)',
            statement:
              'At $25\\ ^\\circ\\text{C}$ and $1\\ \\text{atm}$, the density of an ethanol–water solution with a composition of $20\\%$ (w/w) ethanol is $969\\ \\text{kg m}^{-3}$. The partial molar volume of ethanol in this solution is $52.2\\ \\text{cm}^3\\text{mol}^{-1}$. Calculate the partial molar volume of water.\n\n**Data:** $M(\\text{H}_2\\text{O}) = 18.02\\ \\text{g mol}^{-1}$, $M(\\text{EtOH}) = 46.07\\ \\text{g mol}^{-1}$.',
            timeLimitMinutes: 8,
            isKeyExercise: true,
            hint: 'Toma una base de cálculo de $100\\ \\text{g}$ de disolución ($20\\ \\text{g}$ EtOH + $80\\ \\text{g}$ agua), pasa la densidad a $0.969\\ \\text{g cm}^{-3}$ y aplica $V = n_{\\text{H}_2\\text{O}}\\bar{V}_{\\text{H}_2\\text{O}} + n_{\\text{EtOH}}\\bar{V}_{\\text{EtOH}}$.',
            solution:
              '**1. Base de cálculo: $100\\ \\text{g}$ de disolución** ($\\rho = 969\\ \\text{kg m}^{-3} = 0.969\\ \\text{g cm}^{-3}$)\n\n$$V = \\frac{100\\ \\text{g}}{0.969\\ \\text{g cm}^{-3}} = 103.20\\ \\text{cm}^3$$\n\n**2. Moles de cada componente**\n\n$$n_{\\text{EtOH}} = \\frac{20.0}{46.07} = 0.4341\\ \\text{mol}, \\qquad n_{\\text{H}_2\\text{O}} = \\frac{80.0}{18.02} = 4.440\\ \\text{mol}$$\n\n**3. Teorema de Euler para el volumen**\n\n$$V = n_{\\text{H}_2\\text{O}}\\bar{V}_{\\text{H}_2\\text{O}} + n_{\\text{EtOH}}\\bar{V}_{\\text{EtOH}} \\implies \\bar{V}_{\\text{H}_2\\text{O}} = \\frac{103.20 - (0.4341)(52.2)}{4.440} = 18.1\\ \\text{cm}^3\\text{mol}^{-1}$$',
            examPattern:
              'Si te dan $\\%$ en masa, $\\rho$ y $\\bar{V}_2$, toma siempre $100\\ \\text{g}$ de mezcla, saca $V = m/\\rho$ y despeja $\\bar{V}_1$ de $V = n_1\\bar{V}_1 + n_2\\bar{V}_2$.',
          },
          {
            id: 'termo-t02-p02',
            title: 'Volúmenes molares parciales desde V(m) en MgSO₄ acuoso',
            statement:
              'For a magnesium sulfate solution in water at $18\\ ^\\circ\\text{C}$ and $1\\ \\text{atm}$, the volume of solution corresponding to $1\\ \\text{kg}$ of water as a function of molality $m$ ($\\text{mol kg}^{-1}$) is:\n\n$$V(\\text{cm}^3\\text{kg}^{-1}) = 1001.21 + 34.69\\,(m - 0.070)^2$$\n\na) Determine the expressions for $\\bar{V}(\\text{MgSO}_4)$ and $\\bar{V}(\\text{H}_2\\text{O})$ as a function of $m$.\nb) Calculate both partial molar volumes and the density of the solution for $m = 0.100\\ \\text{mol kg}^{-1}$.\n\n**Data:** $M(\\text{H}_2\\text{O}) = 18.02\\ \\text{g mol}^{-1}$, $M(\\text{MgSO}_4) = 120.37\\ \\text{g mol}^{-1}$.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'Para $1\\ \\text{kg}$ de agua, el número de moles de soluto coincide numéricamente con $m$, así que $\\bar{V}_2 = (\\partial V/\\partial m)_{T,P}$. Después saca $\\bar{V}_1 = (V - m\\bar{V}_2)/n_1$ con $n_1 = 1000/18.02 = 55.494\\ \\text{mol}$.',
            solution:
              '**a) Expresiones analíticas en función de $m$**\n\nComo $V$ corresponde a $1\\ \\text{kg}$ de agua fijo ($n_1 = 1000/18.02 = 55.494\\ \\text{mol}$ y $n_2 = m$):\n\n$$\\bar{V}(\\text{MgSO}_4) = \\frac{dV}{dm} = 2(34.69)(m - 0.070) = -4.8566 + 69.38\\,m\\quad (\\text{cm}^3\\text{mol}^{-1})$$\n\nDesarrollando $V = 1001.21 + 34.69(m^2 - 0.14m + 0.0049) = 1001.38 - 4.8566m + 34.69m^2$:\n\n$$n_1 \\bar{V}(\\text{H}_2\\text{O}) = V - m\\bar{V}_2 = 1001.38 - 34.69\\,m^2 \\implies \\bar{V}(\\text{H}_2\\text{O}) = \\frac{1001.38 - 34.69\\,m^2}{55.494} = 18.045 - 0.625\\,m^2\\quad (\\text{cm}^3\\text{mol}^{-1})$$\n\n**b) Evaluación en $m = 0.100\\ \\text{mol kg}^{-1}$**\n\n- $\\bar{V}(\\text{MgSO}_4) = -4.8566 + 6.938 = 2.081\\ \\text{cm}^3\\text{mol}^{-1}$\n- $\\bar{V}(\\text{H}_2\\text{O}) = 18.045 - 0.625(0.01) = 18.039\\ \\text{cm}^3\\text{mol}^{-1}$\n- Masa total $= 1000 + 0.100(120.37) = 1012.04\\ \\text{g}$ y $V = 1001.21 + 34.69(0.030)^2 = 1001.24\\ \\text{cm}^3 \\implies \\rho = \\frac{1012.04}{1001.24} = 1.011\\ \\text{g cm}^{-3}$.',
            examPattern:
              'Cuando te dan $V$ por $1\\ \\text{kg}$ de disolvente en función de la molalidad $m$: deriva directo $\\bar{V}_2 = dV/dm$ y despeja $\\bar{V}_1 = (V - m\\bar{V}_2)/(1000/M_1)$.',
          },
          {
            id: 'termo-t02-p03',
            title: 'Incrementos finitos y ΔV de mezcla en H₂SO₄–agua',
            statement:
              'At $20\\ ^\\circ\\text{C}$, the densities of two $\\text{H}_2\\text{SO}_4$–water solutions of $30.0\\%$ and $31.0\\%$ (w/w) are $1.2185$ and $1.2267\\ \\text{g cm}^{-3}$.\n\na) Estimate $\\bar{V}(\\text{H}_2\\text{O})$ and $\\bar{V}(\\text{H}_2\\text{SO}_4)$ at $30.5\\%$ (w/w) using $\\bar{V}_i \\approx (\\Delta V / \\Delta n_i)_{n_j}$.\nb) Calculate the total volume of $1000\\ \\text{g}$ of $30.5\\%$ solution.\nc) Given pure densities $\\rho^*(\\text{H}_2\\text{SO}_4) = 1.841$ and $\\rho^*(\\text{H}_2\\text{O}) = 0.9982\\ \\text{g cm}^{-3}$, find $\\Delta V_{\\text{mix}}$ for $1000\\ \\text{g}$.\n\n**Data:** $M(\\text{H}_2\\text{O}) = 18.02\\ \\text{g mol}^{-1}$, $M(\\text{H}_2\\text{SO}_4) = 98.08\\ \\text{g mol}^{-1}$.',
            timeLimitMinutes: 15,
            isKeyExercise: false,
            hint: 'Para calcular $(\\Delta V/\\Delta n_2)_{n_1}$ ¡debes fijar la MISMA masa de agua (ej. $1000\\ \\text{g}$ de $\\text{H}_2\\text{O}$) en ambas disoluciones, no $100\\ \\text{g}$ totales!',
            solution:
              '**a) Fijando $1000\\ \\text{g}$ de agua ($n_1 = 55.494\\ \\text{mol}$ fijos):**\n- Al $30.0\\%$: masa soluto $= 1000 \\times \\frac{30}{70} = 428.57\\ \\text{g}$ ($n_2 = 4.3696\\ \\text{mol}$), $V_A = \\frac{1428.57}{1.2185} = 1172.40\\ \\text{cm}^3$.\n- Al $31.0\\%$: masa soluto $= 1000 \\times \\frac{31}{69} = 449.28\\ \\text{g}$ ($n_2\' = 4.5807\\ \\text{mol}$), $V_B = \\frac{1449.28}{1.2267} = 1181.45\\ \\text{cm}^3$.\n\n$$\\bar{V}(\\text{H}_2\\text{SO}_4) \\approx \\frac{1181.45 - 1172.40}{4.5807 - 4.3696} = 42.83\\ \\text{cm}^3\\text{mol}^{-1}$$\n\nUsando el punto medio ($V_{\\text{med}} = 1176.93\\ \\text{cm}^3$, $n_{2,\\text{med}} = 4.475\\ \\text{mol}$):\n\n$$\\bar{V}(\\text{H}_2\\text{O}) = \\frac{1176.93 - 4.475(42.83)}{55.494} = 17.75\\ \\text{cm}^3\\text{mol}^{-1}$$\n\n**b) Volumen de $1000\\ \\text{g}$ al $30.5\\%$** ($305\\ \\text{g}$ ácido $= 3.1097\\ \\text{mol}$; $695\\ \\text{g}$ agua $= 38.568\\ \\text{mol}$):\n\n$$V = 38.568(17.75) + 3.1097(42.83) = 817.9\\ \\text{cm}^3$$\n\n**c) Cambio de volumen de mezcla:**\n\n$$V_{\\text{puros}} = \\frac{695}{0.9982} + \\frac{305}{1.841} = 696.25 + 165.67 = 861.92\\ \\text{cm}^3 \\implies \\Delta V_{\\text{mix}} = 817.93 - 861.92 = -43.99\\ \\text{cm}^3$$',
            examPattern:
              'En $\\Delta V / \\Delta n_2$ la trampa mortal es restar volúmenes de $100\\ \\text{g}$ de mezcla (ahí cambia también $n_1$). Recalcula siempre ambos puntos para $1000\\ \\text{g}$ fijos de agua.',
          },
          {
            id: 'termo-t02-extra-01',
            title: 'Extra Open Systems · P1: Corrupt barman ethanol–water partial molar volumes',
            statement:
              'A corrupt barman attempts to prepare $100.0\\ \\text{cm}^3$ of a drink by mixing $30.0\\ \\text{cm}^3$ of ethanol ($\\text{CH}_3\\text{CH}_2\\text{OH}$) and $70.0\\ \\text{cm}^3$ of water. Will he succeed? Determine what volumes should have been mixed in order to arrive at a mixture of the same strength (mole fraction) but of the required $100.0\\ \\text{cm}^3$ volume.\n\n**Data:** $\\rho(\\text{H}_2\\text{O}) = 0.997\\ \\text{g cm}^{-3}$, $\\rho(\\text{CH}_3\\text{CH}_2\\text{OH}) = 0.785\\ \\text{g cm}^{-3}$, $\\bar{V}(\\text{CH}_3\\text{CH}_2\\text{OH}) = 52.8\\ \\text{cm}^3\\text{mol}^{-1}$, $\\bar{V}(\\text{H}_2\\text{O}) = 18.0\\ \\text{cm}^3\\text{mol}^{-1}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t02-extra-02',
            title: 'Extra Open Systems · P2: Entropy and Gibbs energy of mixing N₂ and H₂',
            statement:
              'Consider a container of volume $5.0\\ \\text{dm}^3$ that is divided into two compartments of equal size. In the left compartment there is nitrogen at $1.0\\ \\text{atm}$ and $25\\ ^\\circ\\text{C}$; in the right compartment there is hydrogen at the same temperature and pressure.\na) Calculate the entropy and Gibbs energy of mixing when the partition is removed. Assume that the gases are ideal and the mixing is isothermal.\nb) What if the initial pressures were $3\\ \\text{atm}$ for $\\text{N}_2$ and $1\\ \\text{atm}$ for $\\text{H}_2$?',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t02-extra-03',
            title: 'Extra Open Systems · P3: Hydrogen volume required for 1 tonne of NH₃ (Haber process)',
            statement:
              'The Haber process for the synthesis of ammonia ($\\text{NH}_3$) using nitrogen and hydrogen is one of the most important industrial processes.\n(A) What volume of hydrogen at $15\\ \\text{atm}$ and $350\\ ^\\circ\\text{C}$ must be supplied to produce $1\\ \\text{tonne}$ ($1000\\ \\text{kg}$) of $\\text{NH}_3$?\n(B) What volume of hydrogen is needed if it is supplied at $376\\ \\text{atm}$ and $250\\ ^\\circ\\text{C}$?',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // 3. PHASE DIAGRAMS IN PURE SUBSTANCES (URV Unit 3.1 & 3.2)
      // =========================================================================
      {
        id: 't03-phase-diagrams-pure',
        title: '3. Phase diagrams in pure substances',
        briefing: {
          whatIs:
            'Regla de las fases de Gibbs ($F = C + 2 - P$, o $L = C + 2 - F$ en notación del formulario) y ecuaciones de Clapeyron / Clausius-Clapeyron para fronteras S-L, L-V y S-V.',
          meaning:
            'Indica cuántas variables intensivas ($T, P, x_i$) puedes fijar libremente sin destruir ninguna fase y cómo se desplazan los puntos de fusión, ebullición y punto triple con la presión.',
          usedFor:
            'Contar componentes independientes $C = S - R - r$ y grados de libertad, hallar $\\Delta H_{\\text{vap}}, \\Delta H_{\\text{sub}}, \\Delta H_{\\text{fus}}$ y localizar el punto triple $(T_T, P_T)$.',
          examples: [
            'Componentes independientes: $C = N_{\\text{especies}} - R_{\\text{reacciones indep.}} - r_{\\text{restricciones estequiom./electroneutr.}}$',
            'Punto triple: intersección de $\\ln P_{S-V}(T)$ con $\\ln P_{L-V}(T)$, cumpliendo $\\Delta H_{\\text{sub}} = \\Delta H_{\\text{fus}} + \\Delta H_{\\text{vap}}$',
          ],
        },
        bookChapters: [
          {
            id: 't03-cap-01',
            title: 'Regla de las fases de Gibbs (con reacciones e iones)',
            status: 'pending',
            notes:
              'En el formulario oficial URV se escribe $L = C + 2 - F$ (donde $L$ son grados de libertad y $F$ número de fases; en inglés $F = C + 2 - P$).\n\n- $C = S - R - r$:\n  - $S$: número total de especies químicas.\n  - $R$: equilibrios químicos independientes activos a esa temperatura.\n  - $r$: restricciones adicionales **dentro de una misma fase** (electroneutralidad si hay iones + relaciones estequiométricas fijas en una misma fase si se partió de un único reactivo puro).',
          },
          {
            id: 't03-cap-02',
            title: 'Ecuaciones de Clapeyron y Clausius-Clapeyron',
            status: 'pending',
            notes:
              '- **Frontera Sólido–Líquido (Clapeyron integrada con $\\Delta H, \\Delta V$ ctes):**\n\n$$P_2 - P_1 = \\frac{\\Delta H_{\\text{fus}}}{\\Delta V_{\\text{fus}}}\\ln\\frac{T_2}{T_1} \\approx \\frac{\\Delta H_{\\text{fus}}}{T_1 \\Delta V_{\\text{fus}}}(T_2 - T_1)$$\n\n- **Fronteras Líquido–Vapor y Sólido–Vapor (Clausius-Clapeyron):**\n\n$$\\ln\\frac{P_2}{P_1} = -\\frac{\\Delta H}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$$',
          },
        ],
        exercises: [
          {
            id: 'termo-t03-p01',
            title: 'Regla de las fases en equilibrios químicos y disoluciones iónicas',
            statement:
              'Determine the number of independent components ($C$) and degrees of freedom ($L$ or $F$) for:\n\na) Gaseous equilibrium $\\text{CO}(g) + \\text{H}_2\\text{O}(g) \\rightleftharpoons \\text{CO}_2(g) + \\text{H}_2(g)$ reached from **(i)** arbitrary initial amounts of $\\text{CO}$ and $\\text{H}_2\\text{O}$; **(ii)** an equimolar initial mixture of $\\text{CO}$ and $\\text{H}_2\\text{O}$.\nb) Thermal decomposition $2\\,\\text{CaSO}_4(s) \\rightleftharpoons 2\\,\\text{CaO}(s) + 2\\,\\text{SO}_2(g) + \\text{O}_2(g)$ starting **only** from pure $\\text{CaSO}_4(s)$ with both solids and gas present.\nc) Equilibrium of $\\text{CO}_2(g)$ with an aqueous phase containing $\\text{H}_2\\text{O}(l), \\text{H}_2\\text{CO}_3, \\text{HCO}_3^-, \\text{CO}_3^{2-}, \\text{H}^+, \\text{OH}^-$.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'Cuenta $C = S - R - r$. En a-i, partir solo de $\\text{CO}$ y $\\text{H}_2\\text{O}$ impone $x_{\\text{CO}_2} = x_{\\text{H}_2}$ en el gas ($r=1$); en a-ii además $x_{\\text{CO}} = x_{\\text{H}_2\\text{O}}$ ($r=2$). En b, los gases $\\text{SO}_2$ y $\\text{O}_2$ están en la misma fase en proporción $2:1$ ($r=1$).',
            solution:
              '**a) Sistema homogéneo gaseoso ($S = 4$, $R = 1$, $1$ fase):**\n- **(i) Mezcla arbitraria de $\\text{CO}$ y $\\text{H}_2\\text{O}$:** se forma igual cantidad de $\\text{CO}_2$ que de $\\text{H}_2$ ($y_{\\text{CO}_2} = y_{\\text{H}_2} \\implies r = 1$). $C = 4 - 1 - 1 = 2 \\implies F = 2 + 2 - 1 = 3$.\n- **(ii) Mezcla equimolar inicial:** además $y_{\\text{CO}} = y_{\\text{H}_2\\text{O}}$ ($r = 2$). $C = 4 - 1 - 2 = 1 \\implies F = 1 + 2 - 1 = 2$.\n\n**b) Descomposición de $\\text{CaSO}_4(s)$ puro ($S = 4$, $R = 1$, $3$ fases: 2 sólidos + 1 gas):**\nEn la fase gas se cumple $y_{\\text{SO}_2} = 2\\,y_{\\text{O}_2}$ ($r = 1$). *(Los sólidos están en fases separadas, no generan restricción extra)*:\n\n$$C = 4 - 1 - 1 = 2, \\qquad F = 2 + 2 - 3 = 1$$\n\n**c) $\\text{CO}_2(g)$ + agua con especies iónicas ($S = 7$, $2$ fases):**\n$R = 4$ reacciones independientes (hidratación de $\\text{CO}_2$, $K_{a1}$, $K_{a2}$, $K_w$) y $r = 1$ condición de electroneutralidad ($[\\text{H}^+] = [\\text{HCO}_3^-] + 2[\\text{CO}_3^{2-}] + [\\text{OH}^-]$):\n\n$$C = 7 - 4 - 1 = 2, \\qquad F = 2 + 2 - 2 = 2$$',
            examPattern:
              'Una relación estequiométrica cuenta en $r$ SOLO si las especies relacionadas están en la **misma fase** (ej. dos gases producidos juntos). Dos sólidos puros distintos NUNCA añaden restricción $r$.',
          },
          {
            id: 'termo-t03-p02',
            title: 'Punto triple y entalpías de cambio de fase del Cl₂',
            statement:
              'The equilibrium vapor pressures of solid chlorine, $\\text{Cl}_2(s)$, and liquid chlorine, $\\text{Cl}_2(l)$, are:\n\n| Phase | $\\text{Cl}_2(s)$ | $\\text{Cl}_2(s)$ | $\\text{Cl}_2(l)$ | $\\text{Cl}_2(l)$ |\n|---|---|---|---|---|\n| $T$ (°C) | −126.5 | −112.0 | −100.0 | −80.0 |\n| $P$ (mmHg) | 0.26 | 2.64 | 11.9 | 58.7 |\n\nAssuming ideal vapor and constant $\\Delta H_{\\text{sub}}, \\Delta H_{\\text{vap}}$, determine:\na) $\\Delta H_{\\text{sub}}$ and $\\Delta H_{\\text{vap}}$ of $\\text{Cl}_2$.\nb) Temperature $T_T$ and pressure $P_T$ of the triple point.\nc) $\\Delta H_{\\text{fus}}$ at the triple point.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'Aplica Clausius-Clapeyron a los dos puntos del sólido para $\\Delta H_{\\text{sub}}$ y a los dos del líquido para $\\Delta H_{\\text{vap}}$. En el punto triple ambas curvas tienen la misma $P_T$ a $T_T$: iguala las dos expresiones de $\\ln P$.',
            solution:
              '**a) Entalpías de sublimación y vaporización** (pasando $T$ a Kelvin: $146.65, 161.15, 173.15, 193.15\\ \\text{K}$):\n\n$$\\Delta H_{\\text{sub}} = \\frac{-R\\ln(2.64/0.26)}{\\frac{1}{161.15} - \\frac{1}{146.65}} = \\frac{-8.314(2.3179)}{-6.136\\times 10^{-4}} = 31.41\\ \\text{kJ mol}^{-1}$$\n\n$$\\Delta H_{\\text{vap}} = \\frac{-R\\ln(58.7/11.9)}{\\frac{1}{193.15} - \\frac{1}{173.15}} = \\frac{-8.314(1.5959)}{-5.978\\times 10^{-4}} = 22.19\\ \\text{kJ mol}^{-1}$$\n\n**b) Punto triple ($P_{\\text{sub}}(T_T) = P_{\\text{vap}}(T_T)$):**\n\n$$\\ln(2.64) - \\frac{31410}{8.314}\\left(\\frac{1}{T_T} - \\frac{1}{161.15}\\right) = \\ln(11.9) - \\frac{22190}{8.314}\\left(\\frac{1}{T_T} - \\frac{1}{173.15}\\right)$$\n\nDespejando $1/T_T = 0.0058827\\ \\text{K}^{-1} \\implies T_T = 169.99\\ \\text{K}$ y sustituyendo: $P_T = 8.94\\ \\text{mmHg}$.\n\n**c) Entalpía de fusión:**\n\n$$\\Delta H_{\\text{fus}} = \\Delta H_{\\text{sub}} - \\Delta H_{\\text{vap}} = 31.41 - 22.19 = 9.22\\ \\text{kJ mol}^{-1}$$',
            examPattern:
              'Tabla de 4 presiones (2 sólido + 2 líquido) = clásico URV de punto triple: saca $\\Delta H_{\\text{sub}}$ y $\\Delta H_{\\text{vap}}$, iguala $\\ln P_s(T_T) = \\ln P_l(T_T)$ y verifica siempre que $\\Delta H_{\\text{sub}} > \\Delta H_{\\text{vap}}$.',
          },
          {
            id: 'termo-t03-p03',
            title: 'Fusión y ebullición del agua a 0.5 atm y 101 atm',
            statement:
              'At $0\\ ^\\circ\\text{C}$ and $1\\ \\text{atm}$, $\\Delta H_{\\text{fus}}(\\text{H}_2\\text{O}) = 80\\ \\text{cal g}^{-1}$, $\\rho(s) = 0.9170\\ \\text{g cm}^{-3}$ and $\\rho(l) = 0.9998\\ \\text{g cm}^{-3}$. At $100\\ ^\\circ\\text{C}$ and $1\\ \\text{atm}$, $\\Delta H_{\\text{vap}} = 540\\ \\text{cal g}^{-1}$. Calculate:\na) The melting temperature of ice at $0.5\\ \\text{atm}$ and $101\\ \\text{atm}$.\nb) The boiling temperature of water at $0.5\\ \\text{atm}$ and $101\\ \\text{atm}$.\n\n**Data:** $M = 18.015\\ \\text{g mol}^{-1}$, $1\\ \\text{cal} = 4.184\\ \\text{J}$.',
            timeLimitMinutes: 12,
            isKeyExercise: false,
            hint: 'Pasa $\\Delta H$ de $\\text{cal g}^{-1}$ a $\\text{J mol}^{-1}$ multiplicando por $4.184 \\times 18.015$. En a) usa Clapeyron exacta en unidades SI ($\\text{Pa}$ y $\\text{m}^3\\text{mol}^{-1}$); en b) usa Clausius-Clapeyron.',
            solution:
              '**Datos molares:** $\\Delta H_{\\text{fus}} = 80(4.184)(18.015) = 6030\\ \\text{J mol}^{-1}$; $\\Delta H_{\\text{vap}} = 540(4.184)(18.015) = 40702\\ \\text{J mol}^{-1}$.\n\n**a) Fusión S–L (Clapeyron):** $\\Delta v_{\\text{fus}} = 18.015\\left(\\frac{1}{0.9998} - \\frac{1}{0.9170}\\right) = -1.6266\\times 10^{-6}\\ \\text{m}^3\\text{mol}^{-1}$.\n\n$$\\ln\\frac{T_f}{273.15} = \\frac{\\Delta v_{\\text{fus}}\\,(P - P_0)}{\\Delta H_{\\text{fus}}}$$\n\n- A $0.5\\ \\text{atm}$ ($\\Delta P = -50662.5\\ \\text{Pa}$): $T_f = 273.154\\ \\text{K}$.\n- A $101\\ \\text{atm}$ ($\\Delta P = +1.01325\\times 10^7\\ \\text{Pa}$): $T_f = 272.404\\ \\text{K}$.\n\n**b) Ebullición L–V (Clausius-Clapeyron desde $373.15\\ \\text{K}, 1\\ \\text{atm}$):**\n\n$$\\frac{1}{T_b} = \\frac{1}{373.15} - \\frac{8.314}{40702}\\ln\\frac{P}{1\\ \\text{atm}}$$\n\n- A $0.5\\ \\text{atm}$: $T_b = 354.4\\ \\text{K}$.\n- A $101\\ \\text{atm}$: $T_b = 575.6\\ \\text{K}$.',
            examPattern:
              'S-L $\\implies$ Clapeyron con $\\Delta P$ en Pascales ($1\\ \\text{atm} = 101325\\ \\text{Pa}$) y $\\Delta V$ en $\\text{m}^3\\text{mol}^{-1}$. L-V $\\implies$ Clausius-Clapeyron donde las unidades de $P_2/P_1$ se cancelan.',
          },
          {
            id: 'termo-t03-1-p01',
            title: 'Unit 3.1 · P1: Phase Rule in benzene–toluene–naphthalene solutions',
            statement:
              'Determine the number of components ($C$) and degrees of freedom ($F$) for each of the following systems:\na) A homogeneous liquid solution of benzene, toluene, and naphthalene.\nb) A liquid solution saturated with naphthalene in benzene and toluene, in equilibrium with solid naphthalene.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-1-p02',
            title: 'Unit 3.1 · P2: Phase Rule in C(s), O₂(g), CO(g) and CO₂(g) equilibrium',
            statement:
              'A system containing $\\text{C}(s)$, $\\text{O}_2(g)$, $\\text{CO}(g)$, and $\\text{CO}_2(g)$ is at equilibrium according to the following reactions:\n\n$$\\text{C}(s) + \\text{O}_2(g) \\rightleftharpoons \\text{CO}_2(g)$$\n\n$$\\text{CO}_2(g) + \\text{C}(s) \\rightleftharpoons 2\\,\\text{CO}(g)$$\n\nDetermine the number of components ($C$) and degrees of freedom ($F$) of the system.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-1-p04',
            title: 'Unit 3.1 · P4: Phase Rule for C(s) + O₂(g) ⇌ CO₂(g) at high vs room temperature',
            statement:
              'At high temperatures, the equilibrium $\\text{C}(s) + \\text{O}_2(g) \\rightleftharpoons \\text{CO}_2(g)$ can be established. At room temperature, assume that this reaction does not occur. Assume that where chemical equilibrium is established, solid carbon and the gas phase coexist at equilibrium. Determine the number of components ($C$) and degrees of freedom ($F$) for:\na) At high temperature, a system initially prepared with arbitrary amounts of $\\text{C}$ and $\\text{O}_2$.\nb) At high temperature, a system initially prepared with arbitrary amounts of $\\text{C}$, $\\text{O}_2$, and $\\text{CO}_2$.\nc) At room temperature, a system containing arbitrary amounts of $\\text{C}$, $\\text{O}_2$, and $\\text{CO}_2$.\nd) At room temperature, a system containing arbitrary amounts of $\\text{C}$ and $\\text{O}_2$.\ne) At room temperature, a system initially prepared with $x\\ \\text{mol}$ of $\\text{C}$ and $5x\\ \\text{mol}$ of $\\text{CO}_2$.\nf) At high temperature, a system initially prepared with equimolar amounts of $\\text{C}$ and $\\text{O}_2$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-1-p05b',
            title: 'Unit 3.1 · P5b: Phase Rule for CaSO₄(s) + CaO(s) thermal decomposition',
            statement:
              'Calcium sulfate undergoes thermal decomposition according to:\n\n$$2\\,\\text{CaSO}_4(s) \\rightleftharpoons 2\\,\\text{CaO}(s) + 2\\,\\text{SO}_2(g) + \\text{O}_2(g)$$\n\nAssume $\\text{CaSO}_4(s)$, $\\text{CaO}(s)$, and the gas phase coexist at equilibrium. Consider a system initially prepared by mixing arbitrary amounts of $\\text{CaSO}_4(s)$ and $\\text{CaO}(s)$, without initially introducing any $\\text{SO}_2$ or $\\text{O}_2$. Determine $C$ and $F$.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-2-p02',
            title: 'Unit 3.2 · P2: Vapor pressure of Freon-12 (CF₂Cl₂) aerosol container in the sun',
            statement:
              'Freon-12, $\\text{CF}_2\\text{Cl}_2$, has an enthalpy of vaporization $\\Delta H_{\\text{vap}} = 20.25\\ \\text{kJ mol}^{-1}$ at its normal boiling temperature, $T_b = -29.2\\ ^\\circ\\text{C}$. A closed container contains liquid Freon-12 in equilibrium with its vapor, with no other gases present. If the container is left in the sun until it reaches $40\\ ^\\circ\\text{C}$, estimate the vapor pressure of Freon-12 at this temperature and therefore the absolute internal pressure of the container (assuming constant $\\Delta H_{\\text{vap}}$, ideal gas vapor, and liquid still present at $40\\ ^\\circ\\text{C}$).',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-2-p04',
            title: 'Unit 3.2 · P4: Boiling pressure of chlorobenzene at 130.0 °C (Clapeyron vs Clausius–Clapeyron)',
            statement:
              'The enthalpy of vaporization of chlorobenzene at its normal boiling temperature, $132.0\\ ^\\circ\\text{C}$, is $\\Delta H_{\\text{vap}} = 34.55\\ \\text{kJ mol}^{-1}$ (assumed constant). Estimate the pressure at which chlorobenzene boils at $130.0\\ ^\\circ\\text{C}$:\na) By integrating the Clapeyron equation, assuming constant molar volume change $\\Delta_{\\text{vap}}V = 31.22\\ \\text{L mol}^{-1}$.\nb) Using the integrated Clausius–Clapeyron equation, assuming ideal vapor behavior.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-2-p05',
            title: 'Unit 3.2 · P5: Vaporization enthalpy, normal boiling point and ΔSvap of naphthalene',
            statement:
              'The equilibrium vapor pressure of liquid naphthalene, $\\text{C}_{10}\\text{H}_8(l)$, is $10\\ \\text{mmHg}$ at $85.8\\ ^\\circ\\text{C}$ and $40\\ \\text{mmHg}$ at $119.3\\ ^\\circ\\text{C}$. Assuming ideal vapor and constant $\\Delta H_{\\text{vap}}$, calculate:\na) The enthalpy of vaporization of naphthalene, $\\Delta H_{\\text{vap}}$.\nb) Its normal boiling temperature.\nc) The entropy of vaporization at the normal boiling temperature.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-2-p06',
            title: 'Unit 3.2 · P6: Liquid–vapor slope (dP/dT) at 180 K and Clausius–Clapeyron error',
            statement:
              'The enthalpy of vaporization of a liquid at its normal boiling temperature, $180\\ \\text{K}$, is $\\Delta H_{\\text{vap}} = 14.4\\ \\text{kJ mol}^{-1}$. At this temperature, the molar volumes of the liquid and vapor are $V_l = 115\\ \\text{cm}^3\\text{mol}^{-1}$ and $V_g = 14.5\\ \\text{dm}^3\\text{mol}^{-1}$. Calculate:\na) The slope $(dP/dT)$ at $180\\ \\text{K}$ using the exact Clapeyron equation.\nb) The same slope using the Clausius–Clapeyron equation (ideal gas approximation), and the percentage error relative to the Clapeyron value.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-2-p07',
            title: 'Unit 3.2 · P7: Benzene ΔVfus, solid density and maximum evaporation pressure at 20 °C',
            statement:
              'The normal melting temperature of benzene ($M = 78.12\\ \\text{g mol}^{-1}$) is $5.50\\ ^\\circ\\text{C}$ and increases to $5.78\\ ^\\circ\\text{C}$ when the pressure is $100\\ \\text{atm}$.\na) Given $\\Delta H_{\\text{fus}} = 9.96\\ \\text{kJ mol}^{-1}$ and $\\rho(l) = 0.879\\ \\text{kg L}^{-1}$ (assumed constant), determine $\\Delta V_{\\text{fus}}$ and the density of solid benzene $\\rho(s)$.\nb) The normal boiling temperature of benzene is $80.0\\ ^\\circ\\text{C}$ and $\\Delta H_{\\text{vap}} = 30.8\\ \\text{kJ mol}^{-1}$. Determine the maximum absolute pressure at which benzene can be evaporated without exceeding $20.0\\ ^\\circ\\text{C}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-extra-01',
            title: 'Extra Pure Substances · P1: Physical state of water at six (T, P) conditions',
            statement:
              'Given the phase diagram of pure water (triple point at $0.01\\ ^\\circ\\text{C}$ and $0.6\\ \\text{kPa}$; normal melting/boiling at $0\\ ^\\circ\\text{C}$ / $100\\ ^\\circ\\text{C}$ at $101\\ \\text{kPa}$; critical point at $374\\ ^\\circ\\text{C}$ and $22{,}089\\ \\text{kPa}$), determine the physical state of water at:\na) $-10\\ ^\\circ\\text{C}$ and $50\\ \\text{kPa}$\nb) $25\\ ^\\circ\\text{C}$ and $90\\ \\text{kPa}$\nc) $50\\ ^\\circ\\text{C}$ and $40\\ \\text{kPa}$\nd) $80\\ ^\\circ\\text{C}$ and $5\\ \\text{kPa}$\ne) $-10\\ ^\\circ\\text{C}$ and $0.3\\ \\text{kPa}$\nf) $50\\ ^\\circ\\text{C}$ and $0.3\\ \\text{kPa}$',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-extra-02',
            title: 'Extra Pure Substances · P2: CO₂ fire extinguisher on a cool day vs hot summer day',
            statement:
              'Taking a carbon dioxide fire extinguisher on a cool day we can hear liquid $\\text{CO}_2$ sloshing around inside the cylinder. However, the same cylinder appears to contain no liquid on a very hot summer day. Why?',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-extra-03',
            title: 'Extra Pure Substances · P3: Elemental carbon phase diagram (graphite, diamond, liquid, gas)',
            statement:
              'Elemental carbon has one gas phase, one liquid phase, and two solid phases (graphite and diamond). Graphite is stable at normal conditions, converts to diamond at $2500\\ \\text{K}$ and $10^{10}\\ \\text{Pa}$, has a graphite–liquid–gas triple point near $4000\\ \\text{K}$ and $10^7\\ \\text{Pa}$, and a graphite–diamond–liquid triple point near $4000\\ \\text{K}$ and $10^{10}\\ \\text{Pa}$.\na) Identify the gas, liquid, graphite, and diamond regions and both triple points on a $P$–$T$ phase diagram.\nb) In what phase does carbon exist at $5000\\ \\text{K}$ and $10^8\\ \\text{Pa}$?\nc) If the temperature of a sample of carbon increases from $3000\\ \\text{K}$ to $5000\\ \\text{K}$ at a constant pressure of $10^6\\ \\text{Pa}$, which phase transition occurs, if any?',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t03-extra-04',
            title: 'Extra Pure Substances · P4: Triple point and phase-change enthalpies of PbS',
            statement:
              'Use the vapor pressures for $\\text{PbS}$ given in the following table to estimate the temperature and pressure of the triple point and also the enthalpies of fusion, vaporization, and sublimation:\n\n| Phase | $T$ (°C) | $P$ (Torr) |\n|---|---|---|\n| Solid | 1048 | 40.0 |\n| Solid | 1108 | 100 |\n| Liquid | 1221 | 400 |\n| Liquid | 1281 | 760 |',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // 4. IDEAL AND NON-IDEAL DISSOLUTIONS (URV Unit 4)
      // =========================================================================
      {
        id: 't04-dissolutions',
        title: '4. Ideal and non-ideal Dissolutions',
        briefing: {
          whatIs:
            'Termodinámica de mezclas líquidas: leyes de Raoult y Henry, propiedades coligativas ($\\Delta T_c, \\Delta T_e, \\pi$) y desviaciones de la idealidad mediante coeficientes de actividad $\\gamma_i$.',
          meaning:
            'En una disolución diluida ideal el disolvente mayoritario obedece Raoult ($p_1 = x_1 p_1^*$) y el soluto minoritario obedece Henry ($p_2 = k_2 x_2$), reduciendo $\\mu_1$ y originando las 4 propiedades coligativas.',
          usedFor:
            'Determinar masas molares de solutos o polímeros, constantes de equilibrio de asociación/disociación por crioscopía y actividades reales $\\gamma_i = y_i P / (p_i^* x_i)$.',
          examples: [
            'Raoult (disolvente 1) + Henry (soluto 2): $p_1 = x_1 p_1^*, \\quad p_2 = k_2 x_2$',
            'Crioscopía y presión osmótica: $\\Delta T_c = K_c\\,m_{\\text{total partículas}}, \\quad \\pi = cRT$',
          ],
        },
        bookChapters: [
          {
            id: 't04-cap-01',
            title: 'Disolución ideal vs diluida ideal (Raoult y Henry) y actividades',
            status: 'pending',
            notes:
              '- **Disolución ideal ($\\gamma_i = 1$ en todo el rango):** $\\mu_i = \\mu_i^*(l) + RT\\ln x_i \\implies p_i = x_i p_i^*$, $\\Delta H_{\\text{mix}} = 0$, $\\Delta V_{\\text{mix}} = 0$.\n- **Disolución diluida ideal ($x_1 \\to 1, x_2 \\to 0$):** disolvente cumple Raoult ($p_1 = x_1 p_1^*$) y soluto cumple Henry ($p_2 = k_2 x_2$).\n- **Disolución real:** $a_i = \\gamma_i x_i$, con $\\gamma_i = \\dfrac{y_i P}{p_i^* x_i}$ (convenio simétrico I).',
          },
          {
            id: 't04-cap-02',
            title: 'Propiedades coligativas (soluto no volátil)',
            status: 'pending',
            notes:
              '1. **Descenso presión de vapor:** $\\Delta P = P_1^* - P = x_2 P_1^*$.\n2. **Descenso crioscópico:** $\\Delta T_c = T_f^* - T_f = K_c m_2$, con $K_c = \\dfrac{R (T_f^*)^2 M_1}{1000\\,\\Delta H_{\\text{fus},1}^0}$ ($M_1$ en $\\text{g mol}^{-1}$).\n3. **Aumento ebulloscópico:** $\\Delta T_b = T_b - T_b^* = K_b m_2$.\n4. **Presión osmótica:** $\\pi = c_2 RT$ (ideal para polímeros y proteínas porque da señales medibles a concentraciones muy bajas).',
          },
        ],
        exercises: [
          {
            id: 'termo-t04-p01',
            title: 'Disolución diluida ideal de Br₂ en CCl₄ (Raoult + Henry)',
            statement:
              'A dilute solution of $\\text{Br}_2$ in $\\text{CCl}_4$ obeys the ideal dilute-solution model at $25\\ ^\\circ\\text{C}$: $P^*(\\text{CCl}_4) = 33.85\\ \\text{torr}$ and Henry\'s constant $k_H(\\text{Br}_2) = 122.36\\ \\text{torr}$. For $x(\\text{Br}_2) = 0.050$, calculate $p(\\text{CCl}_4)$, $p(\\text{Br}_2)$, total pressure $P$, and vapor mole fraction $y(\\text{Br}_2)$.',
            timeLimitMinutes: 7,
            isKeyExercise: false,
            hint: 'Aplica Raoult al disolvente ($x_{\\text{CCl}_4} = 0.950$) y Henry al soluto ($x_{\\text{Br}_2} = 0.050$). Luego usa Dalton $y_i = p_i / P$.',
            solution:
              '$$p(\\text{CCl}_4) = 0.950 \\times 33.85 = 32.16\\ \\text{torr}$$\n\n$$p(\\text{Br}_2) = 0.050 \\times 122.36 = 6.12\\ \\text{torr}$$\n\n$$P = 32.16 + 6.12 = 38.28\\ \\text{torr}, \\qquad y(\\text{Br}_2) = \\frac{6.12}{38.28} = 0.160$$',
            examPattern:
              'Modelo diluido ideal: NUNCA uses $P^*(\\text{soluto})$; el soluto usa $k_H x_2$ y el disolvente $P_1^* (1 - x_2)$.',
          },
          {
            id: 'termo-t04-p02',
            title: 'Dimerización del ácido acético en benceno mediante crioscopía',
            statement:
              'Acetic acid partially dimerizes in benzene: $2\\,\\text{CH}_3\\text{COOH} \\rightleftharpoons (\\text{CH}_3\\text{COOH})_2$. A solution of $1.56\\ \\text{g}$ acetic acid ($M = 60.06\\ \\text{g mol}^{-1}$) in $100\\ \\text{g}$ benzene freezes at $4.4\\ ^\\circ\\text{C}$. Pure benzene ($M_1 = 78.12\\ \\text{g mol}^{-1}$) freezes at $5.4\\ ^\\circ\\text{C}$ with $\\Delta H_{\\text{fus}} = 10.04\\ \\text{kJ mol}^{-1}$.\n\na) Calculate $K_c$ of benzene.\nb) Find the equilibrium molalities of monomer and dimer.\nc) Compute $K_m = m_{\\text{dimer}} / m_{\\text{monomer}}^2$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'La crioscopía mide la molalidad **total de partículas** en equilibrio: $m_{\\text{tot}} = \\Delta T_c / K_c = (m_0 - 2x) + x = m_0 - x$, donde $m_0$ es la molalidad nominal inicial de acético.',
            solution:
              '**a) Constante crioscópica del benceno** ($T_f^* = 278.55\\ \\text{K}$):\n\n$$K_c = \\frac{(8.314)(278.55)^2(78.12)}{1000 \\times 10040} = 5.019\\ \\text{K kg mol}^{-1}$$\n\n**b) Molalidades en equilibrio**\nMolalidad nominal inicial: $m_0 = \\frac{1.56 / 60.06}{0.100\\ \\text{kg}} = 0.2597\\ \\text{mol kg}^{-1}$.\nCon $\\Delta T_c = 5.4 - 4.4 = 1.0\\ \\text{K}$:\n\n$$m_{\\text{tot}} = \\frac{1.0}{5.019} = 0.1992\\ \\text{mol kg}^{-1}$$\n\nSi se forman $x$ mol/kg de dímero, quedan $(m_0 - 2x)$ de monómero, luego $m_{\\text{tot}} = m_0 - x$:\n\n$$x = m_{\\text{dímero}} = 0.2597 - 0.1992 = 0.0605 \\approx 0.061\\ \\text{mol kg}^{-1}$$\n\n$$m_{\\text{monómero}} = 0.2597 - 2(0.0605) = 0.139\\ \\text{mol kg}^{-1}$$\n\n**c) Constante de dimerización:**\n\n$$K_m = \\frac{0.0605}{(0.1387)^2} = 3.14\\ \\text{kg mol}^{-1}$$',
            examPattern:
              'En asociación $2A \\rightleftharpoons A_2$, la molalidad efectiva coligativa es $m_{\\text{ef}} = m_0 - x$. Saca $m_{\\text{ef}} = \\Delta T_c / K_c$ y obtienes directo $x = m_0 - m_{\\text{ef}}$.',
          },
          {
            id: 'termo-t04-p03',
            title: 'Masa molar de un polímero por presión osmótica (poliisobutileno)',
            statement:
              'At $25\\ ^\\circ\\text{C}$, a solution containing $0.20\\ \\text{g}$ of polyisobutylene per $100\\ \\text{mL}$ of benzene solution exhibits an osmotic capillary height difference $\\Delta h = 2.4\\ \\text{mm}$. Using $\\pi = \\rho g \\Delta h$ with solution density $\\rho = 0.88\\ \\text{g cm}^{-3}$, calculate the molar mass $M$ of the polymer.',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: ' Trabaja 100% en el Sistema Internacional ($\\rho = 880\\ \\text{kg m}^{-3}$, $\\Delta h = 2.4\\times 10^{-3}\\ \\text{m}$, $R = 8.314\\ \\text{J mol}^{-1}\\text{K}^{-1}$, concentración másica $c_m = 2.0\\ \\text{kg m}^{-3}$) para evitar errores de factores $10^3$.',
            solution:
              '**1. Presión osmótica en Pascales:**\n\n$$\\pi = \\rho g \\Delta h = (880\\ \\text{kg m}^{-3})(9.81\\ \\text{m s}^{-2})(2.4\\times 10^{-3}\\ \\text{m}) = 20.72\\ \\text{Pa}$$\n\n**2. Concentración molar y masa molar** ($0.20\\ \\text{g} / 0.100\\ \\text{L} = 2.0\\ \\text{g L}^{-1} = 2000\\ \\text{g m}^{-3}$):\n\n$$\\pi = c RT = \\frac{c_{\\text{g/m}^3}}{M} RT \\implies M = \\frac{(2000)(8.314)(298.15)}{20.72} = 2.39\\times 10^5\\ \\text{g mol}^{-1} \\approx 2.4\\times 10^5\\ \\text{g mol}^{-1}$$',
            examPattern:
              'En $\\pi = \\rho g h$ pasa todo a SI ($\\text{Pa}$, $\\text{m}^3$, $R=8.314$): $c$ sale en $\\text{mol m}^{-3}$; divide entre $1000$ si prefieres $\\text{mol L}^{-1}$.',
          },
          {
            id: 'termo-t04-p04',
            title: 'Unit 4 · P2: Molar mass of non-volatile solute from vapor pressure lowering of water',
            statement:
              'At $25\\ ^\\circ\\text{C}$, the vapour pressure of pure water is $23.756\\ \\text{mmHg}$. An ideal dilute solution containing $1.53\\ \\text{g}$ of a non-volatile non-electrolyte solute in $100\\ \\text{g}$ of water has a vapour pressure of $23.505\\ \\text{mmHg}$. Assuming that the solute does not associate in solution, calculate its molar mass.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t04-p05',
            title: 'Unit 4 · P3: Molar mass of a hydrocarbon in acetone by ebullioscopy',
            statement:
              'A solution contains $3.75\\ \\text{g}$ of a non-volatile hydrocarbon dissolved in $95\\ \\text{g}$ of acetone. At $1\\ \\text{atm}$, pure acetone boils at $55.95\\ ^\\circ\\text{C}$, while the solution boils at $56.50\\ ^\\circ\\text{C}$. Assuming an ideal dilute solution and no dissociation or association, calculate the molar mass of the hydrocarbon. The molal boiling-point constant of acetone is $K_b = 1.71\\ \\text{K kg mol}^{-1}$.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t04-p06',
            title: 'Unit 4 · P4: Cryoscopic constant, unknown molar mass and solvent ΔHfus from urea calibration',
            statement:
              'Dissolving $1\\ \\text{g}$ of urea, $\\text{CO(NH}_2)_2$ ($M = 60.06\\ \\text{g mol}^{-1}$), in $200\\ \\text{g}$ of a solvent lowers its freezing point by $0.25\\ ^\\circ\\text{C}$. Dissolving $1.5\\ \\text{g}$ of an organic compound in $125\\ \\text{g}$ of the same solvent lowers the freezing point by $0.20\\ ^\\circ\\text{C}$ under the same pressure (ideal dilute solutions, pure frozen solvent).\n(a) Calculate the cryoscopic constant $K_c$ of the solvent and the molar mass of the organic compound.\n(b) If the freezing point of the pure solvent is $12\\ ^\\circ\\text{C}$ and its molar mass is $200\\ \\text{g mol}^{-1}$, calculate its molar enthalpy of fusion $\\Delta H_{\\text{fus}}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t04-extra-01',
            title: 'Extra Solutions · P1: Dissolved molalities of N₂ and O₂ in water open to air (Henry\'s law)',
            statement:
              'The mole fractions of nitrogen and oxygen in air at room temperature and sea level ($1\\ \\text{atm} = 760\\ \\text{mmHg}$) are approximately $0.782$ and $0.209$, respectively. What are the molalities of these gases in a vessel of water left open to the atmosphere at $25\\ ^\\circ\\text{C}$? Henry\'s law constants in water at $25\\ ^\\circ\\text{C}$ are $6.51\\times 10^7\\ \\text{mmHg}$ for $\\text{N}_2$ and $3.30\\times 10^7\\ \\text{mmHg}$ for $\\text{O}_2$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t04-extra-02',
            title: 'Extra Solutions · P2: Boiling point of a 0.2 molal aqueous solution',
            statement:
              'The boiling temperature of water is $100\\ ^\\circ\\text{C}$ at $1\\ \\text{atm}$ with a latent heat of vaporization $\\Delta H_v = 9.72\\ \\text{kcal mol}^{-1}$. What is the boiling point of a $0.2\\ \\text{molal}$ aqueous solution of a non-volatile non-ionic solute?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t04-extra-03',
            title: 'Extra Solutions · P3: Ethane solubility in water at 20 atm (Henry\'s law)',
            statement:
              'A gas containing $1.00\\ \\text{mol}\\%$ ethane is in contact with water at $20.0\\ ^\\circ\\text{C}$ and $20.0\\ \\text{atm}$. Estimate the mole fraction of dissolved ethane given Henry\'s law constant for ethane in water at $20\\ ^\\circ\\text{C}$ as $2.63\\times 10^4\\ \\text{atm}$ per mole fraction.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t04-extra-04',
            title: 'Extra Solutions · P4: Ethylene glycol radiator antifreeze and summer boiling protection',
            statement:
              'A common antifreeze for car radiators is ethylene glycol, $\\text{HOCH}_2\\text{CH}_2\\text{OH}$ ($M = 62.06\\ \\text{g mol}^{-1}$). How many liters of this substance would you add to $6.5\\ \\text{L}$ of water in the radiator if the coldest day in winter is $-20\\ ^\\circ\\text{C}$? Would you keep this substance in the radiator in the summer to help prevent the water from boiling?\n\n**Data:** $\\rho(\\text{ethylene glycol}) = 1.11\\ \\text{g cm}^{-3}$, $T_b(\\text{ethylene glycol}) = 470\\ \\text{K}$, $K_f(\\text{H}_2\\text{O}) = 1.86\\ \\text{K kg mol}^{-1}$, $K_b(\\text{H}_2\\text{O}) = 0.51\\ \\text{K kg mol}^{-1}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // 5. PHASE EQUILIBRIUM IN BINARY SYSTEMS (URV Unit 5)
      // =========================================================================
      {
        id: 't05-binary-phase-eq',
        title: '5. Phase equilibrium in binary systems',
        briefing: {
          whatIs:
            'Diagramas presión-composición y temperatura-composición (L-V y S-L) en mezclas de dos componentes, regla de la palanca, destilación fraccionada y azeótropos.',
          meaning:
            'Dentro de una región bifásica una recta horizontal isoterma (recta de reparto) conecta las composiciones de equilibrio de ambas fases y sus cantidades relativas son inversamente proporcionales a los segmentos.',
          usedFor:
            'Calcular $P$, $x_1$ e $y_1$ en mezclas binarias ideales, cuantificar moles de líquido y vapor con la regla de la palanca y predecir qué sale por cabeza y cola en destilación.',
          examples: [
            'L-V binario ideal: $P = P_2^* + (P_1^* - P_2^*)x_1$ y $y_1 = \\frac{x_1 P_1^*}{P}$',
            'Regla de la palanca (composición global $z_1$): $n_L (z_1 - x_1) = n_V (y_1 - z_1)$',
          ],
        },
        bookChapters: [
          {
            id: 't05-cap-01',
            title: 'Equilibrio Líquido–Vapor ideal, destilación y azeótropos',
            status: 'pending',
            notes:
              '- **Curva de burbuja (líquido):** $P(x_1) = P_2^* + (P_1^* - P_2^*)x_1$ (recta).\n- **Curva de rocío (vapor):** $P(y_1) = \\dfrac{P_1^* P_2^*}{P_1^* + (P_2^* - P_1^*)y_1}$ (hipérbola por debajo de la recta).\n- **Azeótropo:** extremo de $T_{\\text{eb}}$ (mínimo si desviación positiva a Raoult, ej. etanol–agua al $89\\%$ molar; máximo si desviación negativa, ej. acetona–cloroformo) donde **$x_1 = y_1$**. La destilación fraccionada **no puede cruzar** la composición azeotrópica.',
          },
          {
            id: 't05-cap-02',
            title: 'Diagramas Sólido–Líquido (isomorfos y eutécticos)',
            status: 'pending',
            notes:
              '- **Solubilidad sólida total (ej. Cu–Ni):** huso único L / (L+S) / S.\n- **Inmiscibilidad sólida con eutéctico (ej. NaCl–H₂O, Cs–K):** en la temperatura eutéctica coexisten 3 fases ($L + S_A + S_B$), dando a $P$ fija $L_{\\text{cond}} = C + 1 - F = 2 + 1 - 3 = 0$ (punto invariante isóbaro).',
          },
        ],
        exercises: [
          {
            id: 'termo-t05-p01',
            title: 'Mezcla ideal benceno–tolueno y enriquecimiento en una etapa de destilación',
            statement:
              'An equimolar liquid mixture of benzene (1) and toluene (2) is in equilibrium with its vapor at $30.0\\ ^\\circ\\text{C}$, where $P_1^* = 119.0\\ \\text{mmHg}$ and $P_2^* = 36.7\\ \\text{mmHg}$.\n\na) Calculate the total equilibrium pressure $P$ and the vapor composition $y_1$.\nb) If a tiny sample of that first vapor is condensed completely and re-vaporized partially at $30.0\\ ^\\circ\\text{C}$, what is the new vapor mole fraction of benzene?',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: 'Usa $P = P_2^* + (P_1^* - P_2^*)x_1$ del formulario y luego $y_1 = x_1 P_1^* / P$. En b), la composición del nuevo líquido condensado es $x_1\' = y_1$.',
            solution:
              '**a) Primer equilibrio ($x_1 = 0.500$):**\n\n$$P = 36.7 + (119.0 - 36.7)(0.500) = 77.85\\ \\text{mmHg}$$\n\n$$y_1 = \\frac{x_1 P_1^*}{P} = \\frac{0.500 \\times 119.0}{77.85} = 0.764$$\n\n**b) Condensación total ($x_1\' = 0.764$) y nueva vaporización incipiente:**\n\n$$P\' = 36.7 + (119.0 - 36.7)(0.764) = 99.58\\ \\text{mmHg}$$\n\n$$y_1\' = \\frac{0.764 \\times 119.0}{99.58} = 0.913$$',
            examPattern:
              'Cada plato teórico de destilación hace exactamente $x^{(k+1)} = y^{(k)}$. El vapor siempre se enriquece en el componente de mayor $P_i^*$ (menor $T_b^*$).',
          },
          {
            id: 'termo-t05-p02',
            title: 'Regla de la palanca y límite azeotrópico en etanol–agua',
            statement:
              'At $1\\ \\text{atm}$, ethanol–water forms a minimum-boiling azeotrope at $x_{\\text{EtOH}} = 0.89$ ($T = 351.3\\ \\text{K}$, while pure EtOH boils at $351.6\\ \\text{K}$ and water at $373.15\\ \\text{K}$). At $T = 360\\ \\text{K}$, the tie-line connects liquid of $x_{\\text{EtOH}} = 0.09$ with vapor of $y_{\\text{EtOH}} = 0.44$.\n\na) If $10.0\\ \\text{mol}$ of mixture with overall composition $z_{\\text{EtOH}} = 0.20$ is heated in a closed vessel to $360\\ \\text{K}$, calculate the moles of liquid ($n_L$) and vapor ($n_V$).\nb) What distillate and residue are obtained by fractional distillation starting from $z_{\\text{EtOH}} = 0.10$ versus starting from $z_{\\text{EtOH}} = 0.99$?',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'Plantea $n_L + n_V = 10.0$ y la regla de la palanca $n_V / n_L = (z - x) / (y - z)$. En b), recuerda que por cabeza sale siempre lo que hierve a MENOR temperatura en esa rama del diagrama.',
            solution:
              '**a) Regla de la palanca a $360\\ \\text{K}$** ($x = 0.09, z = 0.20, y = 0.44$):\n\n$$\\frac{n_V}{n_L + n_V} = \\frac{z - x}{y - x} = \\frac{0.20 - 0.09}{0.44 - 0.09} = \\frac{0.11}{0.35} = 0.3143$$\n\n$$n_V = 3.14\\ \\text{mol de vapor}, \\qquad n_L = 10.0 - 3.14 = 6.86\\ \\text{mol de líquido}$$\n\n**b) Destilación fraccionada en presencia de azeótropo de mínimo ($351.3\\ \\text{K}$):**\n- **Desde $z = 0.10$ (izquierda del azeótropo):** por cabeza destila el **azeótropo ($x = 0.89$ a $351.3\\ \\text{K}$)** y en el matraz queda **agua pura ($x = 0$)**.\n- **Desde $z = 0.99$ (derecha del azeótropo):** por cabeza sigue saliendo el **azeótropo ($x = 0.89$, punto más volátil del diagrama)** y en el matraz queda **etanol puro ($x = 1.00$)**.',
            examPattern:
              'Azeótropo de $T_{\\text{mín}}$: salga de donde salga la mezcla, el destilado de cabeza en columna fraccionada es SIEMPRE el azeótropo, y el componente puro queda en el residuo.',
          },
          {
            id: 'termo-t05-extra-01',
            title: 'Extra Examples · P2: Simple distillation of ethanol–water from x(EtOH) = 0.10',
            statement:
              'In the ethanol–water vapor–liquid equilibrium diagram at $101.325\\ \\text{kPa}$ (minimum-boiling azeotrope at $x_{\\text{EtOH}} = 0.89$, $T = 351.3\\ \\text{K}$; at $x_{\\text{EtOH}} = 0.10$, bubble point $\\approx 360\\ \\text{K}$ with equilibrium vapor $y_{\\text{EtOH}} \\approx 0.44$): if we perform a simple distillation of a mixture of composition $x_{\\text{EtOH}} = 0.10$, what would be obtained at the beginning of the distillation, and what happens to the boiling temperature and compositions afterwards?',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t05-extra-02',
            title: 'Extra Examples · P5 & P6: Simple and fractional distillation of acetone–chloroform (max-boiling azeotrope)',
            statement:
              'Acetone and chloroform form a maximum-boiling azeotrope at $x_{\\text{acetone}} \\approx 0.38$ and $T \\approx 337.4\\ \\text{K}$ (pure chloroform boils at $\\approx 334.3\\ \\text{K}$ and pure acetone at $\\approx 329.3\\ \\text{K}$).\na) If we perform a **simple distillation** of a mixture with $x_{\\text{acetone}} = 0.20$, what is obtained at the beginning of the distillation and what happens afterwards? Answer the same for $x_{\\text{acetone}} = 0.60$.\nb) What distillate and residue are obtained in a **fractional distillation** starting from $x_{\\text{acetone}} = 0.20$ versus starting from $x_{\\text{acetone}} = 0.60$?',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t05-extra-03',
            title: 'Extra Binary Systems · P1: Cu–Ni solid–liquid isomorphous phase diagram',
            statement:
              'For the binary system $\\text{Cu}$–$\\text{Ni}$, the following measurements are given:\n\n| $T$ (°C) | Melt composition (at.% Ni) | Composition of solid first formed on cooling (at.% Ni) |\n|---|---|---|\n| 1100 | 3 | 10 |\n| 1180 | 20 | 40 |\n| 1260 | 40 | 60 |\n| 1340 | 60 | 80 |\n| 1410 | 80 | 90 |\n\n(a) Construct/describe the $T$ vs composition phase diagram.\n(b) At $(1120\\ ^\\circ\\text{C}, 15\\%\\ \\text{Ni})$, $(1200\\ ^\\circ\\text{C}, 55\\%\\ \\text{Ni})$, and $(1300\\ ^\\circ\\text{C}, 60\\%\\ \\text{Ni})$, what phases are present and what are their respective compositions?',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t05-extra-04',
            title: 'Extra Binary Systems · P2: Schematic binary phase diagrams for 4 miscibility cases',
            statement:
              'Describe and sketch schematic temperature–composition phase diagrams for binary systems exhibiting:\n(a) complete liquid and solid solubility,\n(b) complete liquid solubility but zero solid solubility,\n(c) partial liquid solubility with a lower consolute temperature, and\n(d) complete liquid solubility and limited solid solubility.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t05-extra-05',
            title: 'Extra Binary Systems · P3: Cs–K solid–liquid phase diagram analysis',
            statement:
              'In the $\\text{Cs}$–$\\text{K}$ phase diagram ($T_m(\\text{K}) = 63.2\\ ^\\circ\\text{C}$, $T_m(\\text{Cs}) = 28.5\\ ^\\circ\\text{C}$, minimum liquidus/solidus point at $50\\ \\text{at.}\\%\\ \\text{Cs}$ and $-37.5\\ ^\\circ\\text{C}$; at $10\\ ^\\circ\\text{C}$ the solidus is at $\\approx 13\\ \\text{at.}\\%\\ \\text{Cs}$ and the liquidus at $\\approx 25\\ \\text{at.}\\%\\ \\text{Cs}$):\n(a) For a sample of overall composition $20\\ \\text{at.}\\%\\ \\text{Cs}$ held at $10\\ ^\\circ\\text{C}$, determine (i) the composition of the solid phase, (ii) the composition of the liquid phase, and (iii) the relative amounts of solid and liquid phases at equilibrium.\n(b) For a sample of $50\\ \\text{at.}\\%\\ \\text{Cs}$ and $50\\ \\text{at.}\\%\\ \\text{K}$ held at $-37.5\\ ^\\circ\\text{C}$, what phases are present at equilibrium and what is their composition?',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t05-extra-06',
            title: 'Extra Binary Systems · P4: NaCl–H₂O binary phase diagram (ice, peritectic hydrate & eutectic)',
            statement:
              'On the binary phase diagram of $\\text{NaCl}$–$\\text{H}_2\\text{O}$ at $1\\ \\text{atm}$ (eutectic $E$ at $23.3\\ \\text{wt}\\%\\ \\text{NaCl}$ and $-21.1\\ ^\\circ\\text{C}$; peritectic decomposition of $\\text{NaCl}\\cdot 2\\text{H}_2\\text{O}$ ($61.9\\ \\text{wt}\\%\\ \\text{NaCl}$) at $0.1\\ ^\\circ\\text{C}$ where saturated liquid has $26.3\\ \\text{wt}\\%\\ \\text{NaCl}$; ice liquidus crosses $-10\\ ^\\circ\\text{C}$ near $14\\ \\text{wt}\\%\\ \\text{NaCl}$):\n(a) At (1) $10\\%\\ \\text{NaCl}, 0\\ ^\\circ\\text{C}$, (2) $10\\%\\ \\text{NaCl}, -10\\ ^\\circ\\text{C}$, and (3) $10\\%\\ \\text{NaCl}, -25\\ ^\\circ\\text{C}$, identify the stable phases, give their compositions, and compute their relative proportions.\n(b) For a solution of $23.3\\%\\ \\text{NaCl}$ in $\\text{H}_2\\text{O}$ at $-21.1\\ ^\\circ\\text{C}$, identify the stable phases present and give the composition of each phase.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // 6. CHEMICAL EQUILIBRIUM (URV Unit 6)
      // =========================================================================
      {
        id: 't06-chemical-equilibrium',
        title: '6. Chemical equilibrium',
        briefing: {
          whatIs:
            'Criterio termodinámico $\\Delta_r G = (\\partial G/\\partial \\xi)_{T,P} = 0$, constante termodinámica $K_a = \\exp(-\\Delta_r G^0 / RT)$ y respuesta del equilibrio frente a $T$, $P$ y adición de reactivos.',
          meaning:
            '$\\Delta_r G^0$ fija la constante $K_a$ (que solo depende de $T$), mientras que $\\Delta_r G = \\Delta_r G^0 + RT\\ln Q$ decide en qué sentido avanza $\\xi$ hasta anularse.',
          usedFor:
            'Calcular grados de avance $\\xi_{\\text{eq}}$, presiones parciales, variación de $K_a$ con la temperatura (van \'t Hoff con o sin $\\Delta C_p$) y equilibrios heterogéneos sólido-gas.',
          examples: [
            'Gases ideales ($p^0 = 1\\ \\text{bar} \\approx 1\\ \\text{atm}$): $K_p = \\prod_i \\left(\\frac{y_i P}{p^0}\\right)^{\\nu_i}$',
            'Ecuación de van \'t Hoff ($\\Delta H^0$ cte): $\\ln\\frac{K_2}{K_1} = -\\frac{\\Delta_r H^0}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$',
          ],
        },
        bookChapters: [
          {
            id: 't06-cap-01',
            title: 'Avance de reacción, constante Ka y equilibrios heterogéneos',
            status: 'pending',
            notes:
              '- En sólidos y líquidos puros a presiones moderadas $a_i \\approx 1$ (no entran en el cociente de presiones de $K_p$, siempre que la fase sólida exista en equilibrio).\n- Relación con el grado de avance $\\xi$: $n_i = n_{i,0} + \\nu_i \\xi$ y $y_i = n_i / n_{\\text{gas,tot}}$.',
          },
          {
            id: 't06-cap-02',
            title: 'Desplazamiento del equilibrio (van \'t Hoff y estabilidad G\'\' > 0)',
            status: 'pending',
            notes:
              'Como en un mínimo estable $G\'\' = (\\partial^2 G / \\partial \\xi^2)_{T,P} > 0$, las dos fórmulas del formulario oficial dan cuantitativamente el principio de Le Châtelier:\n\n$$\\left(\\frac{d\\xi_{\\text{eq}}}{dT}\\right)_P = \\frac{\\Delta H_r}{T G\'\'} \\quad (\\Delta H_r > 0 \\implies \\xi \\text{ sube con } T)$$\n\n$$\\left(\\frac{d\\xi_{\\text{eq}}}{dP}\\right)_T = -\\frac{\\Delta V_r}{G\'\'} \\quad (\\Delta n_g > 0 \\implies \\xi \\text{ baja con } P)$$',
          },
        ],
        exercises: [
          {
            id: 'termo-t06-p01',
            title: 'Disociación de PCl₅ a T,P constantes y adición de Cl₂',
            statement:
              'The decomposition $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$ has $K_p = 1.78$ at $250\\ ^\\circ\\text{C}$. Initially we have $0.200\\ \\text{mol}$ of $\\text{PCl}_5(g)$:\n\na) Compute the moles of $\\text{PCl}_5$ at equilibrium at $250\\ ^\\circ\\text{C}$ and total pressure $P = 2.00\\ \\text{atm}$.\nb) Compute the new degree of advancement $\\xi\'$ after adding $0.100\\ \\text{mol}$ of $\\text{Cl}_2(g)$ while maintaining $T = 250\\ ^\\circ\\text{C}$ and $P = 2.00\\ \\text{atm}$ constant.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'Plantea en función del avance $\\xi$: $n_{\\text{PCl}_5} = 0.20 - \\xi$, $n_{\\text{PCl}_3} = \\xi$, $n_{\\text{Cl}_2} = \\xi$ (en b, $0.10 + \\xi\'$) y $n_{\\text{tot}} = 0.20 + \\xi$ (en b, $0.30 + \\xi\'$).',
            solution:
              '**a) Equilibrio inicial a $P = 2.00\\ \\text{atm}$:**\n$n_{\\text{tot}} = 0.20 + \\xi$. Expresión de $K_p$:\n\n$$K_p = \\frac{\\left(\\frac{\\xi}{0.20+\\xi}\\right)\\left(\\frac{\\xi}{0.20+\\xi}\\right)}{(0.20-\\xi)/(0.20+\\xi)} P = \\frac{\\xi^2}{(0.20 - \\xi)(0.20 + \\xi)}(2.00) = 1.78$$\n\n$$\\frac{\\xi^2}{0.040 - \\xi^2} = 0.890 \\implies 1.890\\,\\xi^2 = 0.0356 \\implies \\xi = 0.1372\\ \\text{mol}$$\n\nMoles restantes de $\\text{PCl}_5 = 0.200 - 0.1372 = 0.0628\\ \\text{mol}$.\n\n**b) Tras añadir $0.100\\ \\text{mol}$ de $\\text{Cl}_2$ a $P = 2.00\\ \\text{atm}$:**\nPartiendo desde los reactivos equivalentes ($0.20\\ \\text{mol } \\text{PCl}_5 + 0.10\\ \\text{mol } \\text{Cl}_2$), $n_{\\text{tot}} = 0.30 + \\xi\'$:\n\n$$1.78 = \\frac{\\xi\'(0.10 + \\xi\')}{(0.20 - \\xi\')(0.30 + \\xi\')}(2.00) \\implies 1.89\\,\\xi\'^2 + 0.189\\,\\xi\' - 0.0534 = 0$$\n\nResolviendo la cuadrática ($\\xi\' > 0$): $\\xi\' = 0.125\\ \\text{mol}$ (retrocede respecto a $0.137\\ \\text{mol}$ por efecto ion/gas común).',
            examPattern:
              'En equilibrios gaseosos a $P$ constante escribe SIEMPRE $K_p = \\left(\\prod n_i^{\\nu_i} / n_{\\text{tot}}^{\\Delta \\nu}\\right) P^{\\Delta \\nu}$. No olvides actualizar $n_{\\text{tot}}$ al añadir un gas.',
          },
          {
            id: 'termo-t06-p02',
            title: 'Descomposición heterogénea de CdCO₃(s) en recipiente cerrado',
            statement:
              'Cadmium carbonate decomposes via $\\text{CdCO}_3(s) \\rightleftharpoons \\text{CdO}(s) + \\text{CO}_2(g)$. Formation data at $298.15\\ \\text{K}$:\n\n| Compound | $\\Delta_f H^\\circ$ (kJ mol⁻¹) | $\\Delta_f G^\\circ$ (kJ mol⁻¹) |\n|---|---|---|\n| $\\text{CdCO}_3(s)$ | −750.6 | −669.4 |\n| $\\text{CdO}(s)$ | −258.2 | −228.4 |\n| $\\text{CO}_2(g)$ | −393.5 | −394.4 |\n\na) Find $K_a$ at $600\\ \\text{K}$ assuming constant $\\Delta_r H^\\circ$.\nb) If $2.00\\ \\text{mol}$ of $\\text{CdCO}_3(s)$ are placed in an evacuated $20.0\\ \\text{L}$ vessel at $600\\ \\text{K}$ (molar volumes of both solids $= 0.070\\ \\text{L mol}^{-1}$), compute the equilibrium advancement $\\xi$ and dissociation degree $\\alpha$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'En este equilibrio heterogéneo $K_a \\approx P_{\\text{CO}_2} / P^\\circ$. Una vez hallada $P_{\\text{CO}_2}(600\\ \\text{K})$, calcula cuántos moles de $\\text{CO}_2$ caben en el volumen libre de gas ($20.0 - 2 \\times 0.070\\ \\text{L}$) y comprueba que $\\xi < 2.00\\ \\text{mol}$.',
            solution:
              '**a) Constante de equilibrio a $600\\ \\text{K}$:**\n\n$$\\Delta_r H^\\circ = -258.2 - 393.5 - (-750.6) = +98.9\\ \\text{kJ mol}^{-1}$$\n\n$$\\Delta_r G^\\circ(298.15) = -228.4 - 394.4 - (-669.4) = +46.6\\ \\text{kJ mol}^{-1} \\implies \\ln K(298.15) = \\frac{-46600}{8.314(298.15)} = -18.80$$\n\nPor van \'t Hoff:\n\n$$\\ln K(600) = -18.80 - \\frac{98900}{8.314}\\left(\\frac{1}{600} - \\frac{1}{298.15}\\right) = -18.80 + 20.08 = +1.281 \\implies K_a(600) = 3.60$$\n\n**b) Avance en el reactor de $20.0\\ \\text{L}$:**\nComo ambos sólidos tienen $V_m = 0.070\\ \\text{L mol}^{-1}$, los $2.00\\ \\text{mol}$ sólidos ocupan siempre $0.14\\ \\text{L}$, dejando $V_{\\text{gas}} = 20.0 - 0.14 = 19.86\\ \\text{L}$. Con $P_{\\text{CO}_2} = 3.60\\ \\text{atm}$:\n\n$$\\xi = n_{\\text{CO}_2} = \\frac{P V_{\\text{gas}}}{RT} = \\frac{(3.60)(19.86)}{(0.08206)(600)} = 1.45\\ \\text{mol} < 2.00\\ \\text{mol}$$\n\nQueda $\\text{CdCO}_3(s)$ sin descomponer ($0.55\\ \\text{mol}$), luego sí se alcanza el equilibrio con $\\alpha = \\frac{1.45}{2.00} = 0.726$ ($72.6\\%$).',
            examPattern:
              'En $A(s) \\rightleftharpoons B(s) + C(g)$ dentro de un matraz rígido: calcula $n_C = P_{\\text{eq}} V_g / RT$. Si $n_C < n_{A,0}$ hay equilibrio trifásico ($F=1$); si $n_C \\ge n_{A,0}$ el sólido $A$ se agota por completo.',
          },
          {
            id: 'termo-t06-p03',
            title: 'Unit 6 · P2: Dissociation of isopropanol to acetone and H₂ (Kirchhoff + van \'t Hoff)',
            statement:
              'Isopropanol dissociates into acetone and hydrogen upon heating:\n\n$$\\text{CH}_3\\text{-CHOH-CH}_3(g) \\rightleftharpoons \\text{CH}_3\\text{-CO-CH}_3(g) + \\text{H}_2(g)$$\n\nAt high temperature, all components are in the gas phase and behave ideally. The reaction enthalpy at $25\\ ^\\circ\\text{C}$ is $61.505\\ \\text{kJ mol}^{-1}$ and the heat capacity variation, constant in the range $25\\ ^\\circ\\text{C}$–$300\\ ^\\circ\\text{C}$, is $\\Delta C_p = 16.736\\ \\text{J mol}^{-1}\\text{K}^{-1}$ *(printed as $16.736$ in sheet)*. The dissociation equilibrium constant at $200\\ ^\\circ\\text{C}$ is $0.631$. Find:\na) The reaction enthalpy expression depending on temperature.\nb) The equilibrium constant at $300\\ ^\\circ\\text{C}$.\nc) The pressure of the system at $300\\ ^\\circ\\text{C}$ that causes a degree of advancement of $0.8$ (per mole of isopropanol).',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-p04',
            title: 'Unit 6 · P4: Heterogeneous equilibrium 2 Ag(s) + 2 HCl(g) ⇌ 2 AgCl(s) + H₂(g)',
            statement:
              'Silver chloride can be obtained through the reaction:\n\n$$2\\,\\text{Ag}(s) + 2\\,\\text{HCl}(g) \\rightleftharpoons 2\\,\\text{AgCl}(s) + \\text{H}_2(g)$$\n\nStandard Gibbs energies of formation at $25\\ ^\\circ\\text{C}$ are $\\Delta_f G^\\circ(\\text{HCl},g) = -95.3\\ \\text{kJ mol}^{-1}$ and $\\Delta_f G^\\circ(\\text{AgCl},s) = -109.7\\ \\text{kJ mol}^{-1}$.\na) Given $K = 1.5\\times 10^3$ at $80\\ ^\\circ\\text{C}$, find the mean reaction enthalpy assumed constant between $0$ and $150\\ ^\\circ\\text{C}$.\nb) Assuming ideal gases, find the temperature at which equilibrium is reached when $90\\%$ of $\\text{HCl}$ has reacted and the total pressure of the system is $0.05\\ \\text{atm}$.\nc) Using the data at $25\\ ^\\circ\\text{C}$ below, evaluate whether assuming constant enthalpy in part a) introduces a large error:\n\n| | $\\text{HCl}(g)$ | $\\text{AgCl}(s)$ | $\\text{Ag}(s)$ | $\\text{H}_2(g)$ |\n|---|---|---|---|---|\n| $\\Delta_f H^\\circ$ (kJ mol⁻¹) | −92.3 | −127.0 | 0 | 0 |\n| $c_p$ (J mol⁻¹ K⁻¹) | 29.66 | 52.76 | 25.15 | 28.45 |',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-p05',
            title: 'Unit 6 · P5: High-temperature reduction Cr₂O₃(s) + 3 H₂(g) ⇌ 2 Cr(s) + 3 H₂O(g)',
            statement:
              'The reduction reaction at high temperatures:\n\n$$\\text{Cr}_2\\text{O}_3(s) + 3\\,\\text{H}_2(g) \\rightleftharpoons 2\\,\\text{Cr}(s) + 3\\,\\text{H}_2\\text{O}(g)$$\n\nhas equilibrium constants $K_a(932\\ ^\\circ\\text{C}) = 4.9\\times 10^{-11}$ and $K_a(1138\\ ^\\circ\\text{C}) = 2.57\\times 10^{-8}$.\na) Compute the reaction enthalpy and the formation enthalpy of $\\text{Cr}_2\\text{O}_3(s)$, given $\\Delta_f H^\\circ(\\text{H}_2\\text{O},g) = -249.4\\ \\text{kJ mol}^{-1}$ (constant enthalpies).\nb) $1\\ \\text{mol}$ of $\\text{H}_2$ and $2\\times 10^{-3}\\ \\text{mol}$ of $\\text{Cr}_2\\text{O}_3$ are introduced into an initially empty $10\\ \\text{L}$ container at $1138\\ ^\\circ\\text{C}$. Compute the amount of $\\text{Cr}$ obtained at equilibrium and the total pressure of the system.\nc) What temperature is needed to completely reduce the $2\\times 10^{-3}\\ \\text{mol}$ of $\\text{Cr}_2\\text{O}_3$ starting from the same amounts of reactants?\nd) Find the degrees of freedom at $1800\\ \\text{K}$ when equilibrium coexists.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-p06',
            title: 'Unit 6 · P6: Formation of iodine bromide I₂(s) + Br₂(g) ⇌ 2 IBr(g)',
            statement:
              'The formation of iodine bromide takes place via:\n\n$$\\text{I}_2(s) + \\text{Br}_2(g) \\rightleftharpoons 2\\,\\text{IBr}(g)$$\n\nAt $25\\ ^\\circ\\text{C}$, $K = 0.164$, and the thermochemical data are:\n\n| Species | $\\Delta_f H^\\circ$ (kcal mol⁻¹) | $c_p^\\circ$ (cal K⁻¹ mol⁻¹) |\n|---|---|---|\n| $\\text{I}_2(s)$ | 0 | 13.3 |\n| $\\text{Br}_2(g)$ | 7.34 | 8.8 |\n| $\\text{IBr}(g)$ | 9.75 | 8.7 |\n\na) Write the expression of the equilibrium constant. Compute the partial pressure of $\\text{IBr}(g)$ at equilibrium at $25\\ ^\\circ\\text{C}$ if $\\text{Br}_2(g)$ is introduced in a container with excess $\\text{I}_2(s)$ at constant $T$ and total equilibrium pressure $P = 0.164\\ \\text{atm}$ (negligible $\\text{I}_2(s)$ vapor pressure).\nb) Assuming constant heat capacities from $0$ to $125\\ ^\\circ\\text{C}$, determine the equilibrium constant at $125\\ ^\\circ\\text{C}$.\nc) At $125\\ ^\\circ\\text{C}$, starting from $1\\ \\text{mol}$ of $\\text{Br}_2$ (with excess $\\text{I}_2(s)$), a degree of advancement of $0.9\\ \\text{mol}$ is achieved. What is the total pressure of the system?',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-p07',
            title: 'Unit 6 · P7: Dissociation of NH₃(g) at 200 °C and 180 °C',
            statement:
              'The standard Gibbs free energy at $200\\ ^\\circ\\text{C}$ for the reaction:\n\n$$\\text{NH}_3(g) \\rightleftharpoons \\frac{1}{2}\\,\\text{N}_2(g) + \\frac{3}{2}\\,\\text{H}_2(g)$$\n\nis $\\Delta_r G^\\circ(200\\ ^\\circ\\text{C}) = -1585\\ \\text{J mol}^{-1}$. Data at $298.15\\ \\text{K}$:\n\n| | $\\text{H}_2(g)$ | $\\text{N}_2(g)$ | $\\text{NH}_3(g)$ |\n|---|---|---|---|\n| $c_p$ (J K⁻¹ mol⁻¹) | 28.82 | 29.12 | 35.06 |\n| $\\Delta_f H^\\circ$ (kJ mol⁻¹) | 0 | 0 | −50.09 |\n\na) Compute the dissociation degree of $\\text{NH}_3$ at $200\\ ^\\circ\\text{C}$ and a total pressure of $0.8\\ \\text{atm}$.\nb) Find the reaction enthalpy expression as a function of temperature.\nc) Find the equilibrium constant at $180\\ ^\\circ\\text{C}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-extra-01',
            title: 'Extra Chem Eq · P1: Equilibrium expressions K and Kp for heterogeneous reactions',
            statement:
              'Write each expression for $K$ (incorporating pure condensed phases into the constant) and $K_p$ for the following equilibrium reactions:\na) $\\text{PCl}_3(l) + \\text{Cl}_2(g) \\rightleftharpoons \\text{PCl}_5(s)$\nb) $\\text{Fe}_3\\text{O}_4(s) + 4\\,\\text{H}_2(g) \\rightleftharpoons 3\\,\\text{Fe}(s) + 4\\,\\text{H}_2\\text{O}(g)$',
            timeLimitMinutes: 6,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-extra-02',
            title: 'Extra Chem Eq · P2: Volume dependence of dissociation in NO(g) vs NOCl(g)',
            statement:
              'The extent of dissociation that occurs in one of the following reactions depends on the volume of the reaction vessel, and in the other it does not. Identify the situation for each reaction and explain why they are not the same:\n1) $2\\,\\text{NO}(g) \\rightleftharpoons \\text{N}_2(g) + \\text{O}_2(g)$\n2) $2\\,\\text{NOCl}(g) \\rightleftharpoons 2\\,\\text{NO}(g) + \\text{Cl}_2(g)$',
            timeLimitMinutes: 7,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-extra-03',
            title: 'Extra Chem Eq · P3: Equilibrium moles of PCl₃ + Cl₂ ⇌ PCl₅ in a 6.40 L flask',
            statement:
              'To establish equilibrium in the reaction at $250\\ ^\\circ\\text{C}$:\n\n$$\\text{PCl}_3(g) + \\text{Cl}_2(g) \\rightleftharpoons \\text{PCl}_5(g), \\qquad K_c = 26\\text{ at }250\\ ^\\circ\\text{C}$$\n\n$0.100\\ \\text{mol}$ each of $\\text{PCl}_3$ and $\\text{Cl}_2$ and $0.0100\\ \\text{mol}$ of $\\text{PCl}_5$ are introduced into a $6.40\\ \\text{L}$ reaction flask. How many moles of each gas are present when equilibrium is established?',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t06-extra-04',
            title: 'Extra Chem Eq · P4: Dissociation enthalpy of N₂(g) ⇌ 2 N(g) at 5000 K and 6000 K',
            statement:
              'The triple bond in the $\\text{N}_2$ molecule breaks down at very high temperatures:\n\n$$\\text{N}_2(g) \\rightleftharpoons 2\\,\\text{N}(g)$$\n\nAt $5000\\ \\text{K}$, when the total pressure ($P_{\\text{N}_2} + P_{\\text{N}}$) exerted by a sample of nitrogen is $1.00\\ \\text{atm}$, $\\text{N}_2(g)$ is $0.65\\%$ dissociated at equilibrium. At $6000\\ \\text{K}$ with the same total pressure ($1.00\\ \\text{atm}$), the proportion of $\\text{N}_2(g)$ dissociated at equilibrium rises to $11.6\\%$. Estimate the change in enthalpy $\\Delta H^\\circ$ for the forward reaction.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // 7. IONIC SOLUTIONS (URV Unit 7)
      // =========================================================================
      {
        id: 't07-ionic-solutions',
        title: '7. Ionic solutions',
        briefing: {
          whatIs:
            'No idealidad electrostática en disoluciones de electrolitos: fuerza iónica $I_m$, coeficiente de actividad iónico medio $\\gamma_{\\pm}$ y Ley Límite de Debye-Hückel.',
          meaning:
            'Aun en disoluciones diluidas ($10^{-3}$–$10^{-2}\\ \\text{m}$), las interacciones coulombianas de largo alcance hacen que $\\gamma_{\\pm} < 1$, estabilizando los iones en disolución y aumentando la solubilidad real de sales.',
          usedFor:
            'Calcular $I_m$, $\\gamma_+$, $\\gamma_-$ y $\\gamma_{\\pm}$ a $298\\ \\text{K}$, y relacionar la constante termodinámica $K_a$ con el producto de solubilidad aparente $K_{ps}$ en electrolitos $1:1, 1:2, 2:2$.',
          examples: [
            'Fuerza iónica: $I_m = \\frac{1}{2}\\sum_i m_i z_i^2$ (para $1:1 \\to I=m$; para $1:2 \\text{ o } 2:1 \\to I=3m$; para $2:2 \\to I=4m$)',
            'Debye-Hückel en agua a $25\\ ^\\circ\\text{C}$: $\\log \\gamma_{\\pm} = -0.510\\,|z^+ z^-|\\sqrt{I_m}$',
          ],
        },
        bookChapters: [
          {
            id: 't07-cap-01',
            title: 'Actividad media de un electrolito y Ley Límite de Debye-Hückel',
            status: 'pending',
            notes:
              'Para $M_{\\nu_+} X_{\\nu_-} \\to \\nu_+ M^{z_+} + \\nu_- X^{z_-}$ ($\\nu = \\nu_+ + \\nu_-$):\n\n$$a = a_+^{\\nu_+} a_-^{\\nu_-} = a_{\\pm}^{\\nu} = (\\gamma_{\\pm} m_{\\pm})^{\\nu}, \\qquad m_{\\pm} = m\\,(\\nu_+^{\\nu_+} \\nu_-^{\\nu_-})^{1/\\nu}$$\n\nEn la ley límite a $298\\ \\text{K}$:\n\n$$\\log \\gamma_i = -0.510\\,z_i^2 \\sqrt{I_m}, \\qquad \\log \\gamma_{\\pm} = -0.510\\,|z^+ z^-|\\sqrt{I_m}$$',
          },
        ],
        exercises: [
          {
            id: 'termo-t07-p01',
            title: 'Fuerza iónica y coeficientes Debye-Hückel en Na₂SO₄ 0.005 m',
            statement:
              'Compute the ionic strength $I_m$ of a $0.0050\\ \\text{mol kg}^{-1}$ aqueous solution of $\\text{Na}_2\\text{SO}_4$ at $298\\ \\text{K}$. Using the Debye-Hückel limiting law, determine the individual activity coefficients $\\gamma(\\text{Na}^+)$, $\\gamma(\\text{SO}_4^{2-})$, and the mean ionic activity coefficient $\\gamma_{\\pm}$.',
            timeLimitMinutes: 8,
            isKeyExercise: true,
            hint: 'En $\\text{Na}_2\\text{SO}_4$, $m(\\text{Na}^+) = 2m = 0.010$ ($z=+1$) y $m(\\text{SO}_4^{2-}) = m = 0.005$ ($z=-2$). Para cada ion individual usa $z_i^2$; para el medio usa $|z^+ z^-| = 2$.',
            solution:
              '**1. Fuerza iónica:**\n\n$$I_m = \\frac{1}{2}\\left[0.010(1)^2 + 0.005(-2)^2\\right] = \\frac{1}{2}(0.010 + 0.020) = 0.015\\ \\text{mol kg}^{-1} = 3m$$\n\n**2. Coeficientes individuales y medio** ($\\sqrt{I_m} = \\sqrt{0.015} = 0.12247$):\n\n$$\\log\\gamma(\\text{Na}^+) = -0.510(1)^2(0.12247) = -0.06246 \\implies \\gamma(\\text{Na}^+) = 0.866$$\n\n$$\\log\\gamma(\\text{SO}_4^{2-}) = -0.510(4)(0.12247) = -0.2498 \\implies \\gamma(\\text{SO}_4^{2-}) = 0.563$$\n\n$$\\log\\gamma_{\\pm} = -0.510(1\\times 2)(0.12247) = -0.1249 \\implies \\gamma_{\\pm} = 0.750$$\n\n*(Comprobación: $(\\gamma_+^2 \\gamma_-)^{1/3} = (0.866^2 \\times 0.563)^{1/3} = 0.750$ ✓)*',
            examPattern:
              'Atajo rápido de $I_m$: electrolito $1:1 \\implies I=m$; $2:1$ o $1:2 \\implies I=3m$; $2:2 \\implies I=4m$; $3:1 \\implies I=6m$.',
          },
          {
            id: 'termo-t07-p02',
            title: 'Impacto de los coeficientes de actividad en Kps: AgCl vs BaSO₄',
            statement:
              'The solubilities of $\\text{AgCl}$ and $\\text{BaSO}_4$ in pure water at $25\\ ^\\circ\\text{C}$ are $1.34\\times 10^{-5}\\ \\text{m}$ and $9.51\\times 10^{-4}\\ \\text{m}$, respectively. Compute for each salt both the apparent concentration product $K_{ps} = s^2$ and the true thermodynamic constant $K_a = s^2 \\gamma_{\\pm}^2$, and calculate the percentage error committed when neglecting activity coefficients.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'En $\\text{AgCl}$ ($1:1$), $I_m = s$ y $|z^+ z^-| = 1$. En $\\text{BaSO}_4$ ($2:2$), ¡$I_m = 4s$ y $|z^+ z^-| = 4$, lo que multiplica por 8 el exponente de Debye-Hückel!',
            solution:
              '**1. Caso $\\text{AgCl}$ ($1:1$, $s = 1.34\\times 10^{-5}\\ \\text{m}$, $I_m = s$):**\n- $K_{ps,\\text{ap}} = s^2 = 1.796\\times 10^{-10}$.\n- $\\log\\gamma_{\\pm} = -0.510(1)\\sqrt{1.34\\times 10^{-5}} = -0.00187 \\implies \\gamma_{\\pm} = 0.9957$.\n- $K_a = (1.796\\times 10^{-10})(0.9957)^2 = 1.78\\times 10^{-10}$ (**error $\\approx 0.9\\%$**, despreciable).\n\n**2. Caso $\\text{BaSO}_4$ ($2:2$, $s = 9.51\\times 10^{-4}\\ \\text{m}$, $I_m = 4s = 3.804\\times 10^{-3}\\ \\text{m}$):**\n- $K_{ps,\\text{ap}} = s^2 = 9.04\\times 10^{-7}$.\n- $\\log\\gamma_{\\pm} = -0.510(4)\\sqrt{3.804\\times 10^{-3}} = -0.1258 \\implies \\gamma_{\\pm} = 0.7485$.\n- $K_a = (9.04\\times 10^{-7})(0.7485)^2 = 5.06\\times 10^{-7}$.\n- Error relativo $= \\frac{9.04 - 5.06}{5.06}\\times 100 = 78.7\\%$ (**no se pueden despreciar los coeficientes de actividad**).',
            examPattern:
              'En sales $2:2$ ($\\text{BaSO}_4, \\text{CaSO}_4$), $|z^+ z^-| = 4$ e $I_m = 4s$: incluso a $10^{-3}\\ \\text{m}$ el error de ignorar $\\gamma_{\\pm}$ supera el $75\\%$.',
          },
        ],
      },

      // =========================================================================
      // 8. ELECTROCHEMICAL CELLS (URV Unit 8)
      // =========================================================================
      {
        id: 't08-electrochemical-cells',
        title: '8. Electrochemical cells',
        briefing: {
          whatIs:
            'Termodinámica de pilas galvánicas reversibles: relación trabajo eléctrico útil $\\Delta_r G = -nFE$ y ecuación de Nernst en función de actividades reales.',
          meaning:
            'Medir un voltaje $E$ con alta precisión equivale a medir directamente $\\Delta_r G$ y, por tanto, permite obtener experimentalmente $\\gamma_{\\pm}$, $K_a$, $K_{ps}$, $K_w$ y $\\text{pH}$.',
          usedFor:
            'Escribir semirreacciones (ánodo a la izquierda = oxidación; cátodo a la derecha = reducción), calcular $E$ con Debye-Hückel y despejar $\\gamma_{\\pm}$ o $\\text{pH}$ desde la f.e.m.',
          examples: [
            'Nernst a $298.15\\ \\text{K}$: $E = E^0 - \\frac{0.02569}{n}\\ln Q_a = E^0 - \\frac{0.05916}{n}\\log Q_a$',
            'Actividad de $\\text{H}_2\\text{SO}_4(m)$ o $\\text{CdCl}_2(m)$ (tipo $1:2$): $a = (2m)^2(m)\\gamma_{\\pm}^3 = 4m^3\\gamma_{\\pm}^3$',
          ],
        },
        bookChapters: [
          {
            id: 't08-cap-01',
            title: 'Convenio IUPAC de pilas, Nernst con actividades y aplicaciones',
            status: 'pending',
            notes:
              '- **Convenio:** Izquierda = Ánodo (Oxidación); Derecha = Cátodo (Reducción). $E^0_{\\text{celda}} = E^0_{\\text{dcha}} - E^0_{\\text{izq}}$.\n- **Relaciones puente:** $\\Delta G^0 = -nFE^0 = -RT\\ln K_a \\implies \\ln K_a = \\dfrac{nFE^0}{RT}$.\n- **Electrolitos en Nernst:** nunca olvides el factor estequiométrico al expresar $a_+^{\\nu_+} a_-^{\\nu_-}$:\n  - Para $\\text{HCl}(m)$ ($1:1$): $a_{\\text{H}^+} a_{\\text{Cl}^-} = m^2 \\gamma_{\\pm}^2$.\n  - Para $\\text{CdCl}_2(m)$ o $\\text{H}_2\\text{SO}_4(m)$ ($1:2$): $a_{\\text{Cd}^{2+}} a_{\\text{Cl}^-}^2 = m(2m)^2 \\gamma_{\\pm}^3 = 4m^3 \\gamma_{\\pm}^3$.',
          },
        ],
        exercises: [
          {
            id: 'termo-t08-p01',
            title: 'Determinación experimental de γ± en CdCl₂ (0.01 m) mediante f.e.m.',
            statement:
              'At $298.15\\ \\text{K}$, the electromotive force of the cell without liquid junction:\n\n$$\\text{Cd-Hg} \\mid \\text{CdCl}_2(aq, 0.0100\\ \\text{m}) \\mid \\text{AgCl}(s) \\mid \\text{Ag}$$\n\nis $E = 0.7585\\ \\text{V}$, while its standard emf is $E^0 = 0.5732\\ \\text{V}$.\n\na) Write the cell reaction and determine the real experimental mean activity coefficient $\\gamma_{\\pm}$ of $\\text{CdCl}_2$ ($0.0100\\ \\text{m}$).\nb) Compare it with the value predicted by the Debye-Hückel limiting law.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'La reacción global para $n=2$ electrones es $\\text{Cd(Hg)} + 2\\,\\text{AgCl}(s) \\to \\text{Cd}^{2+}(aq) + 2\\,\\text{Cl}^-(aq) + 2\\,\\text{Ag}(s)$. El cociente de actividades es $Q_a = a_{\\text{Cd}^{2+}} a_{\\text{Cl}^-}^2 = 4 m^3 \\gamma_{\\pm}^3$.',
            solution:
              '**a) Semirreacciones y Nernst ($n = 2$):**\n- Ánodo (ox.): $\\text{Cd(Hg)} \\to \\text{Cd}^{2+} + 2e^-$\n- Cátodo (red.): $2\\,\\text{AgCl}(s) + 2e^- \\to 2\\,\\text{Ag}(s) + 2\\,\\text{Cl}^-$\n- Global: $\\text{Cd(Hg)} + 2\\,\\text{AgCl}(s) \\to \\text{Cd}^{2+} + 2\\,\\text{Cl}^- + 2\\,\\text{Ag}(s)$.\n\nCon $Q_a = m(2m)^2 \\gamma_{\\pm}^3 = 4m^3\\gamma_{\\pm}^3$ y $F/(RT) = 1/0.025693\\ \\text{V}^{-1}$:\n\n$$E = E^0 - \\frac{RT}{2F}\\ln(4 m^3 \\gamma_{\\pm}^3) \\implies \\ln(4 m^3 \\gamma_{\\pm}^3) = \\frac{2(0.5732 - 0.7585)}{0.025693} = -14.424$$\n\n$$4(0.0100)^3 \\gamma_{\\pm}^3 = e^{-14.424} = 5.441\\times 10^{-7} \\implies \\gamma_{\\pm}^3 = 0.1360 \\implies \\gamma_{\\pm,\\text{exp}} = 0.514$$\n\n**b) Ley límite de Debye-Hückel** ($I_m = 3m = 0.0300\\ \\text{mol kg}^{-1}$, $|z^+ z^-| = 2$):\n\n$$\\log\\gamma_{\\pm,\\text{DH}} = -0.510(2)\\sqrt{0.0300} = -0.1767 \\implies \\gamma_{\\pm,\\text{DH}} = 0.666$$',
            examPattern:
              '¡Cuidado con el factor $4$ en electrolitos $1:2$! $a_+ a_-^2 = 4 m^3 \\gamma_{\\pm}^3$. Olvidar el $4$ arruina el despeje de $\\gamma_{\\pm}$.',
          },
          {
            id: 'termo-t08-p02',
            title: 'Pila Ag | Ag₂SO₄(s) | H₂SO₄(0.01 m) | H₂(1 atm) | Pt: ideal vs Debye-Hückel',
            statement:
              'Consider the reversible cell at $298.15\\ \\text{K}$:\n\n$$\\text{Ag}(s) \\mid \\text{Ag}_2\\text{SO}_4(s) \\mid \\text{H}_2\\text{SO}_4(m = 0.0100\\ \\text{mol kg}^{-1}) \\mid \\text{H}_2(1\\ \\text{atm}) \\mid \\text{Pt}$$\n\nwith $|E^0_{298}| = 0.627\\ \\text{V}$ for the spontaneous discharge $\\text{H}_2(g) + \\text{Ag}_2\\text{SO}_4(s) \\to 2\\,\\text{Ag}(s) + 2\\,\\text{H}^+ + \\text{SO}_4^{2-}$ (or measured cell magnitude with $E = 0.627 + \\frac{RT}{2F}\\ln(a_{\\text{H}^+}^2 a_{\\text{SO}_4^{2-}})$).\n\na) Write the half-reactions and activity quotient.\nb) Compute $E$ at $m = 0.0100\\ \\text{mol kg}^{-1}$ first neglecting activity coefficients ($\\gamma_{\\pm}=1$) and then using the Debye-Hückel limiting law.',
            timeLimitMinutes: 12,
            isKeyExercise: true,
            hint: 'Para $n=2$ y electrolito $2:1$ ($\\text{H}_2\\text{SO}_4$), $a_{\\text{H}^+}^2 a_{\\text{SO}_4^{2-}} = (2m)^2(m)\\gamma_{\\pm}^3 = 4m^3\\gamma_{\\pm}^3$. Para Debye-Hückel calcula $I_m = 3m = 0.0300\\ \\text{mol kg}^{-1}$ y $|z^+ z^-| = 2$.',
            solution:
              '**a) Semirreacciones ($n = 2$) y actividad del $\\text{H}_2\\text{SO}_4$:**\n- Electrodos: $2\\,\\text{Ag}(s) + \\text{SO}_4^{2-} \\rightleftharpoons \\text{Ag}_2\\text{SO}_4(s) + 2e^-$ y $2\\,\\text{H}^+ + 2e^- \\rightleftharpoons \\text{H}_2(g)$.\n- Producto iónico de actividades: $a_{\\text{H}^+}^2 a_{\\text{SO}_4^{2-}} = (2m)^2(m)\\gamma_{\\pm}^3 = 4m^3\\gamma_{\\pm}^3$.\n\n**b) Cálculo de $E$ para $m = 0.0100\\ \\text{mol kg}^{-1}$:**\n- **Aproximación ideal ($\\gamma_{\\pm} = 1$):** $4m^3 = 4.00\\times 10^{-6}$, $\\ln(4.00\\times 10^{-6}) = -12.429$.\n\n$$E_{\\text{ideal}} = 0.627 + \\frac{0.025693}{2}(-12.429) = 0.627 - 0.160 = 0.467\\ \\text{V}$$\n\n- **Con Ley Límite de Debye-Hückel** ($I_m = 3m = 0.0300\\ \\text{mol kg}^{-1}$, $|z^+ z^-| = 2$):\n\n$$\\log\\gamma_{\\pm} = -0.510(2)\\sqrt{0.0300} = -0.1767 \\implies \\gamma_{\\pm} = 0.6658$$\n\n$$E_{\\text{DH}} = 0.467 + \\frac{0.025693}{2}\\ln(0.6658^3) = 0.467 - 0.0157 = 0.452\\ \\text{V}$$',
            examPattern:
              'En $\\text{H}_2\\text{SO}_4(m)$ totalmente disociado ($2:1$), la actividad global del ácido en Nernst es siempre $4m^3\\gamma_{\\pm}^3$ y su fuerza iónica es $I_m = 3m$.',
          },
          {
            id: 'termo-t08-p03',
            title: 'Determinación potenciométrica del pH con electrodo de calomelanos',
            statement:
              'At $25\\ ^\\circ\\text{C}$, the galvanic cell:\n\n$$\\text{Pt} \\mid \\text{H}_2(1\\ \\text{atm}) \\mid \\text{solution X} \\parallel \\text{KCl(sat)} \\mid \\text{Hg}_2\\text{Cl}_2(s) \\mid \\text{Hg}$$\n\ngives an emf of $E_X = 612\\ \\text{mV}$. Replacing solution X with a standard phosphate buffer of $\\text{pH}_S = 6.86$ gives $E_S = 741\\ \\text{mV}$. Compute the $\\text{pH}$ of solution X.',
            timeLimitMinutes: 7,
            isKeyExercise: false,
            hint: 'No necesitas $E^0_{\\text{calomelanos}}$: resta directamente $E_X - E_S$. En esta pila $E = E_{\\text{ref}} + 0.05916\\,\\text{pH}$.',
            solution:
              'En el ánodo ($\\frac{1}{2}\\text{H}_2 \\to \\text{H}^+ + e^-$), $E_{\\text{celda}} = E_{\\text{cal}} - (0 + 0.05916\\log a_{\\text{H}^+}) = E_{\\text{cal}} + 0.05916\\,\\text{pH}$.\n\nRestando la medida de X y la del patrón S ($0.612 - 0.741 = -0.129\\ \\text{V}$):\n\n$$\\text{pH}_X = \\text{pH}_S + \\frac{E_X - E_S}{0.05916} = 6.86 + \\frac{0.612 - 0.741}{0.05916} = 6.86 - 2.18 = 4.68$$',
            examPattern:
              'pH-metro con patrón: $\\text{pH}_X = \\text{pH}_S + \\dfrac{E_X - E_S}{0.05916\\ \\text{V}}$ (a $25\\ ^\\circ\\text{C}$, con $\\text{H}_2$ en el ánodo).',
          },
          {
            id: 'termo-t08-p04',
            title: 'Unit 8 · P3: Electrode half-reactions and global cell reactions',
            statement:
              'Write the half-reactions at each electrode and the global cell reactions for:\na) $\\text{Zn} \\mid \\text{ZnSO}_4(aq) \\parallel \\text{AgNO}_3(aq) \\mid \\text{Ag}$\nb) $\\text{Pt} \\mid \\text{HCl}(aq) \\mid \\text{Cl}_2(g) \\parallel \\text{K}_2\\text{CrO}_4(aq) \\mid \\text{Ag}_2\\text{CrO}_4(s) \\mid \\text{Ag}$',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p05',
            title: 'Unit 8 · P6: Mean activity coefficient of CuSO₄(1 m) vs Debye–Hückel at high concentration',
            statement:
              'An emf of $E = 0.36\\ \\text{V}$ is measured at $298\\ \\text{K}$ for the cell:\n\n$$\\text{Cu} \\mid \\text{CuSO}_4(1\\ \\text{m}) \\mid \\text{Hg}_2\\text{SO}_4(s) \\mid \\text{Hg} \\mid \\text{Cu}$$\n\na) Compute the real value of the mean ionic activity coefficient $\\gamma_{\\pm}$ of $\\text{CuSO}_4(1\\ \\text{m})$.\nb) What value is obtained through the Debye–Hückel limiting law?\nc) Is the error larger or smaller when assuming ideal electrolyte behavior ($\\gamma_{\\pm} = 1$)?\n\n**Data:** $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = 0.34\\ \\text{V}$, $E^\\circ(\\text{Hg}_2\\text{SO}_4(s)/\\text{Hg}) = 0.615\\ \\text{V}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p06',
            title: 'Unit 8 · P7: Activity coefficient in an AgNO₃ concentration cell',
            statement:
              'The emf of the concentration cell:\n\n$$\\text{Ag} \\mid \\text{AgNO}_3(0.001\\ \\text{m}) \\parallel \\text{AgNO}_3(0.01\\ \\text{m}) \\mid \\text{Ag}$$\n\nis $0.0572\\ \\text{V}$ at $25\\ ^\\circ\\text{C}$. Given that the activity coefficient for $\\text{Ag}^+$ at $0.001\\ \\text{m}$ is $0.965$, compute the activity coefficient for $\\text{Ag}^+$ at $0.01\\ \\text{m}$ (neglecting liquid-junction potential).',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p07',
            title: 'Unit 8 · P8: Reversible galvanic cell PbSO₄(s) + Zn(s) ⇌ Pb(s) + ZnSO₄(0.001 m)',
            statement:
              'A reversible galvanic cell has the global chemical reaction:\n\n$$\\text{PbSO}_4(s) + \\text{Zn}(s) \\rightleftharpoons \\text{Pb}(s) + \\text{ZnSO}_4(aq, m)$$\n\nAt $25\\ ^\\circ\\text{C}$, when $m(\\text{ZnSO}_4) = 0.001\\ \\text{mol kg}^{-1}$, the emf of the cell is $0.595\\ \\text{V}$.\na) Write the electrode half-reactions and the cell diagram.\nb) Find the activity and the mean ionic activity coefficient $\\gamma_{\\pm}$ of $\\text{ZnSO}_4(aq, 0.001\\ \\text{m})$.\n\n**Data:** $E^\\circ(\\text{Zn}^{2+}\\mid\\text{Zn}) = -0.7628\\ \\text{V}$, $E^\\circ(\\text{Pb}^{2+}\\mid\\text{Pb}) = -0.1263\\ \\text{V}$, $E^\\circ(\\text{PbSO}_4(s)\\mid\\text{Pb}) = -0.3521\\ \\text{V}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p08',
            title: 'Unit 8 · P10: Determination of pKw of water at 30 °C from a cell without liquid junction',
            statement:
              'At $30\\ ^\\circ\\text{C}$, the cell:\n\n$$\\text{Pt} \\mid \\text{H}_2(g, p^\\circ) \\mid \\text{NaOH}(aq, 0.01\\ \\text{m}),\\; \\text{NaCl}(aq, 0.01125\\ \\text{m}) \\mid \\text{AgCl}(s) \\mid \\text{Ag}(s)$$\n\nhas a potential of $1.04942\\ \\text{V}$. Knowing that $E^\\circ(\\text{AgCl}(s)/\\text{Ag}) = 0.2223\\ \\text{V}$ at $30\\ ^\\circ\\text{C}$, compute $\\text{p}K_w$ at this temperature, stating explicitly any approximation made for activity coefficients.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p09',
            title: 'Unit 8 · P11: Equilibrium constant and spontaneity of H₂(1 atm) + 2 AgCl(s) ⇌ 2 Ag(s) + 2 HCl(aq)',
            statement:
              'Compute the equilibrium constant at $25\\ ^\\circ\\text{C}$ of the reaction:\n\n$$\\text{H}_2(1\\ \\text{atm}) + 2\\,\\text{AgCl}(s) \\rightleftharpoons 2\\,\\text{Ag}(s) + 2\\,\\text{HCl}(aq)$$\n\nknowing that $E^\\circ(\\text{Ag},\\text{AgCl}(s)\\mid\\text{Cl}^-) = 0.222\\ \\text{V}$ at $25\\ ^\\circ\\text{C}$. Determine the spontaneous direction under standard conditions (whether metallic silver will be produced).',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p10',
            title: 'Unit 8 · P12: Standard potential of Cd²⁺/Cd-Hg and Ksp of CuCrO₄',
            statement:
              'Consider the galvanic cell at $298\\ \\text{K}$:\n\n$$\\text{Cu} \\mid \\text{CuCrO}_4(aq, 0.001\\ \\text{m}) \\parallel \\text{CdCl}_2(aq, 0.01\\ \\text{m}) \\mid \\text{Cd-Hg}$$\n\nwhose measured emf is $0.034\\ \\text{V}$. Given $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = 0.340\\ \\text{V}$:\na) Find the standard reduction potential $E^\\circ(\\text{Cd}^{2+}/\\text{Cd-Hg})$.\nb) Upon adding solid $\\text{CuCrO}_4$ to the anodic compartment until saturation, the new measured emf is $0.022\\ \\text{V}$. Find the solubility product $K_{ps}$ of $\\text{CuCrO}_4$ in pure water.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p11',
            title: 'Unit 8 · P13: Solubility product and solubility of AgCl at 298 K from standard potentials',
            statement:
              'The standard electrode reduction potentials of $\\text{Ag}^+(aq)/\\text{Ag}(s)$ and $\\text{AgCl}(s)/\\text{Ag}(s),\\text{Cl}^-(aq)$ at $298\\ \\text{K}$ are $0.7991\\ \\text{V}$ and $0.2224\\ \\text{V}$, respectively. Compute the thermodynamic solubility product $K_{ps}$ of silver chloride and its solubility in pure water.',
            timeLimitMinutes: 10,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p12',
            title: 'Unit 8 · P14: Standard emf and Ksp of PbBr₂ from Pb(s) + CuBr₂(0.01 m) cell',
            statement:
              'For a galvanic cell whose chemical reaction is:\n\n$$\\text{Pb}(s) + \\text{CuBr}_2(0.01\\ \\text{m}) \\rightleftharpoons \\text{PbBr}_2(s) + \\text{Cu}(s)$$\n\nwhere $\\text{CuBr}_2$ is a strong electrolyte: if at $25\\ ^\\circ\\text{C}$ the mean ionic activity coefficient of $\\text{CuBr}_2$ is $\\gamma_{\\pm} = 0.707$ and the cell emf is $0.442\\ \\text{V}$, determine:\na) Its standard emf $E^\\circ$.\nb) The solubility product $K_{ps}$ of $\\text{PbBr}_2$ at $25\\ ^\\circ\\text{C}$ (using standard potentials $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = 0.340\\ \\text{V}$ and $E^\\circ(\\text{Pb}^{2+}/\\text{Pb}) = -0.1263\\ \\text{V}$).',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t08-p13',
            title: 'Unit 8 · P15: Double cell Pt | H₂ | HNO₃(m), Hg₂(NO₃)₂(m₁) | Hg | Hg₂(NO₃)₂(m₂), HNO₃(m) | H₂ | Pt',
            statement:
              'For the following cell at $298\\ \\text{K}$:\n\n$$\\text{Pt} \\mid \\text{H}_2(1\\ \\text{atm}) \\mid \\text{HNO}_3(m),\\; \\text{Hg}_2(\\text{NO}_3)_2(m_1) \\mid \\text{Hg} \\mid \\text{Hg}_2(\\text{NO}_3)_2(m_2),\\; \\text{HNO}_3(m) \\mid \\text{H}_2(1\\ \\text{atm}) \\mid \\text{Pt}$$\n\nwith $m = 0.1\\ \\text{m}$, $m_1 = 0.001\\ \\text{m}$, and $m_2 = 0.01\\ \\text{m}$:\na) Write the overall cell reaction.\nb) What is the value of $\\Delta G^\\circ$?\nc) Find the emf value $E$ at $298\\ \\text{K}$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
        ],
      },

      // =========================================================================
      // 9. TRANSPORT PROCESSES (URV Unit 9: Conductivity & Hittorf)
      // =========================================================================
      {
        id: 't09-transport-processes',
        title: '9. Transport processes',
        briefing: {
          whatIs:
            'Transporte de carga en disoluciones electrolíticas: conductividad específica $\\kappa$ y molar $\\Lambda$, ley de Kohlrausch, migración independiente de iones y números de transporte $t_+, t_-$ (método de Hittorf).',
          meaning:
            'Cada ion transporta una fracción $t_i = \\nu_i \\lambda_i / \\Lambda$ de la corriente total proporcional a su movilidad $u_i$; a dilución infinita los iones migran sin frenarse entre sí ($\\Lambda_0 = \\nu_+\\lambda_+^0 + \\nu_-\\lambda_-^0$).',
          usedFor:
            'Calibrar celdas conductimétricas ($k = \\kappa R$), hallar $\\Lambda_0$, $K_a$ de ácidos débiles y $K_{ps}$ de sales poco solubles, y determinar números de transporte $t_+$ en celdas de Hittorf.',
          examples: [
            'Celda y conductividad molar: $\\kappa = \\frac{k_{\\text{celda}}}{R}, \\qquad \\Lambda = \\frac{\\kappa}{c}$ (ojo a $\\text{cm}^3$ vs $\\text{L}$ o $\\text{m}^3$)',
            'Hittorf (electrodos inertes o atacables): $\\Delta n_i^{\\text{comp}} = n_{i,\\text{elec}} \\pm t_i \\frac{Q}{z_i F}$, con $t_+ + t_- = 1$',
          ],
        },
        bookChapters: [
          {
            id: 't09-cap-01',
            title: 'Conductividad específica, molar y leyes de Kohlrausch',
            status: 'pending',
            notes:
              '- **Relación experimental:** $\\kappa = \\dfrac{k_{\\text{celda}}}{R}$ ($\\text{S cm}^{-1}$ o $\\text{S m}^{-1}$).\n- **Unidades en $\\Lambda = \\kappa / c$:**\n  - Si $\\kappa$ está en $\\text{S cm}^{-1}$ y $c$ en $\\text{mol L}^{-1}$: $\\Lambda (\\text{S cm}^2\\text{mol}^{-1}) = \\dfrac{1000\\,\\kappa}{c}$.\n  - Si $\\kappa$ está en $\\text{S m}^{-1}$ y $\\Lambda$ en $\\text{S m}^2\\text{mol}^{-1}$: $c = \\kappa / \\Lambda$ sale en **$\\text{mol m}^{-3}$** (divide entre $1000$ para pasar a $\\text{mol L}^{-1}$).\n- **Sales poco solubles:** $\\kappa_{\\text{sal}} = \\kappa_{\\text{disolución}} - \\kappa_{\\text{agua}}$ y como es muy diluida $\\Lambda \\approx \\Lambda_0 \\implies s = \\kappa_{\\text{sal}} / \\Lambda_0$.',
          },
          {
            id: 't09-cap-02',
            title: 'Números de transporte y método de Hittorf',
            status: 'pending',
            notes:
              '- **Número de transporte:** $t_+ = \\dfrac{\\nu_+ \\lambda_+}{\\Lambda}, \\quad t_- = \\dfrac{\\nu_- \\lambda_-}{\\Lambda}, \\quad t_+ + t_- = 1$.\n- **Balance en compartimento de Hittorf** cuando pasan $n_e = Q/F$ equivalentes de carga:\n  1. Cuenta cuántos moles gana o pierde el compartimento **por reacción en el electrodo** (ej. si el ánodo es $\\text{Ag}(s) \\to \\text{Ag}^+ + e^-$, entran $+n_e$ moles de $\\text{Ag}^+$).\n  2. Cuenta la **migración** a través del tabique central: los cationes salen del ánodo hacia el cátodo ($-t_+ n_e / z_+$) y los aniones entran al ánodo ($+t_- n_e / |z_-|$).\n  3. Compara $\\Delta n$ referido a **la misma masa de agua** antes y después de la electrólisis.',
          },
        ],
        exercises: [
          {
            id: 'termo-t09-p01',
            title: 'Calibración de celda conductimétrica con KCl y medida de AgNO₃',
            statement:
              'A conductivity cell filled with $0.0100\\ \\text{M}$ $\\text{KCl}$ ($\\kappa = 1.4145\\times 10^{-3}\\ \\Omega^{-1}\\text{cm}^{-1}$) has a resistance $R_1 = 1748.56\\ \\Omega$. Filled with $0.00100\\ \\text{M}$ $\\text{AgNO}_3$, its resistance is $R_2 = 1.889\\times 10^4\\ \\Omega$.\n\na) Determine the cell constant $k$.\nb) Determine the specific conductivity $\\kappa$ and molar conductivity $\\Lambda$ of $0.00100\\ \\text{M}$ $\\text{AgNO}_3$.',
            timeLimitMinutes: 7,
            isKeyExercise: false,
            hint: 'La constante geométrica $k = \\kappa_1 R_1$ es fija para la celda. Luego $\\kappa_2 = k / R_2$ y $\\Lambda_2 = 1000\\,\\kappa_2 / M$.',
            solution:
              '**a) Constante de la celda:**\n\n$$k = \\kappa_{\\text{KCl}} \\cdot R_1 = (1.4145\\times 10^{-3}\\ \\text{S cm}^{-1})(1748.56\\ \\Omega) = 2.473\\ \\text{cm}^{-1}$$\n\n**b) Conductividad de $\\text{AgNO}_3$ $0.00100\\ \\text{M}$:**\n\n$$\\kappa = \\frac{2.473}{1.889\\times 10^4} = 1.309\\times 10^{-4}\\ \\text{S cm}^{-1}$$\n\n$$\\Lambda = \\frac{1000 \\times 1.309\\times 10^{-4}}{0.00100} = 130.9\\ \\text{S cm}^2\\text{mol}^{-1}$$',
            examPattern:
              'Patrón conductimetría: $k = \\kappa_{\\text{patrón}} R_{\\text{patrón}}$ ($\\text{cm}^{-1}$) y $\\Lambda (\\text{S cm}^2\\text{mol}^{-1}) = \\dfrac{1000\\,\\kappa(\\text{S cm}^{-1})}{c(\\text{mol L}^{-1})}$.',
          },
          {
            id: 'termo-t09-p02',
            title: 'Solubilidad del AgCl por conductimetría y ley de Kohlrausch',
            statement:
              'At $298\\ \\text{K}$, the specific conductivity of a saturated $\\text{AgCl}$ solution is $2.68\\times 10^{-4}\\ \\Omega^{-1}\\text{m}^{-1}$, and that of the water used is $0.86\\times 10^{-4}\\ \\Omega^{-1}\\text{m}^{-1}$. The limiting molar conductivities $\\Lambda_0$ of $\\text{AgNO}_3$, $\\text{HCl}$, and $\\text{HNO}_3$ are $1.33\\times 10^{-2}$, $4.26\\times 10^{-2}$, and $4.21\\times 10^{-2}\\ \\Omega^{-1}\\text{m}^2\\text{mol}^{-1}$. Determine the solubility $s$ of $\\text{AgCl}$ in $\\text{mol L}^{-1}$.',
            timeLimitMinutes: 10,
            isKeyExercise: true,
            hint: 'Primero resta $\\kappa_{\\text{agua}}$ a $\\kappa_{\\text{disol}}$. Halla $\\Lambda_0(\\text{AgCl}) = \\Lambda_0(\\text{AgNO}_3) + \\Lambda_0(\\text{HCl}) - \\Lambda_0(\\text{HNO}_3)$. ¡Ojo: al trabajar en metros ($\\text{m}$), $s = \\kappa / \\Lambda_0$ sale en $\\text{mol m}^{-3}$!',
            solution:
              '**1. Conductividad debida exclusivamente al $\\text{AgCl}$:**\n\n$$\\kappa_{\\text{AgCl}} = (2.68 - 0.86)\\times 10^{-4} = 1.82\\times 10^{-4}\\ \\text{S m}^{-1}$$\n\n**2. Migración independiente de Kohlrausch:**\n\n$$\\Lambda_0(\\text{AgCl}) = (1.33 + 4.26 - 4.21)\\times 10^{-2} = 1.38\\times 10^{-2}\\ \\text{S m}^2\\text{mol}^{-1}$$\n\n**3. Solubilidad molar:**\n\n$$s = \\frac{\\kappa_{\\text{AgCl}}}{\\Lambda_0(\\text{AgCl})} = \\frac{1.82\\times 10^{-4}}{1.38\\times 10^{-2}} = 1.319\\times 10^{-2}\\ \\text{mol m}^{-3} = 1.32\\times 10^{-5}\\ \\text{mol L}^{-1}$$',
            examPattern:
              'En solubilidad por conductimetría: 1) Resta SIEMPRE $\\kappa_{\\text{agua}}$; 2) Si los datos vienen en $\\text{S m}^{-1}$ y $\\text{S m}^2\\text{mol}^{-1}$, divide el cociente final entre $1000$ para dar $\\text{mol L}^{-1}$.',
          },
          {
            id: 'termo-t09-p03',
            title: 'Número de transporte de Ag⁺ mediante celda de Hittorf',
            statement:
              'To measure $t_+(\\text{Ag}^+)$ by the Hittorf method with silver electrodes, an initial solution of $249.6015\\ \\text{g}$ containing $2.1570\\ \\text{g}$ of $\\text{AgNO}_3$ ($M = 169.87\\ \\text{g mol}^{-1}$) is prepared. After electrolysis, $27.8538\\ \\text{g}$ of anodic solution contain $0.2803\\ \\text{g}$ of $\\text{AgNO}_3$. In a copper coulometer in series, $0.0143\\ \\text{g}$ of $\\text{Cu}$ ($M = 63.546\\ \\text{g mol}^{-1}$) are deposited. Compute $t_+(\\text{Ag}^+)$ and $t_-(\\text{NO}_3^-)$.',
            timeLimitMinutes: 15,
            isKeyExercise: true,
            hint: 'Refiere los moles de $\\text{Ag}^+$ en el ánodo a la **masa de agua final del compartimento anódico** ($27.8538 - 0.2803\\ \\text{g}$ de agua). En un ánodo de plata activa se disuelven $+n_e$ moles de $\\text{Ag}^+$ y migran fuera $-t_+ n_e$, luego $\\Delta n_{\\text{Ag}^+}^{\\text{ánodo}} = (1 - t_+)n_e$.',
            solution:
              '**1. Equivalentes de carga $n_e$ en el culombímetro de $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$:**\n\n$$n_e = 2 \\times \\frac{0.0143\\ \\text{g}}{63.546\\ \\text{g mol}^{-1}} = 4.501\\times 10^{-4}\\ \\text{mol de } e^-$$\n\n**2. Moles de $\\text{AgNO}_3$ en el ánodo asociados a la misma masa de agua:**\n- Agua inicial: $249.6015 - 2.1570 = 247.4445\\ \\text{g}$ con $2.1570 / 169.87 = 1.2698\\times 10^{-2}\\ \\text{mol}$ sal.\n- Agua final recogida en el ánodo: $27.8538 - 0.2803 = 27.5735\\ \\text{g}$ de agua.\n- Moles de $\\text{Ag}^+$ que había **inicialmente** en esos $27.5735\\ \\text{g}$ de agua:\n\n$$n_i = 1.2698\\times 10^{-2} \\times \\frac{27.5735}{247.4445} = 1.4150\\times 10^{-3}\\ \\text{mol}$$\n\n- Moles **finales** medidos en el ánodo: $n_f = \\frac{0.2803}{169.87} = 1.6501\\times 10^{-3}\\ \\text{mol}$.\n\n$$\\Delta n_{\\text{ánodo}} = n_f - n_i = +2.351\\times 10^{-4}\\ \\text{mol}$$\n\n**3. Balance en ánodo de plata ($\text{Ag}(s) \\to \\text{Ag}^+ + e^-$):**\nEntran $+n_e$ por oxidación del electrodo y salen $-t_+ n_e$ por migración:\n\n$$\\Delta n_{\\text{ánodo}} = (1 - t_+)n_e \\implies 1 - t_+ = \\frac{2.351\\times 10^{-4}}{4.501\\times 10^{-4}} = 0.522 \\implies t_+(\\text{Ag}^+) = 0.478 \\approx 0.480$$\n\nPor tanto, $t_-(\\text{NO}_3^-) = 1 - 0.480 = 0.520$.',
            examPattern:
              'En Hittorf el agua NO migra ni reacciona: resta siempre la masa de sal a la masa de disolución para comparar moles de ion por la **misma cantidad exacta de agua**.',
          },
          {
            id: 'termo-t09-cond-02',
            title: 'Conductivity · P2: Specific conductivity of pure water from Kw and Kohlrausch\'s law',
            statement:
              'At $25\\ ^\\circ\\text{C}$ the ionic product of water is $K_w = 1.008\\times 10^{-14}$, and the limiting molar conductivities of $\\text{NaOH}$, $\\text{HCl}$, and $\\text{NaCl}$ are $247.80$, $426.16$, and $126.45\\ \\Omega^{-1}\\text{cm}^2\\text{mol}^{-1}$, respectively. Determine the specific conductivity $\\kappa$ of pure water.',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t09-cond-04',
            title: 'Conductivity · P4: Calibration with 0.1 M KCl and solubility product of BaSO₄',
            statement:
              'To calibrate an electrical conductivity meter, the resistance of a $0.1\\ \\text{M}$ $\\text{KCl}$ solution (tabulated conductivity $12.90\\ \\text{mS cm}^{-1}$) is measured as $7.75\\ \\Omega$ at $25\\ ^\\circ\\text{C}$. This cell is then used to determine the solubility product of $\\text{BaSO}_4$: the resistance of a saturated $\\text{BaSO}_4$ solution at $25\\ ^\\circ\\text{C}$ is $33.16\\times 10^3\\ \\Omega$. Compute $K_{ps}$ of $\\text{BaSO}_4$ knowing that the ionic molar conductivities at infinite dilution are $160.0$ and $127.2\\ \\text{S cm}^2\\text{mol}^{-1}$ for $\\text{SO}_4^{2-}$ and $\\text{Ba}^{2+}$, respectively, and the conductivity of pure water is $5.49\\times 10^{-6}\\ \\text{S m}^{-1}$.',
            timeLimitMinutes: 12,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t09-cond-05',
            title: 'Conductivity · P5: Conductimetric titration of 0.005 M H₂SO₄ with 1 M NaOH',
            statement:
              '$100\\ \\text{cm}^3$ of $0.005\\ \\text{M}$ $\\text{H}_2\\text{SO}_4$ are titrated with $1\\ \\text{M}$ $\\text{NaOH}$ while measuring conductivity in a cell with cell constant $k = 0.2\\ \\text{cm}^{-1}$. Neglecting dilution effects and assuming complete dissociation of $\\text{H}_2\\text{SO}_4$, compute:\na) The specific conductivity $\\kappa$ of the initial solution.\nb) The initial resistance $R$ of the solution.\nc) The specific conductivity at the equivalence point and when a $10\\%$ excess of $\\text{NaOH}$ has been added.\n\n**Data — Molar conductivities at $25\\ ^\\circ\\text{C}$ ($\\Omega^{-1}\\text{cm}^2\\text{mol}^{-1}$):** $\\Lambda(\\text{H}_2\\text{SO}_4, 0.005\\ \\text{M}) = 672.4$; $\\Lambda(\\text{Na}_2\\text{SO}_4, 0.005\\ \\text{M}) = 224.8$; $\\Lambda(\\text{NaOH}, 0.001\\ \\text{M}) = 244.5$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t09-cond-06',
            title: 'Conductivity · P6: Limiting molar conductivity Λ₀ of a strong electrolyte from Kohlrausch\'s law',
            statement:
              'The molar conductivity of a strong electrolyte in water at $25\\ ^\\circ\\text{C}$ is $109.9\\ \\Omega^{-1}\\text{cm}^2\\text{mol}^{-1}$ at concentration $6.2\\times 10^{-3}\\ \\text{M}$, and $106.1\\ \\Omega^{-1}\\text{cm}^2\\text{mol}^{-1}$ at concentration $1.5\\times 10^{-2}\\ \\text{M}$. What is the limiting molar conductivity $\\Lambda_0$ of the electrolyte?',
            timeLimitMinutes: 8,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t09-cond-07',
            title: 'Conductivity · P7: Limiting molar conductivity Λ₀ and Ka of acetic acid (Ostwald dilution law)',
            statement:
              'From the following molar conductivity measurements of aqueous acetic acid, determine the limiting molar conductivity $\\Lambda_0$ and the acid dissociation constant $K_a$:\n\n| $c$ ($\\text{mol L}^{-1}$) | $\\Lambda_m$ ($\\text{S cm}^2\\text{mol}^{-1}$) |\n|---|---|\n| $0.000028$ | $210.32$ |\n| $0.000111$ | $127.71$ |\n| $0.001028$ | $48.13$ |\n| $0.009842$ | $16.37$ |\n| $0.019302$ | $11.57$ |',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t09-hittorf-02',
            title: 'Hittorf · P2: Transport numbers of K⁺ and Cl⁻ using Ag–AgCl electrodes',
            statement:
              'A potassium chloride aqueous solution ($0.14941\\%$ w/w) is electrolyzed in a Hittorf cell using $\\text{Ag}$–$\\text{AgCl}$ electrodes at $25\\ ^\\circ\\text{C}$. After the experiment, the cathodic compartment contains $120.99\\ \\text{g}$ of $\\text{KCl}$ solution ($0.19404\\%$ w/w), while $160.24\\ \\text{mg}$ of $\\text{Ag}$ are deposited in a silver coulometer connected in series with the Hittorf cell.\na) Draw a scheme of the Hittorf cell indicating the electrode reactions and ion transport processes.\nb) Write the balances of the anion, cation, and salt in the cathodic compartment.\nc) Compute the transport numbers of the cation ($t_+$) and anion ($t_-$) in this solution.\nd) Explain why $t_+ + t_- = 1$.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t09-hittorf-03',
            title: 'Hittorf · P3: Transport number of Fe(CN)₆⁴⁻ in 1.00 m K₄Fe(CN)₆ with Pt electrodes',
            statement:
              'An aqueous solution of $\\text{K}_4\\text{Fe(CN)}_6$, initially $1.00\\ \\text{m}$, is electrolyzed in a Hittorf cell with $\\text{Pt}$ electrodes. The total charge passed through the circuit is $965.0\\ \\text{C}$. The only anodic reaction is the oxidation of ferrocyanide ($\\text{Fe(CN)}_6^{4-}$) to ferricyanide ($\\text{Fe(CN)}_6^{3-}$). After electrolysis, the solution in the anodic compartment contains $100.0\\ \\text{g}$ of water and is $1.015\\ \\text{m}$ with respect to total $\\text{Fe}$. Determine the number of moles of $\\text{Fe(CN)}_6^{4-}$ that reacted at the anode and that entered or left the anodic compartment, and find the transport number of $\\text{Fe(CN)}_6^{4-}$ (and $\\text{K}^+$) in the solution.',
            timeLimitMinutes: 15,
            hint: '',
            solution: '',
            examPattern: '',
          },
          {
            id: 'termo-t09-hittorf-04',
            title: 'Hittorf · P4: Transport number of [Co(NH₃)₄Cl₂]⁺ in 0.02 M [Co(NH₃)₄Cl₂]Cl',
            statement:
              'The transport number of the complex cation $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$ in a $0.02\\ \\text{M}$ solution of $[\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$ is determined in a Hittorf cell. The anode is $\\text{Ag}$ immersed in $\\text{AgNO}_3$ solution, the central and cathodic compartments contain $0.02\\ \\text{M}$ solution of the complex, and the cathode is an $\\text{Ag}$–$\\text{AgCl}$ electrode. At the end of the experiment, the mass of the silver anode changed by $2.0000\\ \\text{g}$, and the concentration of the complex in the cathodic compartment (volume $150\\ \\text{cm}^3$) is $0.025\\ \\text{M}$. Write the electrode reactions, the gains and losses in each compartment, and determine the transport number of $[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$.',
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
