# Agent-RH Test Atlas

Prototipo de un **atlas de pruebas**: una página estática que mapea los flujos de prueba de un asistente de IA, con el comportamiento esperado en Dado/Cuando/Entonces, la evidencia detrás de cada flujo, los huecos de requisitos encontrados y el estado de cada prueba.

El sistema estudiado es [Agent-RH](https://github.com/Alan1s/Agent-RH), un asistente de RR. HH. que hice en un curso con n8n (Cohere, Neon/Postgres, Telegram). Responde dudas de RR. HH. desde un manual de políticas (RAG) y consulta en una tabla SQL el saldo de vacaciones y el banco de horas.

## Por qué existe

En mi trabajo como analista QA uso un mapa de pruebas para planear y hacer seguimiento a la automatización. Este repo aplica la misma idea (páginas dirigidas por datos, flujos en Dado/Cuando/Entonces, origen etiquetado, huecos y estado) a un proyecto público mío, para poder mostrarlo sin datos de ningún empleador.

## Qué contiene

| Ruta | Contenido |
|---|---|
| `index.html` | Página estática con tres pestañas: Resumen, Flujos, Huecos. Sin proceso de build. |
| `data/flows.js` | 15 flujos de prueba (Dado/Cuando/Entonces, herramientas, evidencia, origen, prioridad, estado). |
| `data/gaps.js` | 6 huecos de requisitos y de diseño con evidencia y una sugerencia. |

Para usarlo, descarga el repo y abre `index.html` en un navegador.

## Cómo leer las etiquetas

- **CONFIRMADO**: leído directamente en el repo de Agent-RH (prompt del sistema, nodos del workflow, datos SQL).
- **INFERIDO**: deducido del repo; todavía falta verificarlo ejecutando el agente.
- **RECOMENDADO**: una prueba que propongo yo; el repo no la describe.

## Estado, sin adornos

- Nada se ha ejecutado. La prueba gratuita de n8n que usé en el curso venció, así que todos los flujos están en `sin-iniciar`.
- Los huecos salen de leer el workflow, el prompt del sistema y los datos, no de ejecutar el agente.
- Es un borrador hecho con ayuda de IA (usé Claude para armar la página y una primera versión de los flujos). Los escenarios los estoy revisando yo.
- El manual de la empresa y los datos de empleados de ejemplo vienen del material del curso; son ficticios y no son míos.

## Próximos pasos

- Ejecutar los flujos contra una instancia de n8n que funcione y actualizar los estados.
- Agregar una evaluación automática con Promptfoo (LLM como juez) para comparar las respuestas con el manual y con la base de datos (hueco G-06).
