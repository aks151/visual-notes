/* Note Page Enhancements — Auto TOC, Code Copy, Active Recall Toggles, Shortcuts */
(function () {
  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
  }

  function buildTableOfContents() {
    const article = document.querySelector(".note-article");
    const tocList = document.getElementById("toc-list");
    if (!article || !tocList) return;

    const headings = Array.from(article.querySelectorAll("h2, h3"));
    if (headings.length === 0) {
      const sidebar = document.querySelector(".toc-sidebar");
      if (sidebar) sidebar.style.display = "none";
      return;
    }

    const usedIds = new Set();
    headings.forEach((h) => {
      if (!h.id) {
        let base = slugify(h.textContent) || "section";
        let candidate = base;
        let i = 2;
        while (usedIds.has(candidate)) {
          candidate = `${base}-${i++}`;
        }
        h.id = candidate;
      }
      usedIds.add(h.id);

      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${h.id}`;
      a.textContent = h.textContent;
      if (h.tagName === "H3") a.className = "toc-h3";
      li.appendChild(a);
      tocList.appendChild(li);
    });

    const links = Array.from(tocList.querySelectorAll("a"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("active"));
            const active = tocList.querySelector(`a[href="#${CSS.escape(entry.target.id)}"]`);
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );

    headings.forEach((h) => observer.observe(h));
  }

  function enhanceCodeBlocks() {
    document.querySelectorAll("pre").forEach((pre) => {
      const btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "Copy";
      btn.setAttribute("data-tooltip", "Copy code snippet to clipboard");
      btn.addEventListener("click", async () => {
        const code = pre.querySelector("code") ? pre.querySelector("code").innerText : pre.innerText;
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        } catch (_) {
          btn.textContent = "Failed";
          setTimeout(() => (btn.textContent = "Copy"), 1500);
        }
      });
      pre.appendChild(btn);
    });
  }

  function initRecallCards() {
    document.querySelectorAll(".recall-card").forEach((card) => {
      const btn = card.querySelector(".recall-q");
      if (!btn) return;
      btn.setAttribute("data-tooltip", "Active recall: click to reveal or hide the answer");
      let label = btn.querySelector(".recall-toggle-label");
      if (!label) {
        label = document.createElement("span");
        label.className = "recall-toggle-label";
        label.textContent = "Show answer";
        btn.appendChild(label);
      }
      btn.addEventListener("click", () => {
        const isOpen = card.classList.toggle("open");
        label.textContent = isOpen ? "Hide answer" : "Show answer";
      });
    });
  }

  function initShortcuts() {
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "h") {
        const homeLink = document.getElementById("back-to-index");
        if (homeLink) window.location.href = homeLink.getAttribute("href");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    buildTableOfContents();
    enhanceCodeBlocks();
    initRecallCards();
    initShortcuts();
  });
})();
