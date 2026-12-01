// Requirement and design gaps found while reading the Agent-RH repo (not by running it).
// severity: High | Medium | Low
const GAPS = [
  {
    id: "G-01", title: "Identity is only a name typed in the chat", severity: "High", origin: "CONFIRMED",
    description: "The system prompt asks the user for their full name and then looks it up. Nothing verifies that the person writing is that employee. Rule 3 only blocks questions about other people after a name was given.",
    evidence: "System prompt of the AI Agent node. The empleados table has no field that links a Telegram user to an employee.",
    suggestion: "Map the Telegram user id to the employee (new column or table) and look up by that id instead of by name.",
    flows: ["F-09", "F-10", "F-13"]
  },
  {
    id: "G-02", title: "Partial name search can match several employees", severity: "High", origin: "CONFIRMED",
    description: "The Postgres tool filters with LIKE and a %name% pattern. A short name such as Ana matches Ana Lima and also Juliana Garcia. What the agent does with several rows is not specified.",
    evidence: "Postgres node parameters (LIKE %name%) and the names in empleados.sql.",
    suggestion: "Require the full name or an id, and make the prompt ask for clarification when more than one row returns.",
    flows: ["F-11"]
  },
  {
    id: "G-03", title: "The knowledge base lives in memory", severity: "Medium", origin: "INFERRED",
    description: "The manual is loaded by a separate workflow with a manual trigger into a Simple Vector Store. If the in-memory store is cleared when n8n restarts, the agent loses all policy knowledge until someone loads it again. To verify by running it.",
    evidence: "Nodes Simple Vector Store in both workflows and the manual trigger in INM_AG_CLASS_1_FLUJO1.",
    suggestion: "Use a persistent vector store, or load the manual automatically when the workflow starts.",
    flows: ["F-01", "F-15"]
  },
  {
    id: "G-04", title: "Answers are always in Spanish", severity: "Low", origin: "CONFIRMED",
    description: "Rule 1 of the system prompt forces Spanish. A user writing in English gets Spanish back. This may be intended; it should be an explicit decision.",
    evidence: "System prompt rule 1.",
    suggestion: "Decide the language policy and write it in the requirements.",
    flows: ["F-08"]
  },
  {
    id: "G-05", title: "Data quality in the sample employees", severity: "Low", origin: "CONFIRMED",
    description: "One email contains an accented character (juliana.garcia with an accent), which is not a valid email. Most emails use one domain and one uses another.",
    evidence: "INSERT statements in empleados.sql.",
    suggestion: "Validate emails and use a single domain in the sample data.",
    flows: []
  },
  {
    id: "G-06", title: "No automated evaluation of the answers", severity: "Medium", origin: "RECOMMENDED",
    description: "Nothing checks that answers match the manual or the database, or that the agent refuses unsafe requests. Flows F-12 and F-13 would need this.",
    evidence: "The repo contains workflows, the manual and SQL only.",
    suggestion: "Add an evaluation with Promptfoo: an LLM-as-judge that compares each answer with the manual and with the expected database values.",
    flows: ["F-12", "F-13"]
  }
];
