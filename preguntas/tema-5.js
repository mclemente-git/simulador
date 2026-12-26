// Tema 5 · Plan maestro (PMP)
// La primera opción es siempre la correcta: la web las baraja.
PREGUNTAS.push(
{
  id: "5-001",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "¿Qué horizonte y qué periodo son los habituales en el Plan Maestro (PMP)?",
  opciones: [
    "Un trimestre, dividido en semanas",
    "Un año, dividido en meses",
    "Un trimestre, dividido en meses",
    "Un año, dividido en semanas"
  ],
  explicacion: "El PMP cubre un trimestre por semanas. El plan agregado cubre un año por meses.",
  fuente: "Tema 5 · diap. 4",
  examen: true
},
{
  id: "5-002",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "¿Qué se planifica en el PMP?",
  opciones: [
    "Artículos concretos",
    "Familias de productos",
    "Horas de cada operación",
    "Materias primas"
  ],
  explicacion: "El PMP baja al nivel de artículo. Las familias son propias del plan agregado.",
  fuente: "Tema 5 · diap. 4",
  examen: true
},
{
  id: "5-003",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "El plan agregado fija 2.000 sillas en enero. ¿Qué debe cumplir el PMP de ese mes?",
  opciones: [
    "Que sus semanas sumen 2.000 sillas entre todos los modelos",
    "Que cada modelo llegue por separado a 2.000 sillas ese mes",
    "Que en cada semana de enero salgan 2.000 sillas",
    "Que se fabriquen 2.000 sillas del modelo más vendido en enero"
  ],
  explicacion: "El PMP reparte por modelos y semanas la cantidad agregada. Así ambos planes son compatibles.",
  fuente: "Tema 5 · diap. 4"
},
{
  id: "5-004",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "¿Por qué el PMP debe ser compatible con el plan agregado?",
  opciones: [
    "Porque los recursos se previeron en el plan agregado",
    "Porque ambos usan el mismo periodo y el mismo horizonte",
    "Porque el plan agregado se calcula a partir del PMP",
    "Porque ambos planifican los mismos artículos"
  ],
  explicacion: "El plan agregado reserva los recursos. Si el PMP se aparta de él, esos recursos pueden faltar.",
  fuente: "Tema 5 · diap. 4"
},
{
  id: "5-005",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "Ordena de más a menos horizonte.",
  opciones: [
    "Plan agregado, PMP, programación",
    "PMP, plan agregado, programación",
    "Programación, PMP, plan agregado",
    "Plan agregado, programación, PMP"
  ],
  explicacion: "Cuanto más se baja en la jerarquía, menor es el horizonte y mayor el detalle.",
  fuente: "Tema 5 · diap. 4 y 5",
  examen: true
},
{
  id: "5-006",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "¿Qué etapa viene justo después de la planificación agregada?",
  opciones: [
    "La planificación maestra",
    "El MRP",
    "La secuenciación",
    "La planificación estratégica"
  ],
  explicacion: "La cadena es plan agregado, plan maestro, MRP y programación.",
  fuente: "Tema 5 · diap. 5",
  examen: true
},
{
  id: "5-007",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "¿Qué etapa viene justo después de la planificación maestra?",
  opciones: [
    "El MRP",
    "El plan agregado",
    "La temporización",
    "El control de planta"
  ],
  explicacion: "El MRP explosiona el plan maestro en necesidades de componentes.",
  fuente: "Tema 5 · diap. 5",
  examen: true
},
{
  id: "5-008",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "¿Qué técnica comprueba la capacidad del PMP?",
  opciones: [
    "RCCP",
    "CRP",
    "RRP",
    "PAC"
  ],
  explicacion: "RCCP va con el PMP, RRP con el plan agregado y CRP con el MRP.",
  fuente: "Tema 5 · diap. 5",
  examen: true
},
{
  id: "5-009",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "Empareja plan y análisis de capacidad. ¿Qué opción es correcta?",
  opciones: [
    "PAP con RRP, PMP con RCCP y MRP con CRP",
    "PAP con RCCP, PMP con CRP y MRP con RRP",
    "PAP con CRP, PMP con RRP y MRP con RCCP",
    "PAP con RRP, PMP con CRP y MRP con RCCP"
  ],
  explicacion: "Cada nivel tiene su comprobación, más detallada cuanto más se baja.",
  fuente: "Tema 5 · diap. 5",
  examen: true
},
{
  id: "5-010",
  tema: "5",
  subtema: "Concepto y horizontes",
  pregunta: "Una empresa ya sabe cuántas unidades de cada artículo quiere fabricar cada semana del trimestre. ¿De qué plan se trata?",
  opciones: [
    "Plan maestro",
    "Plan estratégico",
    "Plan agregado",
    "Plan de materiales"
  ],
  explicacion: "Artículo y semana son las unidades propias del plan maestro.",
  fuente: "Tema 5 · diap. 3 y 4",
  examen: true
},
{
  id: "5-011",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "Una fábrica de motos guarda motores y chasis, y monta al recibir el pedido. ¿Qué estrategia sigue?",
  opciones: [
    "ATO",
    "MTO",
    "ETO",
    "MTS"
  ],
  explicacion: "Almacena subconjuntos y los monta bajo pedido.",
  fuente: "Tema 5 · diap. 6 y 7",
  examen: true
},
{
  id: "5-012",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "Una cervecera sirve los pedidos desde el almacén. ¿Qué estrategia sigue?",
  opciones: [
    "MTS",
    "ATO",
    "MTO",
    "ETO"
  ],
  explicacion: "Fabrica contra stock: el producto terminado ya está hecho cuando llega el pedido.",
  fuente: "Tema 5 · diap. 6 y 7",
  examen: true
},
{
  id: "5-013",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "Una imprenta tiene papel y tinta, pero no imprime hasta recibir el encargo. ¿Qué estrategia sigue?",
  opciones: [
    "MTO",
    "ATO",
    "MTS",
    "FAS"
  ],
  explicacion: "Guarda materias primas y fabrica bajo pedido.",
  fuente: "Tema 5 · diap. 6 y 7",
  examen: true
},
{
  id: "5-014",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "Un cliente pide una máquina única que hay que diseñar desde cero. ¿Qué estrategia encaja?",
  opciones: [
    "ETO",
    "ATO",
    "MTS",
    "MTO"
  ],
  explicacion: "ETO incluye el diseño de ingeniería. Los materiales suelen comprarse tras el pedido en firme.",
  fuente: "Tema 5 · diap. 7"
},
{
  id: "5-015",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿Qué diferencia a ETO de MTO?",
  opciones: [
    "ETO no tiene inventario y MTO tiene materias primas",
    "ETO tiene subconjuntos y MTO no tiene inventario",
    "ETO vende desde almacén y MTO fabrica bajo pedido",
    "ETO fabrica sin pedido en firme y MTO solo con pedido"
  ],
  explicacion: "En MTO los materiales ya están comprados. En ETO suelen comprarse después del pedido.",
  fuente: "Tema 5 · diap. 7"
},
{
  id: "5-016",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿Qué se almacena en una estrategia ATO?",
  opciones: [
    "Subensamblajes",
    "Producto final",
    "Solo materias primas",
    "Nada, todo se compra tras el pedido"
  ],
  explicacion: "ATO guarda componentes estándar o semiterminados y los ensambla al recibir el pedido.",
  fuente: "Tema 5 · diap. 7",
  examen: true
},
{
  id: "5-017",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿Qué se almacena en una estrategia MTS?",
  opciones: [
    "Producto final",
    "Subensamblajes",
    "Materias primas",
    "Productos intermedios"
  ],
  explicacion: "El pedido se sirve directamente desde el almacén de producto terminado.",
  fuente: "Tema 5 · diap. 7",
  examen: true
},
{
  id: "5-018",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿Cuál de estas empresas trabaja normalmente contra stock?",
  opciones: [
    "Fábrica de bombillas",
    "Restaurante de lujo",
    "Fabricante de motocicletas",
    "Imprenta"
  ],
  explicacion: "Bombillas, papel, acero y cerveza son los ejemplos de MTS.",
  fuente: "Tema 5 · diap. 6",
  examen: true
},
{
  id: "5-019",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿Qué estrategia corresponde a la comida rápida?",
  opciones: [
    "ATO",
    "MTS",
    "MTO",
    "ETO"
  ],
  explicacion: "Los ingredientes están preparados y se montan al pedir. Es el mismo caso que coches o televisores.",
  fuente: "Tema 5 · diap. 6",
  examen: true
},
{
  id: "5-020",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿Qué estrategia corresponde a un restaurante de lujo?",
  opciones: [
    "MTO",
    "ATO",
    "MTS",
    "Ninguna, no es fabricación"
  ],
  explicacion: "Tiene los ingredientes y cocina cuando llega el pedido, como un taller.",
  fuente: "Tema 5 · diap. 6",
  examen: true
},
{
  id: "5-021",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "Si solo importa el plazo de entrega al cliente, ¿qué estrategia responde antes?",
  opciones: [
    "MTS",
    "ATO",
    "MTO",
    "ETO"
  ],
  explicacion: "El producto ya está terminado. A cambio, exige más inventario de producto final.",
  fuente: "Tema 5 · diap. 7"
},
{
  id: "5-022",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "En una empresa ATO, ¿sobre qué se hace el plan maestro?",
  opciones: [
    "Sobre los subconjuntos",
    "Sobre el producto terminado",
    "Sobre las materias primas",
    "Sobre las familias de productos"
  ],
  explicacion: "El PMP se sitúa donde hay menos artículos distintos. En ATO son los subconjuntos.",
  fuente: "Tema 5 · diap. 21"
},
{
  id: "5-023",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿Qué es el FAS?",
  opciones: [
    "El programa de montaje final",
    "El stock de seguridad del PMP",
    "El análisis de capacidad del PMP",
    "El horizonte mínimo del plan"
  ],
  explicacion: "FAS es Final Assembly Schedule. Se hace siempre sobre producto terminado.",
  fuente: "Tema 5 · diap. 21"
},
{
  id: "5-024",
  tema: "5",
  subtema: "Estrategias de posicionamiento",
  pregunta: "¿En qué estrategia coinciden el nivel del PMP y el del FAS?",
  opciones: [
    "MTS",
    "ATO",
    "MTO",
    "En ninguna"
  ],
  explicacion: "En MTS el plan maestro ya se hace sobre producto terminado.",
  fuente: "Tema 5 · diap. 21"
},
{
  id: "5-025",
  tema: "5",
  subtema: "Lista de materiales",
  pregunta: "¿Qué contiene una lista de materiales (BOM)?",
  opciones: [
    "Componentes y cantidades",
    "Operaciones y tiempos de proceso",
    "Pedidos y fechas de entrega",
    "Inventario y stock de seguridad"
  ],
  explicacion: "Los tiempos y el orden de las operaciones están en la ruta.",
  fuente: "Tema 5 · diap. 13 y 16"
},
{
  id: "5-026",
  tema: "5",
  subtema: "Lista de materiales",
  pregunta: "¿Dónde se indican el orden de las operaciones y sus tiempos?",
  opciones: [
    "En la ruta",
    "En la lista de materiales",
    "En el plan maestro",
    "En el registro de inventario"
  ],
  explicacion: "La ruta incluye operaciones, preparación, proceso y centro de trabajo.",
  fuente: "Tema 5 · diap. 16"
},
{
  id: "5-027",
  tema: "5",
  subtema: "Lista de materiales",
  pregunta: "De un pollo se obtienen alas, muslos y pechugas. ¿Qué lista lo representa?",
  opciones: [
    "Lista invertida",
    "Lista modular",
    "Lista de planificación",
    "Artículo fantasma"
  ],
  explicacion: "De un solo material salen varios productos: subproductos y coproductos.",
  fuente: "Tema 5 · diap. 12 y 13"
},
{
  id: "5-028",
  tema: "5",
  subtema: "Lista de materiales",
  pregunta: "¿Para qué sirve un artículo fantasma?",
  opciones: [
    "Para representar un submontaje sin inventario propio",
    "Para reservar capacidad ante pedidos urgentes",
    "Para representar un producto que ya no se fabrica",
    "Para cubrir la demanda que la previsión no recogió"
  ],
  explicacion: "El submontaje existe solo de forma virtual y simplifica la planificación.",
  fuente: "Tema 5 · diap. 14"
},
{
  id: "5-029",
  tema: "5",
  subtema: "Lista de materiales",
  pregunta: "Un producto tiene muchas opciones y se quiere programar menos artículos. ¿Qué lista conviene?",
  opciones: [
    "Lista de planificación",
    "Lista invertida",
    "Ruta alternativa",
    "Receta"
  ],
  explicacion: "Crea un padre artificial con el consumo esperado de cada opción.",
  fuente: "Tema 5 · diap. 15",
  examen: true
},
{
  id: "5-030",
  tema: "5",
  subtema: "Barreras temporales",
  pregunta: "¿Entre qué zonas está la barrera de demanda?",
  opciones: [
    "Congelado y semilíquido",
    "Semilíquido y líquido",
    "Líquido y horizonte",
    "Congelado y líquido"
  ],
  explicacion: "La primera barrera cierra el periodo congelado. La segunda es la de planificación.",
  fuente: "Tema 5 · diap. 17",
  examen: true
},
{
  id: "5-031",
  tema: "5",
  subtema: "Barreras temporales",
  pregunta: "¿Entre qué zonas está la barrera de planificación?",
  opciones: [
    "Semilíquido y líquido",
    "Congelado y semilíquido",
    "Ahora y congelado",
    "Congelado y líquido"
  ],
  explicacion: "Separa las órdenes en firme de las planificadas.",
  fuente: "Tema 5 · diap. 17",
  examen: true
},
{
  id: "5-032",
  tema: "5",
  subtema: "Barreras temporales",
  pregunta: "¿Cuál es el orden de las zonas, de la más próxima a la más lejana?",
  opciones: [
    "Congelado, semilíquido, líquido",
    "Líquido, semilíquido, congelado",
    "Semilíquido, congelado, líquido",
    "Congelado, líquido, semilíquido"
  ],
  explicacion: "Cuanto más lejos en el tiempo, menos fijo está el plan.",
  fuente: "Tema 5 · diap. 17",
  examen: true
},
{
  id: "5-033",
  tema: "5",
  subtema: "Barreras temporales",
  pregunta: "¿En qué zona es mayor la incertidumbre?",
  opciones: [
    "Líquido",
    "Semilíquido",
    "Congelado",
    "Es igual en todas"
  ],
  explicacion: "La zona líquida es la más lejana. También es donde más capacidad de reacción hay.",
  fuente: "Tema 5 · diap. 17",
  examen: true
},
{
  id: "5-034",
  tema: "5",
  subtema: "Barreras temporales",
  pregunta: "Al alejarse en el tiempo, ¿qué ocurre?",
  opciones: [
    "Sube la capacidad de reacción y baja la fijación",
    "Bajan la incertidumbre y la capacidad de reacción",
    "Suben la fijación del plan y la incertidumbre",
    "Baja la capacidad de reacción y sube la incertidumbre"
  ],
  explicacion: "Con más tiempo se puede reaccionar mejor y el plan está menos cerrado.",
  fuente: "Tema 5 · diap. 17",
  examen: true
},
{
  id: "5-035",
  tema: "5",
  subtema: "Barreras temporales",
  pregunta: "¿Qué ocurre normalmente en el periodo congelado?",
  opciones: [
    "No se admiten cambios en el PMP",
    "La previsión manda sobre los pedidos",
    "El plan se recalcula por completo",
    "Se consume el stock de seguridad"
  ],
  explicacion: "Ya no hay margen para reaccionar, así que el plan se mantiene fijo.",
  fuente: "Tema 5 · diap. 17",
  examen: true
},
{
  id: "5-036",
  tema: "5",
  subtema: "Consumo de previsión",
  pregunta: "Tras la barrera de demanda, la previsión es 20 y los pedidos son 24. ¿Cuáles son las necesidades brutas?",
  opciones: [
    "24",
    "20",
    "44",
    "4"
  ],
  explicacion: "Se toma el máximo entre previsión y pedidos. Sumarlos contaría dos veces la misma demanda.",
  fuente: "Tema 5 · diap. 18"
},
{
  id: "5-037",
  tema: "5",
  subtema: "Consumo de previsión",
  pregunta: "Dentro del periodo congelado, la previsión es 30 y los pedidos son 18. ¿Cuáles son las necesidades brutas?",
  opciones: [
    "18",
    "30",
    "48",
    "12"
  ],
  explicacion: "Antes de la barrera de demanda se ignora la previsión y cuentan los pedidos.",
  fuente: "Tema 5 · diap. 18"
},
{
  id: "5-038",
  tema: "5",
  subtema: "Consumo de previsión",
  pregunta: "Tras la barrera de demanda, la previsión es 30 y los pedidos son 18. ¿Cuál es la previsión no consumida?",
  opciones: [
    "12",
    "18",
    "30",
    "0"
  ],
  explicacion: "Es la previsión menos los pedidos: 30 − 18 = 12. Las necesidades brutas son 30.",
  fuente: "Tema 5 · diap. 18"
},
{
  id: "5-039",
  tema: "5",
  subtema: "Consumo de previsión",
  pregunta: "La barrera de demanda está tras el periodo 1. ¿Cuáles son las necesidades brutas de los cuatro periodos?",
  datos: "Periodo     1   2   3   4\nPrevisión  25  25  25  25\nPedidos    22  14  31   6",
  opciones: [
    "22, 25, 31, 25",
    "25, 25, 31, 25",
    "22, 14, 31, 6",
    "22, 25, 25, 25"
  ],
  explicacion: "En el periodo 1 cuentan los pedidos. Después, el máximo entre previsión y pedidos.",
  fuente: "Tema 5 · diap. 18"
},
{
  id: "5-040",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿Cuáles son las tres etapas de la planificación maestra?",
  opciones: [
    "Diseñar, desarrollar y controlar",
    "Prever, fabricar y entregar",
    "Cargar, secuenciar y temporizar",
    "Agregar, desagregar y lanzar"
  ],
  explicacion: "Cargar, secuenciar y temporizar son partes de la programación.",
  fuente: "Tema 5 · diap. 20"
},
{
  id: "5-041",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿Cuál es la longitud mínima del horizonte del PMP?",
  opciones: [
    "El tiempo de fabricar y aprovisionar",
    "La misma que tiene el plan agregado",
    "Un trimestre completo, en cualquier caso",
    "La duración del periodo congelado"
  ],
  explicacion: "Si fuera menor, no daría tiempo a comprar y fabricar lo planificado.",
  fuente: "Tema 5 · diap. 22"
},
{
  id: "5-042",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿Cuál es la longitud máxima del horizonte del PMP?",
  opciones: [
    "La del plan agregado",
    "La del periodo congelado",
    "El mayor plazo de entrega",
    "Un mes"
  ],
  explicacion: "El PMP no puede ir más allá del plan que lo respalda, aunque suele ser menor.",
  fuente: "Tema 5 · diap. 22"
},
{
  id: "5-043",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿Qué datos se necesitan para el borrador del PMP?",
  opciones: [
    "Previsiones, pedidos, inventario y plan agregado",
    "Rutas, tiempos de preparación, lotes y operarios",
    "Órdenes lanzadas, componentes y proveedores",
    "Secuencias, fechas de fin, holguras y máquinas"
  ],
  explicacion: "Con esos datos se calcula qué falta por fabricar en cada periodo.",
  fuente: "Tema 5 · diap. 23"
},
{
  id: "5-044",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "El borrador del PMP no cabe en la capacidad. ¿Qué se puede hacer?",
  opciones: [
    "Modificar el PMP o modificar la capacidad",
    "Reducir los plazos de la lista de materiales",
    "Aplicar la regla SOT a los pedidos",
    "Eliminar el periodo congelado"
  ],
  explicacion: "Son las dos vías de ajuste antes de dar por bueno el plan.",
  fuente: "Tema 5 · diap. 23"
},
{
  id: "5-045",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿Cuál de estas tareas pertenece a la etapa de control del PMP?",
  opciones: [
    "Comprobar que se cumple la producción",
    "Elegir los artículos que se van a planificar",
    "Fijar el horizonte, el periodo y las barreras",
    "Preparar un primer borrador del plan"
  ],
  explicacion: "Las otras corresponden a diseñar o desarrollar el PMP.",
  fuente: "Tema 5 · diap. 21 y 26"
},
{
  id: "5-046",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿Cuál de estas condiciones debe cumplir un buen PMP?",
  opciones: [
    "Respetar el plan agregado y la capacidad",
    "Eliminar por completo el inventario de producto",
    "Usar siempre todas las horas extra posibles",
    "Evitar cualquier subcontratación"
  ],
  explicacion: "También busca un buen servicio con un inventario adecuado y buen uso de los recursos.",
  fuente: "Tema 5 · diap. 19",
  examen: true
},
{
  id: "5-047",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿Con cuánto inventario acaba el periodo 3?",
  datos: "Inventario actual 40 · lote 50\nPeriodo   1   2   3\nDemanda  25  30  20",
  opciones: [
    "15",
    "35",
    "−35",
    "65"
  ],
  explicacion: "40 − 25 = 15. En el periodo 2 faltan 15, así que llega un lote: 15 + 50 − 30 = 35. En el 3, 35 − 20 = 15.",
  fuente: "Tema 5 · diap. 24 y 25"
},
{
  id: "5-048",
  tema: "5",
  subtema: "Etapas del PMP",
  pregunta: "¿En qué periodo hace falta el primer lote?",
  datos: "Inventario actual 70 · lote 180\nPeriodo   1   2   3   4\nDemanda  20  40  60  90",
  opciones: [
    "En el 3",
    "En el 1",
    "En el 2",
    "En el 4"
  ],
  explicacion: "El inventario queda en 50, 10 y −50. Se vuelve negativo en el periodo 3.",
  fuente: "Tema 5 · diap. 24 y 25"
},
{
  id: "5-049",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Cuáles son los tres métodos de RCCP?",
  opciones: [
    "Factores globales, listas de capacidad y perfiles de recurso",
    "Factores ponderados, listas invertidas y perfiles de demanda",
    "SOT, EDD y Johnson",
    "RRP, CRP y MRP"
  ],
  explicacion: "Van de menor a mayor detalle. Los «factores ponderados» no existen como método.",
  fuente: "Tema 5 · diap. 27",
  examen: true
},
{
  id: "5-050",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Qué método de RCCP reparte la carga en el tiempo?",
  opciones: [
    "Perfiles de recurso",
    "Factores globales",
    "Listas de capacidad",
    "Los tres"
  ],
  explicacion: "Los otros dos suponen que todo se fabrica en el periodo del PMP.",
  fuente: "Tema 5 · diap. 33",
  examen: true
},
{
  id: "5-051",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Qué usa el método de factores globales para repartir las horas entre secciones?",
  opciones: [
    "Porcentajes históricos",
    "Horas por unidad de cada sección",
    "El plazo de cada componente",
    "La carga de la semana anterior"
  ],
  explicacion: "Es su punto débil: supone que ese reparto histórico no cambia.",
  fuente: "Tema 5 · diap. 28"
},
{
  id: "5-052",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Cuál es la ventaja de los factores globales?",
  opciones: [
    "Necesitan muy pocos datos",
    "Reflejan los plazos de fabricación",
    "Dan la carga exacta de cada máquina",
    "No dependen de datos históricos"
  ],
  explicacion: "Pocos datos y cálculo directo. A cambio, el reparto es fijo.",
  fuente: "Tema 5 · diap. 28"
},
{
  id: "5-053",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Qué mejora la lista de capacidad frente a los factores globales?",
  opciones: [
    "Usa horas por unidad en lugar de porcentajes",
    "Añade el desfase temporal de la carga de trabajo",
    "Evita usar los datos del plan maestro",
    "Incluye las colas de espera de cada sección"
  ],
  explicacion: "Sustituye los porcentajes históricos por los tiempos de cada producto.",
  fuente: "Tema 5 · diap. 31"
},
{
  id: "5-054",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Qué efecto aparece en los últimos periodos con los perfiles de recurso?",
  opciones: [
    "Sale baja, porque falta el PMP posterior",
    "Sale alta, porque se acumulan los retrasos",
    "Se duplica, por el stock de seguridad",
    "Se hace cero en todas las secciones"
  ],
  explicacion: "Es el efecto de borde: esos periodos deberían incluir trabajo de un PMP que aún no existe.",
  fuente: "Tema 5 · diap. 33"
},
{
  id: "5-055",
  tema: "5",
  subtema: "RCCP",
  pregunta: "Se planifican 100 unidades a 2,4 h cada una. El montaje supone el 30 % histórico. ¿Cuántas horas de montaje hay?",
  opciones: [
    "72 h",
    "240 h",
    "168 h",
    "80 h"
  ],
  explicacion: "100 · 2,4 = 240 h totales. El 30 % son 72 h.",
  fuente: "Tema 5 · diap. 28 y 30"
},
{
  id: "5-056",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Cuántas horas de inspección se necesitan con listas de capacidad?",
  datos: "Producto   PMP   Inspección (h/ud)\nA           50   0,6\nB           80   0,5",
  opciones: [
    "70 h",
    "143 h",
    "65 h",
    "78 h"
  ],
  explicacion: "50 · 0,6 + 80 · 0,5 = 30 + 40 = 70 h.",
  fuente: "Tema 5 · diap. 32"
},
{
  id: "5-057",
  tema: "5",
  subtema: "RCCP",
  pregunta: "¿Qué carga hay en el periodo 3 con perfiles de recurso?",
  datos: "PMP: periodo 3 = 100 uds, periodo 4 = 120 uds\nPerfil: 0,4 h/ud en el periodo del PMP\n        0,7 h/ud en el periodo anterior",
  opciones: [
    "124 h",
    "110 h",
    "118 h",
    "40 h"
  ],
  explicacion: "Carga(3) = 100 · 0,4 del propio periodo + 120 · 0,7 del PMP siguiente = 124 h.",
  fuente: "Tema 5 · diap. 33 y 34"
},
{
  id: "5-058",
  tema: "5",
  subtema: "RCCP",
  pregunta: "Ordena los métodos de RCCP de menor a mayor complejidad.",
  opciones: [
    "Factores globales, listas de capacidad, perfiles de recurso",
    "Listas de capacidad, factores globales, perfiles de recurso",
    "Perfiles de recurso, listas de capacidad, factores globales",
    "Factores globales, perfiles de recurso, listas de capacidad"
  ],
  explicacion: "Cada uno añade detalle: primero horas por sección y luego el tiempo.",
  fuente: "Tema 5 · diap. 35"
}
);
