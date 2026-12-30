# PoliTest

Web para entrenar exámenes tipo test de Dirección de Operaciones y Tecnología Química Industrial (TQI): simulacro de 30 preguntas en Dirección de Operaciones y 15 en TQI (cada fallo resta ⅓) o práctica por temas con corrección inmediata.

El botón de la derecha cambia de asignatura y permite elegir su color. El progreso de cada asignatura se guarda por separado en el navegador. Al practicar un tema salen 20 preguntas: primero las que no has hecho y luego las falladas.

**Abrir el simulador:** https://mclemente-git.github.io/simulador/

También funciona sin conexión: descarga el repositorio y abre `index.html`.

## Preguntas

### Dirección de Operaciones

| Tema | Preguntas | Archivo |
|---|---|---|
| 5 · Plan maestro (PMP) | 58 | [tema-5.js](preguntas/tema-5.js) |
| 6 · MRP y CRP | 58 | [tema-6.js](preguntas/tema-6.js) |
| 7.1 · Programación en una máquina | 49 | [tema-7-1.js](preguntas/tema-7-1.js) |
| 7.2 · Máquinas en paralelo y taller de flujo | 40 | [tema-7-2.js](preguntas/tema-7-2.js) |
| 7.3 · Taller de trabajo | 40 | [tema-7-3.js](preguntas/tema-7-3.js) |

### Tecnología Química Industrial

| Tema | Preguntas | Archivo |
|---|---|---|
| 7 · Absorción | 61 | [tqi-7.js](preguntas/tqi-7.js) |
| 8 · Extracción | 65 | [tqi-8.js](preguntas/tqi-8.js) |
| 9 · Destilación | 62 | [tqi-9.js](preguntas/tqi-9.js) |
| 10 · Membranas | 57 | [tqi-10.js](preguntas/tqi-10.js) |

## Añadir una pregunta

Abre el archivo del tema y añade un bloque como este antes del `);` final. El bloque anterior tiene que acabar en coma.

```js
{
  id: "72-041",
  tema: "7.2",
  subtema: "Johnson",
  pregunta: "¿Para qué medida es óptimo Johnson con 2 máquinas?",
  datos: "Trabajo  1  2\np        4  2",
  opciones: ["Cmax", "Cmed", "Lmax", "NT"],
  explicacion: "Ninguna otra secuencia da un Cmax menor.",
  fuente: "Tema 7.2 · diap. 16",
  examen: true
}
```

- **La primera opción es siempre la correcta.** La web las baraja.
- El `id` no se puede repetir. Los de TQI empiezan por `tqi-`.
- `datos` y `examen` son opcionales. Si separas las columnas con dos espacios o más, `datos` sale como tabla. `examen: true` la incluye en «Tipo examen».
- `calculo: true` marca los ejercicios de cálculo. En TQI ocupan la mitad del simulacro.
- Procura que la correcta no sea siempre la más larga.

## Añadir una asignatura

En `index.html`, carga sus archivos de preguntas y guárdalos en `BANCO` como hace TQI. Después añade su entrada en `ASIG` (nombre, temas, preguntas del simulacro y clave de guardado) y su color inicial en `AJ.color`.

El repositorio es público: escribe las preguntas con tus palabras y no subas diapositivas ni exámenes escaneados.
