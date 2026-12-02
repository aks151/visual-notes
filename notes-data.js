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
    title: "5. The Online Retrieval \"Precision Funnel\"",
    topic: "RAG",
    subtopic: "Designing RAG for 10M Docs (Insurance)",
    status: "to-review",
    summary: "Shrinking 40M chunks to 5-8 parents in ~155-180ms using RRF fusion, GPU Cross-Encoder reranking, and focused parent expansion.",
    tags: ["rrf", "reranker", "cross-encoder", "context-rot", "rag"],
    path: "notes/rag-10m-retrieval-precision-funnel.html",
    updated: "2026-12-02"
  },
  {
    title: "4. Hybrid Search & Cluster Sizing (40M Chunks)",
    topic: "RAG",
    subtopic: "Designing RAG for 10M Docs (Insurance)",
    status: "to-review",
    summary: "Why BM25 + HNSW + int8 (~30 GB vectors) fits a 4-8 node unified hybrid cluster (<50ms), plus applying ACLs at 40M-chunk scale.",
    tags: ["hybrid-search", "bm25", "hnsw", "sizing", "rag"],
    path: "notes/rag-10m-hybrid-search-sizing.html",
    updated: "2026-12-02"
  },
  {
    title: "3. Document Structure, Chunking & Temporal Metadata",
    topic: "RAG",
    subtopic: "Designing RAG for 10M Docs (Insurance)",
    status: "to-review",
    summary: "Fixing orphaned clauses, broken tables, and missing exceptions via structure-aware + Parent-Child chunking, plus temporal/linking metadata.",
    tags: ["chunking", "parent-child", "metadata", "temporal", "rag"],
    path: "notes/rag-10m-chunking-metadata.html",
    updated: "2026-12-02"
  },
  {
    title: "2. Back-of-the-Envelope Scale & Domain Deduplication",
    topic: "RAG",
    subtopic: "Designing RAG for 10M Docs (Insurance)",
    status: "to-review",
    summary: "Why 100M x 768 float32 vectors = ~300 GB raw (~1 TB w/ graph+HA, ~75 GB int8) and how separating Master Rules from Customer Policies cuts 90% boilerplate.",
    tags: ["scale-math", "ram", "deduplication", "insurance", "rag"],
    path: "notes/rag-10m-scale-math-dedup.html",
    updated: "2026-12-02"
  },
  {
    title: "1. Mental Model for Latency, QPS & System Targets",
    topic: "RAG",
    subtopic: "Designing RAG for 10M Docs (Insurance)",
    status: "to-review",
    summary: "Why TTFT (<=1.5s) gives retrieval ~200–400ms p95, why you size for peak QPS (~50 QPS) not average (~6 QPS), and the locked-in 10M-doc targets.",
    tags: ["latency", "ttft", "qps", "capacity-planning", "rag"],
    path: "notes/rag-10m-latency-qps-targets.html",
    updated: "2026-12-02"
  },
  {
    title: "Designing RAG for 10M Docs for an Insurance Company — Series Hub",
    topic: "RAG",
    subtopic: "Designing RAG for 10M Docs (Insurance)",
    status: "learning",
    summary: "Series hub for end-to-end architecture, ingestion, retrieval, permissions, and evaluation of a 10M-document insurance RAG system.",
    tags: ["rag", "insurance", "10m-docs", "system-design", "series"],
    path: "notes/rag-10m-insurance-overview.html",
    updated: "2026-12-02"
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
