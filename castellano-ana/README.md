# Aula Puerto Rey – Lengua Castellana

Carpeta del área de Lengua Castellana (Humanidades) de la Institución Educativa Puerto Rey.

- `PROMPT_MAESTRO_CASTELLANO.md`: instrucciones del asistente de IA para la docente del área. Esta versión no tiene contactos ni nombres de personas.
- La versión privada del prompt, los datos reales, el logo y los documentos generados **no se suben** a este repositorio, porque es **público**.
- Para generar documentos Word con el formato institucional se pueden reutilizar los generadores de `../ingles-roberto/` (`lib.js`, `final.js`, `propuesta.js`) cambiando los contenidos al área de Lengua Castellana. No modifique la carpeta `ingles-roberto/`: copie lo que necesite a esta carpeta.

## Plan de área final integrado (`herramientas/`)

Une el Plan de Área v02 (PDF) con la propuesta reestructurada (Word) en un solo documento: capítulos institucionales en hoja vertical, 36 mallas etnocurriculares en hoja horizontal, evaluación con la escala del SIEE, anexos y vigencia "desde su aprobación" (sin año fijo).

Los documentos de la docente **no se suben** al repositorio. Póngalos en `fuentes/` (excluida por `.gitignore`) y ejecute:

1. `python3 herramientas/extrae.py fuentes/plan_v02.pdf lines.json`: extrae el texto con su formato (títulos en negrilla, viñetas).
2. `python3 herramientas/bloques.py lines.json bloques.json`: arma párrafos, títulos y listas.
3. `python3 herramientas/integra.py bloques.json fuentes/propuesta_reestructurada.docx salida/PLAN_FINAL.docx`: genera el documento final.

Requisitos: Python 3 con `pdfplumber` y `python-docx`. Si cambia la paginación del PDF, revise en `extrae.py` las páginas que se leen (1–33 y 164–170).
