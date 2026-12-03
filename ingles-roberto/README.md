# Aula Puerto Rey – Inglés

Generadores de los documentos del área de inglés de la Institución Educativa Puerto Rey (Cartagena), año 2026. Producen archivos Word (.docx) con el encabezado institucional:

| Script | Documento que genera |
|---|---|
| `final.js` | **Plan de área final integrado (versión 02 reestructurada)**: capítulos institucionales y malla etnocurricular horizontal. Sin año fijo: sirve para los años siguientes |
| `plan.js` | Capítulos del plan de área clásico (también lo usa `final.js`) |
| `propuesta.js` | Propuesta reestructurada: diagnóstico, trayectoria y 36 mallas etnocurriculares (también la usa `final.js`) |
| `clases.js` | Planeación de clases del II periodo, 6° a 11°, en el formato oficial "Planeación de aprendizaje". Genera un archivo por grado, con 6 clases cada uno |
| `proyecto.js` | Proyecto de aula "Puerto Rey Speaks English", English Day e instrumentos de evaluación |
| `planeaciones.js` | Secuencias didácticas por grado y periodo |
| `anexo5.js` | Anexo 5 de la evaluación anual de desempeño docente |

Archivos de datos:

- `grados.js`: mallas.
- `estandares.js`: estándares de la Guía 22 y DBA, en redacción sintetizada. Hay que verificar el texto literal con el MEN.
- `clases_6_8.js` y `clases_9_11.js`: contenido de cada clase (lecturas originales, preguntas y claves).
- `lib.js`: estilos, membrete institucional y tablas.

## Datos privados: fuera del repositorio

Este repositorio es **público**. Nunca suba:

- `config.json`, que guarda el nombre del docente y los directivos. Use `config.example.json` como plantilla.
- `assets/`, donde va el logo institucional.
- Los documentos generados (`.docx`, `.xlsx`, `.pdf`).
- Datos de estudiantes, contactos o credenciales.
- La versión privada del prompt.

El `.gitignore` ya excluye todo esto.

## Cómo generar los documentos

1. Instale Node.js 18 o superior y ejecute `npm install` dentro de esta carpeta.
2. Copie `config.example.json` como `config.json` y escriba los datos reales.
3. Ponga el logo en `assets/logo_ie_puerto_rey.png`. Si no hay logo, aparece un espacio marcado [LOGO].
4. Ejecute `npm run todo`. Los archivos quedan en `salida/`.

## Continuidad (Claude Code / ChatGPT Codex)

- Las instrucciones del asistente están en `PROMPT_MAESTRO_INGLES.md`, versión sin datos personales.
- Para cambiar contenidos, edite los archivos de datos y no el Word generado. Luego vuelva a generar.
- Esta carpeta es del área de inglés. No modifique otras carpetas del repositorio sin autorización.
- **Pendientes:**
  - confirmar los grados y la intensidad horaria reales del docente;
  - verificar la redacción oficial de estándares y DBA;
  - ajustar las fechas al calendario institucional;
  - planear clases detalladas para los periodos I y III y para primaria.
