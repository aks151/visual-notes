/* Visual Homepage — Search, Topic & Subsection Pills, Status Filter, Card Renderer */
(function () {
  const notes = Array.isArray(window.NOTES_DATA) ? window.NOTES_DATA : [];
  let activeTopic = "All";
  let activeSubtopic = "All";
  let activeStatus = "all";
  let searchQuery = "";

  const STATUS_META = {
    "to-review": {
      label: "To Review",
      cls: "status-to-review",
      tip: "Revision status: To Review — needs initial or fresh revision"
    },
    "learning": {
      label: "Learning",
      cls: "status-learning",
      tip: "Revision status: Learning — in progress, review again soon"
    },
    "solid": {
      label: "Solid",
      cls: "status-solid",
      tip: "Revision status: Solid — confident, occasional check-in"
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTopicPills() {
    const bar = document.getElementById("topic-filters");
    if (!bar) return;

    const counts = notes.reduce((acc, n) => {
      const t = n.topic || "General";
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {});

    const topics = ["All", ...Object.keys(counts).sort()];
    bar.innerHTML = topics
      .map((topic) => {
        const count = topic === "All" ? notes.length : counts[topic];
        const active = topic === activeTopic ? "active" : "";
        const tip = topic === "All"
          ? `Show all ${count} notes across every section`
          : `Filter to ${count} ${count === 1 ? "note" : "notes"} in ${topic}`;
        return `<button class="pill ${active}" data-topic="${escapeHtml(topic)}" data-tooltip="${escapeHtml(tip)}">${escapeHtml(topic)} (${count})</button>`;
      })
      .join("");

    bar.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.getAttribute("data-topic");
        activeSubtopic = "All";
        renderTopicPills();
        renderSubtopicPills();
        renderNotes();
      });
    });
  }

  function renderSubtopicPills() {
    const bar = document.getElementById("subtopic-filters");
    if (!bar) return;

    if (activeTopic === "All") {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }

    const topicNotes = notes.filter((n) => (n.topic || "General") === activeTopic);
    const counts = topicNotes.reduce((acc, n) => {
      if (n.subtopic) {
        acc[n.subtopic] = (acc[n.subtopic] || 0) + 1;
      }
      return acc;
    }, {});

    const subtopics = Object.keys(counts).sort();
    if (subtopics.length === 0) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }

    bar.hidden = false;
    const allSubs = ["All", ...subtopics];
    bar.innerHTML = allSubs
      .map((sub) => {
        const count = sub === "All" ? topicNotes.length : counts[sub];
        const active = sub === activeSubtopic ? "active" : "";
        const label = sub === "All" ? `All ${activeTopic}` : sub;
        const tip = sub === "All"
          ? `Show all ${count} notes in ${activeTopic}`
          : `Filter to subsection: ${sub} (${count})`;
        return `<button class="pill pill-sub ${active}" data-subtopic="${escapeHtml(sub)}" data-tooltip="${escapeHtml(tip)}">${escapeHtml(label)} (${count})</button>`;
      })
      .join("");

    bar.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSubtopic = btn.getAttribute("data-subtopic");
        renderSubtopicPills();
        renderNotes();
      });
    });
  }

  function renderNotes() {
    const grid = document.getElementById("notes-grid");
    const countEl = document.getElementById("note-count");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = notes.filter((n) => {
      const topicMatch = activeTopic === "All" || (n.topic || "General") === activeTopic;
      const subtopicMatch = activeSubtopic === "All" || n.subtopic === activeSubtopic;
      const statusMatch = activeStatus === "all" || n.status === activeStatus;
      if (!topicMatch || !subtopicMatch || !statusMatch) return false;
      if (!q) return true;
      const haystack = [n.title, n.summary, n.topic, n.subtopic || "", ...(n.tags || [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} of ${notes.length} ${notes.length === 1 ? "note" : "notes"}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p><strong>No matching notes found.</strong></p>
          <p>Try clearing your search or topic filter, or dump new content to your agent to create one.</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((n) => {
        const status = STATUS_META[n.status] || {
          label: n.status || "Note",
          cls: "status-learning",
          tip: "Revision status"
        };
        const subtopicHtml = n.subtopic
          ? `<span class="subtopic-badge" data-tooltip="Subsection: ${escapeHtml(n.subtopic)}">${escapeHtml(n.subtopic)}</span>`
          : "";
        const tagsHtml = (n.tags || [])
          .slice(0, 4)
          .map((t) => `<span class="tag" data-tooltip="Keyword tag: #${escapeHtml(t)} (searchable)">#${escapeHtml(t)}</span>`)
          .join("");

        return `
          <a class="note-card" href="${escapeHtml(n.path)}">
            <div>
              <div class="note-card-top">
                <div class="badge-group">
                  <span class="topic-badge" data-tooltip="Section: ${escapeHtml(n.topic || "General")}">${escapeHtml(n.topic || "General")}</span>
                  ${subtopicHtml}
                </div>
                <span class="status-badge ${status.cls}" data-tooltip="${escapeHtml(status.tip)}">${escapeHtml(status.label)}</span>
              </div>
              <h2>${escapeHtml(n.title)}</h2>
              <p>${escapeHtml(n.summary || "")}</p>
            </div>
            <div class="note-card-footer">
              <div class="tag-list">${tagsHtml}</div>
              <span data-tooltip="Last updated date">${escapeHtml(n.updated || "")}</span>
            </div>
          </a>`;
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search-input");
    const statusSelect = document.getElementById("status-filter");
    const countEl = document.getElementById("note-count");

    if (countEl) {
      countEl.setAttribute("data-tooltip", "Visible notes matching your current search and filters");
    }

    if (searchInput) {
      searchInput.setAttribute("data-tooltip", "Search notes by title, section, subsection, summary, or #tag (shortcut: /)");
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderNotes();
      });
    }

    if (statusSelect) {
      statusSelect.setAttribute("data-tooltip", "Filter notes by revision confidence: To Review, Learning, or Solid");
      statusSelect.addEventListener("change", (e) => {
        activeStatus = e.target.value;
        renderNotes();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!searchInput) return;
      if (e.key === "/" && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "Escape" && document.activeElement === searchInput) {
        searchInput.value = "";
        searchQuery = "";
        searchInput.blur();
        renderNotes();
      }
    });

    renderTopicPills();
    renderSubtopicPills();
    renderNotes();
  });
})();
