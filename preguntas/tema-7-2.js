// Tema 7.2 · Máquinas en paralelo y taller de flujo
// La primera opción es siempre la correcta: la web las baraja.
PREGUNTAS.push(
{
  id: "72-001",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "¿Para qué tipo de taller sirve el método de los índices?",
  opciones: [
    "Máquinas en paralelo",
    "Una sola máquina",
    "Taller de flujo",
    "Taller de trabajo"
  ],
  explicacion: "Asigna órdenes a centros alternativos.",
  fuente: "Tema 7.2 · diap. 3, 4 y 5",
  examen: true
},
{
  id: "72-002",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "¿Qué indica el índice de una orden en un centro?",
  opciones: [
    "Cuánto empeora respecto a su mejor centro",
    "Cuántas horas quedan libres en ese centro de trabajo",
    "La prioridad de la orden",
    "El tiempo total de la orden"
  ],
  explicacion: "Es la diferencia con el mejor valor, dividida entre ese mejor valor.",
  fuente: "Tema 7.2 · diap. 4 y 5",
  examen: true
},
{
  id: "72-003",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "Una orden tarda 20, 25 y 30 minutos en CT1, CT2 y CT3. ¿Cuál es su índice en CT3?",
  opciones: [
    "0,5",
    "0,2",
    "1,5",
    "0,33"
  ],
  explicacion: "(30 − 20) / 20 = 0,5.",
  fuente: "Tema 7.2 · diap. 4 y 5"
},
{
  id: "72-004",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "Una orden cuesta 20 € en CT1 y 25 € en CT2. ¿Qué índice tiene en su mejor centro?",
  opciones: [
    "0",
    "1",
    "0,25",
    "0,2"
  ],
  explicacion: "El mejor centro siempre tiene índice 0.",
  fuente: "Tema 7.2 · diap. 4 y 5"
},
{
  id: "72-005",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "¿Cuál es el primer paso del método de los índices?",
  opciones: [
    "Llevar cada orden a su centro con índice 0",
    "Repartir las órdenes a partes iguales",
    "Ordenar las órdenes por fecha de entrega",
    "Descartar los centros más lentos"
  ],
  explicacion: "Primero se ignora la capacidad. Después se corrigen las sobrecargas.",
  fuente: "Tema 7.2 · diap. 4 y 5"
},
{
  id: "72-006",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "Hay un centro sobrecargado. ¿Qué orden se mueve primero?",
  opciones: [
    "La de menor índice en un centro con hueco",
    "La de mayor tiempo de proceso",
    "La de fecha de entrega más lejana",
    "La de mayor índice en un centro con hueco"
  ],
  explicacion: "Es la que menos empeora al cambiar de centro.",
  fuente: "Tema 7.2 · diap. 5 y 6"
},
{
  id: "72-007",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "Se mueven 12 h de una orden de un centro que tarda 40 min por pieza a otro que tarda 50 min. ¿Cuántas horas ocupa allí?",
  opciones: [
    "15 h",
    "12 h",
    "9,6 h",
    "22 h"
  ],
  explicacion: "12 · 50 / 40 = 15 h. Son las mismas piezas, pero más lentas.",
  fuente: "Tema 7.2 · diap. 8, 9 y 10"
},
{
  id: "72-008",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "La sobrecarga es 8 h, la orden ocupa 20 h y el destino admite el equivalente a 5 h. ¿Cuántas horas del origen se mueven?",
  opciones: [
    "5 h",
    "8 h",
    "20 h",
    "13 h"
  ],
  explicacion: "Se mueve la menor de las tres cantidades.",
  fuente: "Tema 7.2 · diap. 6 y 7"
},
{
  id: "72-009",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "Tres máquinas en paralelo hacen lo mismo, pero una es el doble de rápida para todas las piezas. ¿Qué tipo son?",
  opciones: [
    "Uniformes",
    "Idénticas",
    "Independientes",
    "Híbridas"
  ],
  explicacion: "Cada máquina tiene su velocidad, igual para todos los trabajos. Se codifica con Q.",
  fuente: "Tema 7.2 · diap. 3",
  examen: true
},
{
  id: "72-010",
  tema: "7.2",
  subtema: "Máquinas en paralelo",
  pregunta: "Cada pieza tarda distinto según la máquina, sin relación fija entre velocidades. ¿Qué tipo son?",
  opciones: [
    "Independientes",
    "Uniformes",
    "Idénticas",
    "De permutación"
  ],
  explicacion: "Se codifican con R. Es el caso del método de los índices.",
  fuente: "Tema 7.2 · diap. 3"
},
{
  id: "72-011",
  tema: "7.2",
  subtema: "Taller de flujo",
  pregunta: "¿Cuántas secuencias de permutación hay con 4 trabajos y 3 máquinas?",
  opciones: [
    "24",
    "13.824",
    "12",
    "64"
  ],
  explicacion: "El orden es el mismo en las tres máquinas: 4! = 24. Sin esa condición serían (4!)^3 = 13.824.",
  fuente: "Tema 7.2 · diap. 14 y 15",
  examen: true
},
{
  id: "72-012",
  tema: "7.2",
  subtema: "Taller de flujo",
  pregunta: "En un taller de flujo el orden puede cambiar en cada máquina. ¿Cuántas programaciones hay?",
  opciones: [
    "(n!)^m",
    "n!",
    "n · m",
    "m^n"
  ],
  explicacion: "Hay n! órdenes posibles en cada una de las m máquinas.",
  fuente: "Tema 7.2 · diap. 14",
  examen: true
},
{
  id: "72-013",
  tema: "7.2",
  subtema: "Taller de flujo",
  pregunta: "¿Qué es un taller de flujo de permutación?",
  opciones: [
    "Aquel en que todas las máquinas siguen el mismo orden",
    "Aquel en que cada trabajo sigue una ruta distinta a los demás",
    "Aquel en que se permutan las máquinas",
    "Aquel en que una operación tiene varias máquinas"
  ],
  explicacion: "Basta una secuencia para describir toda la solución.",
  fuente: "Tema 7.2 · diap. 14 y 15",
  examen: true
},
{
  id: "72-014",
  tema: "7.2",
  subtema: "Taller de flujo",
  pregunta: "¿Hasta cuántas máquinas se garantiza que un óptimo de Cmax es una permutación?",
  opciones: [
    "3",
    "2",
    "4",
    "Cualquier número"
  ],
  explicacion: "Con 2 vale para cualquier medida regular. Con 3, para Cmax. Con 4 o más no se garantiza.",
  fuente: "Tema 7.2 · diap. 15"
},
{
  id: "72-015",
  tema: "7.2",
  subtema: "Taller de flujo",
  pregunta: "¿Cuándo empieza el trabajo B en la máquina 2?",
  datos: "Secuencia A-B\n      M1  M2\nA      4   5\nB      3   6",
  opciones: [
    "En 9",
    "En 7",
    "En 4",
    "En 12"
  ],
  explicacion: "B sale de M1 en 4 + 3 = 7, pero A ocupa M2 hasta 4 + 5 = 9.",
  fuente: "Tema 7.2 · diap. 12 y 13"
},
{
  id: "72-016",
  tema: "7.2",
  subtema: "Taller de flujo",
  pregunta: "Quieres acabar cuanto antes todos los trabajos de un taller de flujo. ¿Qué medida usas?",
  opciones: [
    "Cmax",
    "Cmed",
    "Lmax",
    "NT"
  ],
  explicacion: "Cmax es el fin del último trabajo.",
  fuente: "Tema 7.2 · diap. 16",
  examen: true
},
{
  id: "72-017",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "¿Para qué es óptimo el algoritmo de Johnson en un taller de flujo de 2 máquinas?",
  opciones: [
    "Para Cmax",
    "Para Cmed",
    "Para Lmax",
    "Para NT"
  ],
  explicacion: "Ninguna otra secuencia da un Cmax menor.",
  fuente: "Tema 7.2 · diap. 16",
  examen: true
},
{
  id: "72-018",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "En Johnson, el menor tiempo que queda está en M1. ¿Dónde se coloca ese trabajo?",
  opciones: [
    "Lo antes posible",
    "Lo más tarde posible",
    "En el centro",
    "Donde vence antes"
  ],
  explicacion: "Así M2 empieza a trabajar pronto. Si estuviera en M2, iría lo más tarde posible.",
  fuente: "Tema 7.2 · diap. 17",
  examen: true
},
{
  id: "72-019",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "En Johnson, el menor tiempo que queda está en M2. ¿Dónde se coloca ese trabajo?",
  opciones: [
    "Lo más tarde posible",
    "Lo antes posible",
    "Da igual",
    "Detrás del más largo"
  ],
  explicacion: "Así M1 deja trabajo acumulado para M2 al final.",
  fuente: "Tema 7.2 · diap. 17",
  examen: true
},
{
  id: "72-020",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "¿Qué secuencia da Johnson?",
  datos: "      A  B  C  D\nM1    4  1  5  6\nM2    3  6  7  2",
  opciones: [
    "B-C-A-D",
    "B-D-A-C",
    "D-A-C-B",
    "B-A-C-D"
  ],
  explicacion: "B (1 en M1) va primero, D (2 en M2) último, A (3 en M2) penúltimo y C queda en medio.",
  fuente: "Tema 7.2 · diap. 17 y 18"
},
{
  id: "72-021",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "¿Cuánto vale Cmax con la secuencia B-C-A-D?",
  datos: "      A  B  C  D\nM1    4  1  5  6\nM2    3  6  7  2",
  opciones: [
    "19",
    "16",
    "18",
    "21"
  ],
  explicacion: "M1 acaba en 16. En M2 los fines son 7, 14, 17 y 19.",
  fuente: "Tema 7.2 · diap. 18"
},
{
  id: "72-022",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "¿Qué secuencia da Johnson?",
  datos: "      1  2  3  4\nM1    3  5  1  7\nM2    6  2  4  5",
  opciones: [
    "3-1-4-2",
    "3-1-2-4",
    "2-4-1-3",
    "1-3-4-2"
  ],
  explicacion: "El 3 (1 en M1) va primero y el 2 (2 en M2) último. Después, el 1 (3 en M1) va antes que el 4.",
  fuente: "Tema 7.2 · diap. 17 y 18"
},
{
  id: "72-023",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "Johnson da Cmax = 19 en un caso de 2 máquinas. ¿Qué valor es imposible para otra secuencia?",
  opciones: [
    "18",
    "19",
    "20",
    "24"
  ],
  explicacion: "Johnson es óptimo: otras secuencias pueden igualarlo, pero no mejorarlo.",
  fuente: "Tema 7.2 · diap. 16",
  examen: true
},
{
  id: "72-024",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "¿Cuándo se puede extender Johnson a 3 máquinas con garantía de óptimo?",
  opciones: [
    "Si M2 está dominada por M1 o por M3",
    "Siempre que haya más trabajos que máquinas",
    "Si las tres máquinas tienen la misma carga",
    "Nunca"
  ],
  explicacion: "Basta con mín p1 ≥ máx p2, o bien mín p3 ≥ máx p2.",
  fuente: "Tema 7.2 · diap. 19",
  examen: true
},
{
  id: "72-025",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "F3//Cmax con mín p1 = 4, máx p2 = 6 y mín p3 = 6. ¿Se puede aplicar Johnson extendido?",
  opciones: [
    "Sí: se cumple la condición de M3",
    "No: falla la condición de M1",
    "No: deben cumplirse las dos condiciones",
    "Sí: vale para cualquier F3"
  ],
  explicacion: "Basta con una de las dos condiciones. Aquí mín p3 ≥ máx p2.",
  fuente: "Tema 7.2 · diap. 19 y 20"
},
{
  id: "72-026",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "F3//Cmax con mín p1 = 3, máx p2 = 7 y mín p3 = 5. ¿Qué método usas?",
  opciones: [
    "Palmer o NEH",
    "Johnson extendido",
    "SOT",
    "EDD"
  ],
  explicacion: "No hay dominancia: ni 3 ni 5 llegan a 7. Solo quedan heurísticas.",
  fuente: "Tema 7.2 · diap. 19 y 21",
  examen: true
},
{
  id: "72-027",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "Un trabajo tarda 4, 3 y 6 en M1, M2 y M3. ¿Qué tiempos usa en las dos máquinas ficticias?",
  opciones: [
    "7 y 9",
    "4 y 6",
    "7 y 6",
    "10 y 9"
  ],
  explicacion: "P1 = p1 + p2 = 7 y P2 = p2 + p3 = 9.",
  fuente: "Tema 7.2 · diap. 19 y 20"
},
{
  id: "72-028",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "Ya tienes la secuencia con las máquinas ficticias. ¿Con qué tiempos calculas el Cmax final?",
  opciones: [
    "Con los de las tres máquinas reales",
    "Con los de las dos ficticias",
    "Con la suma de reales y ficticias",
    "Con los de la máquina más cargada"
  ],
  explicacion: "Las ficticias solo sirven para obtener el orden.",
  fuente: "Tema 7.2 · diap. 19 y 20"
},
{
  id: "72-029",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Qué se puede decir de la regla de Palmer?",
  opciones: [
    "Es una heurística para Cmax",
    "Garantiza el Cmax óptimo con 3 máquinas",
    "Garantiza el Cmed óptimo",
    "Solo vale para 2 máquinas"
  ],
  explicacion: "Es sencilla y rápida, pero no asegura el óptimo.",
  fuente: "Tema 7.2 · diap. 21",
  examen: true
},
{
  id: "72-030",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Cómo se ordenan los índices en la regla de Palmer de la asignatura?",
  opciones: [
    "De menor a mayor, con su signo",
    "De mayor a menor, con su signo",
    "De menor a mayor, en valor absoluto",
    "Por fecha de entrega"
  ],
  explicacion: "Un índice bajo significa rápido al principio y lento al final.",
  fuente: "Tema 7.2 · diap. 21"
},
{
  id: "72-031",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Qué coeficientes usa Palmer con 3 máquinas?",
  opciones: [
    "2, 0 y −2",
    "1, 2 y 3",
    "3, 1 y −1",
    "−1, 0 y 1"
  ],
  explicacion: "Salen de M − 2j + 1, con M = 3 y j = 1, 2 y 3.",
  fuente: "Tema 7.2 · diap. 21"
},
{
  id: "72-032",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "Un trabajo tarda 5, 3 y 6. ¿Cuál es su índice de Palmer?",
  opciones: [
    "−2",
    "2",
    "14",
    "−1"
  ],
  explicacion: "2 · 5 + 0 · 3 − 2 · 6 = −2.",
  fuente: "Tema 7.2 · diap. 21 y 22"
},
{
  id: "72-033",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "Un trabajo tarda 2, 4, 1 y 5 en cuatro máquinas. ¿Cuál es su índice de Palmer?",
  opciones: [
    "−6",
    "6",
    "12",
    "−3"
  ],
  explicacion: "3 · 2 + 1 · 4 − 1 · 1 − 3 · 5 = −6.",
  fuente: "Tema 7.2 · diap. 21"
},
{
  id: "72-034",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Qué secuencia da Palmer?",
  datos: "Trabajo   1  2  3  4  5\nM1        4  3  6  0  3\nM2        7  0  3  1  1\nM3        2  5  1  4  2",
  opciones: [
    "4-2-5-1-3",
    "3-1-5-2-4",
    "2-4-5-1-3",
    "4-2-1-5-3"
  ],
  explicacion: "Los índices son 4, −4, 10, −8 y 2. Se ordenan de menor a mayor.",
  fuente: "Tema 7.2 · diap. 21 y 22"
},
{
  id: "72-035",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Cómo ordena NEH los trabajos al empezar?",
  opciones: [
    "De mayor a menor tiempo total",
    "De menor a mayor tiempo total",
    "Por fecha de entrega",
    "Por su tiempo en la primera máquina"
  ],
  explicacion: "Los trabajos largos se colocan antes porque cuesta más encajarlos.",
  fuente: "Tema 7.2 · diap. 23"
},
{
  id: "72-036",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Qué hace NEH con cada trabajo nuevo?",
  opciones: [
    "Lo prueba en todas las posiciones posibles",
    "Lo coloca siempre al final de la secuencia parcial",
    "Lo intercambia con el primero",
    "Lo coloca según su índice de Palmer"
  ],
  explicacion: "Se queda con la posición que da menor Cmax.",
  fuente: "Tema 7.2 · diap. 23 y 24"
},
{
  id: "72-037",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Con qué dos trabajos empieza NEH?",
  datos: "      A  B  C\nM1    2  5  6\nM2    7  5  1\nM3    3  4  2",
  opciones: [
    "B y A",
    "A y C",
    "B y C",
    "C y B"
  ],
  explicacion: "Los totales son 12, 14 y 9. Se empieza con los dos mayores.",
  fuente: "Tema 7.2 · diap. 23 y 25"
},
{
  id: "72-038",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "Al insertar el cuarto trabajo en NEH, ¿cuántas posiciones se prueban?",
  opciones: [
    "4",
    "3",
    "24",
    "1"
  ],
  explicacion: "Con 3 trabajos colocados hay 4 huecos.",
  fuente: "Tema 7.2 · diap. 23, 24 y 29"
},
{
  id: "72-039",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "¿Cómo se compara NEH con Palmer?",
  opciones: [
    "NEH requiere más cálculo",
    "NEH requiere menos cálculo",
    "NEH garantiza el óptimo y Palmer no",
    "Son el mismo método"
  ],
  explicacion: "NEH suele dar mejores resultados, pero evalúa muchas secuencias parciales.",
  fuente: "Tema 7.2 · diap. 23",
  examen: true
},
{
  id: "72-040",
  tema: "7.2",
  subtema: "Palmer y NEH",
  pregunta: "Hay 5 máquinas en flujo y se quiere minimizar Cmax. ¿Qué método eliges?",
  opciones: [
    "NEH, sin garantía de óptimo",
    "Johnson, con garantía de óptimo",
    "NEH, con garantía de óptimo",
    "SOT, con garantía de óptimo"
  ],
  explicacion: "Con 4 o más máquinas no hay método óptimo eficiente conocido en el temario.",
  fuente: "Tema 7.2 · diap. 21 y 23",
  examen: true
}
);
