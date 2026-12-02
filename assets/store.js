/* ------------------------------------------------------------------
   Store — persistence (SQLite via local API, localStorage fallback),
   derived metrics, and all state mutations.
------------------------------------------------------------------- */
(function () {
  "use strict";

  const C = window.CURRICULUM;
  const KEY = "aiswe-os-v1";
  const PENDING_KEY = "aiswe-os-v1-pending";
  const modules = C.modules.slice().sort((a, b) => a.week - b.week);
  const moduleById = new Map(modules.map((m) => [m.id, m]));
  const taskIndex = new Map();
  const phaseById = new Map(C.phases.map((p) => [p.id, p]));

  modules.forEach((m) => {
    m.tasks.forEach((t) => taskIndex.set(m.id + "." + t.id, { m, t }));
  });

  const TASK_TYPES = {
    setup: { label: "Setup", xp: 10 },
    read: { label: "Read", xp: 8 },
    study: { label: "Study", xp: 12 },
    drill: { label: "Drill", xp: 14 },
    build: { label: "Build", xp: 30 },
    ship: { label: "Ship", xp: 60 },
    review: { label: "Review", xp: 12 },
    write: { label: "Write", xp: 20 },
    cert: { label: "Cert", xp: 25 }
  };

  const LEVEL_STEP = 350;
  const LEVELS = [
    "Initiate", "Operator", "Builder", "Craftsman", "Engineer",
    "Senior Engineer", "Staff Engineer", "Principal", "Architect", "Fellow", "Luminary"
  ];

  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const todayKey = () => dayKey(new Date());
  const nowIso = () => new Date().toISOString();
  const uid = (prefix) => prefix + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  const plainObject = (value) => (value && typeof value === "object" && !Array.isArray(value) ? value : {});

  const FOCUS_MIN = 15;
  const FOCUS_MAX = 600;
  const FOCUS_DEFAULT = 100;

  function defaultState() {
    return {
      v: 1,
      startedAt: todayKey(),
      hoursPerWeek: C.meta.hoursPerWeek,
      theme: null,
      focusTarget: FOCUS_DEFAULT,
      tasks: {},
      notes: {},
      projects: {},
      habits: {},
      logs: [],
      self: {},
      sessions: {},
      focusSessions: [],
      parked: [],
      evidence: {},
      gates: {},
      certs: {}
    };
  }

  let storageOK = true;
  let state = defaultState();
  let mode = "local";
  let server = null;
  let saving = false;
  let lastSavedAt = null;
  let lastError = null;
  let migrated = false;
  let initPromise = null;
  let saveTimer = null;
  let errorNotified = false;
  const listeners = new Set();

  /* ---------------- persistence ---------------- */

  function readLocal() {
    let raw = null;
    try {
      raw = localStorage.getItem(KEY);
    } catch (err) {
      storageOK = false;
      return { state: null, pending: false };
    }
    if (!raw) return { state: null, pending: false };
    try {
      return {
        state: mergeState(JSON.parse(raw)),
        pending: localStorage.getItem(PENDING_KEY) === "1"
      };
    } catch (err) {
      return { state: null, pending: false };
    }
  }

  function saveLocal() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      storageOK = true;
    } catch (err) {
      storageOK = false;
    }
  }

  function markPending() {
    try { localStorage.setItem(PENDING_KEY, "1"); } catch (err) { /* ignore */ }
  }

  function clearPending() {
    try { localStorage.removeItem(PENDING_KEY); } catch (err) { /* ignore */ }
  }

  function hasPending() {
    try { return localStorage.getItem(PENDING_KEY) === "1"; } catch (err) { return false; }
  }

  function mergeState(parsed) {
    const base = defaultState();
    if (!parsed || typeof parsed !== "object") return base;
    const next = Object.assign(base, parsed);
    next.v = 1;
    next.tasks = plainObject(parsed.tasks);
    next.notes = plainObject(parsed.notes);
    next.projects = plainObject(parsed.projects);
    next.habits = plainObject(parsed.habits);
    next.sessions = plainObject(parsed.sessions);
    next.self = plainObject(parsed.self);
    next.evidence = plainObject(parsed.evidence);
    next.gates = plainObject(parsed.gates);
    next.certs = plainObject(parsed.certs);
    next.logs = Array.isArray(parsed.logs) ? parsed.logs.filter((l) => l && l.text).slice(0, 2000) : [];
    next.focusSessions = Array.isArray(parsed.focusSessions)
      ? parsed.focusSessions.filter((s) => s && s.minutes).slice(0, 2000)
      : [];
    next.parked = Array.isArray(parsed.parked)
      ? parsed.parked.filter((p) => p && p.text).slice(0, 500)
      : [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(next.startedAt || "")) next.startedAt = todayKey();
    if (typeof next.hoursPerWeek !== "number" || next.hoursPerWeek < 1) next.hoursPerWeek = C.meta.hoursPerWeek;
    if (typeof next.focusTarget !== "number" || next.focusTarget < FOCUS_MIN) next.focusTarget = FOCUS_DEFAULT;
    next.focusTarget = clamp(Math.round(next.focusTarget), FOCUS_MIN, FOCUS_MAX);
    return next;
  }

  async function fetchJSON(url, timeout, options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, Object.assign({ signal: controller.signal, cache: "no-store" }, options || {}));
      if (!response.ok) {
        let message = "HTTP " + response.status;
        try {
          const body = await response.json();
          if (body && body.error) message = body.error;
        } catch (err) { /* ignore */ }
        throw new Error(message);
      }
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function notify() {
    const status = getStatus();
    listeners.forEach((fn) => {
      try { fn(status); } catch (err) { /* ignore */ }
    });
  }

  function getStatus() {
    return {
      mode,
      storage: mode === "sqlite" ? "SQLite" : "Browser storage",
      db: server ? server.db : null,
      version: server ? server.version : null,
      lastSavedAt,
      error: lastError,
      saving,
      pending: hasPending(),
      migrated,
      available: storageOK
    };
  }

  async function pushNow() {
    if (mode !== "sqlite") return false;
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    saving = true;
    notify();
    try {
      const data = await fetchJSON("/api/state", 8000, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      });
      lastSavedAt = data.updatedAt ? new Date(data.updatedAt) : new Date();
      lastError = null;
      saving = false;
      errorNotified = false;
      clearPending();
      saveLocal();
      notify();
      return true;
    } catch (err) {
      saving = false;
      lastError = err && err.message ? err.message : String(err);
      markPending();
      notify();
      if (!errorNotified) {
        errorNotified = true;
        window.dispatchEvent(new CustomEvent("ai-swe-storage-error", { detail: { message: lastError } }));
        setTimeout(() => { errorNotified = false; }, 15000);
      }
      return false;
    }
  }

  function scheduleRemote() {
    if (mode !== "sqlite") return;
    markPending();
    saving = true;
    notify();
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      pushNow();
    }, 220);
  }

  function save() {
    saveLocal();
    if (mode === "sqlite") scheduleRemote();
  }

  function flush() {
    if (mode !== "sqlite" || !hasPending()) return;
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    const body = JSON.stringify(state);
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/state", blob)) return;
    }
    fetch("/api/state", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true
    }).catch(() => { /* local mirror remains */ });
  }

  async function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const local = readLocal();
      state = local.state || defaultState();

      let health = null;
      if (location.protocol === "http:" || location.protocol === "https:") {
        try {
          health = await fetchJSON("/api/health", 900);
        } catch (err) {
          health = null;
        }
      }

      if (health && health.ok && health.storage === "sqlite") {
        mode = "sqlite";
        server = health;
        try {
          const remote = await fetchJSON("/api/state", 2500);
          if (remote && remote.state) {
            if (local.pending && local.state) {
              // Edits made while the server was unavailable win over the stale DB.
              state = local.state;
              migrated = true;
              await pushNow();
            } else {
              state = mergeState(remote.state);
              lastSavedAt = remote.updatedAt ? new Date(remote.updatedAt) : null;
              clearPending();
              saveLocal();
            }
          } else if (local.state) {
            state = local.state;
            await pushNow();
            migrated = true;
          } else {
            state = defaultState();
            saveLocal();
          }
        } catch (err) {
          lastError = err && err.message ? err.message : String(err);
          mode = "local";
        }
      } else {
        mode = "local";
      }

      saveLocal();
      notify();
      return getStatus();
    })();
    return initPromise;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  /* ---------------- derived ---------------- */

  function moduleStats(m) {
    let done = 0;
    const total = m.tasks.length;
    for (const t of m.tasks) {
      if (state.tasks[m.id + "." + t.id]) done += 1;
    }
    return { done, total, pct: total ? done / total : 0 };
  }

  function statsFor(mods) {
    let done = 0;
    let total = 0;
    for (const m of mods) {
      const s = moduleStats(m);
      done += s.done;
      total += s.total;
    }
    return { done, total, pct: total ? done / total : 0 };
  }

  function phaseStats(phaseId) {
    return statsFor(modules.filter((m) => m.phase === phaseId));
  }

  function overall() {
    return statsFor(modules);
  }

  function skillStats(skillId) {
    const tracked = modules.filter((m) => m.skills && m.skills.includes(skillId));
    return Object.assign(statsFor(tracked), { mods: tracked.map((m) => m.id) });
  }

  function xp() {
    let total = 0;
    for (const [key] of Object.entries(state.tasks)) {
      const entry = taskIndex.get(key);
      if (!entry) continue;
      total += (TASK_TYPES[entry.t.type] || TASK_TYPES.study).xp;
    }
    return total;
  }

  function level() {
    const total = xp();
    const index = Math.floor(total / LEVEL_STEP);
    const title = LEVELS[Math.min(index, LEVELS.length - 1)];
    const into = total - index * LEVEL_STEP;
    return {
      n: index + 1,
      title,
      xp: total,
      into,
      need: LEVEL_STEP,
      progress: Math.min(1, into / LEVEL_STEP)
    };
  }

  function addMinutes(map, date, value) {
    map[date] = (map[date] || 0) + value;
  }

  function activity() {
    const counts = new Map();
    const bump = (date, n) => counts.set(date, (counts.get(date) || 0) + n);

    for (const [key, meta] of Object.entries(state.tasks)) {
      if (!taskIndex.has(key)) continue;
      const at = meta && meta.at ? new Date(meta.at) : null;
      if (at && !Number.isNaN(at.getTime())) bump(dayKey(at), 1);
    }
    for (const [date, ids] of Object.entries(state.habits)) {
      if (Array.isArray(ids) && ids.length) bump(date, ids.length);
    }
    for (const log of state.logs) {
      if (!log.at) continue;
      const at = new Date(log.at);
      if (!Number.isNaN(at.getTime())) bump(dayKey(at), 1);
    }
    for (const [date, mins] of Object.entries(state.sessions)) {
      if (mins > 0) bump(date, 1);
    }
    for (const session of state.focusSessions) {
      if (!session.at) continue;
      const at = new Date(session.at);
      if (!Number.isNaN(at.getTime())) bump(dayKey(at), 1);
    }
    return counts;
  }

  function streak() {
    const counts = activity();
    const cursor = new Date();
    if (!counts.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let n = 0;
    while (counts.has(dayKey(cursor))) {
      n += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return n;
  }

  function activeToday() {
    return activity().has(todayKey());
  }

  function plannedHours() {
    let minutes = 0;
    for (const m of modules) {
      for (const t of m.tasks) minutes += t.est || 0;
    }
    return Math.round(minutes / 60);
  }

  function hoursInvested() {
    let minutes = 0;
    for (const [key] of Object.entries(state.tasks)) {
      const entry = taskIndex.get(key);
      if (entry) minutes += entry.t.est || 0;
    }
    for (const mins of Object.values(state.sessions)) {
      if (typeof mins === "number") minutes += mins;
    }
    return Math.round(minutes / 60);
  }

  function nextTasks(count) {
    const out = [];
    for (const m of modules) {
      for (const t of m.tasks) {
        const key = m.id + "." + t.id;
        if (state.tasks[key]) continue;
        out.push({ module: m, task: t, key });
        if (out.length >= count) return out;
      }
    }
    return out;
  }

  function suggestedModule() {
    for (const m of modules) {
      if (moduleStats(m).done < m.tasks.length) return m;
    }
    return modules[modules.length - 1];
  }

  function weekOfPlan() {
    const start = new Date(state.startedAt + "T00:00:00");
    const now = new Date();
    const days = Math.floor((now - start) / 86400000);
    return Math.max(1, Math.floor(days / 7) + 1);
  }

  function dayOfPlan() {
    const start = new Date(state.startedAt + "T00:00:00");
    const now = new Date();
    return Math.max(1, Math.floor((now - start) / 86400000) + 1);
  }

  function projectState(id) {
    const p = state.projects[id] || {};
    return {
      status: p.status || "todo",
      criteria: p.criteria || {},
      repo: p.repo || ""
    };
  }

  function projectProgress(project) {
    const p = projectState(project.id);
    const criteria = Array.isArray(project.criteria) ? project.criteria : [];
    const total = criteria.length;
    let done = 0;
    criteria.forEach((_, i) => {
      if (p.criteria[i]) done += 1;
    });
    return { done, total, pct: total ? done / total : 0, status: p.status };
  }

  function certStats() {
    const certs = Array.isArray(C.certificates) ? C.certificates : [];
    let earned = 0;
    for (const cert of certs) {
      const entry = state.certs[cert.id];
      if (entry && entry.earned) earned += 1;
    }
    return { earned, total: certs.length, pct: certs.length ? earned / certs.length : 0 };
  }

  function shippedCount() {
    return C.projects.filter((p) => projectState(p.id).status === "shipped").length;
  }

  function focusToday() {
    const today = todayKey();
    const minutes = state.sessions[today] || 0;
    const sessions = state.focusSessions.filter((s) => {
      const at = new Date(s.at);
      return !Number.isNaN(at.getTime()) && dayKey(at) === today;
    });
    return {
      minutes,
      sessions: sessions.length,
      target: state.focusTarget,
      pct: state.focusTarget ? Math.min(1, minutes / state.focusTarget) : 0
    };
  }

  function focusWeek() {
    const out = [];
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(cursor);
      d.setDate(cursor.getDate() - i);
      out.push({
        date: dayKey(d),
        label: d.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 1),
        minutes: state.sessions[dayKey(d)] || 0
      });
    }
    return out;
  }

  /* ---------------- mutations ---------------- */

  function setTask(key, done) {
    if (!taskIndex.has(key)) return;
    if (done) {
      state.tasks[key] = { at: nowIso() };
    } else {
      delete state.tasks[key];
    }
    save();
  }

  function toggleTask(key) {
    setTask(key, !state.tasks[key]);
  }

  function setNote(moduleId, text) {
    if (!text || !text.trim()) {
      delete state.notes[moduleId];
    } else {
      state.notes[moduleId] = { text, at: nowIso() };
    }
    save();
  }

  function setEvidence(key, text) {
    if (!key) return;
    const clean = String(text == null ? "" : text).trim();
    if (!clean) delete state.evidence[key];
    else state.evidence[key] = clean.slice(0, 4000);
    save();
  }

  function setGate(moduleId, patch) {
    if (!moduleId) return;
    const previous = plainObject(state.gates[moduleId]);
    const next = Object.assign({ passed: false, note: "", at: null }, previous);
    if (typeof patch === "boolean") {
      next.passed = patch;
    } else if (patch && typeof patch === "object") {
      if ("passed" in patch) next.passed = !!patch.passed;
      if ("note" in patch) next.note = String(patch.note == null ? "" : patch.note).slice(0, 2000);
    }
    next.at = nowIso();
    state.gates[moduleId] = next;
    save();
  }

  function setCert(certId, patch) {
    if (!certId) return;
    const previous = plainObject(state.certs[certId]);
    const next = Object.assign({ earned: false, url: "", at: null }, previous);
    if (typeof patch === "boolean") {
      next.earned = patch;
    } else if (patch && typeof patch === "object") {
      if ("earned" in patch) next.earned = !!patch.earned;
      if ("url" in patch) next.url = String(patch.url == null ? "" : patch.url).trim().slice(0, 2000);
    }
    next.at = nowIso();
    state.certs[certId] = next;
    save();
  }

  function setProjectStatus(id, status) {
    state.projects[id] = Object.assign(projectState(id), { status });
    save();
  }

  function toggleCriterion(id, index) {
    const p = Object.assign(projectState(id), {});
    p.criteria = Object.assign({}, p.criteria);
    p.criteria[index] = !p.criteria[index];
    state.projects[id] = p;
    save();
  }

  function setProjectRepo(id, repo) {
    state.projects[id] = Object.assign(projectState(id), { repo: repo.trim() });
    save();
  }

  function toggleHabit(habitId, date) {
    const d = date || todayKey();
    const list = new Set(state.habits[d] || []);
    if (list.has(habitId)) list.delete(habitId);
    else list.add(habitId);
    if (list.size) state.habits[d] = Array.from(list);
    else delete state.habits[d];
    save();
  }

  function addLog(text) {
    const clean = String(text || "").trim();
    if (!clean) return null;
    const entry = { id: uid("log"), at: nowIso(), text: clean };
    state.logs.unshift(entry);
    state.logs = state.logs.slice(0, 2000);
    save();
    return entry;
  }

  function deleteLog(id) {
    state.logs = state.logs.filter((l) => l.id !== id);
    save();
  }

  function setSelf(skillId, value) {
    state.self[skillId] = clamp(value, 0, 5);
    save();
  }

  function addSession(minutes, date) {
    addMinutes(state.sessions, date || todayKey(), Math.round(minutes));
    save();
  }

  function addFocusSession(minutes, taskKey, intention) {
    const m = clamp(Math.round(Number(minutes) || 0), 1, FOCUS_MAX);
    if (!m) return null;
    const entry = {
      id: uid("focus"),
      at: nowIso(),
      minutes: m,
      task: taskKey || "",
      intention: String(intention || "").slice(0, 2000)
    };
    state.focusSessions.unshift(entry);
    state.focusSessions = state.focusSessions.slice(0, 2000);
    addMinutes(state.sessions, todayKey(), m);
    save();
    return entry;
  }

  function setFocusTarget(n) {
    const value = Number(n);
    if (Number.isFinite(value)) {
      state.focusTarget = clamp(Math.round(value), FOCUS_MIN, FOCUS_MAX);
      save();
    }
  }

  function addParked(text) {
    const clean = String(text || "").trim();
    if (!clean) return null;
    const entry = {
      id: uid("parked"),
      at: nowIso(),
      text: clean.slice(0, 4000)
    };
    state.parked.unshift(entry);
    state.parked = state.parked.slice(0, 500);
    save();
    return entry;
  }

  function resolveParked(id) {
    state.parked = state.parked.filter((p) => p.id !== id);
    save();
  }

  function setTheme(theme) {
    state.theme = theme;
    save();
  }

  function setStartDate(iso) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      state.startedAt = iso;
      save();
    }
  }

  function setHours(n) {
    const value = Number(n);
    if (value >= 1 && value <= 80) {
      state.hoursPerWeek = Math.round(value);
      save();
    }
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(text) {
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      throw new Error("That is not valid JSON.");
    }
    if (!parsed || typeof parsed !== "object") throw new Error("Expected a JSON object.");
    if (!("tasks" in parsed) && !("logs" in parsed) && !("startedAt" in parsed) && !("evidence" in parsed) && !("certs" in parsed)) {
      throw new Error("This does not look like an AI SWE OS backup.");
    }
    state = mergeState(parsed);
    save();
  }

  function reset() {
    state = defaultState();
    save();
  }

  function getState() {
    return state;
  }

  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });

  window.DATA = {
    C,
    modules,
    moduleById,
    taskIndex,
    phaseById,
    TASK_TYPES,
    LEVELS,
    LEVEL_STEP,
    dayKey,
    todayKey
  };

  window.Store = {
    init,
    subscribe,
    status: getStatus,
    getState,
    storageOK: () => storageOK,
    moduleStats,
    phaseStats,
    overall,
    skillStats,
    xp,
    level,
    activity,
    streak,
    activeToday,
    plannedHours,
    hoursInvested,
    nextTasks,
    suggestedModule,
    weekOfPlan,
    dayOfPlan,
    projectState,
    projectProgress,
    shippedCount,
    certStats,
    focusToday,
    focusWeek,
    setTask,
    toggleTask,
    setNote,
    setEvidence,
    setGate,
    setCert,
    setProjectStatus,
    toggleCriterion,
    setProjectRepo,
    toggleHabit,
    addLog,
    deleteLog,
    setSelf,
    addSession,
    addFocusSession,
    setFocusTarget,
    addParked,
    resolveParked,
    setTheme,
    setStartDate,
    setHours,
    exportJSON,
    importJSON,
    reset,
    flush
  };
})();
