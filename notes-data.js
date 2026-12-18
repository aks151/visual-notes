/*
 * Central registry of all visual notes.
 * Agents: append new notes to the top (or bottom) of window.NOTES_DATA.
 *
 * Fields:
 * - title:    Short, clear note title
 * - topic:    Top-level section (e.g., "RAG", "Agent Evals", "AI Agent Upskill")
 * - subtopic: Optional subsection within the topic (e.g., "Scaling Vector Search")
 * - status:   "to-review" | "learning" | "solid"
 * - summary:  1-2 sentence overview shown on the homepage card
 * - tags:     Array of lowercase keywords (without #)
 * - path:     Relative path from index.html (e.g., "notes/my-note.html")
 * - updated:  YYYY-MM-DD
 */
window.NOTES_DATA = [
  {
    title: "45-Day AI Engineering & Reset Plan",
    topic: "AI Agent Upskill",
    status: "learning",
    summary: "Sustainable 6-week plan combining daily health/focus anchors with 9 tracks: LangGraph course, Cloud fundamentals, OSS agent architectures, Ontology/Semantic Layer & Text-to-SQL, MCP Design, weekly RFCs, one build, Agent Evals, and personal finance.",
    tags: ["roadmap", "langgraph", "cloud", "ontology", "text-to-sql", "mcp", "evals", "oss", "personal-finance", "architecture"],
    path: "notes/45-day-ai-engineering-upskill-plan.html",
    updated: "2026-12-19"
  },
  {
    title: "Does \"Think Step by Step\" Still Hold for Modern Reasoning Models?",
    topic: "Prompt Engineering",
    status: "learning",
    summary: "Why generic Chain-of-Thought / <scratchpad> prompting is largely obsolete on native reasoning models, and the 3 production RAG cases where structured reasoning steps still matter.",
    tags: ["prompt-engineering", "chain-of-thought", "reasoning-models", "rag", "scratchpad"],
    path: "notes/prompt-engineering-cot-reasoning-models.html",
    updated: "2026-12-15"
  },
  {
    title: "Evals for AI Engineers — Book Notes",
    topic: "Evals for AI Engineers",
    status: "learning",
    summary: "Living notes & clarified doubts from Shreya Shankar & Hamel Husain's book, starting with proactive model swaps via Model Migration Evaluations (p. 22).",
    tags: ["book-notes", "evals", "model-migration", "shankar", "husain"],
    path: "notes/evals-for-ai-engineers-book.html",
    updated: "2026-12-06"
  },
  {
    title: "Designing RAG for 10M Docs for an Insurance Company",
    topic: "RAG",
    subtopic: "Designing RAG for 10M Docs (Insurance)",
    status: "learning",
    summary: "Complete 7-layer architecture: TTFT/QPS targets, 100M→40M deduplication, legal chunking & temporal versioning, hybrid cluster sizing, ACLs, retrieval funnel, daily refresh, 4-layer grounding, and Retrieval vs. Generation evals.",
    tags: ["rag", "insurance", "10m-docs", "system-design", "architecture", "guardrails", "evals"],
    path: "notes/rag-10m-insurance-design.html",
    updated: "2026-12-04"
  },
  {
    title: "The Permanent Mental Model for Permissions (ACLs) in RAG",
    topic: "RAG",
    subtopic: "RAG Permissions (RBAC)",
    status: "to-review",
    summary: "Solve secure enterprise RAG via Adaptive Filtered ANN, stable ABAC/group indirection instead of user IDs, and a real-time defense-in-depth auth gate before the LLM prompt.",
    tags: ["rbac", "acl", "abac", "filtered-ann", "rag"],
    path: "notes/rag-permissions-rbac.html",
    updated: "2026-12-02"
  },
  {
    title: "The Permanent Mental Model for Scaling Vector Search",
    topic: "RAG",
    subtopic: "Scaling Vector Search",
    status: "to-review",
    summary: "The 4 levers behind every production vector engine: index algorithms (HNSW/IVF/DiskANN), quantization + rescore, sharding/replication, and unified vs. split storage.",
    tags: ["vector-search", "hnsw", "quantization", "sharding", "rag"],
    path: "notes/scaling-vector-search.html",
    updated: "2026-12-02"
  },
  {
    title: "AI Agent Upskill: 3-Week Applied AI Curriculum",
    topic: "AI Agent Upskill",
    status: "to-review",
    summary: "6-session Applied AI roadmap covering reliable prompting, scaled RAG, single/multi-agent loops & memory, evals, and production systems.",
    tags: ["agents", "rag", "multi-agent", "evals", "roadmap"],
    path: "notes/ai-agent-upskill-roadmap.html",
    updated: "2026-11-29"
  },
  {
    title: "Agent Evals: The 4 Pillars for FDE & Applied AI",
    topic: "Agent Evals",
    status: "to-review",
    summary: "Core mental model (error analysis, invariants, pass@k vs pass^k), grader hierarchy, the FDE offline/online flywheel, and 4 classic interview scenarios.",
    tags: ["evals", "fde", "llm-as-a-judge", "observability", "rag"],
    path: "notes/agent-evals-fundamentals.html",
    updated: "2026-11-29"
  },
  {
    title: "How Your Visual Notes System Works",
    topic: "Meta",
    status: "solid",
    summary: "Quick tour of the homepage, revision components (TL;DR, callouts, diagrams, active recall cards), and how to dump content to an agent.",
    tags: ["workflow", "template", "revision"],
    path: "notes/how-to-use-these-notes.html",
    updated: "2026-11-29"
  }
];
