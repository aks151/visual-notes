# Visual Notes — Agent Instructions

This repository is a zero-build, offline-first personal knowledge base. The user dumps raw content (articles, transcripts, docs, code, rough thoughts) and expects you to turn it into structured, visual HTML revision notes.

## Adding or Updating a Note

Whenever the user asks to add content to their notes:

1. **Create the note file** at `notes/<kebab-case-slug>.html` (use `notes/how-to-use-these-notes.html` as the structural reference).
   - Always include:
     - `<link rel="stylesheet" href="../assets/style.css" />`
     - `<script src="../assets/theme.js"></script>` in `<head>`
     - `<script src="../assets/note.js"></script>` before `</body>`
   - Keep the topbar (`<a id="back-to-index" class="btn-ghost" href="../index.html">← All Notes</a>` + `#theme-toggle`) and `<aside class="toc-sidebar"><ul id="toc-list" class="toc-list"></ul></aside>` intact.
2. **Structure the content for fast revision** (do not just dump a wall of text):
   - Keep multi-step walkthroughs or sequential parts of one topic inside **a single note** (using `<h2>` and `<h3>` headings so the sticky TOC indexes every step) rather than splitting each step into separate cards.
   - Start with a `.tldr-box` summarizing the core idea in 2–3 sentences.
   - Break sections cleanly with `<h2>` and `<h3>` (automatically indexed into the sticky Table of Contents).
   - Use visual components from `assets/style.css` wherever they improve clarity:
     - `.cards-grid` + `.mini-card` for key concepts or side-by-side comparisons
     - `.table-wrap > table` for tradeoffs, cheat sheets, or comparisons
     - `.callout` (`.callout-info`, `.callout-tip`, `.callout-warn`) for mental models, tips, and gotchas
     - `.diagram-box` with clean inline `<svg>` (using CSS variables like `var(--text)`, `var(--accent)`, `var(--surface-muted)`, `var(--border-strong)`) for flows/architectures
     - `<pre><code>...</code></pre>` for code snippets (copy button is added automatically)
     - `.recall-card` (`.recall-q` button + `.recall-a` div) at the end for 2–4 active-recall questions
3. **Register the note in `notes-data.js`**:
   - Add an entry to `window.NOTES_DATA` (prepend to the top so newest notes appear first):
     ```js
     {
       title: "Clear Note Title",
       topic: "Topic Name", // Reuse existing top-level sections when applicable (e.g., "RAG", "Agent Evals")
       subtopic: "Subsection Name", // Optional: group related notes under a section's subsection
       status: "to-review", // "to-review" | "learning" | "solid"
       summary: "1-2 sentence summary for the homepage card.",
       tags: ["tag1", "tag2"],
       path: "notes/<kebab-case-slug>.html",
       updated: "YYYY-MM-DD"
     }
     ```
   - Never switch from `notes-data.js` to `fetch('notes.json')`; `notes-data.js` is intentional so `index.html` works over `file://`.
