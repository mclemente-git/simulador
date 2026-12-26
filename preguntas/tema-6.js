// Tema 6 · MRP y CRP
// La primera opción es siempre la correcta: la web las baraja.
PREGUNTAS.push(
{
  id: "6-001",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Cuál de estos artículos tiene demanda dependiente?",
  opciones: [
    "El motor que monta una fábrica de motos",
    "La moto que compra el cliente",
    "El motor de repuesto que pide un taller",
    "El casco que se vende en la tienda"
  ],
  explicacion: "Su demanda depende de cuántas motos se fabriquen. Un repuesto pedido por un cliente es demanda independiente.",
  fuente: "Tema 6 · diap. 4"
},
{
  id: "6-002",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Con qué método se planifica la demanda dependiente?",
  opciones: [
    "MRP",
    "EOQ",
    "Punto de pedido",
    "Previsión de ventas"
  ],
  explicacion: "Se calcula a partir del artículo padre. EOQ y punto de pedido son para demanda independiente.",
  fuente: "Tema 6 · diap. 4"
},
{
  id: "6-003",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿De qué plan parte el MRP?",
  opciones: [
    "Del plan maestro",
    "Del plan agregado",
    "Del plan estratégico",
    "Del plan de compras"
  ],
  explicacion: "El MRP explosiona las cantidades del PMP.",
  fuente: "Tema 6 · diap. 5",
  examen: true
},
{
  id: "6-004",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Qué determina el MRP?",
  opciones: [
    "Qué pedir o fabricar, cuánto y cuándo lanzarlo",
    "En qué orden pasan los trabajos por cada máquina",
    "Qué estrategia de posicionamiento conviene",
    "Cuántas familias hay que producir al año"
  ],
  explicacion: "Da cantidades y fechas de lanzamiento para componentes y materias primas.",
  fuente: "Tema 6 · diap. 5",
  examen: true
},
{
  id: "6-005",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Qué dato no usa directamente el MRP para calcular componentes?",
  opciones: [
    "La secuencia en cada máquina",
    "El inventario de los componentes",
    "La lista de materiales",
    "Los plazos de entrega de cada artículo"
  ],
  explicacion: "La secuencia se decide después, en la programación.",
  fuente: "Tema 6 · diap. 5 y 6"
},
{
  id: "6-006",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Qué precisión de inventario se exige para implantar un MRP?",
  opciones: [
    "99 %",
    "75 %",
    "85 %",
    "50 %"
  ],
  explicacion: "Con un inventario poco fiable, las necesidades netas salen mal.",
  fuente: "Tema 6 · diap. 6",
  examen: true
},
{
  id: "6-007",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Cuál de estos es un requisito del MRP?",
  opciones: [
    "Plazos de entrega estables",
    "Demanda constante todo el año",
    "Una sola máquina por operación",
    "Ausencia de stock de seguridad"
  ],
  explicacion: "También pide sistema informático, lista de materiales, inventario preciso y registro correcto.",
  fuente: "Tema 6 · diap. 6",
  examen: true
},
{
  id: "6-008",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Cuál es una ventaja del MRP?",
  opciones: [
    "Reduce inventario sin empeorar el servicio",
    "Elimina la necesidad de hacer previsiones de venta",
    "Garantiza un plan siempre factible",
    "Hace innecesario controlar el stock"
  ],
  explicacion: "La factibilidad hay que comprobarla después con CRP.",
  fuente: "Tema 6 · diap. 7"
},
{
  id: "6-009",
  tema: "6",
  subtema: "Conceptos de MRP",
  pregunta: "¿Qué se puede decir de la factibilidad de un plan MRP?",
  opciones: [
    "Hay que comprobarla después con CRP",
    "Está garantizada por el propio cálculo del MRP",
    "Nunca se cumple en el primer cálculo",
    "No importa si el PMP está aprobado"
  ],
  explicacion: "El MRP no limita la capacidad. Por eso se completa con CRP.",
  fuente: "Tema 6 · diap. 3 y 24",
  examen: true
},
{
  id: "6-010",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "Se lanzan 50 unidades de A y cada A lleva 4 de B. Además se piden 20 B como repuesto para ese periodo. ¿Cuál es la necesidad bruta de B?",
  opciones: [
    "220",
    "200",
    "70",
    "280"
  ],
  explicacion: "50 · 4 + 20 = 220. Los repuestos se suman a la demanda del padre.",
  fuente: "Tema 6 · diap. 11 y 12"
},
{
  id: "6-011",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "¿Cuál es la necesidad neta de X?",
  datos: "Necesidad bruta 95\nInventario disponible 50\nStock de seguridad 10",
  opciones: [
    "55",
    "45",
    "95",
    "65"
  ],
  explicacion: "95 + 10 − 50 = 55. El stock de seguridad no se puede consumir.",
  fuente: "Tema 6 · diap. 21"
},
{
  id: "6-012",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "La necesidad neta es 55 y el lote es 20. ¿Cuánto se pide?",
  opciones: [
    "60",
    "55",
    "40",
    "80"
  ],
  explicacion: "Se pide el menor múltiplo de 20 que cubre 55.",
  fuente: "Tema 6 · diap. 31",
  examen: true
},
{
  id: "6-013",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "La necesidad bruta es 95, el inventario 50 y se reciben 60. ¿Con cuánto inventario acaba el periodo?",
  opciones: [
    "15",
    "5",
    "105",
    "45"
  ],
  explicacion: "50 + 60 − 95 = 15.",
  fuente: "Tema 6 · diap. 31"
},
{
  id: "6-014",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "Un componente se necesita en la semana 8 y tiene un plazo de 3 semanas. ¿Cuándo se lanza la orden?",
  opciones: [
    "Semana 5",
    "Semana 8",
    "Semana 11",
    "Semana 3"
  ],
  explicacion: "El lanzamiento es la recepción adelantada el plazo: 8 − 3 = 5.",
  fuente: "Tema 6 · diap. 5 y 9"
},
{
  id: "6-015",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "¿A partir de qué dato del padre se calcula la necesidad del hijo?",
  opciones: [
    "De su lanzamiento planificado",
    "De su recepción planificada, sin el plazo",
    "De su necesidad bruta",
    "De su inventario proyectado"
  ],
  explicacion: "El hijo tiene que estar disponible cuando empieza a fabricarse el padre.",
  fuente: "Tema 6 · diap. 11, 12 y 13"
},
{
  id: "6-016",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "¿Cuántas unidades de E hacen falta para esos lanzamientos?",
  datos: "Lanzamientos: B = 200 uds, C = 100 uds\nCada B lleva 1 E · cada C lleva 3 E",
  opciones: [
    "500",
    "300",
    "600",
    "200"
  ],
  explicacion: "200 · 1 + 100 · 3 = 500. E aparece en dos ramas y hay que sumar ambas.",
  fuente: "Tema 6 · diap. 8 y 13"
},
{
  id: "6-017",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "Un artículo aparece en dos ramas del árbol a distinto nivel. ¿Cuándo se calcula?",
  opciones: [
    "Una vez, con las necesidades de todas las ramas",
    "Una vez por rama, pidiendo un lote para cada una",
    "Al llegar al primer nivel en el que aparece",
    "Al principio, antes que sus padres"
  ],
  explicacion: "Si se calcula antes, se reparte mal el inventario y faltan necesidades.",
  fuente: "Tema 6 · diap. 13 y 22"
},
{
  id: "6-018",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "¿En qué periodos se reciben lotes?",
  datos: "Inventario inicial 60 · lote 40 · plazo 1\nPeriodo            1   2   3   4   5   6\nNecesidad bruta   20  30   0  45  25  30",
  opciones: [
    "4, 5 y 6",
    "3, 4 y 5",
    "2, 4 y 5",
    "1, 4 y 6"
  ],
  explicacion: "El inventario baja a 40, 10 y 10. En el 4 faltan 35, en el 5 faltan 20 y en el 6 faltan 10.",
  fuente: "Tema 6 · diap. 31"
},
{
  id: "6-019",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "¿En qué periodos se lanzan las órdenes?",
  datos: "Inventario inicial 60 · lote 40 · plazo 1\nPeriodo            1   2   3   4   5   6\nNecesidad bruta   20  30   0  45  25  30",
  opciones: [
    "3, 4 y 5",
    "4, 5 y 6",
    "2, 3 y 4",
    "1, 2 y 3"
  ],
  explicacion: "Se reciben lotes en 4, 5 y 6. Con plazo 1, se lanzan un periodo antes.",
  fuente: "Tema 6 · diap. 31"
},
{
  id: "6-020",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "A tarda 1 día en montarse y se entrega el día 10. B tarda 2 días y va dentro de A. ¿Cuándo se lanza B?",
  opciones: [
    "Día 7",
    "Día 8",
    "Día 9",
    "Día 10"
  ],
  explicacion: "A se lanza el día 9. B debe estar listo entonces, así que se lanza el día 7.",
  fuente: "Tema 6 · diap. 11 y 12"
},
{
  id: "6-021",
  tema: "6",
  subtema: "Cálculo de necesidades",
  pregunta: "Hay inventario de sobra para cubrir la necesidad bruta y el stock de seguridad. ¿Cuál es la necesidad neta?",
  opciones: [
    "0",
    "Igual a la necesidad bruta",
    "Negativa",
    "Igual al lote"
  ],
  explicacion: "La necesidad neta nunca baja de cero.",
  fuente: "Tema 6 · diap. 22"
},
{
  id: "6-022",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Qué órdenes modifica el MRP por sí mismo?",
  opciones: [
    "Las planificadas",
    "Las que están en firme",
    "Las lanzadas",
    "Todas"
  ],
  explicacion: "Solo las del intervalo líquido. Las demás requieren un cambio manual.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-023",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿En qué estado están normalmente las órdenes del intervalo semilíquido?",
  opciones: [
    "En firme",
    "Lanzadas",
    "Planificadas",
    "Canceladas"
  ],
  explicacion: "Congelado: lanzadas. Semilíquido: en firme. Líquido: planificadas.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-024",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿En qué estado están normalmente las órdenes del intervalo congelado?",
  opciones: [
    "Lanzadas",
    "En firme",
    "Planificadas",
    "Anuladas"
  ],
  explicacion: "Ya se están ejecutando en fábrica o en el subcontratista.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-025",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Quién aprueba un cambio en el intervalo congelado?",
  opciones: [
    "Alta Dirección",
    "El planificador",
    "Comercial y Producción",
    "El encargado de taller"
  ],
  explicacion: "Cuanto más cerca está la ejecución, más alto es el nivel que aprueba.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-026",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Quién aprueba un cambio en el intervalo semilíquido?",
  opciones: [
    "Comercial y Producción",
    "Alta Dirección, por ser urgente",
    "El planificador",
    "El proveedor"
  ],
  explicacion: "En el líquido basta el planificador. En el congelado decide Alta Dirección.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-027",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Qué provoca normalmente ajustes en el intervalo semilíquido?",
  opciones: [
    "Incidencias de aprovisionamiento",
    "Incidencias de fabricación",
    "Cambios de previsión a largo plazo",
    "Averías en planta"
  ],
  explicacion: "Las incidencias de fabricación o subcontratación afectan al intervalo congelado.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-028",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Cuál es la actividad principal en el intervalo congelado?",
  opciones: [
    "Ejecutar órdenes de fabricación",
    "Preparar los próximos aprovisionamientos",
    "Ejecutar órdenes de compra",
    "Hacer previsiones"
  ],
  explicacion: "Semilíquido: ejecutar aprovisionamientos. Líquido: prepararlos.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-029",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Qué actividad de apoyo corresponde al intervalo congelado?",
  opciones: [
    "Programación de las órdenes",
    "Análisis de capacidad",
    "Análisis aproximado de capacidad",
    "Previsión de la demanda"
  ],
  explicacion: "Semilíquido: análisis de capacidad. Líquido: análisis aproximado.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-030",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿En qué intervalo se ignora la previsión?",
  opciones: [
    "En el congelado",
    "En el semilíquido",
    "En el líquido",
    "En ninguno"
  ],
  explicacion: "En los otros dos, los pedidos van consumiendo la previsión.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-031",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Qué condición permite cambiar a mano una orden en firme?",
  opciones: [
    "Que haya componentes disponibles",
    "Que lo proponga el propio cálculo del MRP",
    "Que haya stock de seguridad",
    "Que falte más de un mes"
  ],
  explicacion: "Vale para congelado y semilíquido. En el líquido no hacen falta cambios manuales.",
  fuente: "Tema 6 · diap. 17",
  examen: true
},
{
  id: "6-032",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Qué ocurre cuando una orden planificada cruza la barrera de planificación?",
  opciones: [
    "Pasa a ser firme",
    "Se lanza a fábrica",
    "Se anula",
    "Se convierte en previsión"
  ],
  explicacion: "A partir de ahí el MRP ya no la modifica. Se lanza al cruzar la barrera de demanda.",
  fuente: "Tema 6 · diap. 15"
},
{
  id: "6-033",
  tema: "6",
  subtema: "Barreras e intervalos",
  pregunta: "¿Qué supone el MRP más allá del horizonte de planificación?",
  opciones: [
    "Que la capacidad de respuesta es infinita",
    "Que no habrá demanda",
    "Que se repite el último periodo",
    "Que todo está subcontratado"
  ],
  explicacion: "Por eso solo se planifica hasta esa fecha.",
  fuente: "Tema 6 · diap. 15"
},
{
  id: "6-034",
  tema: "6",
  subtema: "Lead time y stock de seguridad",
  pregunta: "¿Qué suma el lead time?",
  opciones: [
    "Gestión, espera, proceso, reposo y transporte",
    "Preparación, proceso, inspección y stock de seguridad",
    "Solo espera y transporte",
    "Solo preparación y proceso"
  ],
  explicacion: "El reposo o curado se incluye cuando procede.",
  fuente: "Tema 6 · diap. 18"
},
{
  id: "6-035",
  tema: "6",
  subtema: "Lead time y stock de seguridad",
  pregunta: "¿Qué partes del lead time suelen ser las mayores?",
  opciones: [
    "Espera y transporte",
    "Preparación y proceso",
    "Gestión y reposo",
    "Proceso y curado"
  ],
  explicacion: "El proceso suele ser una parte pequeña del tiempo total.",
  fuente: "Tema 6 · diap. 19"
},
{
  id: "6-036",
  tema: "6",
  subtema: "Lead time y stock de seguridad",
  pregunta: "¿Qué parte del lead time no incluye la programación a capacidad finita?",
  opciones: [
    "La espera",
    "El proceso",
    "El transporte",
    "La gestión"
  ],
  explicacion: "La espera resulta de la secuencia que propone la programación, así que no se da como dato.",
  fuente: "Tema 6 · diap. 19",
  examen: true
},
{
  id: "6-037",
  tema: "6",
  subtema: "Lead time y stock de seguridad",
  pregunta: "¿Qué valor de lead time necesita el MRP?",
  opciones: [
    "Uno que no se supere normalmente",
    "El mínimo conseguido alguna vez en planta",
    "La media de los tres últimos pedidos",
    "Solo el tiempo de proceso"
  ],
  explicacion: "Así las órdenes lanzadas se pueden cumplir si hay capacidad.",
  fuente: "Tema 6 · diap. 19"
},
{
  id: "6-038",
  tema: "6",
  subtema: "Lead time y stock de seguridad",
  pregunta: "¿Dónde tiene sentido el stock de seguridad si los procesos son capaces?",
  opciones: [
    "En los artículos del nivel PMP",
    "En todos los componentes",
    "En las materias primas",
    "En el producto en curso"
  ],
  explicacion: "Ahí está la incertidumbre de la demanda independiente.",
  fuente: "Tema 6 · diap. 20"
},
{
  id: "6-039",
  tema: "6",
  subtema: "Lead time y stock de seguridad",
  pregunta: "La duda no es cuánto se pedirá, sino cuándo. ¿Qué conviene usar?",
  opciones: [
    "Un plazo de seguridad",
    "Un stock de seguridad",
    "Un lote mayor",
    "Una segunda ruta"
  ],
  explicacion: "El plazo de seguridad adelanta la ejecución. El stock cubre dudas de cantidad.",
  fuente: "Tema 6 · diap. 20"
},
{
  id: "6-040",
  tema: "6",
  subtema: "CRP",
  pregunta: "¿Qué hace el CRP?",
  opciones: [
    "Compara la carga de cada centro con su capacidad",
    "Calcula las necesidades netas de cada componente",
    "Decide la secuencia de cada máquina",
    "Reparte el plan agregado por semanas"
  ],
  explicacion: "Convierte las órdenes planificadas en horas por centro de trabajo y periodo.",
  fuente: "Tema 6 · diap. 24"
},
{
  id: "6-041",
  tema: "6",
  subtema: "CRP",
  pregunta: "¿Cómo se calcula el tiempo de una orden en CRP?",
  opciones: [
    "Preparación + ejecución",
    "Ejecución + espera",
    "Preparación + transporte",
    "Ejecución × lead time"
  ],
  explicacion: "La preparación se cuenta una vez por lote.",
  fuente: "Tema 6 · diap. 24 y 25"
},
{
  id: "6-042",
  tema: "6",
  subtema: "CRP",
  pregunta: "Una orden de 80 unidades tarda 0,5 h por unidad y 3 h de preparación. ¿Qué carga genera?",
  opciones: [
    "43 h",
    "40 h",
    "280 h",
    "41,5 h"
  ],
  explicacion: "80 · 0,5 + 3 = 43 h.",
  fuente: "Tema 6 · diap. 32"
},
{
  id: "6-043",
  tema: "6",
  subtema: "CRP",
  pregunta: "Un centro lanza dos órdenes de 40 unidades, a 0,25 h por unidad y 2 h de preparación cada una. ¿Qué carga tiene?",
  opciones: [
    "24 h",
    "22 h",
    "20 h",
    "12 h"
  ],
  explicacion: "2 · (40 · 0,25 + 2) = 24 h. Cada orden lleva su preparación.",
  fuente: "Tema 6 · diap. 32"
},
{
  id: "6-044",
  tema: "6",
  subtema: "CRP",
  pregunta: "¿Qué capacidad semanal tiene un centro con 2 operarios, 7,5 h efectivas, 97 % de efectividad y 5 días?",
  opciones: [
    "72,75 h",
    "75 h",
    "36,4 h",
    "77,3 h"
  ],
  explicacion: "2 · 7,5 · 0,97 · 5 = 72,75 h.",
  fuente: "Tema 6 · diap. 33"
},
{
  id: "6-045",
  tema: "6",
  subtema: "CRP",
  pregunta: "La carga es 109 h y la capacidad 72,8 h. ¿Cuántas horas extra hacen falta?",
  opciones: [
    "36,2 h",
    "181,8 h",
    "72,8 h",
    "18,1 h"
  ],
  explicacion: "109 − 72,8 = 36,2 h.",
  fuente: "Tema 6 · diap. 34"
},
{
  id: "6-046",
  tema: "6",
  subtema: "CRP",
  pregunta: "Sobran 30 h de carga y cada unidad consume 1,25 h. ¿Cuántas unidades hay que subcontratar?",
  opciones: [
    "24",
    "38",
    "30",
    "25"
  ],
  explicacion: "30 / 1,25 = 24 unidades.",
  fuente: "Tema 6 · diap. 35"
},
{
  id: "6-047",
  tema: "6",
  subtema: "CRP",
  pregunta: "Por falta de capacidad se quiere retrasar una entrega. ¿Qué se negocia con el cliente?",
  opciones: [
    "El producto final",
    "El componente que satura el centro",
    "El tamaño de lote",
    "El tiempo de preparación"
  ],
  explicacion: "El cliente compra el producto final. El retraso del componente es una consecuencia.",
  fuente: "Tema 6 · diap. 37 y 38"
},
{
  id: "6-048",
  tema: "6",
  subtema: "CRP",
  pregunta: "Se quiere adelantar un componente para liberar capacidad. ¿Qué hay que comprobar?",
  opciones: [
    "Que se puedan adelantar sus hijos y suministros",
    "Que el cliente acepte recibirlo más tarde",
    "Que el plan agregado permita subcontratarlo fuera",
    "Que el producto final tenga stock de seguridad"
  ],
  explicacion: "Adelantar un artículo arrastra a sus hijos y a los proveedores.",
  fuente: "Tema 6 · diap. 36"
},
{
  id: "6-049",
  tema: "6",
  subtema: "CRP",
  pregunta: "¿Cuál de estas medidas aumenta la capacidad disponible?",
  opciones: [
    "Hacer horas extra",
    "Adelantar producción",
    "Diferir la demanda",
    "Renegociar la fecha de entrega"
  ],
  explicacion: "Las otras tres reducen la carga del periodo.",
  fuente: "Tema 6 · diap. 29"
},
{
  id: "6-050",
  tema: "6",
  subtema: "CRP",
  pregunta: "¿Qué hay que consultar antes de usar horas extra o subcontratar?",
  opciones: [
    "Si el plan agregado lo permite",
    "Si el cliente lo admite",
    "Si hay stock de seguridad",
    "Si el componente es comprado"
  ],
  explicacion: "Son recursos que se decidieron en el plan agregado.",
  fuente: "Tema 6 · diap. 34 y 35"
},
{
  id: "6-051",
  tema: "6",
  subtema: "CRP",
  pregunta: "Las piezas pasan a la segunda operación antes de terminar el lote en la primera. ¿Cómo se llama?",
  opciones: [
    "Solapamiento",
    "División del lote",
    "División de operaciones",
    "Diferimiento"
  ],
  explicacion: "Reduce el plazo porque las dos operaciones coinciden en parte.",
  fuente: "Tema 6 · diap. 42",
  examen: true
},
{
  id: "6-052",
  tema: "6",
  subtema: "CRP",
  pregunta: "Un lote se reparte entre dos máquinas para la misma operación. ¿Cómo se llama?",
  opciones: [
    "División de operaciones",
    "Solapamiento",
    "División del lote",
    "Subcontratación"
  ],
  explicacion: "En la división del lote, una parte de la orden se hace antes de lo programado.",
  fuente: "Tema 6 · diap. 42"
},
{
  id: "6-053",
  tema: "6",
  subtema: "CRP",
  pregunta: "Se trocea una orden y parte de ella se adelanta al programa. ¿Cómo se llama?",
  opciones: [
    "División del lote",
    "División de operaciones",
    "Solapamiento",
    "Lista modular"
  ],
  explicacion: "En la división de operaciones se usan dos máquinas a la vez.",
  fuente: "Tema 6 · diap. 42"
},
{
  id: "6-054",
  tema: "6",
  subtema: "CRP",
  pregunta: "Un tiempo de secado dura lo mismo para 10 piezas que para 50. ¿Qué patrón de ejecución es?",
  opciones: [
    "Duración fija",
    "Proporcional a la cantidad",
    "Proporcional a múltiplos",
    "Dependiente de la secuencia"
  ],
  explicacion: "Los procesos de secado o biológicos no dependen de la cantidad.",
  fuente: "Tema 6 · diap. 26"
},
{
  id: "6-055",
  tema: "6",
  subtema: "CRP",
  pregunta: "Se dice que el MRP gestiona mal la capacidad. ¿Cuál suele ser la causa de fondo?",
  opciones: [
    "Un plan maestro inestable",
    "Una lista de materiales larga",
    "Un inventario demasiado preciso",
    "El uso de lotes"
  ],
  explicacion: "Sin un PMP estable no se puede gestionar bien la capacidad.",
  fuente: "Tema 6 · diap. 28"
},
{
  id: "6-056",
  tema: "6",
  subtema: "CRP",
  pregunta: "¿Qué tiene en cuenta el CRP que no tienen en cuenta los factores globales?",
  opciones: [
    "El inventario y el plazo de cada orden",
    "Los productos incluidos en el plan maestro",
    "Las horas de trabajo",
    "La existencia de varias secciones"
  ],
  explicacion: "El CRP parte de las órdenes del MRP, que ya descuentan inventario y aplican plazos.",
  fuente: "Tema 6 · diap. 28, 31 y 32",
  examen: true
},
{
  id: "6-057",
  tema: "6",
  subtema: "CRP",
  pregunta: "Un componente es comprado. ¿Qué carga aporta al CRP?",
  opciones: [
    "Ninguna",
    "La de su plazo de entrega",
    "La de su padre",
    "La de preparación"
  ],
  explicacion: "No consume horas de los centros de trabajo propios.",
  fuente: "Tema 6 · diap. 32"
},
{
  id: "6-058",
  tema: "6",
  subtema: "CRP",
  pregunta: "La carga de una orden con plazo 2 se reparte entre sus dos periodos. ¿Dónde se cuenta la preparación?",
  opciones: [
    "Solo en el primer periodo",
    "Solo en el segundo",
    "La mitad en cada uno",
    "Completa en los dos"
  ],
  explicacion: "La preparación se hace una vez, al empezar el lote.",
  fuente: "Tema 6 · diap. 47"
}
);
