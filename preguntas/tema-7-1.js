// Tema 7.1 · Programación en una máquina
// La primera opción es siempre la correcta: la web las baraja.
PREGUNTAS.push(
{
  id: "71-001",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿Qué tres decisiones incluye la programación?",
  opciones: [
    "Carga, secuenciación y temporización",
    "Previsión, aprovisionamiento y entrega",
    "Diseño, desarrollo y control",
    "Lanzamiento, control y entrega"
  ],
  explicacion: "El lanzamiento y el control vienen después de programar.",
  fuente: "Tema 7.1 · diap. 8 y 9"
},
{
  id: "71-002",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿En qué consiste la carga o asignación?",
  opciones: [
    "En decidir qué máquina hace cada orden",
    "En decidir en qué orden se procesan las órdenes",
    "En fijar las horas de inicio y fin",
    "En emitir las órdenes a planta"
  ],
  explicacion: "El orden es la secuenciación y las horas son la temporización.",
  fuente: "Tema 7.1 · diap. 9",
  examen: true
},
{
  id: "71-003",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿En qué consiste la secuenciación?",
  opciones: [
    "En fijar el orden de paso por cada recurso",
    "En elegir el recurso de cada orden",
    "En calcular el inicio y el fin de cada operación",
    "En reservar los materiales"
  ],
  explicacion: "Establece la prioridad de las órdenes en cada máquina.",
  fuente: "Tema 7.1 · diap. 9",
  examen: true
},
{
  id: "71-004",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿Cómo se llama fijar el inicio y el fin de cada operación?",
  opciones: [
    "Temporización",
    "Secuenciación",
    "Carga",
    "Lanzamiento"
  ],
  explicacion: "También se llama programación detallada a capacidad finita.",
  fuente: "Tema 7.1 · diap. 9"
},
{
  id: "71-005",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿Qué fase conecta el sistema de gestión con la planta?",
  opciones: [
    "El lanzamiento",
    "La temporización",
    "La carga",
    "La secuenciación"
  ],
  explicacion: "Convierte las órdenes planificadas en órdenes emitidas.",
  fuente: "Tema 7.1 · diap. 10",
  examen: true
},
{
  id: "71-006",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿Cuál es uno de los objetivos de la programación?",
  opciones: [
    "Cumplir las fechas del plan maestro",
    "Reducir los costes de contratación",
    "Simplificar la lista de materiales",
    "Elegir la estrategia de posicionamiento"
  ],
  explicacion: "También busca reducir inventario en curso y aprovechar los recursos.",
  fuente: "Tema 7.1 · diap. 9",
  examen: true
},
{
  id: "71-007",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "Hay 20 órdenes en una máquina. ¿Por qué no se enumeran todas las secuencias?",
  opciones: [
    "Porque 20! es una cantidad inabordable",
    "Porque todas dan el mismo Cmed",
    "Porque hace falta más de una máquina",
    "Porque no hay medida para compararlas"
  ],
  explicacion: "Con 20 órdenes hay unas 2,4 · 10^18 secuencias.",
  fuente: "Tema 7.1 · diap. 22 y 23"
},
{
  id: "71-008",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿Qué ofrece una heurística?",
  opciones: [
    "Una solución razonable en poco tiempo",
    "La solución óptima garantizada",
    "La lista de todas las soluciones",
    "Las fechas de entrega de los clientes"
  ],
  explicacion: "Renuncia a garantizar el óptimo a cambio de rapidez.",
  fuente: "Tema 7.1 · diap. 24 y 25",
  examen: true
},
{
  id: "71-009",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿Cuál de estas es una hipótesis del modelo básico?",
  opciones: [
    "Una operación empezada no se interrumpe",
    "Las máquinas pueden averiarse",
    "Un trabajo puede estar en dos máquinas a la vez",
    "Los tiempos de proceso son aleatorios"
  ],
  explicacion: "El modelo supone máquinas disponibles, datos conocidos y operaciones sin cortes.",
  fuente: "Tema 7.1 · diap. 26"
},
{
  id: "71-010",
  tema: "7.1",
  subtema: "Conceptos",
  pregunta: "¿Dónde se incluye el tiempo de preparación en el modelo básico?",
  opciones: [
    "En el tiempo de proceso",
    "En la fecha de entrega",
    "En el tiempo de espera",
    "No existe, siempre es nulo en la realidad"
  ],
  explicacion: "Se supone independiente de la secuencia, así que se suma al proceso.",
  fuente: "Tema 7.1 · diap. 26"
},
{
  id: "71-011",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué significa h(3,2) = 1?",
  opciones: [
    "La primera operación del trabajo 3 se hace en la máquina 2",
    "La tercera operación del trabajo 2 se hace en la máquina 1",
    "La primera operación del trabajo 2 se hace en la máquina 3",
    "El trabajo 3 tarda 1 hora en la máquina 2"
  ],
  explicacion: "h(i,j) es el número de operación del trabajo i que se hace en la máquina j.",
  fuente: "Tema 7.1 · diap. 28 y 29",
  examen: true
},
{
  id: "71-012",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué significa p con subíndices 2,4,1 = 9?",
  opciones: [
    "La operación 2 del trabajo 4 en la máquina 1 dura 9",
    "La operación 4 del trabajo 2 en la máquina 1 dura 9",
    "La operación 1 del trabajo 4 en la máquina 2 dura 9",
    "La operación 2 del trabajo 1 en la máquina 4 dura 9"
  ],
  explicacion: "El orden de los subíndices es operación, trabajo y máquina.",
  fuente: "Tema 7.1 · diap. 28 y 29",
  examen: true
},
{
  id: "71-013",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué se sabe si p con subíndices 1,3,2 vale 6?",
  opciones: [
    "La primera operación del trabajo 3 se hace en la máquina 2",
    "La tercera operación del trabajo 2 se hace en la máquina 1",
    "La primera operación del trabajo 2 se hace en la máquina 3",
    "La segunda operación del trabajo 3 se hace en la máquina 1"
  ],
  explicacion: "Operación 1, trabajo 3, máquina 2, con una duración de 6.",
  fuente: "Tema 7.1 · diap. 28 y 29",
  examen: true
},
{
  id: "71-014",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué significa d con subíndice 3 = 15?",
  opciones: [
    "El trabajo 3 debe acabar en 15",
    "El trabajo 3 está disponible en 15",
    "El trabajo 3 dura 15",
    "El trabajo 3 espera 15"
  ],
  explicacion: "d es la fecha de entrega. La disponibilidad es r.",
  fuente: "Tema 7.1 · diap. 28 y 29",
  examen: true
},
{
  id: "71-015",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué significa w minúscula con subíndice 2 = 4?",
  opciones: [
    "La importancia del trabajo 2 es 4",
    "El trabajo 2 espera 4 horas",
    "El trabajo 2 termina en 4",
    "El trabajo 2 tarda 4 horas"
  ],
  explicacion: "La w minúscula es el peso. La W mayúscula es la espera.",
  fuente: "Tema 7.1 · diap. 28 y 29",
  examen: true
},
{
  id: "71-016",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué representa r con subíndice i?",
  opciones: [
    "Desde cuándo está disponible el trabajo i",
    "Cuándo debe entregarse el trabajo i",
    "Cuánto se retrasa el trabajo i",
    "En qué máquina empieza el trabajo i"
  ],
  explicacion: "Antes de ese instante no se puede procesar.",
  fuente: "Tema 7.1 · diap. 28"
},
{
  id: "71-017",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "En la codificación α/β/γ, ¿qué indica γ?",
  opciones: [
    "El criterio de eficiencia",
    "El número de trabajos",
    "La configuración del taller",
    "Las restricciones"
  ],
  explicacion: "α es la configuración, β las restricciones y γ el objetivo.",
  fuente: "Tema 7.1 · diap. 42",
  examen: true
},
{
  id: "71-018",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué problema es F3//Cmax?",
  opciones: [
    "Taller de flujo con 3 máquinas, minimizando el fin máximo",
    "Taller de trabajo con 3 máquinas, minimizando el fin máximo",
    "Tres máquinas en paralelo, minimizando el fin máximo",
    "Taller de flujo con 3 trabajos, minimizando la tardanza"
  ],
  explicacion: "F es taller de flujo y el 3 es el número de máquinas.",
  fuente: "Tema 7.1 · diap. 42"
},
{
  id: "71-019",
  tema: "7.1",
  subtema: "Notación",
  pregunta: "¿Qué configuración representa J(m)?",
  opciones: [
    "Taller de trabajo",
    "Taller de flujo",
    "Máquinas en paralelo",
    "Máquina única"
  ],
  explicacion: "J viene de job shop. F es flow shop y P, Q y R son máquinas en paralelo.",
  fuente: "Tema 7.1 · diap. 42"
},
{
  id: "71-020",
  tema: "7.1",
  subtema: "Tipos de taller",
  pregunta: "¿Qué caracteriza a un taller de trabajo?",
  opciones: [
    "Los trabajos pueden tener rutas distintas",
    "Todos los trabajos siguen exactamente la misma ruta",
    "Cada trabajo tiene una sola operación",
    "Solo hay una máquina"
  ],
  explicacion: "Si todos comparten ruta, es un taller de flujo.",
  fuente: "Tema 7.1 · diap. 31",
  examen: true
},
{
  id: "71-021",
  tema: "7.1",
  subtema: "Tipos de taller",
  pregunta: "Todos los trabajos pasan por corte, pintura y montaje, en ese orden. ¿Qué taller es?",
  opciones: [
    "Taller de flujo",
    "Taller de trabajo",
    "Máquinas en paralelo",
    "Máquina única"
  ],
  explicacion: "Misma ruta para todos y una máquina por operación.",
  fuente: "Tema 7.1 · diap. 31",
  examen: true
},
{
  id: "71-022",
  tema: "7.1",
  subtema: "Tipos de taller",
  pregunta: "Es un taller de flujo, pero la pintura tiene dos cabinas iguales. ¿Qué taller es?",
  opciones: [
    "Taller de flujo híbrido",
    "Taller de trabajo",
    "Taller de flujo de permutación",
    "Máquinas en paralelo"
  ],
  explicacion: "Alguna operación se puede hacer en varias máquinas.",
  fuente: "Tema 7.1 · diap. 31",
  examen: true
},
{
  id: "71-023",
  tema: "7.1",
  subtema: "Tipos de taller",
  pregunta: "Cada orden tiene una sola operación y se puede hacer en cualquiera de cuatro máquinas. ¿Qué taller es?",
  opciones: [
    "Máquinas en paralelo",
    "Taller de flujo",
    "Taller de trabajo",
    "Taller de flujo híbrido"
  ],
  explicacion: "Una operación por trabajo y varias máquinas posibles.",
  fuente: "Tema 7.1 · diap. 31",
  examen: true
},
{
  id: "71-024",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "Un trabajo acaba en 12 y se entregaba en 15. ¿Cuánto valen su tardanza L y su retraso T?",
  opciones: [
    "L = −3 y T = 0",
    "L = 3 y T = 3",
    "L = 0 y T = 3",
    "L = −3 y T = 3"
  ],
  explicacion: "L = C − d puede ser negativa. T = máx(0, L) no lo es nunca.",
  fuente: "Tema 7.1 · diap. 34"
},
{
  id: "71-025",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "¿Cuál de estas medidas puede ser negativa?",
  opciones: [
    "La tardanza L",
    "El retraso T",
    "El adelanto E",
    "El tiempo de flujo F"
  ],
  explicacion: "L = C − d es negativa cuando el trabajo acaba antes de su fecha.",
  fuente: "Tema 7.1 · diap. 34"
},
{
  id: "71-026",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "¿Qué mide Cmax?",
  opciones: [
    "El instante en que acaba el último trabajo",
    "El tiempo medio que pasan los trabajos en el taller",
    "El mayor retraso",
    "El número de trabajos retrasados"
  ],
  explicacion: "Es el máximo de las fechas de fin.",
  fuente: "Tema 7.1 · diap. 35",
  examen: true
},
{
  id: "71-027",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "¿Qué mide F con subíndice i?",
  opciones: [
    "El tiempo que pasa en el taller",
    "La fecha en que se debe entregar",
    "El adelanto con el que termina",
    "El tiempo que está en proceso, sin esperas"
  ],
  explicacion: "F = C − r. Incluye proceso y esperas.",
  fuente: "Tema 7.1 · diap. 33",
  examen: true
},
{
  id: "71-028",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "¿Qué mide U con subíndice j?",
  opciones: [
    "La utilización de la máquina j",
    "La urgencia del trabajo j",
    "El número de trabajos en la máquina j",
    "El retraso de la máquina j"
  ],
  explicacion: "Es la suma de tiempos de proceso en la máquina dividida entre Cmax.",
  fuente: "Tema 7.1 · diap. 33",
  examen: true
},
{
  id: "71-029",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "Una máquina procesa 12 h y Cmax es 16 h. ¿Cuál es su utilización?",
  opciones: [
    "75 %",
    "133 %",
    "25 %",
    "12 %"
  ],
  explicacion: "U = 12 / 16 = 0,75.",
  fuente: "Tema 7.1 · diap. 33"
},
{
  id: "71-030",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "¿Cuál de estos parámetros está relacionado con las fechas de entrega?",
  opciones: [
    "R",
    "C",
    "F",
    "W"
  ],
  explicacion: "R vale 1 si el trabajo se retrasa. Los otros miden la permanencia en el taller.",
  fuente: "Tema 7.1 · diap. 33 y 34",
  examen: true
},
{
  id: "71-031",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "Un trabajo está disponible en 3, dura 5 y acaba en 14. ¿Cuánto espera?",
  opciones: [
    "6",
    "11",
    "9",
    "5"
  ],
  explicacion: "W = C − r − p = 14 − 3 − 5 = 6.",
  fuente: "Tema 7.1 · diap. 33"
},
{
  id: "71-032",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "¿Qué es una medida regular?",
  opciones: [
    "La que solo empeora si aumenta alguna fecha de fin",
    "La que se calcula de nuevo cada semana en planta",
    "La que no depende de las fechas de fin de los trabajos",
    "La que toma siempre valores positivos"
  ],
  explicacion: "Cmax, Cmed, Lmax, Tmed y NT son medidas regulares.",
  fuente: "Tema 7.1 · diap. 35"
},
{
  id: "71-033",
  tema: "7.1",
  subtema: "Medidas de eficiencia",
  pregunta: "¿Qué medida mejora si se quiere aprovechar bien los recursos y acabar todo cuanto antes?",
  opciones: [
    "Cmax",
    "NT",
    "Lmed",
    "Tmax"
  ],
  explicacion: "Reducir el fin máximo implica usar mejor las máquinas.",
  fuente: "Tema 7.1 · diap. 35",
  examen: true
},
{
  id: "71-034",
  tema: "7.1",
  subtema: "Ley de Little",
  pregunta: "¿Qué relaciona la ley de Little?",
  opciones: [
    "Inventario en curso, tasa de llegada y tiempo de flujo",
    "Cmax, número de máquinas, utilización y tiempo de proceso",
    "Retraso, adelanto y fecha de entrega",
    "Lote, plazo y stock de seguridad"
  ],
  explicacion: "WIP = λ · Fmed.",
  fuente: "Tema 7.1 · diap. 41"
},
{
  id: "71-035",
  tema: "7.1",
  subtema: "Ley de Little",
  pregunta: "En 20 días entran 5 trabajos y cada uno pasa 12 días en el taller. ¿Cuál es el inventario medio en curso?",
  opciones: [
    "3 trabajos",
    "2,4 trabajos",
    "12 trabajos",
    "5 trabajos"
  ],
  explicacion: "λ = 5 / 20 = 0,25 trabajos por día. WIP = 0,25 · 12 = 3.",
  fuente: "Tema 7.1 · diap. 41"
},
{
  id: "71-036",
  tema: "7.1",
  subtema: "Ley de Little",
  pregunta: "Hay 6 trabajos de media en el taller y entran 2 al día. ¿Cuánto tiempo pasa cada uno?",
  opciones: [
    "3 días",
    "12 días",
    "8 días",
    "4 días"
  ],
  explicacion: "Fmed = WIP / λ = 6 / 2 = 3 días.",
  fuente: "Tema 7.1 · diap. 41"
},
{
  id: "71-037",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Qué medida no cambia al reordenar los trabajos en una sola máquina, con todos disponibles en t = 0?",
  opciones: [
    "Cmax",
    "Cmed",
    "Lmax",
    "NT"
  ],
  explicacion: "Cmax es siempre la suma de los tiempos de proceso.",
  fuente: "Tema 7.1 · diap. 46",
  examen: true
},
{
  id: "71-038",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Qué regla minimiza Cmed en una máquina?",
  opciones: [
    "SOT",
    "EDD",
    "LOT",
    "FIFO"
  ],
  explicacion: "Los trabajos cortos primero hacen que haya menos trabajos esperando.",
  fuente: "Tema 7.1 · diap. 49",
  examen: true
},
{
  id: "71-039",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Qué regla minimiza Lmax en una máquina?",
  opciones: [
    "EDD",
    "SOT",
    "LOT",
    "LIFO"
  ],
  explicacion: "Se ordenan por fecha de entrega, de la más próxima a la más lejana.",
  fuente: "Tema 7.1 · diap. 52",
  examen: true
},
{
  id: "71-040",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Qué regla minimiza el retraso máximo en una máquina?",
  opciones: [
    "EDD",
    "SOT",
    "Johnson",
    "Palmer"
  ],
  explicacion: "EDD es óptima tanto para Lmax como para Tmax.",
  fuente: "Tema 7.1 · diap. 52",
  examen: true
},
{
  id: "71-041",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "Quieres minimizar el retraso medio en una máquina. ¿Qué dice la asignatura?",
  opciones: [
    "Que no hay regla que lo garantice",
    "Que EDD lo minimiza en todos los casos",
    "Que SOT lo minimiza en todos los casos",
    "Que no depende de la secuencia"
  ],
  explicacion: "EDD garantiza el retraso máximo y SOT la fecha de fin media.",
  fuente: "Tema 7.1 · diap. 49 y 52",
  examen: true
},
{
  id: "71-042",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Qué más minimiza SOT en una máquina, además de Cmed?",
  opciones: [
    "El inventario medio en curso",
    "El retraso máximo",
    "El Cmax",
    "La tardanza máxima"
  ],
  explicacion: "Por Little, si baja el tiempo de flujo medio también baja el WIP.",
  fuente: "Tema 7.1 · diap. 49"
},
{
  id: "71-043",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Cuántas secuencias distintas hay con 5 trabajos en una máquina?",
  opciones: [
    "120",
    "25",
    "32",
    "5"
  ],
  explicacion: "Son 5! = 120 permutaciones.",
  fuente: "Tema 7.1 · diap. 46"
},
{
  id: "71-044",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Cuál es la secuencia SOT?",
  datos: "Trabajo   1  2  3  4\np         4  2  6  3",
  opciones: [
    "2-4-1-3",
    "3-1-4-2",
    "2-1-4-3",
    "1-2-3-4"
  ],
  explicacion: "De menor a mayor tiempo: 2, 3, 4 y 6.",
  fuente: "Tema 7.1 · diap. 51"
},
{
  id: "71-045",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Cuánto vale Cmed con la regla SOT?",
  datos: "Trabajo   1  2  3  4\np         4  2  6  3",
  opciones: [
    "7,75",
    "9,25",
    "15",
    "3,75"
  ],
  explicacion: "Las fechas de fin son 2, 5, 9 y 15. Su media es 31 / 4 = 7,75.",
  fuente: "Tema 7.1 · diap. 51"
},
{
  id: "71-046",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Cuánto vale Lmax con la secuencia 1-2-3-4?",
  datos: "Trabajo   1  2   3  4\np         4  2   6  3\nd         9  4  20  7",
  opciones: [
    "8",
    "2",
    "15",
    "0"
  ],
  explicacion: "Fines: 4, 6, 12 y 15. L: −5, 2, −8 y 8. El máximo es 8.",
  fuente: "Tema 7.1 · diap. 36 y 37"
},
{
  id: "71-047",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Cuántos trabajos se retrasan con la secuencia 1-2-3-4?",
  datos: "Trabajo   1  2   3  4\np         4  2   6  3\nd         9  4  20  7",
  opciones: [
    "2",
    "1",
    "3",
    "4"
  ],
  explicacion: "Se retrasan el 2 (acaba en 6 y vencía en 4) y el 4 (acaba en 15 y vencía en 7).",
  fuente: "Tema 7.1 · diap. 36 y 37"
},
{
  id: "71-048",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "¿Cuál es la secuencia EDD?",
  datos: "Trabajo   1   2  3   4   5\np         2   5  7   6   4\nd         7  18  8  10  22",
  opciones: [
    "1-3-4-2-5",
    "1-5-2-4-3",
    "5-2-4-3-1",
    "3-1-4-2-5"
  ],
  explicacion: "De menor a mayor fecha de entrega: 7, 8, 10, 18 y 22.",
  fuente: "Tema 7.1 · diap. 36 y 53"
},
{
  id: "71-049",
  tema: "7.1",
  subtema: "Una máquina: SOT y EDD",
  pregunta: "Tres trabajos acaban en 4, 9 y 17. ¿Cuánto vale Cmed?",
  opciones: [
    "10",
    "17",
    "9",
    "30"
  ],
  explicacion: "(4 + 9 + 17) / 3 = 10.",
  fuente: "Tema 7.1 · diap. 35",
  examen: true
}
);
