/* ------------------------------------------------------------------
   AI SWE OS — calm course player
   Vanilla JS, no dependencies, classic script (works on file://)
------------------------------------------------------------------- */
(function () {
  "use strict";

  const D = window.DATA;
  const S = window.Store;
  const C = D.C;
  const modules = D.modules.slice().sort((a, b) => a.week - b.week);
  const moduleById = D.moduleById;
  const phaseById = D.phaseById;
  const TASK_TYPES = D.TASK_TYPES || {};
  const CERTIFICATES = Array.isArray(C.certificates) ? C.certificates : [];
  const PROJECTS = Array.isArray(C.projects) ? C.projects : [];
  const LESSONS = window.MODULE_LESSONS || {};
  const TASK_STEPS = window.TASK_STEPS || {};
  const PROJECT_EXTRAS_KEY = "aiswe-os-project-extras-v1";

  // Apply the saved theme before the async store boot so the page does not
  // paint the default theme first. The store still has the final say.
  (function restoreThemeEarly() {
    try {
      const raw = localStorage.getItem("aiswe-os-v1");
      const saved = raw ? JSON.parse(raw) : null;
      if (saved && (saved.theme === "light" || saved.theme === "dark")) {
        applyTheme(saved.theme);
      }
    } catch (err) {
      /* applyTheme runs again after Store.init. */
    }
  })();

  const root = document.getElementById("view");
  const courseRail = document.getElementById("courseRail");
  const modalRoot = document.getElementById("modalRoot");
  const toasts = document.getElementById("toasts");
  const palette = document.getElementById("palette");
  const paletteInput = document.getElementById("paletteInput");
  const paletteResults = document.getElementById("paletteResults");

  const ARC_SHORT = {
    p0: "Command",
    p1: "Vision & Edge",
    p2: "Production",
    p3: "Tony Stark"
  };

  const ROUTE_TITLES = {
    course: "Course",
    certs: "Certificates",
    projects: "Projects",
    notes: "Notes & Timer"
  };

  const ui = {
    week: null,
    openTasks: new Map(),
    currentRoute: null,
    currentModule: null,
    lastRenderKey: null,
    returnFocus: null,
    resetArmed: false,
    palette: { items: [], index: 0, returnFocus: null, open: false },
    timer: { minutes: 25, total: 25 * 60, left: 25 * 60, running: false, endsAt: null }
  };

  /* ---------------- small helpers ---------------- */

  const pad2 = (n) => String(n).padStart(2, "0");
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));

  const slug = (value) => String(value || "item").replace(/[^a-zA-Z0-9_-]/g, "-");

  function rich(value) {
    return esc(value).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function fmtDuration(min) {
    const value = Number(min) || 0;
    if (!value) return "";
    if (value < 60) return value + "m";
    const h = Math.floor(value / 60);
    const m = value % 60;
    return h + "h" + (m ? " " + m + "m" : "");
  }

  function mmss(seconds) {
    const safe = Math.max(0, Math.round(seconds));
    return pad2(Math.floor(safe / 60)) + ":" + pad2(safe % 60);
  }

  function phaseFor(m) {
    return phaseById.get(m.phase) || null;
  }

  function moduleForWeek(week) {
    return modules.find((m) => m.week === week) || S.suggestedModule() || modules[0];
  }

  function certById(id) {
    return CERTIFICATES.find((cert) => cert.id === id) || null;
  }

  function typeLabel(type) {
    return (TASK_TYPES[type] && TASK_TYPES[type].label) || "Task";
  }

  function taskKey(m, t) {
    return m.id + "." + t.id;
  }

  function certSummary() {
    const state = S.getState();
    const core = CERTIFICATES.filter((cert) => cert.required);
    const optional = CERTIFICATES.filter((cert) => !cert.required);
    const earned = (list) => list.filter((cert) => {
      const entry = state.certs[cert.id];
      return !!(entry && entry.earned);
    }).length;
    return {
      coreEarned: earned(core),
      coreTotal: core.length,
      optionalEarned: earned(optional),
      optionalTotal: optional.length
    };
  }

  function certSummaryText() {
    const s = certSummary();
    return s.coreEarned + " of " + s.coreTotal + " core earned · " + s.optionalEarned + " optional";
  }

  function projectRaw(id) {
    const raw = S.getState().projects[id] || {};
    return {
      status: raw.status || "todo",
      criteria: raw.criteria || {},
      repo: raw.repo || "",
      demo: raw.demo || "",
      byob: !!raw.byob
    };
  }

  function hydrateLogEntry(entry) {
    const out = { built: "", broke: "", next: "" };
    if (!entry || typeof entry !== "object") return out;
    const parsed = {};
    if (entry.text) {
      const re = /(?:^|\n)(Built|Broke|Next):[ \t]?([\s\S]*?)(?=\n(?:Built|Broke|Next):|$)/g;
      let match;
      while ((match = re.exec(String(entry.text)))) {
        parsed[match[1].toLowerCase()] = match[2];
      }
    }
    ["built", "broke", "next"].forEach((key) => {
      if (entry[key] != null) out[key] = String(entry[key]);
      else if (parsed[key] != null) {
        out[key] = parsed[key];
        entry[key] = parsed[key];
      }
    });
    return out;
  }

  function todayLog() {
    const id = "daily-" + D.todayKey();
    const entry = S.getState().logs.find((log) => log.id === id);
    return hydrateLogEntry(entry);
  }

  function activeWeekModule() {
    return ui.currentModule || moduleForWeek(ui.week || (S.suggestedModule() || modules[0]).week);
  }

  /* ---------------- theme ---------------- */

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#f4f5f7" : "#0c0e12");
    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
      toggle.setAttribute("title", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    S.setTheme(next);
  }

  /* ---------------- toasts ---------------- */

  function toast(message, tone) {
    if (!toasts) return;
    const el = document.createElement("div");
    el.className = "toast" + (tone ? " toast-" + tone : "");
    el.textContent = message;
    toasts.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => el.remove(), 240);
    }, 2800);
  }

  /* ---------------- storage compatibility helpers ---------------- */

  function persistState() {
    // Store has no generic save() exposed. setTheme persists the whole state
    // without touching progress data, so it is a safe save trigger here.
    S.setTheme(S.getState().theme);
  }

  function readProjectExtras() {
    try {
      const raw = localStorage.getItem(PROJECT_EXTRAS_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function writeProjectExtras(all) {
    try {
      if (!all || !Object.keys(all).length) localStorage.removeItem(PROJECT_EXTRAS_KEY);
      else localStorage.setItem(PROJECT_EXTRAS_KEY, JSON.stringify(all));
    } catch (err) {
      /* Project URLs still work in this tab if storage is blocked. */
    }
  }

  function rememberProjectField(id, field, value) {
    if (field !== "demo" && field !== "byob") return;
    const all = readProjectExtras();
    const entry = all[id] && typeof all[id] === "object" ? all[id] : {};
    entry[field] = value;
    all[id] = entry;
    writeProjectExtras(all);
  }

  function restoreProjectExtras() {
    const all = readProjectExtras();
    Object.keys(all).forEach((id) => {
      if (!PROJECTS.some((project) => project.id === id)) return;
      const extras = all[id];
      if (!extras || typeof extras !== "object") return;
      const state = S.getState();
      const current = state.projects[id] || {};
      const next = Object.assign({ status: "todo", criteria: {}, repo: "" }, current);
      ["demo", "byob"].forEach((field) => {
        if (field in extras) next[field] = extras[field];
      });
      state.projects[id] = next;
    });
  }

  function clearProjectExtras() {
    try { localStorage.removeItem(PROJECT_EXTRAS_KEY); } catch (err) { /* ignore */ }
  }

  function ensureStoreExtensions() {
    if (typeof S.setProjectField !== "function") {
      S.setProjectField = function (id, field, value) {
        if (!id || !field) return;
        const state = S.getState();
        const current = state.projects[id] || {};
        const next = Object.assign({ status: "todo", criteria: {}, repo: "" }, current);
        if (field === "repo" || field === "demo") {
          next[field] = String(value == null ? "" : value).trim();
        } else {
          next[field] = value;
        }
        state.projects[id] = next;
        rememberProjectField(id, field, next[field]);
        persistState();
      };
    }

    if (typeof S.toggleCriterion === "function") {
      // Store.toggleCriterion rebuilds the project from {status, criteria, repo}
      // and would drop the demo/BYOB fields added by setProjectField.
      const toggleCriterion = S.toggleCriterion;
      S.toggleCriterion = function (id, index) {
        if (!id) return;
        const before = S.getState().projects[id] || {};
        const extras = {};
        Object.keys(before).forEach((key) => {
          if (key !== "status" && key !== "criteria" && key !== "repo") extras[key] = before[key];
        });
        toggleCriterion(id, index);
        const after = S.getState().projects[id] || {};
        let restored = false;
        Object.keys(extras).forEach((key) => {
          if (after[key] !== extras[key]) {
            after[key] = extras[key];
            restored = true;
          }
        });
        if (restored) persistState();
      };
    }

    if (typeof S.setLog !== "function") {
      S.setLog = function (date, field, value) {
        let day = date;
        let key = field;
        let text = value;
        if (date === "built" || date === "broke" || date === "next") {
          day = D.todayKey();
          key = date;
          text = field;
        }
        if (!day || !key) return;
        const state = S.getState();
        const id = "daily-" + day;
        let entry = state.logs.find((log) => log.id === id);
        if (!entry) {
          entry = { id, at: new Date().toISOString(), date: day, built: "", broke: "", next: "" };
          state.logs.unshift(entry);
        } else {
          hydrateLogEntry(entry);
        }
        entry[key] = String(text == null ? "" : text).slice(0, 2000);
        entry.text = [
          entry.built ? "Built: " + entry.built : "",
          entry.broke ? "Broke: " + entry.broke : "",
          entry.next ? "Next: " + entry.next : ""
        ].filter(Boolean).join("\n");
        entry.at = new Date().toISOString();
        if (!entry.text) state.logs = state.logs.filter((log) => log.id !== id);
        persistState();
      };
    }
  }

  /* ---------------- routing ---------------- */

  function replaceHash(hash) {
    try {
      history.replaceState(null, "", hash);
    } catch (err) {
      try { location.hash = hash; } catch (err2) { /* ignore */ }
    }
  }

  function resolveRoute() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    const qIndex = raw.indexOf("?");
    const rawName = (qIndex >= 0 ? raw.slice(0, qIndex) : raw).replace(/\/+$/, "");
    const params = new URLSearchParams(qIndex >= 0 ? raw.slice(qIndex + 1) : "");

    let name = rawName;
    if (!name || name === "overview" || name === "today" || name === "roadmap") {
      name = "course";
    } else if (name === "focus") {
      name = "notes";
    } else if (!ROUTE_TITLES[name]) {
      name = "course";
    }

    if (rawName === "roadmap" && name === "course" && !params.get("w")) {
      const moduleParam = params.get("m");
      if (moduleParam && moduleById.has(moduleParam)) {
        params.set("w", String(moduleById.get(moduleParam).week));
      }
    }
    if (name === "course" || rawName === "roadmap") {
      params.delete("m");
    }

    const query = params.toString();
    const target = "#/" + name + (query ? "?" + query : "");
    if (target !== location.hash) replaceHash(target);

    return { name, params };
  }

  function go(path) {
    closeSidebar();
    const hash = "#/" + String(path || "course").replace(/^#?\/?/, "");
    if (location.hash === hash) {
      renderRoute();
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      location.hash = hash;
    }
  }

  function goWeek(week) {
    const value = clamp(Number(week) || 1, 1, modules.length);
    ui.week = value;
    closeSidebar();
    const hash = "#/course?w=" + value;
    if (location.hash === hash) {
      renderRoute();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      location.hash = hash;
    }
  }

  function readWeekParam(params) {
    const raw = Number(params.get("w"));
    return Number.isFinite(raw) && raw >= 1 && raw <= modules.length ? Math.round(raw) : null;
  }

  /* ---------------- sidebar ---------------- */

  function weekLink(m) {
    const stats = S.moduleStats(m);
    const active = ui.week === m.week;
    const done = stats.done >= stats.total && stats.total > 0;
    const trailing = done
      ? '<span class="week-complete" aria-label="Complete">✓</span>'
      : '<span class="week-count">' + stats.done + "/" + stats.total + "</span>";
    return (
      '<a class="week-link' + (active ? " is-active" : "") + (done ? " is-complete" : "") + '" href="#/course?w=' + m.week + '" data-week="' + m.week + '"' + (active ? ' aria-current="page"' : "") + ">" +
        '<span class="week-num">W' + pad2(m.week) + "</span>" +
        '<span class="week-name" title="' + esc(m.title) + '">' + esc(m.title) + "</span>" +
        trailing +
      "</a>"
    );
  }

  function renderRail(route, m) {
    if (!courseRail) return;
    const o = S.overall();
    const pct = o.total ? Math.round((o.done / o.total) * 100) : 0;
    const active = m || activeWeekModule();
    let body = "";

    if (route.name === "course") {
      body = C.phases.map((phase) => {
        const weeks = modules.filter((mod) => mod.phase === phase.id);
        return (
          '<div class="rail-arc">' +
            '<p class="rail-arc-label"><span>' + esc(phase.index) + "</span>" + esc(ARC_SHORT[phase.id] || phase.name) + "</p>" +
            '<div class="rail-weeks">' + weeks.map(weekLink).join("") + "</div>" +
          "</div>"
        );
      }).join("");
    } else {
      body =
        '<a class="rail-continue" href="#/course?w=' + active.week + '" data-week="' + active.week + '">' +
          '<span class="rail-continue-label">Continue course</span>' +
          '<strong>Week ' + pad2(active.week) + "</strong>" +
          '<span class="rail-continue-title">' + esc(active.title) + "</span>" +
        "</a>";
    }

    courseRail.innerHTML =
      '<div class="rail-summary">' +
        '<p class="rail-progress-text">' + pct + "% complete · " + o.done + " / " + o.total + " tasks</p>" +
        '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="Course progress"><span style="width:' + pct + '%"></span></div>' +
      "</div>" +
      body;
  }

  function refreshRail() {
    if (ui.currentRoute) renderRail(ui.currentRoute, ui.currentModule);
  }

  /* ---------------- course rendering ---------------- */

  function openKeyFor(m) {
    if (ui.openTasks.has(m.week)) {
      const key = ui.openTasks.get(m.week);
      if (key === null) return null;
      const exists = m.tasks.some((t) => taskKey(m, t) === key);
      if (exists) return key;
      ui.openTasks.delete(m.week);
    }
    const first = m.tasks.find((t) => !S.getState().tasks[taskKey(m, t)]);
    const key = first ? taskKey(m, first) : null;
    ui.openTasks.set(m.week, key);
    return key;
  }

  function renderSteps(brief, t) {
    const rawSteps = Array.isArray(brief.steps) && brief.steps.length
      ? brief.steps
      : [{ do: t.detail || t.title, detail: "", check: "", read: [], min: t.est || 0 }];
    return rawSteps.map((raw, index) => {
      const step = typeof raw === "string" ? { do: raw } : raw;
      const reads = Array.isArray(step.read) ? step.read : [];
      return (
        '<li class="step">' +
          '<span class="step-num" aria-hidden="true">' + (index + 1) + "</span>" +
          '<div class="step-content">' +
            '<p class="step-do">' + rich(step.do || "") + "</p>" +
            (step.detail ? '<p class="step-detail">' + rich(step.detail) + "</p>" : "") +
            (step.check ? '<p class="step-check"><span class="step-check-label">Check</span>' + rich(step.check) + "</p>" : "") +
            (reads.length
              ? '<div class="step-read">' + reads.map((r) => (
                  '<a class="step-link" href="' + esc(r.u || r.url || "#") + '" target="_blank" rel="noopener">' + esc(r.t || r.title || "Read") + ' <span aria-hidden="true">↗</span></a>'
                )).join("") + "</div>"
              : "") +
            (step.min ? '<span class="step-min">' + fmtDuration(step.min) + "</span>" : "") +
          "</div>" +
        "</li>"
      );
    }).join("");
  }

  function renderTask(m, t, openKey) {
    const key = taskKey(m, t);
    const done = !!S.getState().tasks[key];
    const brief = TASK_STEPS[key] || {};
    const evidence = S.getState().evidence[key] || "";
    const open = key === openKey;
    const bodyId = "task-body-" + slug(key);
    const pitfalls = Array.isArray(brief.pitfalls) ? brief.pitfalls : [];
    const terms = Array.isArray(brief.terms) ? brief.terms : [];
    const hasExtras = pitfalls.length || terms.length;
    const est = t.est ? "~" + fmtDuration(t.est) : "";

    return (
      '<article class="task' + (done ? " is-done" : "") + (open ? " is-open" : "") + '" data-task-row="' + esc(key) + '">' +
        '<div class="task-head">' +
          '<label class="check" title="' + (done ? "Mark not done" : "Mark done") + '">' +
            '<input type="checkbox" data-task="' + esc(key) + '"' + (done ? " checked" : "") + ' aria-label="Mark done: ' + esc(t.title) + '">' +
            '<span class="check-box" aria-hidden="true"></span>' +
          "</label>" +
          '<button class="task-toggle" type="button" data-task-expand="' + esc(key) + '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="' + bodyId + '">' +
            '<span class="task-title">' + esc(t.title) + "</span>" +
            '<span class="task-meta">' +
              '<span class="task-type">' + esc(typeLabel(t.type)) + "</span>" +
              (est ? '<span class="meta-dot" aria-hidden="true">·</span><span>' + est + "</span>" : "") +
              '<span class="proof-badge' + (evidence.trim() ? "" : " is-hidden") + '" data-proof-badge>Proof saved</span>' +
            "</span>" +
            '<svg class="task-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
          "</button>" +
        "</div>" +
        '<div class="task-body-wrap" id="' + bodyId + '" aria-hidden="' + (open ? "false" : "true") + '"' + (open ? "" : " inert") + ">" +
          '<div class="task-body-inner"><div class="task-body">' +
            '<ol class="steps">' + renderSteps(brief, t) + "</ol>" +
            (brief.aiTip
              ? '<div class="ai-callout"><span class="callout-label">Use AI well</span><p>' + rich(brief.aiTip) + "</p></div>"
              : "") +
            '<div class="proof-block">' +
              '<label class="field-label" for="evidence-' + slug(key) + '">Proof / evidence</label>' +
              '<textarea id="evidence-' + slug(key) + '" class="text-area" data-evidence="' + esc(key) + '" rows="3" maxlength="4000" placeholder="Paste a link, a command, or one line of proof…">' + esc(evidence) + "</textarea>" +
              (brief.evidence ? '<p class="field-hint">' + rich(brief.evidence) + "</p>" : "") +
            "</div>" +
            (hasExtras
              ? '<details class="task-extras"><summary>Pitfalls &amp; key terms</summary><div class="extras-body">' +
                  (pitfalls.length
                    ? '<div class="extras-col"><h4>Pitfalls to avoid</h4><ul class="pitfalls">' + pitfalls.map((p) => "<li>" + rich(p) + "</li>").join("") + "</ul></div>"
                    : "") +
                  (terms.length
                    ? '<div class="extras-col"><h4>Key terms</h4><dl class="terms">' + terms.map((term) => (
                        "<div><dt>" + esc(term.t) + "</dt><dd>" + rich(term.d) + "</dd></div>"
                      )).join("") + "</dl></div>"
                    : "") +
                "</div></details>"
              : "") +
          "</div></div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderCourse() {
    const m = ui.currentModule;
    const phase = phaseFor(m);
    const lesson = LESSONS[m.id] || {};
    const stats = S.moduleStats(m);
    const openKey = openKeyFor(m);
    const cert = certById(m.cert);
    const prev = modules.find((mod) => mod.week === m.week - 1);
    const next = modules.find((mod) => mod.week === m.week + 1);
    const gate = S.getState().gates[m.id] || { passed: false, note: "" };
    const mental = String(lesson.mentalModel || "").split(/\n{2,}/).filter(Boolean);
    const studyPath = Array.isArray(lesson.studyPath) && lesson.studyPath.length
      ? lesson.studyPath
      : (m.resources || []).map((r) => ({ t: r.t, u: r.u, why: "" }));

    return (
      '<article class="page course-page">' +
        '<header class="week-head">' +
          '<div class="week-topline">' +
            '<p class="eyebrow">Arc ' + esc(phase ? phase.index : "01") + " · Week " + pad2(m.week) + " of " + modules.length + "</p>" +
            '<nav class="week-nav" aria-label="Week navigation">' +
              (prev
                ? '<a class="quiet-btn" href="#/course?w=' + prev.week + '" data-week="' + prev.week + '"><span aria-hidden="true">←</span> Prev</a>'
                : '<span class="quiet-btn is-disabled" aria-disabled="true"><span aria-hidden="true">←</span> Prev</span>') +
              (next
                ? '<a class="quiet-btn" href="#/course?w=' + next.week + '" data-week="' + next.week + '">Next <span aria-hidden="true">→</span></a>'
                : '<span class="quiet-btn is-disabled" aria-disabled="true">Next <span aria-hidden="true">→</span></span>') +
            "</nav>" +
          "</div>" +
          "<h1>" + esc(m.title) + "</h1>" +
          '<p class="week-focus">' + esc(m.focus) + "</p>" +
          '<div class="week-meta-row">' +
            '<span class="week-task-count" data-week-task-count>' + stats.done + " of " + stats.total + " tasks done</span>" +
            (cert
              ? '<a class="cert-pill" href="#/certs?c=' + esc(cert.id) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="m8.6 13.4-1.1 7 4.5-2.6 4.5 2.6-1.1-7"/></svg><span>Certificate · ' + esc(cert.name) + "</span></a>"
              : "") +
          "</div>" +
        "</header>" +

        '<section class="course-section" aria-labelledby="learn-title">' +
          '<div class="section-head"><span class="section-num">01</span><h2 id="learn-title">Learn first</h2></div>' +
          '<div class="mental-model">' +
            (mental.length ? mental.map((p) => "<p>" + rich(p) + "</p>").join("") : "<p>" + rich(m.why) + "</p>") +
          "</div>" +
          '<div class="sub-block">' +
            '<h3 class="subhead">Study path</h3>' +
            '<ol class="study-list">' +
              studyPath.map((item) => (
                '<li><a class="study-link" href="' + esc(item.u || item.url || "#") + '" target="_blank" rel="noopener">' +
                  '<span class="study-link-top"><span class="study-title">' + esc(item.t || item.title || "Study") + '</span><span class="study-arrow" aria-hidden="true">↗</span></span>' +
                  (item.why ? '<span class="study-why">' + rich(item.why) + "</span>" : "") +
                "</a></li>"
              )).join("") +
            "</ol>" +
          "</div>" +
          (lesson.soloRep
            ? '<div class="solo-rep"><div class="solo-rep-head"><span class="callout-label">Solo Python Rep</span><span class="solo-time">15–30 min · by hand</span></div><p>' + rich(lesson.soloRep) + "</p></div>"
            : "") +
        "</section>" +

        '<section class="course-section" aria-labelledby="tasks-title">' +
          '<div class="section-head"><span class="section-num">02</span><h2 id="tasks-title">This week’s tasks</h2><span class="section-note" data-week-task-count>' + stats.done + " of " + stats.total + " done</span></div>" +
          '<p class="section-sub">Open a task to see the steps, checks and proof. Work top to bottom; the first open task is where you start.</p>' +
          '<div class="task-list">' + m.tasks.map((t) => renderTask(m, t, openKey)).join("") + "</div>" +
        "</section>" +

        '<section class="course-section" aria-labelledby="gate-title">' +
          '<div class="section-head"><span class="section-num">03</span><h2 id="gate-title">Side-project bridge &amp; week gate</h2></div>' +
          (m.sideProjectBridge
            ? '<div class="bridge-card"><span class="callout-label">Side-project bridge</span><p>' + rich(m.sideProjectBridge) + "</p></div>"
            : "") +
          '<div class="gate-card">' +
            '<div class="gate-row"><span class="gate-label">Deliverable</span><p>' + rich(m.deliverable) + "</p></div>" +
            '<div class="gate-row"><span class="gate-label">Gate criteria</span><p>' + rich(m.gate) + "</p></div>" +
            '<label class="check-line gate-check"><input type="checkbox" data-gate-passed="' + esc(m.id) + '"' + (gate.passed ? " checked" : "") + '><span class="check-box" aria-hidden="true"></span><span>Gate passed</span><span class="gate-status" data-gate-status="' + esc(m.id) + '">' + (gate.passed ? "Marked passed" : "Not yet") + "</span></label>" +
            '<label class="field-label" for="gate-note-' + esc(m.id) + '">Reflection note</label>' +
            '<textarea id="gate-note-' + esc(m.id) + '" class="text-area" data-gate-note="' + esc(m.id) + '" rows="3" placeholder="What did you prove this week? What is still shaky?">' + esc(gate.note || "") + "</textarea>" +
          "</div>" +
        "</section>" +
      "</article>"
    );
  }

  /* ---------------- certificates ---------------- */

  function renderCertRow(cert) {
    const entry = S.getState().certs[cert.id] || {};
    const earned = !!entry.earned;
    return (
      '<article class="cert-row' + (earned ? " is-earned" : "") + '" id="cert-' + esc(cert.id) + '" data-cert-row="' + esc(cert.id) + '">' +
        '<div class="cert-head">' +
          '<div class="cert-heading">' +
            '<div class="cert-badges"><span class="issuer-badge">' + esc(cert.issuer) + "</span>" + (cert.required ? "" : '<span class="optional-badge">Optional</span>') + "</div>" +
            "<h3>" + esc(cert.name) + "</h3>" +
          "</div>" +
          '<label class="check-line cert-earned"><input type="checkbox" data-cert-earned="' + esc(cert.id) + '"' + (earned ? " checked" : "") + '><span class="check-box" aria-hidden="true"></span><span>Earned</span></label>' +
        "</div>" +
        '<p class="cert-note">' + rich(cert.note) + "</p>" +
        '<div class="cert-foot">' +
          '<div class="cert-actions">' +
            '<a class="text-link" href="#/course?w=' + cert.week + '" data-week="' + cert.week + '">Week ' + pad2(cert.week) + " →</a>" +
            '<a class="btn btn-small" href="' + esc(cert.url) + '" target="_blank" rel="noopener">Open course ↗</a>' +
          "</div>" +
          '<label class="field cert-url-field"><span>Credential URL</span><input type="url" data-cert-url="' + esc(cert.id) + '" value="' + esc(entry.url || "") + '" placeholder="Paste the credential link when earned" spellcheck="false"></label>' +
        "</div>" +
      "</article>"
    );
  }

  function renderCertificates() {
    const core = CERTIFICATES.filter((cert) => cert.required);
    const optional = CERTIFICATES.filter((cert) => !cert.required);
    return (
      '<article class="page wide-page">' +
        '<header class="page-head">' +
          '<p class="eyebrow">Proof, not badges</p>' +
          "<h1>Certificates</h1>" +
          '<p class="page-lede">Ten free certificates from Anthropic Academy, Hugging Face, Kaggle and freeCodeCamp. The core eight land inside their week; the optional two are a bonus.</p>' +
          '<p class="summary-line" id="certSummary">' + certSummaryText() + "</p>" +
        "</header>" +
        '<section class="list-section" aria-labelledby="core-certs">' +
          '<div class="section-head"><span class="section-num">01</span><h2 id="core-certs">Core certificates</h2><span class="section-note">' + core.length + " courses</span></div>" +
          '<div class="cert-list">' + core.map(renderCertRow).join("") + "</div>" +
        "</section>" +
        (optional.length
          ? '<section class="list-section" aria-labelledby="optional-certs">' +
              '<div class="section-head"><span class="section-num">02</span><h2 id="optional-certs">Optional</h2><span class="section-note">' + optional.length + " courses</span></div>" +
              '<div class="cert-list">' + optional.map(renderCertRow).join("") + "</div>" +
            "</section>"
          : "") +
      "</article>"
    );
  }

  /* ---------------- projects ---------------- */

  function renderProject(p, index) {
    const raw = projectRaw(p.id);
    const progress = S.projectProgress(p);
    const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
    const targetWeek = modules.find((x) => x.id === p.after);
    const milestones = Array.isArray(p.milestones) ? p.milestones : [];
    const byobIdeas = Array.isArray(p.byobIdeas) ? p.byobIdeas : [];
    const stretch = Array.isArray(p.stretch) ? p.stretch : [];
    return (
      '<article class="project-card' + (raw.byob ? " is-byob" : "") + '" id="project-' + esc(p.id) + '" data-project-row="' + esc(p.id) + '">' +
        '<div class="project-head">' +
          '<span class="project-num">' + pad2(index + 1) + "</span>" +
          '<div class="project-heading"><h2>' + esc(p.name) + '</h2><p class="project-tag">' + esc(p.tag) + (targetWeek ? ' · <a class="text-link" href="#/course?w=' + targetWeek.week + '" data-week="' + targetWeek.week + '">Target Week ' + pad2(targetWeek.week) + "</a>" : "") + "</p></div>" +
          '<div class="project-progress"><span data-project-progress="' + esc(p.id) + '">' + progress.done + " / " + progress.total + '</span><span class="progress-track"><i data-project-bar="' + esc(p.id) + '" style="width:' + pct + '%"></i></span></div>' +
        "</div>" +
        '<p class="project-summary">' + rich(p.summary) + "</p>" +
        (p.why ? '<p class="project-why"><strong>Why this matters:</strong> ' + rich(p.why) + "</p>" : "") +
        (p.architecture
          ? '<div class="sub-block"><h3 class="subhead">What you’re building</h3><p class="project-arch">' + rich(p.architecture) + "</p></div>"
          : "") +
        (milestones.length
          ? '<div class="sub-block"><h3 class="subhead">Step-by-step build plan</h3><ul class="project-milestones">' +
              milestones.map((ms) => "<li>" + rich(ms) + "</li>").join("") +
            "</ul></div>"
          : "") +
        '<div class="byob-box">' +
          '<span class="byob-label">BYOB / side-project option</span>' +
          "<p>" + rich(p.byobNote) + "</p>" +
          (byobIdeas.length
            ? '<ul class="byob-ideas">' + byobIdeas.map((idea) => "<li>" + rich(idea) + "</li>").join("") + "</ul>"
            : "") +
          '<label class="check-line"><input type="checkbox" data-project-byob="' + esc(p.id) + '"' + (raw.byob ? " checked" : "") + '><span class="check-box" aria-hidden="true"></span><span>I’m using my own side project for this build</span></label>' +
        "</div>" +
        (p.proof ? '<p class="project-proof"><strong>Proof of done:</strong> ' + rich(p.proof) + "</p>" : "") +
        '<div class="sub-block">' +
          '<h3 class="subhead">Acceptance criteria</h3>' +
          '<ul class="criteria-list">' +
            (Array.isArray(p.criteria) ? p.criteria : []).map((criterion, i) => (
              '<li><label class="check-line"><input type="checkbox" data-project-criterion="' + esc(p.id) + "|" + i + '"' + (raw.criteria[i] ? " checked" : "") + '><span class="check-box" aria-hidden="true"></span><span>' + rich(criterion) + "</span></label></li>"
            )).join("") +
          "</ul>" +
        "</div>" +
        (stretch.length
          ? '<details class="project-stretch"><summary>Optional stretch upgrades</summary><ul>' +
              stretch.map((st) => "<li>" + rich(st) + "</li>").join("") +
            "</ul></details>"
          : "") +
        '<div class="project-fields">' +
          '<label class="field"><span>Repo URL</span><input type="url" data-project-field="' + esc(p.id) + '|repo" value="' + esc(raw.repo) + '" placeholder="https://github.com/…" spellcheck="false"></label>' +
          '<label class="field"><span>Demo URL</span><input type="url" data-project-field="' + esc(p.id) + '|demo" value="' + esc(raw.demo) + '" placeholder="https://…" spellcheck="false"></label>' +
        "</div>" +
      "</article>"
    );
  }

  function renderProjects() {
    return (
      '<article class="page wide-page">' +
        '<header class="page-head">' +
          '<p class="eyebrow">Evidence of work</p>' +
          "<h1>Projects</h1>" +
          '<p class="page-lede">Five signature builds that prove the stack. Each one has a BYOB path: use Waink, your home AI, or a real workflow instead of the starter brief.</p>' +
        "</header>" +
        '<div class="project-list">' + PROJECTS.map(renderProject).join("") + "</div>" +
      "</article>"
    );
  }

  /* ---------------- notes & timer ---------------- */

  function renderNotes() {
    const m = activeWeekModule();
    const note = (S.getState().notes[m.id] && S.getState().notes[m.id].text) || "";
    const log = todayLog();
    const focus = S.focusToday();

    return (
      '<article class="page notes-page">' +
        '<header class="page-head">' +
          '<p class="eyebrow">Think on paper</p>' +
          "<h1>Notes &amp; Timer</h1>" +
          '<p class="page-lede">One focus block, three honest lines, and a place for the week. Nothing to keep alive.</p>' +
        "</header>" +

        '<section class="timer-card" aria-label="Focus timer">' +
          '<div class="timer-top"><span class="callout-label">Focus timer</span><span class="timer-today" id="timerToday">' + focus.minutes + " min today</span></div>" +
          '<div class="timer-row">' +
            '<div class="timer-modes" role="group" aria-label="Timer length">' +
              '<button type="button" class="mode-btn' + (ui.timer.minutes === 25 ? " is-active" : "") + '" data-action="timer-mode" data-timer-mode="25" aria-pressed="' + (ui.timer.minutes === 25 ? "true" : "false") + '">25m</button>' +
              '<button type="button" class="mode-btn' + (ui.timer.minutes === 50 ? " is-active" : "") + '" data-action="timer-mode" data-timer-mode="50" aria-pressed="' + (ui.timer.minutes === 50 ? "true" : "false") + '">50m</button>' +
            "</div>" +
            '<div class="timer-display" id="timerDisplay" aria-live="off">' + mmss(ui.timer.left) + "</div>" +
            '<div class="timer-actions">' +
              '<button type="button" class="btn btn-primary" data-action="timer-toggle" id="timerToggle">' + (ui.timer.running ? "Pause" : ui.timer.left <= 0 ? "Start again" : ui.timer.left < ui.timer.total ? "Resume" : "Start") + "</button>" +
              '<button type="button" class="btn" data-action="timer-reset">Reset</button>' +
            "</div>" +
          "</div>" +
          '<p class="timer-hint">Completed sessions are logged against today automatically.</p>' +
        "</section>" +

        '<section class="note-card" aria-labelledby="log-title">' +
          '<div class="section-head"><div><span class="eyebrow">Today</span><h2 id="log-title">3-line log</h2></div><span class="section-note">' + esc(new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })) + "</span></div>" +
          '<p class="section-sub">Short and specific beats profound. Autosaves as you type.</p>' +
          '<div class="log-fields">' +
            '<label class="log-row"><span>Built</span><textarea class="text-area" data-log-field="built" rows="2" placeholder="What moved forward?">' + esc(log.built) + "</textarea></label>" +
            '<label class="log-row"><span>Broke</span><textarea class="text-area" data-log-field="broke" rows="2" placeholder="What failed, confused you, or is still unclear?">' + esc(log.broke) + "</textarea></label>" +
            '<label class="log-row"><span>Next</span><textarea class="text-area" data-log-field="next" rows="2" placeholder="The next concrete action.">' + esc(log.next) + "</textarea></label>" +
          "</div>" +
        "</section>" +

        '<section class="note-card" aria-labelledby="week-note-title">' +
          '<div class="section-head">' +
            '<div><span class="eyebrow">Week ' + pad2(m.week) + '</span><h2 id="week-note-title">Week notes</h2></div>' +
            '<a class="text-link" href="#/course?w=' + m.week + '" data-week="' + m.week + '">Open week →</a>' +
          "</div>" +
          '<p class="section-sub">' + esc(m.title) + "</p>" +
          '<textarea class="text-area week-note" data-week-note="' + esc(m.id) + '" rows="7" placeholder="Decisions, dead ends, questions to bring back next week…">' + esc(note) + "</textarea>" +
        "</section>" +
      "</article>"
    );
  }

  /* ---------------- rendering + chrome ---------------- */

  function renderRoute() {
    const route = resolveRoute();
    let m = activeWeekModule();

    if (route.name === "course") {
      const requested = readWeekParam(route.params);
      if (requested) ui.week = requested;
      if (!ui.week) ui.week = (S.suggestedModule() || modules[0]).week;
      m = moduleForWeek(ui.week);
    } else if (!ui.week) {
      ui.week = (S.suggestedModule() || modules[0]).week;
      m = moduleForWeek(ui.week);
    }

    ui.currentRoute = route;
    ui.currentModule = m;

    if (route.name === "course") root.innerHTML = renderCourse();
    else if (route.name === "certs") root.innerHTML = renderCertificates();
    else if (route.name === "projects") root.innerHTML = renderProjects();
    else root.innerHTML = renderNotes();

    renderRail(route, m);
    updateChrome(route, m);
    paintTimer();
    updateStorageStatus();

    const deepCert = route.name === "certs" ? route.params.get("c") : null;
    const deepProject = route.name === "projects" ? route.params.get("p") : null;
    const key = route.name + ":" + (route.name === "course" ? m.week : "");

    if (deepCert) {
      requestAnimationFrame(() => {
        const el = document.getElementById("cert-" + deepCert);
        if (el) reveal(el);
      });
    } else if (deepProject) {
      requestAnimationFrame(() => {
        const el = document.getElementById("project-" + deepProject);
        if (el) reveal(el);
      });
    } else if (ui.lastRenderKey !== key) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    ui.lastRenderKey = key;
  }

  function reveal(el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("is-flash");
    setTimeout(() => el.classList.remove("is-flash"), 1700);
  }

  function updateChrome(route, m) {
    document.querySelectorAll("[data-route]").forEach((link) => {
      const active = link.getAttribute("data-route") === route.name;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const section = document.getElementById("crumbSection");
    const page = document.getElementById("crumbPage");
    if (section && page) {
      if (route.name === "course") {
        section.textContent = "Course";
        page.textContent = "Week " + pad2(m.week);
      } else {
        section.textContent = "Workspace";
        page.textContent = ROUTE_TITLES[route.name];
      }
    }

    const titles = {
      course: "Week " + pad2(m.week) + " · " + m.title,
      certs: "Certificates",
      projects: "Projects",
      notes: "Notes & Timer"
    };
    document.title = titles[route.name] + " — AI SWE OS";
    document.body.dataset.view = route.name;
  }

  function updateStorageStatus(status) {
    const st = status || S.status();
    const el = document.getElementById("storageStatus");
    if (!el) return;
    if (st.mode === "sqlite") {
      el.textContent = st.error ? "SQLite offline" : st.saving ? "Saving…" : st.lastSavedAt ? "SQLite · saved" : "SQLite · connected";
      el.title = st.db ? "Database: " + st.db : "SQLite";
    } else {
      el.textContent = "Browser storage";
      el.title = "Stored in this browser. Start ./app.py for SQLite.";
    }
    el.dataset.mode = st.mode;
  }

  /* ---------------- task accordion ---------------- */

  function setOpenTask(key) {
    const rows = document.querySelectorAll("[data-task-row]");
    rows.forEach((row) => {
      const open = row.getAttribute("data-task-row") === key;
      row.classList.toggle("is-open", open);
      const btn = row.querySelector("[data-task-expand]");
      if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
      const body = row.querySelector(".task-body-wrap");
      if (body) {
        body.setAttribute("aria-hidden", open ? "false" : "true");
        if (open) {
          body.removeAttribute("inert");
          body.inert = false;
        } else {
          body.setAttribute("inert", "");
          body.inert = true;
        }
      }
    });
    if (ui.currentModule) ui.openTasks.set(ui.currentModule.week, key);
  }

  function toggleTaskRow(button) {
    const key = button.getAttribute("data-task-expand");
    if (!key || !ui.currentModule) return;
    const current = ui.openTasks.has(ui.currentModule.week) ? ui.openTasks.get(ui.currentModule.week) : null;
    const next = current === key ? null : key;
    setOpenTask(next);
    if (next) {
      const row = button.closest("[data-task-row]");
      setTimeout(() => {
        if (row) row.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 160);
    }
  }

  function refreshCourseChrome() {
    const m = ui.currentModule;
    if (!m) return;
    const stats = S.moduleStats(m);
    document.querySelectorAll("[data-week-task-count]").forEach((el) => {
      el.textContent = el.classList.contains("section-note")
        ? stats.done + " of " + stats.total + " done"
        : stats.done + " of " + stats.total + " tasks done";
    });
    refreshRail();
  }

  /* ---------------- settings ---------------- */

  function storageLabel(st) {
    if (!st) return "Browser storage";
    if (st.mode === "sqlite") {
      if (st.error) return "SQLite offline — changes kept in this browser";
      if (st.saving) return "Saving to SQLite…";
      return st.db ? "SQLite · " + st.db.replace(/^\/home\/[^/]+/, "~") : "SQLite";
    }
    return "Browser storage · localStorage";
  }

  function closeModal() {
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    ui.resetArmed = false;
    const back = ui.returnFocus;
    ui.returnFocus = null;
    if (back && document.body.contains(back)) {
      try { back.focus(); } catch (err) { /* opener is gone */ }
    }
  }

  function mountModal(html) {
    ui.returnFocus = document.activeElement;
    modalRoot.innerHTML = html;
    document.body.classList.add("modal-open");
    const close = modalRoot.querySelector('button[data-action="modal-close"]');
    if (close) {
      try { close.focus(); } catch (err) { /* ignore */ }
    }
  }

  function openSettings() {
    closeSidebar();
    const st = S.getState();
    const status = S.status();
    const sqlite = status.mode === "sqlite";
    mountModal(
      '<div class="modal-backdrop" data-action="modal-close"></div>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">' +
        '<header class="modal-head"><div><span class="eyebrow">Preferences</span><h2 id="settingsTitle">Settings</h2></div><button class="icon-btn" type="button" data-action="modal-close" aria-label="Close settings">×</button></header>' +
        '<div class="modal-body">' +
          '<div class="settings-grid">' +
            '<label class="field"><span>Plan start date</span><input type="date" data-setting="start" value="' + esc(st.startedAt) + '"><span class="field-hint">Used for week math and the day counter.</span></label>' +
            '<label class="field"><span>Hours per week</span><input type="number" min="1" max="80" step="1" data-setting="hours" value="' + esc(st.hoursPerWeek) + '"><span class="field-hint">Your realistic budget, not your ambition.</span></label>' +
          "</div>" +
          '<section class="settings-section">' +
            "<h3>Your data</h3>" +
            '<p class="storage-line"><span class="status-dot" aria-hidden="true"></span>' + esc(storageLabel(status)) + "</p>" +
            '<div class="button-row"><button class="btn" type="button" data-action="export">Export JSON</button>' +
              (sqlite
                ? '<a class="btn" href="/api/backup" download>Download .db</a>'
                : '<button class="btn" type="button" data-action="download-db">Download .db</button>') +
            "</div>" +
            '<p class="field-hint">' + (sqlite ? "The .db download is a consistent SQLite snapshot. JSON is portable." : "Start the local app (./app.py) to use SQLite and download the database.") + "</p>" +
          "</section>" +
          '<section class="settings-section">' +
            "<h3>Reset progress</h3>" +
            "<p>Clears tasks, proof, gates, notes, logs, certificates and project fields. Downloaded backups are untouched.</p>" +
            '<button class="btn btn-danger' + (ui.resetArmed ? " is-armed" : "") + '" type="button" data-action="reset">' + (ui.resetArmed ? "Confirm reset" : "Reset progress") + "</button>" +
          "</section>" +
        "</div>" +
      "</div>"
    );
  }

  function handleReset(button) {
    if (!ui.resetArmed) {
      ui.resetArmed = true;
      button.textContent = "Confirm reset";
      button.classList.add("is-armed");
      setTimeout(() => {
        if (!ui.resetArmed || !document.body.contains(button)) return;
        ui.resetArmed = false;
        button.textContent = "Reset progress";
        button.classList.remove("is-armed");
      }, 5000);
      return;
    }
    const theme = document.documentElement.getAttribute("data-theme");
    S.reset();
    clearProjectExtras();
    if (theme === "light" || theme === "dark") S.setTheme(theme);
    ui.openTasks.clear();
    ui.week = null;
    ui.lastRenderKey = null;
    ui.resetArmed = false;
    closeModal();
    if (location.hash.indexOf("#/course") === 0) replaceHash("#/course");
    applyTheme(theme);
    renderRoute();
    toast("Progress reset. Day one.", "success");
  }

  function exportData() {
    const blob = new Blob([S.exportJSON()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-swe-os-backup-" + D.todayKey() + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Backup downloaded", "success");
  }

  /* ---------------- palette ---------------- */

  function paletteItems() {
    const items = [
      { kind: "Page", label: "Course", hint: "Current week", run: () => go("course") },
      { kind: "Page", label: "Certificates", hint: "Ten free courses", run: () => go("certs") },
      { kind: "Page", label: "Projects", hint: "Five signature builds", run: () => go("projects") },
      { kind: "Page", label: "Notes & Timer", hint: "Log and focus", run: () => go("notes") }
    ];

    modules.forEach((m) => {
      const phase = phaseFor(m);
      items.push({
        kind: "Week " + pad2(m.week),
        label: m.title,
        hint: phase ? ARC_SHORT[phase.id] || phase.name : "Course",
        run: () => goWeek(m.week)
      });
    });

    CERTIFICATES.forEach((cert) => {
      items.push({
        kind: "Certificate",
        label: cert.name,
        hint: cert.issuer + " · Week " + pad2(cert.week),
        run: () => go("certs?c=" + cert.id)
      });
    });

    PROJECTS.forEach((p) => {
      items.push({
        kind: "Project",
        label: p.name,
        hint: p.tag,
        run: () => go("projects?p=" + p.id)
      });
    });

    items.push(
      { kind: "Action", label: "Toggle light / dark theme", hint: "Appearance", run: toggleTheme },
      { kind: "Action", label: "Open settings", hint: "Start date, data, reset", run: openSettings },
      { kind: "Action", label: "Export progress as JSON", hint: "Backup", run: exportData }
    );
    return items;
  }

  let paletteCache = null;

  function renderPaletteResults() {
    if (!paletteInput || !paletteResults) return;
    const query = paletteInput.value.trim().toLowerCase();
    const all = paletteCache || (paletteCache = paletteItems());
    const items = (query
      ? all.filter((item) => (item.label + " " + item.kind + " " + item.hint).toLowerCase().indexOf(query) !== -1)
      : all
    ).slice(0, 40);
    ui.palette.items = items;
    if (ui.palette.index >= items.length) ui.palette.index = Math.max(0, items.length - 1);
    if (!items.length) {
      paletteResults.innerHTML = '<div class="pal-empty">No matches. Try a week, a certificate, or “theme”.</div>';
      return;
    }
    paletteResults.innerHTML = items.map((item, index) =>
      '<button type="button" class="palette-item' + (index === ui.palette.index ? " is-active" : "") + '" data-palette-index="' + index + '">' +
        '<span class="palette-kind">' + esc(item.kind) + "</span>" +
        '<span class="palette-label">' + esc(item.label) + "</span>" +
        '<span class="palette-hint">' + esc(item.hint) + "</span>" +
      "</button>"
    ).join("");
    const active = paletteResults.querySelector(".is-active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    if (!palette) return;
    ui.palette.returnFocus = document.activeElement;
    ui.palette.index = 0;
    ui.palette.open = true;
    palette.hidden = false;
    document.body.classList.add("palette-open");
    if (paletteInput) paletteInput.value = "";
    renderPaletteResults();
    setTimeout(() => {
      if (paletteInput) paletteInput.focus();
    }, 20);
  }

  function closePalette() {
    if (!palette) return;
    palette.hidden = true;
    ui.palette.open = false;
    document.body.classList.remove("palette-open");
    const back = ui.palette.returnFocus;
    ui.palette.returnFocus = null;
    if (back && document.body.contains(back)) {
      try { back.focus(); } catch (err) { /* ignore */ }
    }
  }

  function runPalette(index) {
    const item = ui.palette.items[index];
    if (!item) return;
    closePalette();
    item.run();
  }

  /* ---------------- timer ---------------- */

  function paintTimer() {
    const display = document.getElementById("timerDisplay");
    if (display) display.textContent = mmss(ui.timer.left);
    const toggle = document.getElementById("timerToggle");
    if (toggle) {
      toggle.textContent = ui.timer.running
        ? "Pause"
        : ui.timer.left <= 0
          ? "Start again"
          : ui.timer.left < ui.timer.total
            ? "Resume"
            : "Start";
    }
    document.querySelectorAll("[data-timer-mode]").forEach((btn) => {
      const active = Number(btn.getAttribute("data-timer-mode")) === ui.timer.minutes;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    const today = document.getElementById("timerToday");
    if (today) {
      try { today.textContent = S.focusToday().minutes + " min today"; } catch (err) { /* ignore */ }
    }
  }

  function toggleTimer() {
    if (ui.timer.running) {
      ui.timer.left = Math.max(0, Math.ceil((ui.timer.endsAt - Date.now()) / 1000));
      ui.timer.running = false;
      ui.timer.endsAt = null;
    } else {
      if (ui.timer.left <= 0) ui.timer.left = ui.timer.total;
      ui.timer.running = true;
      ui.timer.endsAt = Date.now() + ui.timer.left * 1000;
    }
    paintTimer();
  }

  function resetTimer() {
    ui.timer.running = false;
    ui.timer.endsAt = null;
    ui.timer.left = ui.timer.total;
    paintTimer();
  }

  function setTimerMode(minutes) {
    const value = minutes === 50 ? 50 : 25;
    ui.timer.minutes = value;
    ui.timer.total = value * 60;
    ui.timer.left = ui.timer.total;
    ui.timer.running = false;
    ui.timer.endsAt = null;
    paintTimer();
  }

  function timerTick() {
    if (!ui.timer.running || !ui.timer.endsAt) return;
    ui.timer.left = Math.max(0, Math.ceil((ui.timer.endsAt - Date.now()) / 1000));
    if (ui.timer.left <= 0) {
      ui.timer.left = 0;
      ui.timer.running = false;
      ui.timer.endsAt = null;
      const minutes = Math.round(ui.timer.total / 60);
      S.addSession(minutes);
      toast("Session logged · " + minutes + " minutes", "success");
      paintTimer();
      return;
    }
    paintTimer();
  }

  /* ---------------- sidebar ---------------- */

  function setSidebar(open) {
    const next = !!open;
    document.body.classList.toggle("sidebar-open", next);
    const btn = document.querySelector(".menu-btn");
    if (btn) btn.setAttribute("aria-expanded", next ? "true" : "false");
  }

  function closeSidebar() {
    if (document.body.classList.contains("sidebar-open")) setSidebar(false);
  }

  /* ---------------- interaction ---------------- */

  function handleAction(action, el) {
    switch (action) {
      case "theme": toggleTheme(); break;
      case "settings": openSettings(); break;
      case "palette": openPalette(); break;
      case "palette-close": closePalette(); break;
      case "modal-close": closeModal(); break;
      case "menu": setSidebar(!document.body.classList.contains("sidebar-open")); break;
      case "close-menu": closeSidebar(); break;
      case "timer-toggle": toggleTimer(); break;
      case "timer-reset": resetTimer(); break;
      case "timer-mode": setTimerMode(Number(el.getAttribute("data-timer-mode"))); break;
      case "export": exportData(); break;
      case "download-db": toast("Start the local app (./app.py) to download the SQLite database."); break;
      case "reset": handleReset(el); break;
      default: break;
    }
  }

  function onClick(event) {
    const skip = event.target.closest(".skip-link");
    if (skip) {
      event.preventDefault();
      root.focus();
      root.scrollIntoView({ block: "start" });
      return;
    }

    if (event.target.closest(".brand")) closeSidebar();

    const weekLinkEl = event.target.closest("[data-week]");
    if (weekLinkEl) {
      event.preventDefault();
      goWeek(Number(weekLinkEl.getAttribute("data-week")));
      return;
    }

    const navLink = event.target.closest("[data-route]");
    if (navLink) {
      closeSidebar();
      return;
    }

    const actionEl = event.target.closest("[data-action]");
    if (actionEl) {
      event.preventDefault();
      handleAction(actionEl.getAttribute("data-action"), actionEl);
      return;
    }

    const expand = event.target.closest("[data-task-expand]");
    if (expand) {
      event.preventDefault();
      toggleTaskRow(expand);
      return;
    }

    const paletteItem = event.target.closest("[data-palette-index]");
    if (paletteItem) {
      event.preventDefault();
      runPalette(Number(paletteItem.getAttribute("data-palette-index")));
    }
  }

  function onChange(event) {
    const target = event.target;
    if (target.matches("[data-task]")) {
      const key = target.getAttribute("data-task");
      S.toggleTask(key);
      const row = target.closest("[data-task-row]");
      if (row) row.classList.toggle("is-done", target.checked);
      refreshCourseChrome();
      return;
    }

    if (target.matches("[data-gate-passed]")) {
      const id = target.getAttribute("data-gate-passed");
      S.setGate(id, { passed: target.checked });
      const status = document.querySelector('[data-gate-status="' + id + '"]');
      if (status) status.textContent = target.checked ? "Marked passed" : "Not yet";
      return;
    }

    if (target.matches("[data-cert-earned]")) {
      const id = target.getAttribute("data-cert-earned");
      S.setCert(id, { earned: target.checked });
      const row = target.closest("[data-cert-row]");
      if (row) row.classList.toggle("is-earned", target.checked);
      const summary = document.getElementById("certSummary");
      if (summary) summary.textContent = certSummaryText();
      return;
    }

    if (target.matches("[data-project-criterion]")) {
      const parts = target.getAttribute("data-project-criterion").split("|");
      S.toggleCriterion(parts[0], Number(parts[1]));
      updateProjectProgress(parts[0]);
      return;
    }

    if (target.matches("[data-project-byob]")) {
      const id = target.getAttribute("data-project-byob");
      S.setProjectField(id, "byob", target.checked);
      const row = target.closest("[data-project-row]");
      if (row) row.classList.toggle("is-byob", target.checked);
      return;
    }

    if (target.matches("[data-setting]")) {
      const setting = target.getAttribute("data-setting");
      if (setting === "start") S.setStartDate(target.value);
      if (setting === "hours") S.setHours(target.value);
    }
  }

  function updateProjectProgress(id) {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    const progress = S.projectProgress(project);
    const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
    document.querySelectorAll('[data-project-progress="' + id + '"]').forEach((el) => {
      el.textContent = progress.done + " / " + progress.total;
    });
    document.querySelectorAll('[data-project-bar="' + id + '"]').forEach((el) => {
      el.style.width = pct + "%";
    });
  }

  function onInput(event) {
    const target = event.target;

    if (target.matches("[data-evidence]")) {
      const key = target.getAttribute("data-evidence");
      S.setEvidence(key, target.value);
      const row = target.closest("[data-task-row]");
      const badge = row && row.querySelector("[data-proof-badge]");
      if (badge) badge.classList.toggle("is-hidden", !target.value.trim());
      return;
    }

    if (target.matches("[data-gate-note]")) {
      S.setGate(target.getAttribute("data-gate-note"), { note: target.value });
      return;
    }

    if (target.matches("[data-cert-url]")) {
      S.setCert(target.getAttribute("data-cert-url"), { url: target.value });
      return;
    }

    if (target.matches("[data-project-field]")) {
      const parts = target.getAttribute("data-project-field").split("|");
      S.setProjectField(parts[0], parts[1], target.value);
      return;
    }

    if (target.matches("[data-log-field]")) {
      S.setLog(D.todayKey(), target.getAttribute("data-log-field"), target.value);
      return;
    }

    if (target.matches("[data-week-note]")) {
      S.setNote(target.getAttribute("data-week-note"), target.value);
    }
  }

  function onKeyDown(event) {
    const meta = event.metaKey || event.ctrlKey;
    if (meta && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (ui.palette.open) closePalette();
      else openPalette();
      return;
    }

    if (ui.palette.open) {
      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        ui.palette.index = Math.min(ui.palette.items.length - 1, ui.palette.index + 1);
        renderPaletteResults();
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        ui.palette.index = Math.max(0, ui.palette.index - 1);
        renderPaletteResults();
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        runPalette(ui.palette.index);
        return;
      }
    }

    if (event.key === "Escape") {
      if (document.body.classList.contains("modal-open")) {
        closeModal();
        return;
      }
      if (document.body.classList.contains("sidebar-open")) closeSidebar();
    }
  }

  function bindEvents() {
    document.addEventListener("click", onClick);
    document.addEventListener("change", onChange);
    document.addEventListener("input", onInput);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", renderRoute);

    if (paletteInput) {
      paletteInput.addEventListener("input", () => {
        ui.palette.index = 0;
        renderPaletteResults();
      });
    }

    S.subscribe((status) => updateStorageStatus(status));
    window.addEventListener("ai-swe-storage-error", () => {
      toast("SQLite is unreachable — changes are mirrored in this browser until it returns.", "error");
    });
    setInterval(() => updateStorageStatus(), 30000);
    setInterval(timerTick, 250);
  }

  /* ---------------- boot ---------------- */

  async function boot() {
    let status;
    try {
      status = await S.init();
    } catch (err) {
      status = S.status();
      toast("Could not open the workspace. Using this browser’s copy.", "error");
    }

    ensureStoreExtensions();
    restoreProjectExtras();
    applyTheme(S.getState().theme || systemTheme());

    if (!ui.week) ui.week = (S.suggestedModule() || modules[0]).week;
    renderRoute();
    bindEvents();
    updateStorageStatus(status);

    if (!S.storageOK()) {
      toast("Storage is blocked — progress will not persist in this window.", "error");
    } else if (status && status.migrated) {
      toast("Your browser progress was migrated into SQLite.", "success");
    }
  }

  boot();
})();
