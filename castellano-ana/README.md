# Aula Puerto Rey – Lengua Castellana

Carpeta del área de Lengua Castellana (Humanidades) de la Institución Educativa Puerto Rey.

- `PROMPT_MAESTRO_CASTELLANO.md`: instrucciones del asistente de IA para la docente del área. Esta versión no tiene contactos ni nombres de personas.
- La versión privada del prompt y los datos personales **no se suben** a este repositorio, porque es **público**.
- Para generar documentos Word con el formato institucional se pueden reutilizar los generadores de `../ingles-roberto/` (`lib.js`, `final.js`, `propuesta.js`) cambiando los contenidos al área de Lengua Castellana. No modifique la carpeta `ingles-roberto/`: copie lo que necesite a esta carpeta.

## Plan de área final integrado (`herramientas/`)

Une el Plan de Área v02 (PDF) con la propuesta reestructurada (Word) en un solo documento: capítulos institucionales en hoja vertical, 36 mallas etnocurriculares en hoja horizontal, evaluación con la escala del SIEE, anexos y vigencia "desde su aprobación" (sin año fijo).

Por decisión de la docente, los documentos del plan de área sí están en el repositorio:

- `documentos/1_PLAN_DE_AREA_LENGUA_CASTELLANA_FINAL_REESTRUCTURADO.docx`: plan final (versión 03 reestructurada).
- `fuentes/PLAN_DE_AREA_CASTELLANO_v02.pdf`: Plan de Área v02 (fuente).
- `fuentes/PROPUESTA_REESTRUCTURADA_CASTELLANO.docx`: propuesta reestructurada con las mallas (fuente).

El repositorio es **público**: no suba evaluaciones de desempeño, datos de estudiantes, contactos ni la versión privada del prompt.

Para volver a generar el plan final:

1. `python3 herramientas/extrae.py fuentes/PLAN_DE_AREA_CASTELLANO_v02.pdf lines.json`: extrae el texto con su formato (títulos en negrilla, viñetas).
2. `python3 herramientas/bloques.py lines.json bloques.json`: arma párrafos, títulos y listas.
3. `python3 herramientas/integra.py bloques.json fuentes/PROPUESTA_REESTRUCTURADA_CASTELLANO.docx documentos/1_PLAN_DE_AREA_LENGUA_CASTELLANA_FINAL_REESTRUCTURADO.docx`: genera el documento final.

Requisitos: Python 3 con `pdfplumber` y `python-docx`. Si cambia la paginación del PDF, revise en `extrae.py` las páginas que se leen (1–33 y 164–170).
