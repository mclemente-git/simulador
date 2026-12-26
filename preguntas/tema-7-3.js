// Tema 7.3 · Taller de trabajo
// La primera opción es siempre la correcta: la web las baraja.
PREGUNTAS.push(
{
  id: "73-001",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "¿Qué optimiza el algoritmo de Johnson en un taller de trabajo de 2 máquinas?",
  opciones: [
    "El fin del último trabajo, en cualquier máquina",
    "El fin del último trabajo, solo en la máquina A",
    "El fin del último trabajo, solo en la máquina B",
    "La fecha de fin media de todos los trabajos"
  ],
  explicacion: "Minimiza Cmax. Es el único taller de trabajo del temario con método óptimo eficiente.",
  fuente: "Tema 7.3 · diap. 4",
  examen: true
},
{
  id: "73-002",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "¿En qué orden van los grupos en la máquina A?",
  opciones: [
    "{AB}, {A}, {BA}",
    "{BA}, {A}, {AB}",
    "{A}, {AB}, {BA}",
    "{AB}, {BA}, {A}"
  ],
  explicacion: "Primero los que después necesitan B. Al final, los que aún vienen de B.",
  fuente: "Tema 7.3 · diap. 4 y 5"
},
{
  id: "73-003",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "¿En qué orden van los grupos en la máquina B?",
  opciones: [
    "{BA}, {B}, {AB}",
    "{AB}, {B}, {BA}",
    "{B}, {BA}, {AB}",
    "{BA}, {AB}, {B}"
  ],
  explicacion: "Primero los que después necesitan A. Al final, los que aún vienen de A.",
  fuente: "Tema 7.3 · diap. 4 y 5"
},
{
  id: "73-004",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "¿Qué pasa con los trabajos que solo usan una máquina?",
  opciones: [
    "Su orden interno es indiferente",
    "Se ordenan de menor a mayor tiempo",
    "Se ordenan por fecha de entrega",
    "Van siempre los primeros"
  ],
  explicacion: "Se colocan en medio, en cualquier orden, sin afectar a Cmax.",
  fuente: "Tema 7.3 · diap. 4",
  examen: true
},
{
  id: "73-005",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "Al aplicar Johnson al grupo {BA}, ¿qué máquina se toma como primera?",
  opciones: [
    "La B",
    "La A",
    "La más cargada",
    "Cualquiera"
  ],
  explicacion: "Esos trabajos pasan antes por B.",
  fuente: "Tema 7.3 · diap. 4 y 5"
},
{
  id: "73-006",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "¿En qué grupo está un trabajo que pasa primero por el torno (A) y luego por la fresadora (B)?",
  opciones: [
    "{AB}",
    "{BA}",
    "{A}",
    "{B}"
  ],
  explicacion: "El orden de las letras es el orden de la ruta.",
  fuente: "Tema 7.3 · diap. 4"
},
{
  id: "73-007",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "Aplica el método de J(2). ¿Qué secuencia queda en la máquina A?",
  datos: "Ruta A-B: 1 (4, 2)  2 (1, 5)  3 (3, 4)\nRuta B-A: 4 (A 6, B 2)  5 (A 3, B 5)\nSolo A: 6 (2)   Solo B: 7 (3)",
  opciones: [
    "2-3-1-6-4-5",
    "2-3-1-4-5-6",
    "4-5-6-2-3-1",
    "1-2-3-6-4-5"
  ],
  explicacion: "{AB} por Johnson: 2-3-1. Después {A}: 6. Al final {BA}: 4-5.",
  fuente: "Tema 7.3 · diap. 4 y 5"
},
{
  id: "73-008",
  tema: "7.3",
  subtema: "J(2)//Cmax",
  pregunta: "Aplica el método de J(2). ¿Qué secuencia queda en la máquina B?",
  datos: "Ruta A-B: 1 (4, 2)  2 (1, 5)  3 (3, 4)\nRuta B-A: 4 (A 6, B 2)  5 (A 3, B 5)\nSolo A: 6 (2)   Solo B: 7 (3)",
  opciones: [
    "4-5-7-2-3-1",
    "2-3-1-7-4-5",
    "5-4-7-2-3-1",
    "7-4-5-2-3-1"
  ],
  explicacion: "{BA} por Johnson, con B como primera: 4-5. Después {B}: 7. Al final {AB}: 2-3-1.",
  fuente: "Tema 7.3 · diap. 4 y 5"
},
{
  id: "73-009",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué distingue a una regla dinámica?",
  opciones: [
    "Su valor cambia con el instante en que se aplica",
    "Su uso se limita a los talleres de trabajo de 2 máquinas",
    "Garantiza la secuencia óptima",
    "Usa datos de un solo trabajo"
  ],
  explicacion: "DS y WINQ son dinámicas. SOT y LOT son estáticas.",
  fuente: "Tema 7.3 · diap. 6",
  examen: true
},
{
  id: "73-010",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Cuál de estas reglas es estática?",
  opciones: [
    "SOT",
    "DS",
    "WINQ",
    "Ninguna"
  ],
  explicacion: "El tiempo de proceso no cambia con el paso del tiempo.",
  fuente: "Tema 7.3 · diap. 6"
},
{
  id: "73-011",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué es una regla global?",
  opciones: [
    "La que usa datos de varios trabajos o centros",
    "La que se aplica en todas las fábricas",
    "La que solo mira el trabajo que se va a elegir",
    "La que se aplica una vez al año"
  ],
  explicacion: "La regla local solo mira el trabajo o el puesto donde se decide.",
  fuente: "Tema 7.3 · diap. 6"
},
{
  id: "73-012",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué regla minimiza la varianza de los tiempos de espera?",
  opciones: [
    "FIFO",
    "SOT",
    "LIFO",
    "LOT"
  ],
  explicacion: "Quien llega primero se atiende primero, así que las esperas son más parecidas.",
  fuente: "Tema 7.3 · diap. 7 y 15"
},
{
  id: "73-013",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Para qué se usa la regla RANDOM?",
  opciones: [
    "Para compararla con otras reglas",
    "Para equilibrar la carga entre máquinas",
    "Para minimizar la tardanza máxima",
    "Para reducir los cambios de útiles"
  ],
  explicacion: "En la práctica no se usa.",
  fuente: "Tema 7.3 · diap. 7"
},
{
  id: "73-014",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué regla tiende a equilibrar la carga entre máquinas en paralelo?",
  opciones: [
    "LOT",
    "SOT",
    "EDD",
    "FIFO"
  ],
  explicacion: "Coloca antes los trabajos largos y deja los cortos para ajustar.",
  fuente: "Tema 7.3 · diap. 8 y 15"
},
{
  id: "73-015",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "Con SOT, un trabajo largo lleva demasiado tiempo en cola. ¿Qué regla lo corrige?",
  opciones: [
    "SOT truncada",
    "LOT",
    "LIFO",
    "LSU"
  ],
  explicacion: "Si un trabajo espera más de un tiempo t, pasa delante.",
  fuente: "Tema 7.3 · diap. 8",
  examen: true
},
{
  id: "73-016",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué regla elige el trabajo con menos tiempo de proceso pendiente en total?",
  opciones: [
    "LWKR",
    "SOT",
    "LRPT",
    "WINQ"
  ],
  explicacion: "SOT solo mira la operación actual. LWKR suma todas las que quedan.",
  fuente: "Tema 7.3 · diap. 8"
},
{
  id: "73-017",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué regla elige primero la fecha de entrega más próxima?",
  opciones: [
    "EDD",
    "SOT",
    "FIFO",
    "LFJ"
  ],
  explicacion: "EDD es Earliest Due Date.",
  fuente: "Tema 7.3 · diap. 9",
  examen: true
},
{
  id: "73-018",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Cómo se calcula la holgura estática (MS)?",
  opciones: [
    "Fecha de entrega menos instante de llegada a la máquina",
    "Fecha de entrega menos trabajo pendiente e instante actual",
    "Fecha de fin menos fecha de entrega",
    "Tiempo de proceso menos espera"
  ],
  explicacion: "La que resta el trabajo pendiente y el instante actual es la dinámica (DS).",
  fuente: "Tema 7.3 · diap. 9",
  examen: true
},
{
  id: "73-019",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "Un trabajo vence en 40, le quedan 12 h de proceso y ahora es t = 20. ¿Cuál es su holgura dinámica?",
  opciones: [
    "8",
    "20",
    "28",
    "32"
  ],
  explicacion: "40 − 12 − 20 = 8.",
  fuente: "Tema 7.3 · diap. 9",
  examen: true
},
{
  id: "73-020",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "Un trabajo vence en 40 y llegó a la máquina en t = 15. ¿Cuál es su holgura estática?",
  opciones: [
    "25",
    "40",
    "15",
    "55"
  ],
  explicacion: "40 − 15 = 25. No depende del instante actual.",
  fuente: "Tema 7.3 · diap. 9"
},
{
  id: "73-021",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué regla envía antes el trabajo cuya siguiente máquina tiene menos cola?",
  opciones: [
    "WINQ",
    "LSU",
    "LFJ",
    "DS"
  ],
  explicacion: "Busca que ninguna máquina se quede parada.",
  fuente: "Tema 7.3 · diap. 10 y 15",
  examen: true
},
{
  id: "73-022",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué regla prioriza el trabajo con menor tiempo de preparación?",
  opciones: [
    "LSU",
    "LFJ",
    "WINQ",
    "SOT"
  ],
  explicacion: "LSU es Least Set-Up.",
  fuente: "Tema 7.3 · diap. 10",
  examen: true
},
{
  id: "73-023",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué regla prioriza el trabajo que puede ir a menos máquinas?",
  opciones: [
    "LFJ",
    "LSU",
    "WINQ",
    "DS"
  ],
  explicacion: "El trabajo menos flexible pasa primero porque tiene menos alternativas.",
  fuente: "Tema 7.3 · diap. 10",
  examen: true
},
{
  id: "73-024",
  tema: "7.3",
  subtema: "Reglas de prioridad",
  pregunta: "¿Qué trabajo elige la regla DS en t = 10?",
  datos: "Trabajo                A   B   C\nFecha de entrega      30  24  22\nProceso pendiente      8   9   3",
  opciones: [
    "B",
    "A",
    "C",
    "Cualquiera"
  ],
  explicacion: "Las holguras son A: 30 − 8 − 10 = 12, B: 24 − 9 − 10 = 5 y C: 22 − 3 − 10 = 9.",
  fuente: "Tema 7.3 · diap. 9"
},
{
  id: "73-025",
  tema: "7.3",
  subtema: "Estudio de Nanot",
  pregunta: "¿Qué influye más en el resultado, según Nanot?",
  opciones: [
    "La regla utilizada",
    "El número de máquinas",
    "La configuración del taller",
    "El tamaño del taller"
  ],
  explicacion: "La configuración también influye, pero menos que la regla.",
  fuente: "Tema 7.3 · diap. 13",
  examen: true
},
{
  id: "73-026",
  tema: "7.3",
  subtema: "Estudio de Nanot",
  pregunta: "¿Qué factor del taller afecta al rendimiento, según Nanot?",
  opciones: [
    "La congestión",
    "El tamaño",
    "El número de operarios",
    "La antigüedad"
  ],
  explicacion: "El tamaño no es significativo. La congestión sí.",
  fuente: "Tema 7.3 · diap. 13"
},
{
  id: "73-027",
  tema: "7.3",
  subtema: "Estudio de Nanot",
  pregunta: "¿Qué regla da el menor tiempo medio de flujo en el estudio de Nanot?",
  opciones: [
    "SOT",
    "FIFO",
    "LIFO",
    "EDD"
  ],
  explicacion: "SOT supera a todas hasta el 90 % del tiempo de simulación.",
  fuente: "Tema 7.3 · diap. 13",
  examen: true
},
{
  id: "73-028",
  tema: "7.3",
  subtema: "Estudio de Nanot",
  pregunta: "¿Cuál es el inconveniente de SOT, según Nanot?",
  opciones: [
    "Puede retrasar mucho algunos trabajos concretos",
    "Tiene el mayor tiempo medio de flujo",
    "Solo funciona con una máquina",
    "Necesita conocer las colas de otras máquinas"
  ],
  explicacion: "Los trabajos largos pueden quedarse esperando. SOT truncada lo reduce.",
  fuente: "Tema 7.3 · diap. 13 y 14"
},
{
  id: "73-029",
  tema: "7.3",
  subtema: "Estudio de Nanot",
  pregunta: "¿Qué regla minimiza el porcentaje de trabajos retrasados, según Nanot?",
  opciones: [
    "DS",
    "LIFO",
    "RANDOM",
    "LOT"
  ],
  explicacion: "Es la regla de holgura dinámica.",
  fuente: "Tema 7.3 · diap. 14"
},
{
  id: "73-030",
  tema: "7.3",
  subtema: "Estudio de Nanot",
  pregunta: "¿Qué ventaja tienen FIFO y EDD frente a SOT, según Nanot?",
  opciones: [
    "Menor desviación típica",
    "Menor tiempo medio de flujo",
    "Menor inventario medio",
    "Menor cálculo de capacidad"
  ],
  explicacion: "Los tiempos son más parecidos entre trabajos, aunque la media sea peor.",
  fuente: "Tema 7.3 · diap. 14"
},
{
  id: "73-031",
  tema: "7.3",
  subtema: "Estudio de Nanot",
  pregunta: "¿Cuándo ayuda FIFO a reducir los trabajos retrasados, según Nanot?",
  opciones: [
    "Con poca congestión",
    "Con mucha congestión",
    "Con más de 8 centros",
    "En ningún caso"
  ],
  explicacion: "En talleres poco cargados, atender por orden de llegada funciona bien.",
  fuente: "Tema 7.3 · diap. 14"
},
{
  id: "73-032",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "¿A qué talleres se pueden aplicar las técnicas de lanzamiento?",
  opciones: [
    "A cualquier configuración",
    "Solo a talleres de trabajo",
    "Solo a talleres de flujo",
    "Solo a máquinas en paralelo"
  ],
  explicacion: "Simulan el avance del taller, sea cual sea su configuración.",
  fuente: "Tema 7.3 · diap. 16",
  examen: true
},
{
  id: "73-033",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "¿Qué permiten las técnicas de lanzamiento?",
  opciones: [
    "Comparar el efecto de distintas reglas",
    "Obtener siempre el Cmax óptimo del taller",
    "Optimizar cualquier medida",
    "Eliminar los tiempos de preparación"
  ],
  explicacion: "Ninguna regla es la mejor en todos los casos, así que conviene compararlas.",
  fuente: "Tema 7.3 · diap. 16",
  examen: true
},
{
  id: "73-034",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "¿Qué representa f con subíndice j?",
  opciones: [
    "Cuándo queda libre la máquina j",
    "Cuándo termina por completo el trabajo j",
    "El tiempo de flujo del trabajo j",
    "El número de trabajos en la máquina j"
  ],
  explicacion: "Es la disponibilidad de la máquina.",
  fuente: "Tema 7.3 · diap. 18",
  examen: true
},
{
  id: "73-035",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "¿Qué representa rp de un trabajo en una máquina?",
  opciones: [
    "Cuándo puede empezar en ella",
    "Cuándo llegó por primera vez al taller",
    "Su fecha de entrega",
    "El tiempo que le queda"
  ],
  explicacion: "Es el máximo entre la llegada del trabajo y el momento en que la máquina queda libre.",
  fuente: "Tema 7.3 · diap. 18",
  examen: true
},
{
  id: "73-036",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "Un trabajo llega en t = 8 y la máquina queda libre en t = 10. ¿Cuándo puede empezar?",
  opciones: [
    "10",
    "8",
    "18",
    "2"
  ],
  explicacion: "rp = máx(8, 10) = 10.",
  fuente: "Tema 7.3 · diap. 18"
},
{
  id: "73-037",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "La máquina queda libre en t = 10. ¿Entre qué trabajos se aplica la regla?",
  datos: "Trabajo   A   B   C\nLlegada   5  12   8",
  opciones: [
    "A y C",
    "A, B y C",
    "Solo A",
    "Solo B"
  ],
  explicacion: "A y C pueden empezar en 10. B no llega hasta 12 y haría esperar a la máquina.",
  fuente: "Tema 7.3 · diap. 18"
},
{
  id: "73-038",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "Hay varias máquinas con trabajo pendiente. ¿Cuál se programa primero?",
  opciones: [
    "La que puede empezar antes",
    "La que tiene más carga",
    "La que tiene menos trabajos",
    "La última de la ruta"
  ],
  explicacion: "Se elige la de menor instante posible de inicio. Si hay empate, vale cualquiera.",
  fuente: "Tema 7.3 · diap. 18"
},
{
  id: "73-039",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "¿Cuándo se decide el siguiente trabajo en un programa sin retraso?",
  opciones: [
    "Cada vez que una máquina queda libre",
    "Una vez al principio del día",
    "Cuando se retrasa un pedido",
    "Cuando se vacía el taller"
  ],
  explicacion: "La máquina no espera si hay algún trabajo que pueda empezar.",
  fuente: "Tema 7.3 · diap. 16"
},
{
  id: "73-040",
  tema: "7.3",
  subtema: "Algoritmo de lanzamiento",
  pregunta: "Un trabajo empieza en 10, con 2 h de preparación y 6 h de proceso. ¿Cuándo llega a su siguiente máquina?",
  opciones: [
    "En 18",
    "En 16",
    "En 12",
    "En 10"
  ],
  explicacion: "Acaba en 10 + 2 + 6 = 18. Esa es su llegada a la siguiente.",
  fuente: "Tema 7.3 · diap. 18"
}
);
