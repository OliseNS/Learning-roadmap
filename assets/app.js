/* ------------------------------------------------------------------
   App — views, routing, interactions. Vanilla JS, classic script.
------------------------------------------------------------------- */
(function () {
  "use strict";

  const D = window.DATA;
  const S = window.Store;
  const C = D.C;
  const WEEKS = C.meta.weeks;
  const modules = D.modules;
  const moduleById = D.moduleById;
  const phaseById = D.phaseById;
  const TYPES = D.TASK_TYPES;

  const root = document.getElementById("view");
  const palette = document.getElementById("palette");
  const paletteInput = document.getElementById("paletteInput");
  const paletteResults = document.getElementById("paletteResults");
  const modalRoot = document.getElementById("modalRoot");
  const toasts = document.getElementById("toasts");

  const ui = {
    expanded: new Set(),
    phase: "all",
    status: "all",
    query: "",
    resQuery: "",
    resCat: "all",
    resFree: false,
    paletteItems: [],
    paletteIndex: 0,
    focusId: null,
    focusPos: null,
    resetArmed: false,
    returnFocus: null,
    timer: { total: 25 * 60, left: 25 * 60, running: false, handle: null, endsAt: null, context: "general" },
    focus: { taskKey: null, intention: "", duration: 25 }
  };

  let lastView = null;
  let lastHash = null;
  let pendingScroll = null;

  /* ---------------- helpers ---------------- */

  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));

  const pct = (n) => Math.round(n * 100);
  const pad2 = (n) => String(n).padStart(2, "0");
  const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  const numberWord = (n) => NUMBER_WORDS[n] || String(n);

  function fmtMinutes(min) {
    if (!min) return "—";
    const h = Math.floor(min / 60);
    const m = min % 60;
    if (!h) return m + "m";
    return m ? h + "h " + m + "m" : h + "h";
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) +
      " · " + d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }

  function relTime(iso) {
    const d = new Date(iso);
    const diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 60) return "just now";
    if (diff < 3600) return Math.floor(diff / 60) + "m ago";
    if (diff < 86400) return Math.floor(diff / 3600) + "h ago";
    if (diff < 604800) return Math.floor(diff / 86400) + "d ago";
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  const dateLabel = () => new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0a0b0f" : "#f6f4ee");
  }

  function toast(message, tone) {
    const el = document.createElement("div");
    el.className = "toast" + (tone ? " toast-" + tone : "");
    el.textContent = message;
    toasts.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function ringSvg(fraction, size, stroke, id) {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - Math.max(0, Math.min(1, fraction)));
    return (
      '<svg class="ring" viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '" aria-hidden="true">' +
        '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="var(--accent)"/>' +
          '<stop offset="1" stop-color="var(--sky)"/>' +
        "</linearGradient></defs>" +
        '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="' + stroke + '"/>' +
        '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="url(#' + id + ')" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '" transform="rotate(-90 ' + size / 2 + " " + size / 2 + ')"/>' +
      "</svg>"
    );
  }

  function miniBar(fraction, color) {
    return '<span class="mini-bar"><i style="width:' + pct(fraction) + "%" + (color ? ";background:" + color : "") + '"></i></span>';
  }

  function typeMeta(type) {
    return TYPES[type] || TYPES.study;
  }

  function resourceLinks(resources, withFirst) {
    return (resources || []).map((r, i) => {
      const first = withFirst && i === 0;
      return (
        '<a class="res-link' + (first ? " is-first" : "") + '" href="' + esc(r.u) + '" target="_blank" rel="noopener">' +
          (first ? '<span class="res-first">Start here</span>' : "") + esc(r.t) + ' <span aria-hidden="true">↗</span>' +
        "</a>"
      );
    }).join("");
  }

  function nextTaskRows(items, withModule, upNextKey) {
    if (!items.length) {
      return '<div class="empty-inline"><span class="empty-mark">✓</span><p>Everything on the board is done. Pick the next project or write the case study.</p></div>';
    }
    return items.map((item) => {
      const done = !!S.getState().tasks[item.key];
      return (
        '<div class="next-row' + (done ? " is-done" : "") + (item.key === upNextKey ? " is-up-next" : "") + '">' +
          '<label class="task-check"><input type="checkbox" data-task="' + item.key + '"' + (done ? " checked" : "") + ' aria-label="Mark done: ' + esc(item.task.title) + '"><span class="box"></span></label>' +
          '<button type="button" class="next-main next-open" data-task-sheet="' + item.key + '" aria-label="Open the guide for ' + esc(item.task.title) + '">' +
            '<span class="next-title">' + esc(item.task.title) + "</span>" +
            (withModule ? '<span class="next-module mono">W' + pad2(item.module.week) + " · " + esc(item.module.title) + "</span>" : "") +
          "</button>" +
          '<span class="next-type" data-type="' + esc(item.task.type) + '">' + esc(typeMeta(item.task.type).label) + "</span>" +
          '<span class="next-arrow" aria-hidden="true">→</span>' +
        "</div>"
      );
    }).join("");
  }

  /* ---------------- heatmap ---------------- */

  function heatmap() {
    const counts = S.activity();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(start.getDate() - 25 * 7);
    start.setDate(start.getDate() - start.getDay());

    const cols = 26;
    const cells = [];
    const months = [];
    let prevMonth = -1;

    for (let i = 0; i < cols * 7; i += 1) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const key = D.dayKey(d);
      const n = counts.get(key) || 0;
      const future = d > today;
      let level = 0;
      if (!future) {
        if (n >= 5) level = 4;
        else if (n >= 3) level = 3;
        else if (n === 2) level = 2;
        else if (n === 1) level = 1;
      }
      if (i % 7 === 0 && d.getMonth() !== prevMonth) {
        months.push({ col: i / 7, label: d.toLocaleDateString(undefined, { month: "short" }) });
        prevMonth = d.getMonth();
      }
      const label = future ? "" : d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) + " · " + (n === 1 ? "1 activity" : n + " activities");
      cells.push('<span class="heat-cell lvl-' + (future ? "future" : level) + '"' + (label ? ' title="' + esc(label) + '"' : "") + "></span>");
    }

    const dayLabels = ["M", "T", "W", "T", "F", "S", "S"]
      .map((d) => '<span class="heat-day">' + d + "</span>").join("");

    return (
      '<div class="heat-scroll"><div class="heat-inner">' +
        '<div class="heat-months">' +
          months.map((m) => '<span class="heat-month" style="left:' + m.col * 14 + 'px">' + esc(m.label) + "</span>").join("") +
        "</div>" +
        '<div class="heat-body">' +
          '<div class="heat-days">' + dayLabels + "</div>" +
          '<div class="heat-grid">' + cells.join("") + "</div>" +
        "</div>" +
      "</div></div>"
    );
  }

  /* ---------------- views ---------------- */

  const VIEWS = {
    overview: { title: "Overview", render: renderOverview },
    today: { title: "Today", render: renderToday },
    focus: { title: "Focus", render: renderFocus },
    roadmap: { title: "Roadmap", render: renderRoadmap },
    projects: { title: "Projects", render: renderProjects },
    skills: { title: "Skills", render: renderSkills },
    notes: { title: "Notes", render: renderNotes },
    resources: { title: "Library", render: renderResources }
  };

  function renderOverview() {
    const o = S.overall();
    const lvl = S.level();
    const streak = S.streak();
    const hours = S.hoursInvested();
    const shipped = S.shippedCount();
    const sugg = S.suggestedModule();
    const suggPhase = phaseById.get(sugg.phase);
    const week = S.weekOfPlan();
    const next = S.nextTasks(5);
    const state = S.getState();
    const firstUndone = next.find((item) => !state.tasks[item.key]) || next[0];
    const firstUndoneKey = firstUndone ? firstUndone.key : undefined;
    const activeDays = S.activity().size;
    const currentPhase = phaseById.get(sugg.phase);

    return (
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow"><span class="live-dot"></span>Week ' + Math.min(week, WEEKS) + " of " + WEEKS + " · " + esc(currentPhase.name) + " phase</p>" +
          "<h1>Become the engineer<br><em>AI makes more valuable.</em></h1>" +
          '<p class="lede">A build-first system for depth in Python and TypeScript, shipped software, production AI — and a computer vision specialization.</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary" href="#/today">Continue today<span class="btn-arrow" aria-hidden="true">→</span></a>' +
            '<a class="btn btn-ghost" href="#/focus">Enter focus</a>' +
            '<a class="link hero-link" href="#/roadmap">Full roadmap →</a>' +
          "</div>" +
        "</div>" +
        '<div class="hero-progress">' +
          '<div class="ring-wrap">' + ringSvg(o.pct, 168, 9, "ringHero") +
            '<div class="ring-center"><span class="ring-num">' + pct(o.pct) + "<i>%</i></span><span class=\"ring-label\">complete</span></div>" +
          "</div>" +
          '<div class="ring-caption"><span class="mono">LV ' + lvl.n + "</span><span>" + esc(lvl.title) + "</span><span class=\"dim\">" + lvl.xp + " XP</span></div>" +
        "</div>" +
      "</section>" +

      '<section class="stat-row">' +
        statCard("Current focus", "W" + pad2(sugg.week), sugg.title, "var(--accent)") +
        statCard("Streak", streak + (streak === 1 ? " day" : " days"), activeDays + (activeDays === 1 ? " active day total" : " active days total"), "var(--amber)") +
        statCard("Hours invested", hours + "h", "of ~" + S.plannedHours() + "h planned", "var(--sky)") +
        statCard("Shipped", shipped + " / " + C.projects.length, "portfolio projects", "var(--violet)") +
      "</section>" +

      '<section class="grid-main">' +
        '<div class="card next-card">' +
          '<div class="card-head"><div><p class="micro">Up next</p><h2>The next five moves</h2></div><a class="link" href="#/roadmap">All tasks →</a></div>' +
          '<div class="next-list">' + nextTaskRows(next, true, firstUndoneKey) + "</div>" +
        "</div>" +
        '<div class="card momentum-card">' +
          '<div class="card-head"><div><p class="micro">Momentum</p><h2>' + (streak ? streak + "-day streak" : "No streak yet") + '</h2></div><a class="link" href="#/today">Log today →</a></div>' +
          heatmap() +
          '<div class="heat-foot"><span><i class="legend lvl-1"></i><i class="legend lvl-2"></i><i class="legend lvl-3"></i><i class="legend lvl-4"></i> activity</span><span class="dim">' + activeDays + " active days · last 26 weeks</span></div>" +
        "</div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="section-head"><div><p class="micro">The path</p><h2>' + numberWord(C.phases.length) + ' phases, one system</h2></div><a class="link" href="#/roadmap">Full roadmap →</a></div>' +
        '<div class="phase-grid">' +
          C.phases.map((p) => {
            const s = S.phaseStats(p.id);
            return (
              '<a class="phase-card' + (p.id === "p6" ? " is-final" : "") + '" href="#/roadmap?phase=' + p.id + '" style="--pc:' + p.color + '">' +
                '<div class="phase-top"><span class="phase-num mono">' + p.index + "</span><span class=\"phase-weeks mono\">" + esc(p.weeks) + "</span></div>" +
                "<h3>" + esc(p.name) + "</h3>" +
                '<p class="phase-tag">' + esc(p.tagline) + "</p>" +
                '<div class="phase-meter">' + miniBar(s.pct) + '<span class="mono">' + pct(s.pct) + "%</span></div>" +
                '<p class="phase-count">' + s.done + " / " + s.total + " tasks</p>" +
              "</a>"
            );
          }).join("") +
        "</div>" +
      "</section>" +

      '<section class="grid-half">' +
        '<div class="card">' +
          '<div class="card-head"><div><p class="micro">Signal</p><h2>Skill levels</h2></div><a class="link" href="#/skills">Assess →</a></div>' +
          '<div class="skill-mini-list">' +
            C.skills.map((sk) => {
              const s = S.skillStats(sk.id);
              return (
                '<div class="skill-mini">' +
                  '<div class="skill-mini-top"><span>' + esc(sk.name) + '</span><span class="mono dim">' + pct(s.pct) + "%</span></div>" +
                  miniBar(s.pct) +
                "</div>"
              );
            }).join("") +
          "</div>" +
        "</div>" +
        '<div class="card principles-card">' +
          '<div class="card-head"><div><p class="micro">Operating rules</p><h2>What this plan believes</h2></div></div>' +
          '<ul class="principles">' +
            "<li><b>Spec before code.</b> If you cannot describe done, you cannot build it.</li>" +
            "<li><b>Verification is the product.</b> Tests, evals and reviews are not overhead.</li>" +
            "<li><b>Context beats cleverness.</b> The model is only as good as what it knows.</li>" +
            "<li><b>Ship weekly, in public.</b> Artifacts compound; tutorials evaporate.</li>" +
          "</ul>" +
          '<a class="inline-cta" href="PLAN.md" target="_blank" rel="noopener">Read the full written plan <span aria-hidden="true">↗</span></a>' +
        "</div>" +
      "</section>"
    );
  }

  function statCard(label, value, sub, color) {
    return (
      '<div class="stat" style="--sc:' + color + '">' +
        '<p class="micro">' + esc(label) + "</p>" +
        '<p class="stat-value">' + esc(value) + "</p>" +
        '<p class="stat-sub">' + esc(sub) + "</p>" +
      "</div>"
    );
  }

  function renderToday() {
    const week = S.weekOfPlan();
    const activeToday = S.activeToday();
    const state = S.getState();
    const today = D.todayKey();
    const habitsDone = new Set(state.habits[today] || []);
    const next = S.nextTasks(3);
    const sugg = S.suggestedModule();
    const suggStats = S.moduleStats(sugg);
    const sessions = state.sessions[today] || 0;
    const weekTasks = modules.filter((m) => m.week === Math.min(week, WEEKS));
    const oneThing = next[0] || null;
    const oneThingDone = oneThing ? !!state.tasks[oneThing.key] : false;

    const oneThingGuide = oneThing ? taskSteps(oneThing.key) : null;
    const oneThingCard = oneThing
      ? '<div class="card one-thing">' +
          '<div class="one-thing-top">' +
            '<p class="micro">The one thing</p>' +
            '<span class="chip chip-quiet">W' + pad2(oneThing.module.week) + " · " + esc(phaseById.get(oneThing.module.phase).name) + " · " + fmtMinutes(oneThing.task.est) + "</span>" +
          "</div>" +
          '<div class="one-thing-body">' +
            '<label class="task-check one-thing-check">' +
              '<input type="checkbox" data-task="' + oneThing.key + '"' + (oneThingDone ? " checked" : "") + ' aria-label="Mark done: ' + esc(oneThing.task.title) + '">' +
              '<span class="box"></span>' +
            "</label>" +
            '<div class="one-thing-copy">' +
              '<h2 class="one-thing-title"><button type="button" class="text-open" data-task-sheet="' + oneThing.key + '">' + esc(oneThing.task.title) + "</button></h2>" +
              '<p class="one-thing-meta">W' + pad2(oneThing.module.week) + " · " + esc(oneThing.module.title) + " · " + esc(typeMeta(oneThing.task.type).label) + "</p>" +
              (oneThingGuide
                ? '<p class="one-thing-do micro">First step' + (oneThingGuide.steps[0].min ? ' · ~' + oneThingGuide.steps[0].min + " min" : "") + '</p><p class="one-thing-detail">' + richText(oneThingGuide.steps[0].do) + "</p>"
                : (oneThing.task.detail ? '<p class="one-thing-detail">' + esc(oneThing.task.detail) + "</p>" : "")) +
            "</div>" +
          "</div>" +
          (oneThing.module.resources && oneThing.module.resources.length
            ? '<div class="one-thing-res"><span class="micro">Learn</span>' + resourceLinks(oneThing.module.resources) + "</div>"
            : "") +
          '<div class="one-thing-actions">' +
            '<a class="btn btn-primary" href="#/focus">Start focus</a>' +
            '<button type="button" class="btn btn-ghost" data-task-sheet="' + oneThing.key + '">How to do this</button>' +
            '<a class="btn btn-ghost" href="#/roadmap" data-open-module="' + oneThing.module.id + '">Full module</a>' +
          "</div>" +
        "</div>"
      : '<div class="card one-thing">' +
          '<div class="one-thing-top"><p class="micro">The one thing</p></div>' +
          '<div class="empty-state">' +
            '<span class="empty-mark">✓</span>' +
            "<h3>The board is clear</h3>" +
            "<p>Pick a project or write the case study.</p>" +
            '<a class="btn btn-primary" href="#/projects">Pick a project</a>' +
          "</div>" +
        "</div>";

    return (
      '<div class="page-head">' +
        '<p class="eyebrow"><span class="live-dot"></span>Day ' + S.dayOfPlan() + " · Week " + Math.min(week, WEEKS) + " of " + WEEKS + "</p>" +
        "<h1>Today</h1>" +
        '<p class="page-sub">' + esc(dateLabel()) + " · " + (activeToday ? "you already showed up." : "nothing logged yet. Start with one real task.") + "</p>" +
        '<p class="page-note">How this works: open the task, follow the steps in order, and tick it only when the evidence exists. One task is one sitting.</p>' +
      "</div>" +

      '<div class="today-hero">' +
        oneThingCard +
        '<div class="card timer-card">' +
          '<div class="timer-face" id="timerFace">' + mmss(ui.timer.left) + "</div>" +
          '<div class="timer-row">' +
            '<button class="btn btn-primary" type="button" data-action="timer-toggle">' + (ui.timer.running ? "Pause" : "Start focus") + "</button>" +
            '<button class="btn btn-ghost" type="button" data-action="timer-reset">Reset</button>' +
            '<div class="seg seg-small" role="group" aria-label="Session length">' +
              '<button type="button" class="seg-btn' + (ui.timer.total === 1500 ? " is-on" : "") + '" data-action="timer-set" data-min="25">25m</button>' +
              '<button type="button" class="seg-btn' + (ui.timer.total === 3000 ? " is-on" : "") + '" data-action="timer-set" data-min="50">50m</button>' +
            "</div>" +
          "</div>" +
          '<div class="timer-meta-row"><p class="timer-meta">' + (sessions ? sessions + " minutes logged today" : "One task. No tabs.") + '</p><a class="link" href="#/focus">Focus →</a></div>' +
        "</div>" +
      "</div>" +

      '<div class="today-grid">' +
        '<div class="stack">' +
          '<div class="card">' +
            '<div class="card-head"><div><p class="micro">Up next</p><h2>After this</h2></div><a class="link" href="#/roadmap">All tasks →</a></div>' +
            '<div class="next-list">' + nextTaskRows(next.slice(1), true) + "</div>" +
          "</div>" +

          '<div class="card focus-card">' +
            '<div class="focus-top"><div><p class="micro">This week</p><h2>' + esc(sugg.title) + "</h2></div>" +
              '<a class="btn btn-ghost" href="#/roadmap" data-open-module="' + sugg.id + '">Open module</a></div>' +
            '<p class="focus-why">' + esc(sugg.focus) + "</p>" +
            '<div class="focus-meta"><span class="mono">W' + pad2(sugg.week) + "</span><span>" + esc(phaseById.get(sugg.phase).name) + "</span><span>" + suggStats.done + "/" + suggStats.total + " tasks</span><span>" + fmtMinutes(sugg.tasks.reduce((a, t) => a + t.est, 0)) + " planned</span></div>" +
          "</div>" +
        "</div>" +

        '<div class="stack">' +
          '<div class="card">' +
            '<div class="card-head"><div><p class="micro">Consistency</p><h2>Daily habits</h2></div><span class="mono dim">' + habitsDone.size + "/" + C.habits.length + "</span></div>" +
            '<div class="habit-list">' +
              C.habits.map((h) => {
                const on = habitsDone.has(h.id);
                return (
                  '<button type="button" class="habit' + (on ? " is-on" : "") + '" data-habit="' + h.id + '" aria-pressed="' + on + '">' +
                    '<span class="habit-mark" aria-hidden="true">' + (on ? "✓" : "") + "</span>" +
                    '<span class="habit-main"><b>' + esc(h.name) + "</b><span>" + esc(h.detail) + "</span></span>" +
                  "</button>"
                );
              }).join("") +
            "</div>" +
          "</div>" +

          '<div class="card">' +
            '<div class="card-head"><div><p class="micro">Learning log</p><h2>Three lines</h2></div><a class="link" href="#/notes">All notes →</a></div>' +
            '<form id="quickLog" class="log-form">' +
              '<textarea name="text" rows="5" placeholder="What did you build? What confused you? What is next?"></textarea>' +
              '<div class="log-actions"><span class="dim">Saved to your local journal.</span><button class="btn btn-primary" type="submit">Add entry</button></div>' +
            "</form>" +
          "</div>" +
        "</div>" +
      "</div>" +

      (weekTasks.length ?
        '<section class="section"><div class="section-head"><div><p class="micro">This week</p><h2>Modules in play</h2></div></div><div class="inline-modules">' +
        weekTasks.map((m) => {
          const s = S.moduleStats(m);
          return '<a class="inline-module" href="#/roadmap" data-open-module="' + m.id + '"><span class="mono">W' + pad2(m.week) + "</span><span>" + esc(m.title) + '</span><span class="mono dim">' + s.done + "/" + s.total + "</span></a>";
        }).join("") +
        "</div></section>" : "")
    );
  }

  function taskTitle(key) {
    const entry = D.taskIndex.get(key);
    return entry ? entry.t.title : key || "Free focus";
  }

  function renderFocus() {
    const state = S.getState();
    const today = S.focusToday();
    const week = S.focusWeek();
    const candidates = S.nextTasks(12);
    if (ui.focus.taskKey === null) {
      ui.focus.taskKey = candidates.length ? candidates[0].key : "";
    }
    const options = candidates.slice();
    if (ui.focus.taskKey && !options.some((item) => item.key === ui.focus.taskKey)) {
      const entry = D.taskIndex.get(ui.focus.taskKey);
      if (entry) options.unshift({ module: entry.m, task: entry.t, key: ui.focus.taskKey });
    }
    const chosen = ui.focus.taskKey ? D.taskIndex.get(ui.focus.taskKey) : null;
    const focusRunning = ui.timer.running;
    const focusPaused = ui.timer.context === "focus" && ui.timer.left > 0 && ui.timer.left < ui.timer.total;
    const active = focusTimerActive();
    const startLabel = focusRunning ? "Pause" : (focusPaused ? "Resume" : "Start focus");
    const minutes = state.sessions[D.todayKey()] || 0;
    const weekMax = Math.max(25, today.target, ...week.map((d) => d.minutes));

    const optionHtml = ['<option value=""' + (ui.focus.taskKey === "" ? " selected" : "") + ">Free focus (no task)</option>"]
      .concat(options.map((item) =>
        '<option value="' + esc(item.key) + '"' + (item.key === ui.focus.taskKey ? " selected" : "") + ">" +
        "W" + pad2(item.module.week) + " · " + esc(item.task.title) +
        "</option>"
      ))
      .join("");

    const chosenGuide = chosen ? taskSteps(ui.focus.taskKey) : null;
    const taskLine = chosen
      ? '<h1 class="focus-task">' + esc(chosen.t.title) + "</h1>" +
        '<p class="focus-module">W' + pad2(chosen.m.week) + " · " + esc(chosen.m.title) + " · " + esc(typeMeta(chosen.t.type).label) + " · " + fmtMinutes(chosen.t.est) + "</p>" +
        '<p class="focus-brief">' + richText(chosenGuide ? "First step: " + chosenGuide.steps[0].do : (chosen.t.detail || "")) + "</p>"
      : '<h1 class="focus-task"><em>Untethered focus</em></h1><p class="focus-module">No task attached · the session still counts</p>';

    const sessions = (state.focusSessions || []).slice(0, 4);
    const parked = (state.parked || []).slice(0, 4);

    return (
      '<div class="focus-page">' +
        '<header class="focus-bar">' +
          '<a class="focus-exit" href="#/today">← Leave focus</a>' +
          '<span class="focus-bar-mid">One task · ' + state.focusTarget + " min daily target</span>" +
          '<div class="focus-bar-actions">' +
            '<button class="icon-btn" type="button" data-action="focus-fullscreen" aria-label="Toggle fullscreen" title="Fullscreen (F)">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/></svg>' +
            "</button>" +
            '<button class="icon-btn" type="button" data-action="theme" aria-label="Toggle theme" title="Toggle theme">' +
              '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>' +
              '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
            "</button>" +
          "</div>" +
        "</header>" +

        '<section class="focus-stage' + (active ? " is-running" : "") + '">' +
          '<div class="focus-picker">' +
            '<span class="micro">The one thing</span>' +
            '<select id="focusTask" aria-label="Choose the task for this focus session">' + optionHtml + "</select>" +
          "</div>" +
          taskLine +
          '<div class="focus-clock" id="focusClock">' + mmss(ui.timer.left) + "</div>" +
          '<div class="focus-controls">' +
            '<button class="btn btn-primary btn-lg" type="button" data-action="focus-toggle">' + startLabel + "</button>" +
            '<button class="btn" type="button" data-action="focus-reset">Reset</button>' +
            (chosen ? '<button class="btn btn-ghost" type="button" data-action="focus-done">Mark task done</button>' : "") +
            (chosen ? '<button class="btn btn-ghost" type="button" data-task-sheet="' + esc(ui.focus.taskKey) + '">Guide &amp; readings</button>' : "") +
            '<div class="seg seg-small" role="group" aria-label="Focus block length">' +
              '<button type="button" class="seg-btn' + (ui.timer.total === 1500 ? " is-on" : "") + '" data-action="focus-duration" data-min="25">25m</button>' +
              '<button type="button" class="seg-btn' + (ui.timer.total === 3000 ? " is-on" : "") + '" data-action="focus-duration" data-min="50">50m</button>' +
            "</div>" +
          "</div>" +
          '<label class="focus-intent"><span class="micro">Done looks like</span>' +
            '<input id="focusIntention" type="text" maxlength="300" value="' + esc(ui.focus.intention) + '" placeholder="A concrete outcome, not a vibe.">' +
          "</label>" +
          '<p class="focus-hint"><kbd>Space</kbd> start / pause · <kbd>F</kbd> fullscreen · <kbd>Esc</kbd> leave</p>' +
        "</section>" +

        '<div class="focus-park">' +
          '<form id="parkForm" class="park-form">' +
            '<input name="text" type="text" maxlength="300" placeholder="Not now — park the distraction here" aria-label="Park a distraction">' +
            '<button class="btn" type="submit">Park it</button>' +
          "</form>" +
          (parked.length ? '<div class="parked-list">' + parked.map((item) =>
            '<div class="parked-item"><span>' + esc(item.text) + "</span><time>" + esc(relTime(item.at)) + "</time>" +
            '<button class="icon-btn icon-btn-sm" type="button" data-park-resolve="' + esc(item.id) + '" aria-label="Clear parked distraction" title="Done with it">×</button></div>'
          ).join("") + "</div>" : "") +
        "</div>" +

        '<div class="focus-stats">' +
          '<div class="focus-stat-card">' +
            "<h2>Today</h2>" +
            '<p class="focus-big">' + minutes + "<span> / " + state.focusTarget + " min</span></p>" +
            '<div class="focus-bar-track"><i style="width:' + pct(today.pct) + '%"></i></div>' +
            '<p class="focus-empty">' + today.sessions + (today.sessions === 1 ? " session · " : " sessions · ") + S.streak() + "-day streak</p>" +
          "</div>" +
          '<div class="focus-stat-card">' +
            "<h2>Last 7 days</h2>" +
            '<div class="focus-week">' + week.map((d) =>
              '<div class="focus-week-col" title="' + esc(d.date + " · " + d.minutes + " min") + '">' +
                '<i style="height:' + Math.round(Math.max(4, (d.minutes / weekMax) * 100)) + '%"></i><span>' + esc(d.label) + "</span>" +
              "</div>"
            ).join("") + "</div>" +
          "</div>" +
          '<div class="focus-stat-card">' +
            "<h2>Recent sessions</h2>" +
            (sessions.length ? '<div class="focus-sessions">' + sessions.map((session) =>
              '<div class="focus-session-row"><span>' + esc(taskTitle(session.task)) + '</span><span class="mono">' + session.minutes + "m · " + esc(relTime(session.at)) + "</span></div>"
            ).join("") + "</div>" : '<p class="focus-empty">No sessions yet. Twenty-five minutes is enough to start.</p>') +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function matchModule(m) {
    if (ui.phase !== "all" && m.phase !== ui.phase) return false;
    const s = S.moduleStats(m);
    if (ui.status === "todo" && s.done === s.total) return false;
    if (ui.status === "done" && s.done !== s.total) return false;
    if (ui.query) {
      const q = ui.query.toLowerCase();
      const hay = (m.title + " " + m.focus + " " + m.why + " " + m.tasks.map((t) => t.title + " " + (t.detail || "")).join(" ")).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function renderRoadmap() {
    const o = S.overall();
    const visible = modules.filter(matchModule);
    const allOpen = modules.every((m) => ui.expanded.has(m.id));
    const byPhase = C.phases.map((p) => ({
      phase: p,
      mods: visible.filter((m) => m.phase === p.id)
    })).filter((group) => group.mods.length);

    const phaseOptions = [{ id: "all", label: "All" }].concat(C.phases.map((p) => ({ id: p.id, label: p.index + " " + p.name })));

    return (
      '<div class="page-head">' +
        '<p class="eyebrow"><span class="live-dot"></span>' + modules.length + " modules · " + C.phases.length + " phases · one direction</p>" +
        "<h1>The Roadmap</h1>" +
        '<p class="page-sub">Every week has a focus, a build, a deliverable and a gate. Check tasks as you actually finish them.</p>' +
        '<div class="head-meter"><span class="mono">' + o.done + " / " + o.total + " tasks</span>" + miniBar(o.pct) + '<span class="mono">' + pct(o.pct) + "%</span></div>" +
      "</div>" +

      '<div class="toolbar">' +
        '<div class="pills" role="group" aria-label="Filter by phase">' +
          phaseOptions.map((p) => '<button type="button" class="pill' + (ui.phase === p.id ? " is-on" : "") + '" data-phase-filter="' + p.id + '">' + esc(p.label) + "</button>").join("") +
        "</div>" +
        '<div class="toolbar-right">' +
          '<div class="seg" role="group" aria-label="Filter by status">' +
            '<button type="button" class="seg-btn' + (ui.status === "all" ? " is-on" : "") + '" data-status-filter="all">All</button>' +
            '<button type="button" class="seg-btn' + (ui.status === "todo" ? " is-on" : "") + '" data-status-filter="todo">To do</button>' +
            '<button type="button" class="seg-btn' + (ui.status === "done" ? " is-on" : "") + '" data-status-filter="done">Done</button>' +
          "</div>" +
          '<div class="search-field">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>' +
            '<input id="roadmapSearch" type="search" placeholder="Filter tasks, weeks, topics…" value="' + esc(ui.query) + '" aria-label="Filter roadmap">' +
          "</div>" +
          '<button type="button" class="btn btn-ghost btn-small" data-action="expand-all">' + (allOpen ? "Collapse all" : "Expand all") + "</button>" +
        "</div>" +
      "</div>" +

      '<div class="roadmap">' +
        (byPhase.length ? byPhase.map((group) => renderPhaseGroup(group)).join("") :
          '<div class="empty-state"><span class="empty-mark">∅</span><h3>No modules match that filter</h3><p>Clear the search or switch back to all phases.</p><button class="btn" data-action="clear-filters">Clear filters</button></div>') +
      "</div>"
    );
  }

  function renderPhaseGroup(group) {
    const p = group.phase;
    const s = S.phaseStats(p.id);
    return (
      '<section class="phase-block" style="--pc:' + p.color + '">' +
        '<header class="phase-head">' +
          '<div class="phase-head-main"><span class="phase-num mono">' + p.index + "</span>" +
            "<div><h2>" + esc(p.name) + '</h2><p class="phase-range mono">' + esc(p.weeks) + " · " + s.done + "/" + s.total + " tasks</p></div>" +
          "</div>" +
          '<p class="phase-promise">' + esc(p.promise) + "</p>" +
          '<div class="phase-head-meter">' + miniBar(s.pct) + '<span class="mono">' + pct(s.pct) + "%</span></div>" +
        "</header>" +
        '<div class="module-list">' + group.mods.map(renderModuleCard).join("") + "</div>" +
      "</section>"
    );
  }

  function renderModuleCard(m) {
    const s = S.moduleStats(m);
    const note = (S.getState().notes[m.id] || {}).text || "";
    const open = ui.query ? true : ui.expanded.has(m.id);
    const phase = phaseById.get(m.phase);
    const done = s.done === s.total;

    return (
      '<article class="module' + (open ? " is-open" : "") + (done ? " is-complete" : "") + '" id="mod-' + m.id + '" data-phase="' + m.phase + '">' +
        '<button type="button" class="module-head" data-module-toggle="' + m.id + '" aria-expanded="' + open + '" aria-controls="body-' + m.id + '">' +
          '<span class="module-week mono">W' + pad2(m.week) + "</span>" +
          '<span class="module-headmain"><span class="module-title">' + esc(m.title) + '</span><span class="module-focus">' + esc(m.focus) + "</span></span>" +
          '<span class="module-meter"><span class="module-count mono">' + s.done + "/" + s.total + '</span><span class="module-bar"><i style="width:' + pct(s.pct) + '%"></i></span></span>' +
          '<span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>' +
        "</button>" +
        '<div class="module-body" id="body-' + m.id + '"' + (open ? "" : " hidden") + ">" +
          '<p class="module-why">' + esc(m.why) + "</p>" +
          '<div class="outcomes">' + m.outcomes.map((x) => '<span class="chip">' + esc(x) + "</span>").join("") + "</div>" +
          '<ul class="task-list">' + m.tasks.map((t) => renderTask(m, t)).join("") + "</ul>" +
          '<div class="calls">' +
            '<div class="callout"><span class="callout-k">Deliverable</span><p>' + esc(m.deliverable) + "</p></div>" +
            '<div class="callout callout-gate"><span class="callout-k">Gate · do not pass on vibes</span><p>' + esc(m.gate) + "</p></div>" +
          "</div>" +
          '<div class="module-res">' +
            '<span class="micro">Reading</span>' +
            resourceLinks(m.resources) +
          "</div>" +
          '<div class="note-box">' +
            '<label class="micro" for="note-' + m.id + '">Field notes</label>' +
            '<textarea id="note-' + m.id + '" data-note="' + m.id + '" rows="3" placeholder="What surprised you? What would you do differently?">' + esc(note) + "</textarea>" +
            '<span class="save-flag" data-save-flag="' + m.id + '"></span>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderTask(m, t) {
    const key = m.id + "." + t.id;
    const done = !!S.getState().tasks[key];
    const meta = typeMeta(t.type);
    return (
      '<li class="task' + (done ? " is-done" : "") + '" data-type="' + esc(t.type) + '">' +
        '<div class="task-line">' +
          '<label class="task-check">' +
            '<input type="checkbox" data-task="' + key + '"' + (done ? " checked" : "") + ' aria-label="Mark done: ' + esc(t.title) + '">' +
            '<span class="box" aria-hidden="true"></span>' +
          "</label>" +
          '<button type="button" class="task-body task-open" data-task-sheet="' + key + '" aria-label="Open the guide for ' + esc(t.title) + '">' +
            '<span class="task-top"><span class="task-title">' + esc(t.title) + "</span>" +
              '<span class="task-meta"><i class="type-dot"></i>' + esc(meta.label) + " · " + fmtMinutes(t.est) + "</span></span>" +
            (t.detail ? '<span class="task-detail">' + esc(t.detail) + "</span>" : "") +
          "</button>" +
          '<span class="task-open-hint mono" aria-hidden="true">Guide →</span>' +
        "</div>" +
      "</li>"
    );
  }

  function renderProjects() {
    const shipped = S.shippedCount();
    return (
      '<div class="page-head">' +
        '<p class="eyebrow"><span class="live-dot"></span>Proof of work · not tutorials</p>' +
        "<h1>Projects</h1>" +
        '<p class="page-sub">' + numberWord(C.projects.length) + ' artifacts, each one designed to be shown to a hiring manager. Status and criteria are yours to keep honest.</p>' +
        '<div class="head-meter head-meter-wide"><span class="mono">' + shipped + " of " + C.projects.length + ' shipped</span><div class="project-meter">' +
          C.projects.map((p) => {
            const pr = S.projectProgress(p);
            return '<span class="project-meter-seg ' + pr.status + '" title="' + esc(p.name + " · " + pr.status) + '"></span>';
          }).join("") +
        "</div></div>" +
      "</div>" +
      '<div class="project-grid">' + C.projects.map(renderProjectCard).join("") + "</div>"
    );
  }

  function renderProjectCard(p, i) {
    const st = S.projectState(p.id);
    const pr = S.projectProgress(p);
    const after = moduleById.get(p.after);
    return (
      '<article class="project" id="project-' + p.id + '" data-status="' + st.status + '">' +
        '<header class="project-head">' +
          '<span class="project-index mono">' + pad2(i + 1) + "</span>" +
          "<div><h2>" + esc(p.name) + '</h2><p class="project-tag mono">' + esc(p.tag) + "</p></div>" +
          '<span class="status-pill status-' + st.status + '">' + (st.status === "shipped" ? "Shipped" : st.status === "building" ? "Building" : "Not started") + "</span>" +
        "</header>" +
        '<p class="project-summary">' + esc(p.summary) + "</p>" +
        '<p class="project-why"><span class="micro">Why it matters</span>' + esc(p.why) + "</p>" +
        '<div class="criteria">' +
          p.criteria.map((c, idx) => {
            const on = !!st.criteria[idx];
            return (
              '<label class="criterion' + (on ? " is-on" : "") + '">' +
                '<input type="checkbox" name="criterion" data-criterion="' + p.id + '" data-index="' + idx + '"' + (on ? " checked" : "") + ">" +
                '<span class="box" aria-hidden="true"></span><span>' + esc(c) + "</span>" +
              "</label>"
            );
          }).join("") +
        "</div>" +
        '<label class="repo-field"><span class="micro">Repo / demo</span><input type="url" data-repo="' + p.id + '" value="' + esc(st.repo) + '" placeholder="https://github.com/you/' + esc(p.name.toLowerCase()) + '"></label>' +
        '<div class="project-foot">' +
          '<div class="project-progress">' + miniBar(pr.pct) + '<span class="mono">' + pr.done + "/" + pr.total + " criteria</span></div>" +
          '<div class="seg seg-small" role="group" aria-label="Project status">' +
            '<button type="button" class="seg-btn' + (st.status === "todo" ? " is-on" : "") + '" data-project-status="' + p.id + '" data-status="todo">Not started</button>' +
            '<button type="button" class="seg-btn' + (st.status === "building" ? " is-on" : "") + '" data-project-status="' + p.id + '" data-status="building">Building</button>' +
            '<button type="button" class="seg-btn' + (st.status === "shipped" ? " is-on" : "") + '" data-project-status="' + p.id + '" data-status="shipped">Shipped</button>' +
          "</div>" +
        "</div>" +
        '<p class="project-after">Unlocks after <a href="#/roadmap" data-open-module="' + p.after + '">W' + pad2(after.week) + " · " + esc(after.title) + "</a></p>" +
      "</article>"
    );
  }

  function renderSkills() {
    return (
      '<div class="page-head">' +
        '<p class="eyebrow"><span class="live-dot"></span>Curriculum signal + honest self-assessment</p>' +
        "<h1>Skills</h1>" +
        '<p class="page-sub">Completion is automatic. Confidence is a calibration check you own. They are deliberately separate, and only one of them counts.</p>' +
      "</div>" +
      '<div class="skills-note"><b>How to read this</b><span>Progress is computed from checked tasks in modules tagged to the skill. Confidence dots never change completion, XP or phase gates — they exist to keep your self-image honest at gates.</span></div>' +
      '<div class="skill-grid">' +
        C.skills.map((sk) => {
          const auto = S.skillStats(sk.id);
          const self = S.getState().self[sk.id] || 0;
          const levelText = self ? sk.levels[self - 1] : "No confidence check yet. It is optional; the progress bar is the real signal.";
          return (
            '<article class="card skill-card">' +
              '<div class="skill-head"><div><h2>' + esc(sk.name) + '</h2><p class="skill-blurb">' + esc(sk.blurb) + "</p></div>" +
                '<span class="skill-target mono">target ' + sk.target + "/5</span></div>" +
              '<div class="bar-row"><span class="micro">Progress</span><div class="bar"><i style="width:' + pct(auto.pct) + '%"></i></div><span class="mono">' + pct(auto.pct) + "%</span></div>" +
              '<div class="bar-row"><span class="micro">Confidence</span><div class="dots" role="group" aria-label="Confidence check for ' + esc(sk.name) + '">' +
                [1, 2, 3, 4, 5].map((n) => '<button type="button" class="dot-btn' + (self >= n ? " is-on" : "") + '" data-self="' + sk.id + '" data-value="' + n + '" title="' + (self === n ? "Click again to clear" : "Confidence " + n + " of 5") + '" aria-label="Confidence ' + n + ' out of 5' + (self === n ? ", selected; click to clear" : "") + '" aria-pressed="' + (self === n) + '"></button>').join("") +
              '</div><span class="mono dim">' + (self || "—") + "/5</span></div>" +
              '<p class="skill-level">' + esc(levelText) + "</p>" +
              '<p class="skill-evidence"><span class="mono">' + auto.mods.length + "</span> modules · <span class=\"mono\">" + auto.done + "/" + auto.total + "</span> tagged tasks complete</p>" +
            "</article>"
          );
        }).join("") +
      "</div>" +
      '<section class="card assess-card">' +
        '<div class="card-head"><div><p class="micro">Calibration</p><h2>How to rate yourself</h2></div></div>' +
        '<div class="assess-grid">' +
          "<div><b>1 · Aware</b><p>You can follow along and copy working examples.</p></div>" +
          "<div><b>2 · Working</b><p>You can build the thing with docs open and occasional help.</p></div>" +
          "<div><b>3 · Fluent</b><p>You design it, debug it, and explain the tradeoffs unprompted.</p></div>" +
          "<div><b>4 · Strong</b><p>You set standards, catch subtle failures, and others ask you.</p></div>" +
          "<div><b>5 · Reference</b><p>You extend the field's practice, not just apply it.</p></div>" +
        "</div>" +
        '<p class="assess-note">A rating without evidence is a wish. Every level should map to a shipped artifact you can link to.</p>' +
      "</section>"
    );
  }

  function renderNotes() {
    const state = S.getState();
    const logs = state.logs;
    const noted = modules.filter((m) => state.notes[m.id]);
    return (
      '<div class="page-head">' +
        '<p class="eyebrow"><span class="live-dot"></span>Write to think</p>' +
        "<h1>Notes</h1>" +
        '<p class="page-sub">A learning log beats a highlight reel. Three honest lines a day compounds into a portfolio narrative.</p>' +
      "</div>" +
      '<div class="notes-grid">' +
        '<div class="stack">' +
          '<form id="logForm" class="card log-form">' +
            '<div class="card-head"><div><p class="micro">New entry</p><h2>What happened today?</h2></div><span class="mono dim">' + logs.length + " entries</span></div>" +
            '<textarea id="logText" name="text" rows="7" placeholder="Built / broke / learned / next. Be specific: file, error, decision."></textarea>' +
            '<div class="template-row"><span class="micro">Stuck? Start from a prompt</span>' +
              '<button type="button" class="chip chip-btn" data-template="review">Weekly review</button>' +
              '<button type="button" class="chip chip-btn" data-template="debug">Debug log</button>' +
              '<button type="button" class="chip chip-btn" data-template="decision">Decision record</button>' +
            "</div>" +
            '<div class="log-actions"><span class="dim">Stored locally in this browser.</span><button class="btn btn-primary" type="submit">Save entry</button></div>' +
          "</form>" +
          (noted.length ? '<div class="card"><div class="card-head"><div><p class="micro">From the roadmap</p><h2>Module notes</h2></div></div><div class="module-note-list">' +
            noted.map((m) => '<a class="module-note" href="#/roadmap" data-open-module="' + m.id + '"><span class="mono">W' + pad2(m.week) + '</span><span class="module-note-title">' + esc(m.title) + '</span><span class="module-note-text">' + esc(state.notes[m.id].text.slice(0, 120)) + (state.notes[m.id].text.length > 120 ? "…" : "") + "</span></a>").join("") +
          "</div></div>" : "") +
        "</div>" +
        '<div class="stack">' +
          '<div class="card"><div class="card-head"><div><p class="micro">History</p><h2>Learning log</h2></div></div>' +
            (logs.length ? '<div class="log-list">' + logs.map((log) =>
              '<article class="log-entry"><div class="log-entry-head"><time>' + esc(fmtDate(log.at)) + '</time><button type="button" class="icon-btn icon-btn-sm" data-log-del="' + esc(log.id) + '" aria-label="Delete entry" title="Delete">×</button></div><p class="log-text">' + esc(log.text) + "</p></article>"
            ).join("") + "</div>" :
              '<div class="empty-inline"><span class="empty-mark">✎</span><p>No entries yet. The first one is allowed to be bad.</p></div>') +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function resourceCategories() {
    const set = new Set(C.resources.map((r) => r.cat));
    return ["all"].concat(Array.from(set));
  }

  function renderResourceRow(r) {
    return (
      '<a class="resource" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
        '<span class="res-main"><b>' + esc(r.title) + (r.free === false ? '<span class="res-badge">Paid</span>' : "") + "</b><span>" + esc(r.note) + "</span></span>" +
        '<span class="res-arrow" aria-hidden="true">↗</span>' +
      "</a>"
    );
  }

  function renderResources() {
    const q = ui.resQuery.toLowerCase();
    const freeCount = C.resources.filter((r) => r.free !== false).length;
    const paidCount = C.resources.length - freeCount;
    const cats = resourceCategories().filter((cat) => cat !== "all");
    const groups = cats.map((cat) => ({
      cat,
      items: C.resources.filter((r) => {
        if (r.cat !== cat) return false;
        if (ui.resCat !== "all" && r.cat !== ui.resCat) return false;
        if (ui.resFree && r.free === false) return false;
        if (!q) return true;
        return (r.title + " " + r.note + " " + r.cat).toLowerCase().indexOf(q) !== -1;
      })
    })).filter((g) => g.items.length);

    return (
      '<div class="page-head">' +
        '<p class="eyebrow"><span class="live-dot"></span>Curated, not exhaustive</p>' +
        "<h1>Library</h1>" +
        '<p class="page-sub">The sources worth your attention, mapped to the plan. Read the docs, not the fifth blog post about the docs.</p>' +
        '<p class="res-free-note">' + freeCount + " free sources · " + paidCount + " paid books marked <span class=\"res-badge\">Paid</span>. Start with the free ones; the docs cover the same ground.</p>" +
      "</div>" +
      '<div class="toolbar toolbar-wrap">' +
        '<div class="pills" role="group" aria-label="Filter by category">' +
          resourceCategories().map((cat) => '<button type="button" class="pill' + (ui.resCat === cat ? " is-on" : "") + '" data-res-cat="' + esc(cat) + '">' + esc(cat === "all" ? "All" : cat) + "</button>").join("") +
        "</div>" +
        '<div class="toolbar-right">' +
          '<button type="button" class="pill res-free-toggle' + (ui.resFree ? " is-on" : "") + '" data-res-free aria-pressed="' + ui.resFree + '">Free only <span class="mono">' + freeCount + "</span></button>" +
          '<div class="search-field"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>' +
            '<input id="resSearch" type="search" placeholder="Search the library…" value="' + esc(ui.resQuery) + '" aria-label="Search resources"></div>' +
        "</div>" +
      "</div>" +
      (groups.length ? groups.map((g) =>
        '<section class="res-group">' +
          '<header class="res-group-head"><h2>' + esc(g.cat) + '</h2><span class="mono">' + g.items.length + " links</span></header>" +
          '<div class="resource-list">' + g.items.map(renderResourceRow).join("") + "</div>" +
        "</section>"
      ).join("") : '<div class="empty-state"><span class="empty-mark">∅</span><h3>Nothing in that corner</h3><p>Try another category or clear the search.</p><button class="btn" data-action="clear-res">Clear</button></div>') +
      '<section class="card course-card">' +
        '<div class="card-head"><div><p class="micro">The spine</p><h2>CS146S, rebuilt as a lab</h2></div><a class="link" href="https://themodernsoftware.dev" target="_blank" rel="noopener">Course site ↗</a></div>' +
        '<p class="course-copy">The course gives you the map: LLMs, agents, context, security, review, app building, operations. This plan adds the two things a syllabus cannot: language depth and repeated shipping. Weeks 18–28 follow its arc with every lecture converted into a build; weeks 37–42 then go one layer deeper into computer vision.</p>' +
        '<div class="course-grid">' +
          [["LLMs", "W18–19"], ["Agents + MCP", "W20–21"], ["Context", "W22"], ["Agent manager", "W23"], ["Terminal", "W24"], ["Security", "W25"], ["Review", "W26"], ["App building", "W27"], ["Ops", "W28"], ["Frontier", "W36"]]
            .map((x) => '<span class="course-cell"><b>' + x[0] + '</b><span class="mono">' + x[1] + "</span></span>").join("") +
        "</div>" +
      "</section>"
    );
  }

  /* ---------------- chrome ---------------- */

  function updateChrome(route) {
    const o = S.overall();
    const lvl = S.level();
    const streak = S.streak();
    const focus = S.suggestedModule();
    const focusPhase = phaseById.get(focus.phase);

    document.getElementById("crumbPhase").textContent = "W" + pad2(focus.week) + " · " + focusPhase.name;
    document.getElementById("crumbView").textContent = (VIEWS[route.name] || VIEWS.overview).title;

    document.getElementById("levelName").textContent = "Lv " + lvl.n + " · " + lvl.title;
    document.getElementById("levelXp").textContent = lvl.xp + " xp";
    document.getElementById("levelBar").style.width = pct(lvl.progress) + "%";
    document.getElementById("levelSub").textContent = o.done + " of " + o.total + " tasks complete";

    document.getElementById("streakText").textContent = streak;
    const streakChip = document.querySelector(".streak-chip");
    if (streakChip) streakChip.hidden = streak === 0;
    document.getElementById("navProjectCount").textContent = S.shippedCount() + "/" + C.projects.length;

    const badge = document.getElementById("navTodayBadge");
    badge.hidden = S.activeToday();

    document.querySelectorAll(".nav-item").forEach((a) => {
      const on = a.getAttribute("data-nav") === route.name;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    document.title = (VIEWS[route.name] || VIEWS.overview).title + " · AI SWE OS";
    const hint = document.getElementById("paletteHint");
    if (hint) hint.textContent = WEEKS + " weeks indexed";
  }

  /* ---------------- routing ---------------- */

  function parseRoute() {
    const raw = (location.hash || "").replace(/^#\/?/, "");
    const parts = raw.split("?");
    const name = VIEWS[parts[0]] ? parts[0] : "overview";
    return { name, params: new URLSearchParams(parts[1] || "") };
  }

  function render() {
    const route = parseRoute();
    const view = VIEWS[route.name];
    document.body.classList.toggle("focus-mode", route.name === "focus");
    const hash = location.hash || "#/overview";
    const hashChanged = hash !== lastHash;
    lastHash = hash;

    if (hashChanged && route.name === "roadmap") {
      const requestedPhase = route.params.get("phase");
      ui.phase = requestedPhase && phaseById.has(requestedPhase) ? requestedPhase : "all";
    }

    const moduleParam = route.params.get("m");
    if (moduleParam && moduleById.has(moduleParam)) {
      ui.expanded.add(moduleParam);
      if (lastView !== "roadmap") pendingScroll = "mod-" + moduleParam;
    }

    root.innerHTML = view.render(route);
    updateChrome(route);
    document.body.classList.remove("sidebar-open");
    const menuToggle = document.querySelector(".menu-btn");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");

    if (pendingScroll) {
      const target = document.getElementById(pendingScroll);
      pendingScroll = null;
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          target.classList.add("flash");
          setTimeout(() => target.classList.remove("flash"), 1600);
        });
      }
    } else if (lastView !== route.name) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    if (ui.focusId) {
      const el = document.getElementById(ui.focusId);
      if (el) {
        el.focus();
        try { el.setSelectionRange(ui.focusPos, ui.focusPos); } catch (e) { /* not a text input */ }
      }
      ui.focusId = null;
    }

    lastView = route.name;
    paintTimer();
    updateStorageUI();
  }

  function navigate(path) {
    if (location.hash === "#/" + path) {
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    location.hash = "#/" + path;
  }

  function openModule(id) {
    ui.phase = "all";
    ui.status = "all";
    ui.query = "";
    ui.expanded.add(id);
    if (parseRoute().name === "roadmap") {
      pendingScroll = "mod-" + id;
      render();
    } else {
      pendingScroll = "mod-" + id;
      location.hash = "#/roadmap?m=" + id;
    }
  }

  window.addEventListener("hashchange", render);

  /* ---------------- timer ---------------- */

  function mmss(total) {
    const m = Math.floor(total / 60);
    const s = total % 60;
    return pad2(m) + ":" + pad2(s);
  }

  function focusTimerActive() {
    return ui.timer.running ||
      (ui.timer.context === "focus" && ui.timer.left > 0 && ui.timer.left < ui.timer.total);
  }

  function paintTimer() {
    const face = document.getElementById("timerFace");
    if (face) face.textContent = mmss(ui.timer.left);
    const clock = document.getElementById("focusClock");
    if (clock) clock.textContent = mmss(ui.timer.left);
    const pill = document.getElementById("timerPill");
    const pillText = document.getElementById("timerPillText");
    const active = ui.timer.running || ui.timer.left !== ui.timer.total;
    if (pill) pill.hidden = !active;
    if (pillText) pillText.textContent = mmss(ui.timer.left);
    const toggle = document.querySelector('[data-action="timer-toggle"]');
    if (toggle) toggle.textContent = ui.timer.running ? "Pause" : (ui.timer.left === 0 ? "Start another" : "Start timer");
    const focusToggleBtn = document.querySelector('[data-action="focus-toggle"]');
    if (focusToggleBtn) {
      focusToggleBtn.textContent = ui.timer.running
        ? "Pause"
        : (ui.timer.left > 0 && ui.timer.left < ui.timer.total ? "Resume" : "Start focus");
    }
    const focusStage = document.querySelector(".focus-stage");
    if (focusStage) focusStage.classList.toggle("is-running", focusTimerActive());
    const focusVisible = ui.timer.context === "focus" && focusTimerActive();
    if (focusVisible) {
      document.title = mmss(ui.timer.left) + " · Focus — AI SWE OS";
    } else {
      const route = parseRoute();
      document.title = ((VIEWS[route.name] || VIEWS.overview).title) + " · AI SWE OS";
    }
  }

  function tick() {
    if (!ui.timer.running || !ui.timer.endsAt) return;
    ui.timer.left = Math.max(0, Math.ceil((ui.timer.endsAt - Date.now()) / 1000));
    if (ui.timer.left <= 0) {
      ui.timer.left = 0;
      finishTimer();
      return;
    }
    paintTimer();
  }

  function startTimer(context) {
    ui.timer.context = context || "general";
    if (ui.timer.left <= 0) ui.timer.left = ui.timer.total;
    ui.timer.running = true;
    ui.timer.endsAt = Date.now() + ui.timer.left * 1000;
    if (ui.timer.handle) clearInterval(ui.timer.handle);
    ui.timer.handle = setInterval(tick, 250);
    paintTimer();
  }

  function pauseTimer() {
    if (ui.timer.running && ui.timer.endsAt) {
      ui.timer.left = Math.max(0, Math.ceil((ui.timer.endsAt - Date.now()) / 1000));
    }
    ui.timer.running = false;
    ui.timer.endsAt = null;
    if (ui.timer.handle) clearInterval(ui.timer.handle);
    ui.timer.handle = null;
    paintTimer();
  }

  function resetTimer(context) {
    pauseTimer();
    if (context) ui.timer.context = context;
    ui.timer.left = ui.timer.total;
    paintTimer();
  }

  function setTimerMinutes(minutes, context) {
    pauseTimer();
    ui.timer.context = context;
    ui.timer.total = minutes * 60;
    ui.timer.left = ui.timer.total;
    paintTimer();
    render();
  }

  function finishTimer() {
    const minutes = Math.round(ui.timer.total / 60);
    if (ui.timer.context === "focus") {
      S.addFocusSession(minutes, ui.focus.taskKey || "", ui.focus.intention);
      ui.focus.intention = "";
      pauseTimer();
      ui.timer.context = "general";
      toast("Focus block logged · " + minutes + " minutes", "success");
      if (parseRoute().name === "focus") render();
      return;
    }
    S.addSession(minutes);
    pauseTimer();
    toast("Session logged · " + minutes + " minutes", "success");
    if (parseRoute().name === "today") render();
  }

  function focusToggle() {
    if (ui.timer.running && ui.timer.context === "focus") {
      pauseTimer();
      return;
    }
    if (ui.timer.running) pauseTimer();
    if (ui.timer.context !== "focus") ui.timer.context = "focus";
    startTimer("focus");
  }

  function focusReset() {
    resetTimer("focus");
    render();
  }

  function focusDuration(minutes) {
    setTimerMinutes(minutes, "focus");
  }

  function focusDone() {
    if (!ui.focus.taskKey) return;
    S.setTask(ui.focus.taskKey, true);
    toast("Task marked done", "success");
    render();
  }

  function focusFullscreen() {
    if (!document.fullscreenElement) {
      const request = document.documentElement.requestFullscreen;
      if (request) request.call(document.documentElement).catch(() => toast("Fullscreen is blocked in this window."));
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  /* ---------------- palette ---------------- */

  function shortCat(cat) {
    const map = {
      "Start here": "Start",
      "Systems & data": "Systems",
      "AI engineering": "AI",
      "Computer vision": "Vision",
      "Craft & career": "Craft",
      "Git": "Git",
      "Operations": "Ops"
    };
    return map[cat] || cat;
  }

  function buildPalette(query) {
    const q = query.trim().toLowerCase();
    const items = [];

    Object.keys(VIEWS).forEach((id) => {
      items.push({ kind: "View", label: VIEWS[id].title, hint: "Navigate", run: () => navigate(id) });
    });

    modules.forEach((m) => {
      const phase = phaseById.get(m.phase);
      items.push({
        kind: "W" + pad2(m.week),
        label: m.title,
        hint: phase.name,
        run: () => openModule(m.id)
      });
    });

    C.projects.forEach((p) => {
      items.push({
        kind: "Project",
        label: p.name,
        hint: p.tag,
        run: () => {
          pendingScroll = "project-" + p.id;
          navigate("projects");
        }
      });
    });

    C.resources.forEach((r) => {
      items.push({
        kind: shortCat(r.cat),
        label: r.title,
        hint: "Open link",
        run: () => window.open(r.url, "_blank", "noopener")
      });
    });

    items.push({ kind: "Action", label: "Toggle light / dark theme", hint: "Appearance", run: toggleTheme });
    items.push({ kind: "Action", label: "Open settings", hint: "Start date, data, reset", run: openSettings });
    items.push({ kind: "Action", label: "Export progress as JSON", hint: "Backup", run: exportData });
    items.push({ kind: "Action", label: "Read the written plan", hint: "PLAN.md", run: () => window.open("PLAN.md", "_blank", "noopener") });

    const filtered = q
      ? items.filter((i) => (i.label + " " + i.kind + " " + i.hint).toLowerCase().indexOf(q) !== -1)
      : items;

    return filtered.slice(0, 40);
  }

  function renderPaletteResults() {
    const items = buildPalette(paletteInput.value);
    ui.paletteItems = items;
    if (ui.paletteIndex >= items.length) ui.paletteIndex = Math.max(0, items.length - 1);
    if (!items.length) {
      paletteResults.innerHTML = '<div class="pal-empty">No matches. Try a week, a project name, or “theme”.</div>';
      return;
    }
    paletteResults.innerHTML = items.map((item, i) =>
      '<button type="button" class="pal-item' + (i === ui.paletteIndex ? " is-active" : "") + '" data-palette-index="' + i + '">' +
        '<span class="pal-kind">' + esc(item.kind) + "</span>" +
        '<span class="pal-label">' + esc(item.label) + "</span>" +
        '<span class="pal-hint">' + esc(item.hint) + "</span>" +
      "</button>"
    ).join("");
    const active = paletteResults.querySelector(".is-active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    palette.hidden = false;
    document.body.classList.add("palette-open");
    paletteInput.value = "";
    ui.paletteIndex = 0;
    renderPaletteResults();
    setTimeout(() => paletteInput.focus(), 30);
  }

  function closePalette() {
    palette.hidden = true;
    document.body.classList.remove("palette-open");
    paletteInput.blur();
  }

  function runPalette(index) {
    const item = ui.paletteItems[index];
    if (!item) return;
    closePalette();
    item.run();
  }

  /* ---------------- modal / settings ---------------- */

  function closeModal() {
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    ui.resetArmed = false;
    const back = ui.returnFocus;
    ui.returnFocus = null;
    if (back && document.body.contains(back)) {
      try { back.focus(); } catch (err) { /* the opener is gone */ }
    }
  }

  function mountModal(html) {
    ui.returnFocus = document.activeElement;
    modalRoot.innerHTML = html;
    document.body.classList.add("modal-open");
    const close = modalRoot.querySelector('.modal-head [data-action="modal-close"]');
    if (close) close.focus();
  }

  const DB_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5"/><path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>';

  function relativeSaved(date) {
    const seconds = Math.max(0, (Date.now() - date.getTime()) / 1000);
    if (seconds < 10) return "just now";
    if (seconds < 60) return Math.floor(seconds) + "s ago";
    if (seconds < 3600) return Math.floor(seconds / 60) + "m ago";
    return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }

  function storageBlockHTML(status) {
    const sqlite = status.mode === "sqlite";
    const path = status.db ? status.db.replace(/^\/home\/[^/]+/, "~") : "";
    const stateText = sqlite
      ? (status.error
        ? "Offline — changes are mirrored in this browser until it returns"
        : status.saving
          ? "Writing…"
          : status.lastSavedAt
            ? "Saved " + relativeSaved(status.lastSavedAt)
            : "Connected, no writes yet")
      : "Browser only — start the desktop app or server for SQLite";

    return (
      '<div class="storage-card' + (sqlite ? "" : " is-local") + '">' +
        '<span class="storage-ico" aria-hidden="true">' + DB_ICON + "</span>" +
        '<div class="storage-main">' +
          "<b>" + (sqlite ? "SQLite database" : "Browser storage") + "</b>" +
          '<span class="storage-path" title="' + esc(status.db || "localStorage") + '">' +
            esc(sqlite ? path : "localStorage · this browser") +
          "</span>" +
          '<span class="storage-state">' + esc(stateText) + "</span>" +
        "</div>" +
        '<div class="storage-actions">' +
          (sqlite ? '<a class="btn btn-small" href="/api/backup" download>Download .db</a>' : '<a class="btn btn-small" href="APP.md" target="_blank" rel="noopener">App setup</a>') +
        "</div>" +
      "</div>"
    );
  }

  function updateStorageUI(status) {
    const st = status || S.status();
    const footer = document.getElementById("storageStatus");
    if (footer) {
      footer.dataset.mode = st.mode;
      if (st.mode === "sqlite") {
        footer.textContent = st.error
          ? "SQLite offline · browser backup"
          : st.saving
            ? "Saving to SQLite…"
            : "SQLite · " + (st.lastSavedAt ? relativeSaved(st.lastSavedAt) : "connected");
        footer.title = st.db ? "Database: " + st.db : "SQLite";
      } else {
        footer.textContent = "Browser storage · export backup";
        footer.title = "Start the desktop app to use SQLite";
      }
    }
    const wrap = document.getElementById("storageWrap");
    if (wrap) wrap.innerHTML = storageBlockHTML(st);
  }

  function openSettings() {
    const st = S.getState();
    const ok = S.storageOK();
    const status = S.status();
    const html =
      '<div class="modal-backdrop" data-action="modal-close"></div>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">' +
        '<header class="modal-head"><div><p class="micro">Preferences</p><h2 id="settingsTitle">Settings</h2></div>' +
          '<button type="button" class="icon-btn" data-action="modal-close" aria-label="Close">×</button></header>' +
        '<div class="modal-body">' +
          '<div class="setting-grid">' +
            '<label class="field"><span class="micro">Plan start date</span><input type="date" data-setting="start" value="' + esc(st.startedAt) + '"><span class="field-hint">Used for week and day numbers.</span></label>' +
            '<label class="field"><span class="micro">Hours per week</span><input type="number" min="1" max="80" step="1" data-setting="hours" value="' + st.hoursPerWeek + '"><span class="field-hint">Your realistic budget, not your ambition.</span></label>' +
            '<label class="field"><span class="micro">Focus target · min / day</span><input type="number" min="15" max="600" step="5" data-setting="focus" value="' + (st.focusTarget || 100) + '"><span class="field-hint">The bar the Focus page measures against.</span></label>' +
          "</div>" +
          '<div class="data-block"><div class="card-head"><div><p class="micro">Persistence</p><h3>Your data</h3></div><span class="chip chip-quiet">' + esc(status.storage) + "</span></div>" +
            '<div id="storageWrap">' + storageBlockHTML(status) + "</div>" +
            '<div class="data-actions">' +
              '<button type="button" class="btn btn-primary" data-action="export">Download JSON</button>' +
              '<button type="button" class="btn" data-action="copy">Copy JSON</button>' +
              '<label class="btn btn-ghost file-btn">Import file<input type="file" accept="application/json,.json" id="importFile"></label>' +
            "</div>" +
            '<p class="field-hint" style="margin-top:10px">SQLite is the source of truth when the app runs from the local server. The JSON export stays portable; the .db download is a full database snapshot.</p>' +
            (ok ? "" : '<p class="warn">This browser is blocking localStorage. Start the desktop app so SQLite can persist your work.</p>') +
          "</div>" +
          '<details class="import-details"><summary>Paste a backup instead</summary><textarea id="importText" rows="5" placeholder="Paste exported JSON here…"></textarea><button type="button" class="btn btn-small" data-action="import-text">Import pasted JSON</button></details>' +
          '<div class="danger-block"><div><b>Reset everything</b><p>Tasks, notes, habits, focus sessions and project status. Your downloaded backups are not affected.</p></div>' +
            '<button type="button" class="btn btn-danger" data-action="reset">' + (ui.resetArmed ? "Confirm reset" : "Reset progress") + "</button></div>" +
        "</div>" +
      "</div>";
    mountModal(html);
    const file = document.getElementById("importFile");
    if (file) {
      file.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            S.importJSON(String(reader.result));
            closeModal();
            render();
            toast("Progress imported", "success");
          } catch (err) {
            toast(err.message || "Import failed", "error");
          }
        };
        reader.readAsText(f);
      });
    }
  }

  function richText(value) {
    return esc(value).split(/(`[^`]+`)/g).map((part) => {
      if (part.length > 2 && part.charAt(0) === "`" && part.charAt(part.length - 1) === "`") {
        return "<code>" + part.slice(1, -1) + "</code>";
      }
      return part.replace(/(https?:\/\/[^\s<]+[^\s<.,;:)\]])/g, (url) =>
        '<a class="step-link" href="' + url + '" target="_blank" rel="noopener">' + url + "</a>"
      );
    }).join("");
  }

  function normalizeStep(step) {
    if (step == null) return null;
    if (typeof step === "string") return { do: step.trim(), detail: "", check: "", read: [], min: 0 };
    const out = {
      do: String(step.do || step.t || step.title || "").trim(),
      detail: String(step.detail || step.why || "").trim(),
      check: String(step.check || step.verify || "").trim(),
      read: Array.isArray(step.read) ? step.read.filter((r) => r && r.u && r.t) : [],
      min: Number(step.min) || 0
    };
    return out.do ? out : null;
  }

  function taskSteps(key) {
    const all = window.TASK_STEPS || {};
    const entry = all[key];
    if (!entry) return null;
    const steps = (Array.isArray(entry.steps) ? entry.steps : []).map(normalizeStep).filter(Boolean);
    if (!steps.length) return null;
    return {
      steps,
      evidence: entry.evidence ? String(entry.evidence).trim() : "",
      pitfalls: Array.isArray(entry.pitfalls) ? entry.pitfalls.filter((p) => String(p || "").trim()) : [],
      terms: Array.isArray(entry.terms) ? entry.terms.filter((x) => x && x.t && x.d) : []
    };
  }

  function openTaskSheet(key) {
    const entry = D.taskIndex.get(key);
    if (!entry) {
      toast("That task is not in this roadmap.", "error");
      return;
    }
    const m = entry.m;
    const t = entry.t;
    const done = !!S.getState().tasks[key];
    const phase = phaseById.get(m.phase);
    const meta = typeMeta(t.type);
    const resources = m.resources || [];
    const guide = taskSteps(key);
    const currentWeek = Math.min(S.weekOfPlan(), WEEKS);
    const ahead = m.week > currentWeek;

    const hasStepReads = guide ? guide.steps.some((s) => s.read.length) : false;
    const stepsHtml = guide
      ? '<ol class="sheet-steps">' + guide.steps.map((s) => {
          const reads = s.read.map((r) =>
            '<a class="step-read" href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.t) + ' <span aria-hidden="true">↗</span></a>'
          ).join("");
          return (
            "<li>" +
              '<span class="step-do">' + richText(s.do) + (s.min ? ' <span class="step-min">~' + s.min + " min</span>" : "") + "</span>" +
              (s.detail ? '<span class="step-why">' + richText(s.detail) + "</span>" : "") +
              (s.check ? '<span class="step-check"><span class="step-k">Check</span>' + richText(s.check) + "</span>" : "") +
              (reads ? '<span class="step-reads"><span class="step-k">Read</span>' + reads + "</span>" : "") +
            "</li>"
          );
        }).join("") + "</ol>"
      : '<p class="sheet-lead">' + richText(t.detail || "Open the module reading below, then produce the deliverable for this week.") + "</p>";

    const evidence = guide && guide.evidence
      ? '<p class="sheet-evidence"><span class="micro">Done means</span>' + richText(guide.evidence) + "</p>"
      : "";

    const pitfalls = guide && guide.pitfalls.length
      ? '<details class="sheet-aside sheet-pitfalls"><summary>Common failures and fixes</summary><ul>' +
          guide.pitfalls.map((p) => "<li>" + richText(p) + "</li>").join("") +
        "</ul></details>"
      : "";

    const terms = guide && guide.terms.length
      ? '<details class="sheet-aside sheet-terms"><summary>Key terms in this task</summary><dl>' +
          guide.terms.map((x) => "<dt>" + esc(x.t) + "</dt><dd>" + richText(x.d) + "</dd>").join("") +
        "</dl></details>"
      : "";

    const shelfLinks = resourceLinks(resources, true);
    const shelf = resources.length
      ? (hasStepReads
        ? '<details class="sheet-aside sheet-shelf"><summary>Module reading shelf</summary><div class="sheet-res">' + shelfLinks + "</div></details>"
        : '<section class="sheet-block"><p class="micro">Read &amp; watch</p><div class="sheet-res">' + shelfLinks + "</div></section>")
      : "";

    const html =
      '<div class="modal-backdrop" data-action="modal-close"></div>' +
      '<div class="modal task-sheet" role="dialog" aria-modal="true" aria-labelledby="taskSheetTitle">' +
        '<header class="modal-head">' +
          '<div class="sheet-head">' +
            '<p class="micro">W' + pad2(m.week) + " · " + esc(phase.name) + " · " + esc(m.title) + "</p>" +
            '<h2 id="taskSheetTitle">' + esc(t.title) + "</h2>" +
            '<p class="sheet-meta mono">' + esc(meta.label) + " · " + fmtMinutes(t.est) + " · " + (done ? "✓ done" : "to do") + "</p>" +
            (ahead
              ? '<p class="sheet-ahead">You are on week ' + pad2(currentWeek) + ". This is week " + pad2(m.week) + " — fine to skim now, but finish the current week first.</p>"
              : "") +
          "</div>" +
          '<div class="sheet-head-actions">' +
            '<button type="button" class="info-btn" data-action="sheet-context" aria-expanded="false" aria-controls="sheetContext" title="Why this module exists, its outcomes, deliverable and gate" aria-label="Module context">i</button>' +
            '<button type="button" class="icon-btn" data-action="modal-close" aria-label="Close">×</button>' +
          "</div>" +
        "</header>" +
        '<div class="modal-body">' +
          '<section class="sheet-block">' +
            '<p class="micro">Do this, in order</p>' +
            stepsHtml +
            evidence +
            pitfalls +
            terms +
          "</section>" +
          shelf +
          '<section class="sheet-context" id="sheetContext" hidden>' +
            '<p class="sheet-copy"><span class="micro">Why this module exists</span>' + esc(m.why) + "</p>" +
            '<div class="sheet-context-row"><span class="micro">By the end you can</span>' +
              '<div class="outcomes">' + m.outcomes.map((x) => '<span class="chip">' + esc(x) + "</span>").join("") + "</div>" +
            "</div>" +
            '<div class="calls">' +
              '<div class="callout"><span class="callout-k">Deliverable</span><p>' + esc(m.deliverable) + "</p></div>" +
              '<div class="callout callout-gate"><span class="callout-k">Gate · do not pass on vibes</span><p>' + esc(m.gate) + "</p></div>" +
            "</div>" +
          "</section>" +
        "</div>" +
        '<footer class="modal-foot">' +
          '<button type="button" class="btn btn-primary" data-action="task-focus" data-task-key="' + esc(key) + '">Start focus · ' + esc(fmtMinutes(t.est)) + "</button>" +
          '<button type="button" class="btn btn-ghost" data-action="task-sheet-toggle" data-task-key="' + esc(key) + '">' + (done ? "Mark not done" : "Mark done") + "</button>" +
          '<button type="button" class="btn btn-ghost" data-action="task-sheet-module" data-task-key="' + esc(key) + '">Full module</button>' +
        "</footer>" +
      "</div>";
    mountModal(html);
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

  async function copyData() {
    try {
      await navigator.clipboard.writeText(S.exportJSON());
      toast("Progress copied to clipboard", "success");
    } catch (err) {
      toast("Clipboard blocked — download the JSON instead", "error");
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    S.setTheme(next);
  }

  /* ---------------- actions ---------------- */

  function handleAction(action, el) {
    switch (action) {
      case "sheet-context": {
        const panel = document.getElementById("sheetContext");
        if (!panel) break;
        const open = panel.hidden;
        panel.hidden = !open;
        el.setAttribute("aria-expanded", open ? "true" : "false");
        if (open) panel.scrollIntoView({ block: "nearest" });
        break;
      }
      case "task-sheet-toggle": {
        const key = el.getAttribute("data-task-key");
        const wasDone = !!S.getState().tasks[key];
        S.setTask(key, !wasDone);
        render();
        openTaskSheet(key);
        toast(!wasDone ? "Task marked done" : "Task reopened", !wasDone ? "success" : undefined);
        break;
      }
      case "task-focus": {
        const key = el.getAttribute("data-task-key");
        closeModal();
        ui.focus.taskKey = key;
        navigate("focus");
        break;
      }
      case "task-sheet-module": {
        const entry = D.taskIndex.get(el.getAttribute("data-task-key"));
        closeModal();
        if (entry) openModule(entry.m.id);
        break;
      }
      case "palette": openPalette(); break;
      case "palette-close": closePalette(); break;
      case "theme": toggleTheme(); break;
      case "settings": openSettings(); break;
      case "modal-close": closeModal(); break;
      case "export": exportData(); break;
      case "copy": copyData(); break;
      case "import-text": {
        const box = document.getElementById("importText");
        try {
          S.importJSON(box.value);
          closeModal();
          render();
          toast("Progress imported", "success");
        } catch (err) {
          toast(err.message || "Import failed", "error");
        }
        break;
      }
      case "reset":
        if (!ui.resetArmed) {
          ui.resetArmed = true;
          el.textContent = "Confirm reset";
          el.classList.add("is-armed");
          setTimeout(() => { ui.resetArmed = false; if (document.body.contains(el)) { el.textContent = "Reset progress"; el.classList.remove("is-armed"); } }, 5000);
        } else {
          S.reset();
          closeModal();
          render();
          toast("Progress reset. Day one.", "success");
        }
        break;
      case "menu":
        document.body.classList.toggle("sidebar-open");
        if (el.classList.contains("menu-btn")) {
          el.setAttribute("aria-expanded", document.body.classList.contains("sidebar-open") ? "true" : "false");
        }
        break;
      case "close-menu":
        document.body.classList.remove("sidebar-open");
        {
          const btn = document.querySelector(".menu-btn");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
        break;
      case "expand-all": {
        const allOpen = modules.every((m) => ui.expanded.has(m.id));
        if (allOpen) ui.expanded.clear();
        else modules.forEach((m) => ui.expanded.add(m.id));
        el.textContent = allOpen ? "Expand all" : "Collapse all";
        render();
        break;
      }
      case "clear-filters":
        ui.phase = "all"; ui.status = "all"; ui.query = "";
        render();
        break;
      case "clear-res":
        ui.resCat = "all"; ui.resQuery = ""; ui.resFree = false;
        render();
        break;
      case "timer-toggle":
        if (ui.timer.running) pauseTimer(); else startTimer(ui.timer.context === "focus" ? "focus" : "general");
        break;
      case "focus-toggle": focusToggle(); break;
      case "focus-reset": focusReset(); break;
      case "focus-duration": focusDuration(Number(el.getAttribute("data-min")) || 25); break;
      case "focus-done": focusDone(); break;
      case "focus-fullscreen": focusFullscreen(); break;
      case "timer-reset": resetTimer(); break;
      case "timer-set": {
        const mins = Number(el.getAttribute("data-min")) || 25;
        setTimerMinutes(mins, ui.timer.context);
        break;
      }
      case "timer-jump": navigate("today"); break;
      default: break;
    }
  }

  /* ---------------- events ---------------- */

  document.addEventListener("click", (e) => {
    const skip = e.target.closest(".skip-link");
    if (skip) {
      e.preventDefault();
      root.focus();
      root.scrollIntoView({ block: "start" });
      return;
    }

    const nav = e.target.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      navigate(nav.getAttribute("data-nav"));
      return;
    }

    const openMod = e.target.closest("[data-open-module]");
    if (openMod) {
      e.preventDefault();
      if (modalRoot.innerHTML) closeModal();
      openModule(openMod.getAttribute("data-open-module"));
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      e.preventDefault();
      handleAction(actionEl.getAttribute("data-action"), actionEl);
      return;
    }

    const taskSheet = e.target.closest("[data-task-sheet]");
    if (taskSheet) {
      e.preventDefault();
      openTaskSheet(taskSheet.getAttribute("data-task-sheet"));
      return;
    }

    const toggle = e.target.closest("[data-module-toggle]");
    if (toggle) {
      const id = toggle.getAttribute("data-module-toggle");
      if (ui.expanded.has(id)) ui.expanded.delete(id);
      else ui.expanded.add(id);
      toggle.setAttribute("aria-expanded", ui.expanded.has(id) ? "true" : "false");
      const body = document.getElementById("body-" + id);
      const card = document.getElementById("mod-" + id);
      if (body) body.hidden = !ui.expanded.has(id);
      if (card) card.classList.toggle("is-open", ui.expanded.has(id));
      return;
    }

    const phaseFilter = e.target.closest("[data-phase-filter]");
    if (phaseFilter) {
      ui.phase = phaseFilter.getAttribute("data-phase-filter");
      if (parseRoute().name === "roadmap") {
        try {
          history.replaceState(null, "", "#/roadmap");
        } catch (err) { /* file:// in some browsers */ }
        lastHash = location.hash;
      }
      render();
      return;
    }

    const statusFilter = e.target.closest("[data-status-filter]");
    if (statusFilter) {
      ui.status = statusFilter.getAttribute("data-status-filter");
      render();
      return;
    }

    const resCat = e.target.closest("[data-res-cat]");
    if (resCat) {
      ui.resCat = resCat.getAttribute("data-res-cat");
      render();
      return;
    }

    const resFree = e.target.closest("[data-res-free]");
    if (resFree) {
      ui.resFree = !ui.resFree;
      render();
      return;
    }

    const projectStatus = e.target.closest("[data-project-status]");
    if (projectStatus) {
      S.setProjectStatus(projectStatus.getAttribute("data-project-status"), projectStatus.getAttribute("data-status"));
      render();
      toast("Project status updated");
      return;
    }

    const selfBtn = e.target.closest("[data-self]");
    if (selfBtn) {
      const skillId = selfBtn.getAttribute("data-self");
      const value = Number(selfBtn.getAttribute("data-value"));
      const current = S.getState().self[skillId] || 0;
      S.setSelf(skillId, current === value ? 0 : value);
      render();
      return;
    }

    const habit = e.target.closest("[data-habit]");
    if (habit) {
      S.toggleHabit(habit.getAttribute("data-habit"));
      render();
      return;
    }

    const parked = e.target.closest("[data-park-resolve]");
    if (parked) {
      S.resolveParked(parked.getAttribute("data-park-resolve"));
      render();
      return;
    }

    const del = e.target.closest("[data-log-del]");
    if (del) {
      S.deleteLog(del.getAttribute("data-log-del"));
      render();
      toast("Entry deleted");
      return;
    }

    const template = e.target.closest("[data-template]");
    if (template) {
      const box = document.getElementById("logText");
      if (box) {
        const kind = template.getAttribute("data-template");
        box.value = TEMPLATES[kind] || "";
        box.focus();
        box.setSelectionRange(box.value.length, box.value.length);
      }
      return;
    }

    const palItem = e.target.closest("[data-palette-index]");
    if (palItem) {
      runPalette(Number(palItem.getAttribute("data-palette-index")));
      return;
    }

    if (e.target === palette) closePalette();
  });

  const TEMPLATES = {
    review:
      "## Built\n- \n\n## Broke\n- \n\n## Learned\n- \n\n## Next week\n- \n\n## Evidence\n- link: \n",
    debug:
      "## Symptom\n- \n\n## Reproduce\n- \n\n## Hypotheses\n1. \n\n## Root cause\n- \n\n## Fix + regression test\n- \n",
    decision:
      "## Decision\n- \n\n## Context\n- \n\n## Options considered\n1. \n\n## Why this one\n- \n\n## Revisit if\n- \n"
  };

  document.addEventListener("change", (e) => {
    const task = e.target.closest("[data-task]");
    if (task) {
      S.setTask(task.getAttribute("data-task"), task.checked);
      render();
      return;
    }

    const focusTask = e.target.closest("#focusTask");
    if (focusTask) {
      ui.focus.taskKey = focusTask.value;
      render();
      return;
    }

    const criterion = e.target.closest("[data-criterion]");
    if (criterion) {
      S.toggleCriterion(criterion.getAttribute("data-criterion"), Number(criterion.getAttribute("data-index")));
      render();
      return;
    }

    const setting = e.target.closest("[data-setting]");
    if (setting) {
      if (setting.getAttribute("data-setting") === "start") S.setStartDate(setting.value);
      if (setting.getAttribute("data-setting") === "hours") S.setHours(setting.value);
      if (setting.getAttribute("data-setting") === "focus") S.setFocusTarget(setting.value);
      render();
    }
  });

  document.addEventListener("input", (e) => {
    const search = e.target.closest("#roadmapSearch");
    if (search) {
      ui.query = search.value;
      ui.focusId = "roadmapSearch";
      ui.focusPos = search.selectionStart;
      render();
      return;
    }

    const resSearch = e.target.closest("#resSearch");
    if (resSearch) {
      ui.resQuery = resSearch.value;
      ui.focusId = "resSearch";
      ui.focusPos = resSearch.selectionStart;
      render();
      return;
    }

    const intention = e.target.closest("#focusIntention");
    if (intention) {
      ui.focus.intention = intention.value;
      return;
    }

    const note = e.target.closest("[data-note]");
    if (note) {
      const id = note.getAttribute("data-note");
      const value = note.value;
      window.clearTimeout(note._saveTimer);
      note._saveTimer = window.setTimeout(() => {
        S.setNote(id, value);
        const flag = document.querySelector('[data-save-flag="' + id + '"]');
        if (flag) {
          flag.textContent = "Saved";
          flag.classList.add("is-on");
          setTimeout(() => { flag.classList.remove("is-on"); }, 1400);
        }
      }, 450);
      return;
    }

    const repo = e.target.closest("[data-repo]");
    if (repo) {
      const id = repo.getAttribute("data-repo");
      const value = repo.value;
      window.clearTimeout(repo._saveTimer);
      repo._saveTimer = window.setTimeout(() => S.setProjectRepo(id, value), 450);
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "parkForm") {
      e.preventDefault();
      const input = e.target.querySelector("input");
      const entry = S.addParked(input.value);
      if (!entry) {
        toast("Nothing to park.");
        return;
      }
      input.value = "";
      render();
      toast("Parked. Back to the task.", "success");
      return;
    }
    if (e.target.id === "quickLog" || e.target.id === "logForm") {
      e.preventDefault();
      const box = e.target.querySelector("textarea");
      const entry = S.addLog(box.value);
      if (!entry) {
        toast("Write something first.");
        return;
      }
      box.value = "";
      render();
      toast("Entry saved", "success");
    }
  });

  document.addEventListener("keydown", (e) => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palette.hidden) openPalette();
      else closePalette();
      return;
    }

    if (e.key === "Escape") {
      if (!palette.hidden) closePalette();
      else if (modalRoot.innerHTML) closeModal();
      else if (document.fullscreenElement) { /* let the browser exit fullscreen */ }
      else if (parseRoute().name === "focus") navigate("today");
      return;
    }

    if (!palette.hidden) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        ui.paletteIndex = Math.min(ui.paletteItems.length - 1, ui.paletteIndex + 1);
        renderPaletteResults();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        ui.paletteIndex = Math.max(0, ui.paletteIndex - 1);
        renderPaletteResults();
      } else if (e.key === "Enter") {
        e.preventDefault();
        runPalette(ui.paletteIndex);
      }
      return;
    }

    if (!modalRoot.innerHTML && parseRoute().name === "focus") {
      const tag = (e.target.tagName || "").toLowerCase();
      const typing = ["input", "textarea", "select", "button"].includes(tag);
      if (e.code === "Space" && !typing && !mod) {
        e.preventDefault();
        focusToggle();
      } else if (e.key.toLowerCase() === "f" && !typing && !mod) {
        e.preventDefault();
        focusFullscreen();
      }
    }
  });

  paletteInput.addEventListener("input", () => {
    ui.paletteIndex = 0;
    renderPaletteResults();
  });

  paletteResults.addEventListener("mousemove", (e) => {
    const item = e.target.closest("[data-palette-index]");
    if (!item) return;
    const idx = Number(item.getAttribute("data-palette-index"));
    if (idx !== ui.paletteIndex) {
      ui.paletteIndex = idx;
      renderPaletteResults();
    }
  });

  /* ---------------- boot ---------------- */

  async function boot() {
    let status;
    try {
      status = await S.init();
    } catch (err) {
      status = S.status();
      toast("Could not open the workspace. Using this browser's copy.", "error");
    }

    applyTheme(S.getState().theme || "dark");

    const suggested = S.suggestedModule();
    ui.expanded.add(suggested.id);

    if (!location.hash) location.hash = "#/overview";
    render();

    S.subscribe(updateStorageUI);
    window.addEventListener("ai-swe-storage-error", () => {
      toast("SQLite is unreachable — changes are mirrored in this browser until it returns.", "error");
    });
    updateStorageUI(status);
    setInterval(() => updateStorageUI(), 30000);

    if (!S.storageOK()) {
      toast("Storage is blocked — progress will not persist in this window.", "error");
    } else if (status && status.migrated) {
      toast("Your browser progress was migrated into SQLite.", "success");
    }
  }

  boot();
})();
