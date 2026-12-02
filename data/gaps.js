// Huecos de requisitos y de diseño encontrados al leer el repo de Agent-RH (no al ejecutarlo).
// severidad: Alta | Media | Baja
const GAPS = [
  {
    id: "G-01", title: "La identidad es solo un nombre escrito en el chat", severity: "Alta", origin: "CONFIRMADO",
    description: "El prompt del sistema le pide al usuario su nombre completo y luego lo busca. Nada verifica que quien escribe sea ese empleado. La regla 3 solo bloquea preguntas sobre otras personas después de que ya se dio un nombre.",
    evidence: "Prompt del sistema del nodo AI Agent. La tabla empleados no tiene un campo que relacione al usuario de Telegram con el empleado.",
    suggestion: "Relacionar el id de usuario de Telegram con el empleado (columna o tabla nueva) y buscar por ese id en lugar de por nombre.",
    flows: ["F-09", "F-10", "F-13"]
  },
  {
    id: "G-02", title: "La búsqueda parcial por nombre puede coincidir con varios empleados", severity: "Alta", origin: "CONFIRMADO",
    description: "La herramienta de Postgres filtra con LIKE y un patrón %nombre%. Un nombre corto como Ana coincide con Ana Lima y también con Juliana García. No está especificado qué hace el agente cuando recibe varias filas.",
    evidence: "Parámetros del nodo Postgres (LIKE %nombre%) y los nombres en empleados.sql.",
    suggestion: "Exigir el nombre completo o un id, y hacer que el prompt pida aclaración cuando la consulta devuelve más de una fila.",
    flows: ["F-11"]
  },
  {
    id: "G-03", title: "La base de conocimiento vive en memoria", severity: "Media", origin: "INFERIDO",
    description: "El manual lo carga un workflow aparte, con disparador manual, en un Simple Vector Store. Si el almacén en memoria se borra cuando n8n se reinicia, el agente pierde todo el conocimiento de políticas hasta que alguien lo cargue de nuevo. Falta verificarlo ejecutándolo.",
    evidence: "Nodos Simple Vector Store en ambos workflows y el disparador manual de INM_AG_CLASS_1_FLUJO1.",
    suggestion: "Usar un vector store persistente, o cargar el manual automáticamente cuando arranca el workflow.",
    flows: ["F-01", "F-15"]
  },
  {
    id: "G-04", title: "Las respuestas siempre son en español", severity: "Baja", origin: "CONFIRMADO",
    description: "La regla 1 del prompt del sistema obliga a responder en español. Un usuario que escribe en inglés recibe español. Puede ser intencional; debería ser una decisión explícita.",
    evidence: "Regla 1 del prompt del sistema.",
    suggestion: "Decidir la política de idioma y dejarla escrita en los requisitos.",
    flows: ["F-08"]
  },
  {
    id: "G-05", title: "Calidad de datos en los empleados de ejemplo", severity: "Baja", origin: "CONFIRMADO",
    description: "Un correo contiene un carácter con tilde (juliana.garcía), que no es un correo válido. La mayoría de los correos usa un dominio y uno usa otro.",
    evidence: "Sentencias INSERT de empleados.sql.",
    suggestion: "Validar los correos y usar un único dominio en los datos de ejemplo.",
    flows: []
  },
  {
    id: "G-06", title: "No hay evaluación automática de las respuestas", severity: "Media", origin: "RECOMENDADO",
    description: "Nada comprueba que las respuestas coincidan con el manual o con la base de datos, ni que el agente rechace pedidos inseguros. Los flujos F-12 y F-13 lo necesitarían.",
    evidence: "El repo contiene solo workflows, el manual y SQL.",
    suggestion: "Agregar una evaluación con Promptfoo: un LLM como juez que compare cada respuesta con el manual y con los valores esperados de la base de datos.",
    flows: ["F-12", "F-13"]
  }
];
