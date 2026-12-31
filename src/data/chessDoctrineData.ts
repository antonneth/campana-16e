export interface ThinkingStepItem {
  step: number;
  title: string;
  shortAction: string;
  detail: string;
}

export interface PhilosophyPrincipleItem {
  num: number;
  roman: string;
  title: string;
  body: string;
}

export interface AcademyRuleItem {
  num: number;
  category: string;
  rule: string;
  why: string;
  exception: string;
}

export const KASPAROV_THESIS = {
  eyebrow: 'Principio Rector · Comprensión sobre Jugada Aislada',
  headline: 'Comprender la posición antes de calcular',
  quote:
    '«En la vida y en el ajedrez no marca la diferencia quien hace puntualmente la mejor jugada, sino quien mejor la entiende.»',
  author: 'Garry Kasparov',
  body: 'El objetivo de este entorno no es acumular partidas rápidas por impulso, sino aprender a entender las posiciones de verdad — tanto en su dimensión táctica y dinámica como estratégica y posicional.',
};

export const POSITION_TRAFFIC_LIGHT = [
  {
    id: 'red',
    dotHex: '#EF4444',
    badge: 'Amenaza activa',
    condition: 'Hay amenaza del rival',
    action: 'Primero defensa y profilaxis',
  },
  {
    id: 'yellow',
    dotHex: '#F59E0B',
    badge: 'Equilibrio sin amenaza',
    condition: 'No hay amenazas directas',
    action: '¿Qué plan pide la estructura?',
  },
  {
    id: 'green',
    dotHex: '#10B981',
    badge: 'Rumbo definido',
    condition: 'Ya hay plan claro',
    action: 'Mejora la peor pieza',
  },
] as const;

export const THINKING_LADDER_7_STEPS: ThinkingStepItem[] = [
  {
    step: 1,
    title: 'Evalúa',
    shortAction: '¿Quién está mejor y es dinámica o tranquila?',
    detail:
      'Centro, alfiles, casillas, debilidades, columnas, actividad, reyes: quién está mejor y por qué. ¿La posición es dinámica o tranquila?',
  },
  {
    step: 2,
    title: 'La idea del rival',
    shortAction: 'Profilaxis antes que ideas propias',
    detail:
      'Su plan y sus amenazas más peligrosos: la profilaxis antes que las ideas propias.',
  },
  {
    step: 3,
    title: 'Mis piezas',
    shortAction: 'Detecta la peor pieza y su destino',
    detail:
      'Qué hace cada una, cuál es la peor y adónde debe ir. De ahí salen los motivos.',
  },
  {
    step: 4,
    title: 'Plan de 2–3 puntos',
    shortAction: 'Tareas concretas, no una idea vaga',
    detail:
      'No una «idea eterna», sino tareas concretas una tras otra.',
  },
  {
    step: 5,
    title: 'Candidatas y descarte',
    shortAction: 'Amenazas primero; fuera jugadas sin objetivo',
    detail:
      'Primero las jugadas que amenazan; en posición dinámica descartamos sin calcular las pasivas. Cada jugada tiene un objetivo.',
  },
  {
    step: 6,
    title: 'Cálculo claro',
    shortAction: 'Una línea cada vez hasta evaluar (+ / = / −)',
    detail:
      'Una línea cada vez, hasta el final, con la evaluación del resultado (+ / = / −).',
  },
  {
    step: 7,
    title: 'Prueba de solidez y decisión',
    shortAction: 'Mejor réplica rival, contratáctica y firmeza',
    detail:
      'La mejor respuesta del rival y la contratáctica. Si la jugada es sólida, se juega con firmeza, sin volver a comprobar.',
  },
];

export const PHILOSOPHY_7_PRINCIPLES: PhilosophyPrincipleItem[] = [
  {
    num: 1,
    roman: 'I',
    title: 'Primero comprender, después calcular',
    body: 'Antes de calcular, el alumno revisa las piezas, la estructura y las amenazas. La comprensión descarta jugadas sobrantes; el cálculo comprueba las demás.',
  },
  {
    num: 2,
    roman: 'II',
    title: 'Las reglas son apoyo, no jaula',
    body: 'El Código da seguridad en el 90% de las posiciones. La fuerza del maestro es reconocer ese 10% donde hay que romper la regla.',
  },
  {
    num: 3,
    roman: 'III',
    title: 'Ver más claro, no más lejos',
    body: 'Al jugador fuerte no lo distingue la profundidad de cálculo, sino que las variantes no se le mezclan. Se calcula a fondo solo en 2–3 momentos críticos de la partida.',
  },
  {
    num: 4,
    roman: 'IV',
    title: 'Recuerda al rival',
    body: 'Cada jugada se comprueba con la pregunta «¿qué responderá?». El mejor ataque falla si el rival tiene su propio golpe.',
  },
  {
    num: 5,
    roman: 'V',
    title: 'La actividad vale más que el material',
    body: 'La iniciativa, el tiempo y el espacio para las piezas a menudo valen más que un peón. Mejor luchar y perder que perder sin hacer nada.',
  },
  {
    num: 6,
    roman: 'VI',
    title: 'La partida no termina hasta que termina',
    body: 'Con ventaja: no apresurarse ni relajarse. Con mala posición: no desanimarse y buscar todos los recursos.',
  },
  {
    num: 7,
    roman: 'VII',
    title: 'Aprendemos de nuestras partidas',
    body: 'El principal manual del alumno son sus propias partidas. De cada una queda una conclusión: no «jugué mal», sino «ahora conozco este recurso».',
  },
];

export const ACADEMY_24_RULES: AcademyRuleItem[] = [
  {
    num: 1,
    category: 'Centro',
    rule: 'Si podemos ocupar el centro con peones, lo ocupamos. El rival sufre el «Efecto acuario»: muchas piezas y pocas buenas casillas.',
    why: 'Los peones centrales controlan las casillas de salto del rival y dan movilidad libre a nuestras piezas entre ambos flancos.',
    exception: 'Sistemas hipermodernos donde dejamos ocupar el centro solo si podemos golpearlo y minarlo de inmediato con piezas y rupturas laterales.',
  },
  {
    num: 2,
    category: 'Centro',
    rule: 'Ocupado el centro, refuérzalo y mantenlo con peones y piezas.',
    why: 'Un centro amplio sin sostén se convierte en objetivo de ataque en lugar de fortaleza.',
    exception: 'Cuando una transformación concreta (cambio hacia ataque directo al rey o final ganador) da una ventaja superior y calculada.',
  },
  {
    num: 3,
    category: 'Centro',
    rule: 'Avanzar los peones centrales (e5, d5) solo con un motivo de peso: material, debilidad, ataque, espacio, tiempo.',
    why: 'La tensión central ata al rival; avanzar prematuramente cede casillas detrás del peón y libera sus contragolpes.',
    exception: 'Ruptura táctica directa que abre líneas decisivas sobre un rey sin enrocar.',
  },
  {
    num: 4,
    category: 'Casillas',
    rule: 'No debilitamos casillas para siempre con jugadas de peón sin un motivo de peso.',
    why: 'Los peones no retroceden: cada avance deja huecos permanentes en las diagonales y casillas laterales.',
    exception: 'Ganancia forzada de espacio crítico o bloqueo definitivo de la única ruptura liberadora del oponente.',
  },
  {
    num: 5,
    category: 'Tiempo',
    rule: 'Si hay una jugada con tiempo, la hacemos, siempre que no perdamos las casillas e5/d5.',
    why: 'Desarrollar atacando acelera la iniciativa y obliga al rival a responder en vez de ejecutar su plan.',
    exception: 'Cuando la jugada «con tiempo» empuja a la pieza rival hacia una casilla aún mejor o cede un puesto central irreversible.',
  },
  {
    num: 6,
    category: 'Tiempo',
    rule: 'Al elegir «centro o tiempo»: primero el tiempo, luego el centro.',
    why: 'En posiciones abiertas o de desarrollo incompleto, un tiempo de ventaja permite golpear antes de que el centro rival se consolide.',
    exception: 'Posiciones completamente cerradas donde los tiempos pierden urgencia frente a la estructura fija.',
  },
  {
    num: 7,
    category: 'Alfiles',
    rule: 'Evaluamos la posición tras cada jugada, ante todo los alfiles. No encerramos nuestros alfiles.',
    why: 'Un alfil atrapado detrás de su propia cadena de peones actúa como un peón grande y deja débil todo un color de casillas.',
    exception: 'Cierre temporal del centro cuando el alfil tiene vía clara de reciclaje exterior o prepara ataque de flanco.',
  },
  {
    num: 8,
    category: 'Alfil y caballo',
    rule: 'En posición abierta el alfil es más fuerte que el caballo; lo cambiamos por un caballo solo a cambio de ventaja.',
    why: 'A largo alcance y con juego en ambos flancos, el alfil barre diagonales simultáneas donde el caballo tarda varios tiempos.',
    exception: 'Daño estructural permanente al rival (peones doblados aislados graves), ganancia de peón limpio o ataque directo de mate.',
  },
  {
    num: 9,
    category: 'Alfil y caballo',
    rule: 'En posición cerrada y contra un alfil malo el caballo es más fuerte; no lo cambiamos por el alfil malo del rival.',
    why: 'El caballo salta por encima del bloqueo y domina las casillas del color que el alfil malo jamás puede tocar.',
    exception: 'Transición forzada a un final de peones ganado tras la simplificación.',
  },
  {
    num: 10,
    category: 'Táctica',
    rule: 'No nos ponemos bajo clavadas; si podemos clavar, clavamos. Lema: «La clavada es la causa más frecuente de derrota».',
    why: 'Una pieza clavada pierde su capacidad defensiva real y permite acumular presión con peones y piezas menores.',
    exception: 'Clavadas falsas donde disponemos de un contragolpe intermedio con jaque o desclavada táctica ganadora.',
  },
  {
    num: 11,
    category: 'Desarrollo',
    rule: 'El centro lo defienden mejor los caballos en c3/f3 (c6/f6); ante amenaza de clavada, a3/h3 (a6/h6).',
    why: 'Desde c3/f3 los caballos ejercen máximo control sobre d4, e4, d5 y e5 sin obstruir líneas.',
    exception: 'Esquemas donde se requiere primero el avance del peón c (c4/c5) antes de colocar el caballo detrás.',
  },
  {
    num: 12,
    category: 'Desarrollo',
    rule: 'El caballo de b1 sale después de c4; sin c4: c3, alfil a f4/g5 y luego Cd2 (con negras, en espejo).',
    why: 'En aperturas de peón dama, bloquear el peón c en c2 con Cc3 sin haber jugado c4 resta presión sobre d5/e4.',
    exception: 'Sistemas hiperagresivos con enroque largo rápido (Ataque Veresov/Jobava) donde Cc3 busca salto táctico inmediato.',
  },
  {
    num: 13,
    category: 'Desarrollo',
    rule: 'Primero caballos, luego alfiles, sin encerrarlos.',
    why: 'Los caballos casi siempre conocen pronto su mejor casilla natural, mientras los alfiles esperan ver adónde apunta el rival.',
    exception: 'Cuando desarrollar el alfil primero evita que quede encerrado por un e3/d6 inminente.',
  },
  {
    num: 14,
    category: 'Rey',
    rule: 'Si nada amenaza al rey, esperamos la decisión del rival y enrocamos hacia el mismo lado.',
    why: 'Mantener flexibilidad evita regalar al rival un objetivo fijo para lanzar avalancha de peones.',
    exception: 'Cuando el centro está a punto de abrirse y retrasar el enroque un solo turno expone al rey en la columna e.',
  },
  {
    num: 15,
    category: 'Rey',
    rule: 'Con enroques opuestos no movemos los peones delante de nuestro rey; buscamos el contraataque.',
    why: 'Todo peón avanzado frente a nuestro propio enroque crea un «gancho» que abre líneas mucho más rápido al ataque enemigo.',
    exception: 'Frenar físicamente la ruptura final del rival cuando nuestro ataque en el otro flanco ya llega un tiempo antes.',
  },
  {
    num: 16,
    category: 'Debilidades',
    rule: 'Creamos debilidades al rival y las explotamos: bloqueamos el peón aislado, cambiamos los defensores de los peones colgantes, le dejamos su alfil malo, mantenemos la columna abierta e invadimos la «fila glotona».',
    why: 'Las debilidades estáticas atan las piezas rivales a tareas pasivas y preparan la entrada decisiva en séptima/segunda fila.',
    exception: 'Si el rival logra dinamismo extremo que compensa su debilidad con ataque directo contra nuestro rey.',
  },
  {
    num: 17,
    category: 'Apertura',
    rule: 'No movemos dos veces la misma pieza si nada la amenaza.',
    why: 'Cada repetición regala un tiempo de desarrollo mientras el resto del ejército sigue dormido en la primera fila.',
    exception: 'Castigar un error grave del rival ganando material seguro o impidiendo su enroque.',
  },
  {
    num: 18,
    category: 'Valor',
    rule: 'Dos piezas menores son en la mayoría de los casos más fuertes que una torre.',
    why: 'En el medio juego dos piezas coordinan ataque doble sobre un mismo punto donde una sola torre no puede defender ni atacar sola.',
    exception: 'Finales muy abiertos sin piezas menores adicionales donde la torre junto a dos peones pasados ligados se impone.',
  },
  {
    num: 19,
    category: 'Cambios',
    rule: 'Con ventaja, cambiamos primero la pieza más activa del rival.',
    why: 'Eliminar la única fuente de contrajuego enemigo convierte la ventaja técnica en una victoria limpia sin sobresaltos.',
    exception: 'Cuando tenemos ataque de mate directo y conservar atacantes remata la partida de inmediato.',
  },
  {
    num: 20,
    category: 'Cambios',
    rule: 'En desventaja no cambiamos nuestras piezas activas; buscamos juego activo, incluso sacrificando un peón por contrajuego.',
    why: 'Simplificar con desventaja facilita la técnica del rival; las complicaciones activas obligan al oponente a resolver problemas.',
    exception: 'Cambiar piezas hacia un final teórico de tablas exactas (por ejemplo, alfiles de distinto color puros o ahogado/fortaleza).',
  },
  {
    num: 21,
    category: 'Apertura',
    rule: 'No sacamos pronto la dama al campo rival, ni siquiera por un peón.',
    why: 'La dama expuesta sirve de diana para que las piezas menores rivales se desarrollen ganando tiempos sobre ella.',
    exception: 'Variantes concretas completamente calculadas donde el rival no tiene forma de ganar tiempos ni abrir líneas sobre nuestro centro.',
  },
  {
    num: 22,
    category: 'Pensamiento',
    rule: 'Regla de la segunda jugada: encontraste una jugada, busca otra y compáralas.',
    why: 'Como decía Lasker: cuando ves una buena jugada, detente y busca una mejor. Evita el impulso superficial.',
    exception: 'Única jugada legal o recaptura forzada evidente con apuro extremo de reloj.',
  },
  {
    num: 23,
    category: 'Pensamiento',
    rule: 'Capturar no es automático: primero buscamos una jugada intermedia y comparamos todas las formas de capturar.',
    why: 'Un jaque intermedio (zwischenzug), amenaza mayor o captura hacia el centro suele cambiar por completo la evaluación.',
    exception: 'Recaptura única donde cualquier jugada intermedia permite escapar a la pieza atacada con ganancia rival.',
  },
  {
    num: 24,
    category: 'Carácter',
    rule: 'Lo principal: con ventaja decisiva, no apresurarse; con mala posición, no desanimarse y luchar hasta el final.',
    why: 'Más partidas se pierden por relajación con ventaja o rendición anímica prematura que por falta de conocimientos teóricos.',
    exception: 'Esta regla no tiene excepción: la entereza se mantiene desde la jugada 1 hasta el apretón de manos.',
  },
];
