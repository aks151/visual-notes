/* Shared dark/light theme controller + global hover tooltip engine */
(function () {
  const STORAGE_KEY = "visual-notes-theme";

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
      btn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
      btn.setAttribute("data-tooltip", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    }
  }

  function annotateStaticTooltips() {
    const statusDescriptions = {
      "status-to-review": "Revision status: To Review — needs initial or fresh revision",
      "status-learning": "Revision status: Learning — in progress, review again soon",
      "status-solid": "Revision status: Solid — confident, occasional check-in"
    };

    const backBtn = document.getElementById("back-to-index");
    if (backBtn && !backBtn.hasAttribute("data-tooltip")) {
      backBtn.setAttribute("data-tooltip", "Return to the visual notes index (shortcut: h)");
    }

    document.querySelectorAll(".topic-badge").forEach((el) => {
      if (!el.hasAttribute("data-tooltip")) {
        el.setAttribute("data-tooltip", `Section: ${el.textContent.trim()}`);
      }
    });

    document.querySelectorAll(".subtopic-badge").forEach((el) => {
      if (!el.hasAttribute("data-tooltip")) {
        el.setAttribute("data-tooltip", `Subsection: ${el.textContent.trim()}`);
      }
    });

    document.querySelectorAll(".status-badge").forEach((el) => {
      if (el.hasAttribute("data-tooltip")) return;
      const match = Object.keys(statusDescriptions).find((cls) => el.classList.contains(cls));
      el.setAttribute("data-tooltip", match ? statusDescriptions[match] : "Revision status");
    });

    document.querySelectorAll(".tldr-box > strong").forEach((el) => {
      if (!el.hasAttribute("data-tooltip")) {
        el.setAttribute("data-tooltip", "Quick 30-second summary of this note");
      }
    });

    document.querySelectorAll(".toc-title").forEach((el) => {
      if (!el.hasAttribute("data-tooltip")) {
        el.setAttribute("data-tooltip", "Auto-generated navigation from headings on this page");
      }
    });
  }

  function initTooltips() {
    const tip = document.createElement("div");
    tip.id = "ui-tooltip";
    tip.className = "ui-tooltip";
    tip.setAttribute("role", "tooltip");
    tip.setAttribute("aria-hidden", "true");
    document.body.appendChild(tip);

    let activeTarget = null;

    function positionTooltip(target) {
      const rect = target.getBoundingClientRect();
      const tipRect = tip.getBoundingClientRect();
      const margin = 8;

      let top = rect.top - tipRect.height - margin;
      if (top < 8) {
        top = rect.bottom + margin;
      }

      let left = rect.left + rect.width / 2 - tipRect.width / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - tipRect.width - 8));

      tip.style.top = `${Math.round(top)}px`;
      tip.style.left = `${Math.round(left)}px`;
    }

    function show(target) {
      const text = target.getAttribute("data-tooltip");
      if (!text) return;
      activeTarget = target;
      tip.textContent = text;
      tip.classList.add("visible");
      tip.setAttribute("aria-hidden", "false");
      positionTooltip(target);
    }

    function hide() {
      activeTarget = null;
      tip.classList.remove("visible");
      tip.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("mouseover", (e) => {
      const target = e.target && e.target.closest ? e.target.closest("[data-tooltip]") : null;
      if (target) {
        show(target);
      } else if (activeTarget) {
        hide();
      }
    });

    document.addEventListener("mouseout", (e) => {
      if (!activeTarget) return;
      const related = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest("[data-tooltip]") : null;
      if (related !== activeTarget) {
        hide();
      }
    });

    document.addEventListener("focusin", (e) => {
      const target = e.target && e.target.closest ? e.target.closest("[data-tooltip]") : null;
      if (target) show(target);
    });

    document.addEventListener("focusout", () => {
      if (activeTarget) hide();
    });

    window.addEventListener("scroll", hide, { passive: true });
  }

  const initial = getPreferredTheme();
  applyTheme(initial);

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") || initial);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {}
      });
    }

    annotateStaticTooltips();
    initTooltips();
  });
})();
