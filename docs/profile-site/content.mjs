export const urls = {
  "github": "https://github.com/emanueleielo",
  "linkedin": "https://www.linkedin.com/in/emanuele-ielo/",
  "ciana": "https://cianaparrot.dev/",
  "docs": "https://docs.cianaparrot.dev/",
  "arch": "https://docs.cianaparrot.dev/architecture/",
  "civic": "https://docs.civic.com/civic/recipes/ciana-parrot",
  "compact": "https://github.com/emanueleielo/compact-middleware",
  "advisor": "https://github.com/emanueleielo/advisor-middleware",
  "langchain": "https://docs.langchain.com/oss/python/integrations/middleware",
  "paper": "https://link.springer.com/chapter/10.1007/978-3-032-12092-2_23",
  "profes": "https://conf.researchr.org/details/profes-2025/path-2025-papers/6/Structured-Clinical-Reasoning-in-AI-Comparing-LLMs-and-Curated-Ontology-Grounded-Mu"
};
export const copy = {
  "en": {
    "title": "Emanuele Ielo | Forward Deployed AI Engineer",
    "description": "Emanuele Ielo is a Forward Deployed Engineer in Rome building AI agents and open-source tooling for context engineering, LangGraph and DeepAgents.",
    "label": "ROME, ITALY · AI ENGINEERING",
    "role": "Forward Deployed Engineer building long-running AI agents",
    "intro": "I’m Emanuele Ielo, an AI engineer based in Rome. I build agents that use tools, carry context across long tasks, and run in environments people can operate. My open-source work focuses on context engineering, middleware, and agent orchestration with LangChain, LangGraph and DeepAgents.",
    "projects": "Selected work",
    "research": "Research",
    "read": "Technical notes",
    "skip": "Skip to content",
    "language": "Italiano",
    "cards": [
      {
        "title": "CianaParrot",
        "summary": "An open-source personal AI assistant you can run on your own infrastructure. It combines Telegram chat, scheduled tasks, extensible skills and MCP integrations.",
        "links": [
          [
            "Project site",
            "ciana"
          ],
          [
            "Documentation",
            "docs"
          ],
          [
            "Civic example",
            "civic"
          ]
        ]
      },
      {
        "title": "compact-middleware",
        "summary": "A DeepAgents middleware for managing context in long-running agents. It applies multiple levels of compaction when conversation and tool output grow.",
        "links": [
          [
            "Source code",
            "compact"
          ],
          [
            "LangChain documentation",
            "langchain"
          ]
        ]
      },
      {
        "title": "advisor-middleware",
        "summary": "A DeepAgents middleware for pairing an executor model with a stronger advisor for critical decisions.",
        "links": [
          [
            "Source code",
            "advisor"
          ],
          [
            "LangChain documentation",
            "langchain"
          ]
        ]
      }
    ],
    "paper": "I co-authored a PROFES 2025 workshop paper comparing outputs from a language model with those of an ontology-grounded, multi-agent system for clinical reasoning.",
    "paperLink": "Read the paper at Springer",
    "note": {
      "title": "Context compaction for long-running DeepAgents workflows",
      "description": "An engineering note by Emanuele Ielo on compacting agent context, preserving useful state, and evaluating trade-offs.",
      "tag": "ENGINEERING NOTE · CONTEXT ENGINEERING",
      "intro": "Agent context fills up with conversation turns and tool results. The practical question is which details can be compressed without losing what the agent needs to finish the job.",
      "sections": [
        [
          "How compact-middleware approaches it",
          "The middleware applies several levels of context compaction during DeepAgents runs. It is designed to give long-running sessions room to continue as histories grow. The source documents the available modes and configuration; check the version that matches your installation."
        ],
        [
          "What to measure before adopting it",
          "Keep the agent, model, tools and workload fixed. Run the same tasks with and without the middleware. Compare task completion, token use and latency, and inspect where the agent loses facts or constraints after compaction. Report the workload, versions and baseline alongside any results."
        ],
        [
          "When compaction may hurt",
          "Large tool outputs can contain references you will need later; aggressive compaction may remove them. Give the agent a way to retrieve full artifacts, and keep high-priority constraints outside disposable context. This note describes a test plan, not measured performance."
        ]
      ],
      "source": "Project source",
      "outside": "LangChain integration listing",
      "back": "Back to Emanuele Ielo"
    }
  },
  "it": {
    "title": "Emanuele Ielo | Forward Deployed AI Engineer a Roma",
    "description": "Emanuele Ielo è un Forward Deployed Engineer a Roma. Sviluppa agenti AI e strumenti open source per context engineering, LangGraph e DeepAgents.",
    "label": "ROMA, ITALIA · INGEGNERIA AI",
    "role": "Sviluppo agenti AI per attività di lunga durata",
    "intro": "Sono Emanuele Ielo, Forward Deployed Engineer e AI Engineer a Roma. Sviluppo agenti che usano strumenti, mantengono il contesto durante attività lunghe e possono essere gestiti da chi li usa. Lavoro su context engineering, middleware e orchestrazione con LangChain, LangGraph e DeepAgents.",
    "projects": "Progetti selezionati",
    "research": "Ricerca",
    "read": "Nota tecnica",
    "skip": "Vai al contenuto",
    "language": "English",
    "cards": [
      {
        "title": "CianaParrot",
        "summary": "Un assistente AI personale open source da eseguire sulla propria infrastruttura. Unisce chat Telegram, attività pianificate, funzionalità estendibili e integrazioni MCP.",
        "links": [
          [
            "Sito del progetto",
            "ciana"
          ],
          [
            "Documentazione",
            "docs"
          ],
          [
            "Esempio Civic",
            "civic"
          ]
        ]
      },
      {
        "title": "compact-middleware",
        "summary": "Middleware DeepAgents per gestire il contesto degli agenti durante attività lunghe. Applica più livelli di compattazione quando crescono la conversazione e i risultati degli strumenti.",
        "links": [
          [
            "Codice sorgente",
            "compact"
          ],
          [
            "Documentazione LangChain",
            "langchain"
          ]
        ]
      },
      {
        "title": "advisor-middleware",
        "summary": "Middleware DeepAgents che affianca al modello esecutore un modello più capace da consultare per le decisioni critiche.",
        "links": [
          [
            "Codice sorgente",
            "advisor"
          ],
          [
            "Documentazione LangChain",
            "langchain"
          ]
        ]
      }
    ],
    "paper": "Ho cofirmato un paper per un workshop di PROFES 2025 che confronta le risposte di un modello linguistico con quelle di un sistema multi-agente basato su ontologie, nel ragionamento clinico.",
    "paperLink": "Leggi il paper su Springer",
    "note": {
      "title": "Come gestire il contesto negli agenti DeepAgents",
      "description": "Nota tecnica di Emanuele Ielo su compattazione del contesto, conservazione dello stato utile e valutazione dei compromessi.",
      "tag": "NOTA TECNICA · CONTEXT ENGINEERING",
      "intro": "Il contesto di un agente si riempie con i turni di conversazione e le risposte degli strumenti. La domanda pratica è quali dettagli si possano comprimere senza perdere ciò che serve a concludere il lavoro.",
      "sections": [
        [
          "Come funziona compact-middleware",
          "Il middleware applica più livelli di compattazione del contesto durante l’esecuzione di DeepAgents. Serve a far proseguire le sessioni lunghe quando la cronologia cresce. Il codice del progetto documenta modalità e opzioni: controlla la versione che usi."
        ],
        [
          "Che cosa misurare prima di adottarlo",
          "Lascia invariati agente, modello, strumenti e attività. Prova gli stessi compiti con e senza middleware. Confronta tasso di completamento, token e latenza. Controlla se dopo la compattazione l’agente ha perso fatti o vincoli. Indica sempre carico di lavoro, versioni e riferimento di partenza."
        ],
        [
          "Quando la compattazione può peggiorare il risultato",
          "I risultati voluminosi possono contenere riferimenti che serviranno più avanti. Dai all’agente un modo per recuperare gli artefatti originali e tieni i vincoli prioritari fuori dal contesto che verrà scartato. Qui propongo un metodo di verifica, non risultati misurati."
        ]
      ],
      "source": "Codice del progetto",
      "outside": "Elenco delle integrazioni LangChain",
      "back": "Torna a Emanuele Ielo"
    }
  }
};
