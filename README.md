# Simulador de test · Dirección de Operaciones

Web para entrenar el examen tipo test: simulacro de 30 preguntas (cada fallo resta ⅓) o práctica por temas con corrección inmediata.

El progreso por tema se guarda en el navegador. Al practicar un tema salen 20 preguntas: primero las que no has hecho y luego las falladas.

**Abrir el simulador:** https://mclemente-git.github.io/simulador/

También funciona sin conexión: descarga el repositorio y abre `index.html`.

## Preguntas

| Tema | Preguntas | Archivo |
|---|---|---|
| 5 · Plan maestro (PMP) | 58 | [tema-5.js](preguntas/tema-5.js) |
| 6 · MRP y CRP | 58 | [tema-6.js](preguntas/tema-6.js) |
| 7.1 · Programación en una máquina | 49 | [tema-7-1.js](preguntas/tema-7-1.js) |
| 7.2 · Máquinas en paralelo y taller de flujo | 40 | [tema-7-2.js](preguntas/tema-7-2.js) |
| 7.3 · Taller de trabajo | 40 | [tema-7-3.js](preguntas/tema-7-3.js) |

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
- El `id` no se puede repetir.
- `datos` y `examen` son opcionales. Si separas las columnas con dos espacios o más, `datos` sale como tabla. `examen: true` la incluye en «Tipo examen».
- Procura que la correcta no sea siempre la más larga.

El repositorio es público: escribe las preguntas con tus palabras y no subas diapositivas ni exámenes escaneados.
