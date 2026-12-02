#!/usr/bin/env node
/**
 * Regenerate CURRICULUM.md from the curriculum data.
 * Usage: node tools/build-curriculum.cjs
 *
 * v2.0 loads modules-1..4 only (24 modules across four six-week arcs),
 * optionally layers data/lessons.js, and includes the Free Certificates table,
 * Side-Project Bridge notes, mental models, study paths and solo reps.
 */
const fs = require("fs");
const path = require("path");

global.window = {};
const root = path.join(__dirname, "..");
for (const file of ["meta", "modules-1", "modules-2", "modules-3", "modules-4"]) {
  require(path.join(root, "data", file + ".js"));
}

const lessonsPath = path.join(root, "data", "lessons.js");
if (fs.existsSync(lessonsPath)) require(lessonsPath);
const LESSONS = global.window.MODULE_LESSONS && typeof global.window.MODULE_LESSONS === "object"
  ? global.window.MODULE_LESSONS
  : {};

const C = global.window.CURRICULUM;
if (!C || !Array.isArray(C.modules)) {
  console.error("Could not load window.CURRICULUM from data/meta.js and data/modules-1..4.js.");
  process.exit(1);
}

const modules = C.modules.slice().sort((a, b) => a.week - b.week);
const certificates = Array.isArray(C.certificates) ? C.certificates : [];
const projects = Array.isArray(C.projects) ? C.projects : [];
const phases = Array.isArray(C.phases) ? C.phases : [];
const certById = new Map(
  certificates.filter((cert) => cert && cert.id).map((cert) => [cert.id, cert])
);

const moduleTasks = (m) => (Array.isArray(m.tasks) ? m.tasks : []);
const moduleMinutes = (m) => moduleTasks(m).reduce((a, t) => a + (t.est || 0), 0);
const moduleHours = (m) => Math.round(moduleMinutes(m) / 60);
const tasks = modules.reduce((n, m) => n + moduleTasks(m).length, 0);
const hours = Math.round(modules.reduce((n, m) => n + moduleMinutes(m), 0) / 60);
const pad = (n) => String(n).padStart(2, "0");
const clean = (value) => String(value == null ? "" : value);
const cell = (value) => clean(value).replace(/\|/g, "\\|").replace(/\n/g, " ");

function moduleLabel(id) {
  const module = modules.find((m) => m.id === id);
  return module ? `W${pad(module.week)}` : "—";
}

function resourceLink(resource) {
  const title = clean(resource.t || resource.title || "Reading");
  const url = clean(resource.u || resource.url || "");
  return url ? `[${title}](${url})` : title;
}

function lessonFor(id) {
  const lesson = LESSONS[id];
  return lesson && typeof lesson === "object" ? lesson : null;
}

function lessonPathItems(lesson) {
  const path = Array.isArray(lesson.studyPath) ? lesson.studyPath : [];
  return path.map((item) => {
    if (typeof item === "string") return { t: item.trim(), u: "", why: "" };
    if (!item || typeof item !== "object") return null;
    return {
      t: clean(item.t || item.title).trim(),
      u: clean(item.u || item.url).trim(),
      why: clean(item.why || item.note).trim()
    };
  }).filter((item) => item && item.t);
}

let out = `# Curriculum Index\n\n> Generated from the tracker data. New here? Read [COURSE.md](COURSE.md) first. This is the map; \`PLAN.md\` is the reasoning and the website is the instrument.\n\n`;
out += `**${C.meta.weeks} weeks · ${modules.length} modules · ${tasks} tasks · ~${hours} task-hours · ${projects.length} projects · ${phases.length} arcs · ${certificates.length} free certificates**\n\n`;
out += `| Arc | Weeks | Theme | Modules |\n| --- | --- | --- | --- |\n`;
for (const p of phases) {
  const ms = modules.filter((m) => m.phase === p.id);
  const first = ms[0];
  const last = ms[ms.length - 1];
  const range = first && last ? `${first.id.toUpperCase()}–${last.id.toUpperCase()}` : "—";
  const weeks = clean(p.weeks || "").replace(/^Weeks\s+/, "");
  out += `| **${clean(p.index)} ${clean(p.name)}** | ${cell(weeks)} | ${cell(p.tagline)} | ${range} |\n`;
}
out += `\nEach module lists its mental model, study path, solo Python rep, focus, side-project bridge, certificate, deliverable, task count and estimated task hours. The website adds tasks, gates, proof links, sign-offs and notes.\n\n`;

for (const p of phases) {
  const ms = modules.filter((m) => m.phase === p.id);
  out += `## ${clean(p.index)} · ${clean(p.name)} — ${clean(p.weeks)}\n\n${clean(p.promise)}\n\n`;
  out += `| Week | Module | Focus | Deliverable | Cert | Tasks | Est. |\n| --- | --- | --- | --- | --- | --- | --- |\n`;
  for (const m of ms) {
    const cert = m.cert ? certById.get(m.cert) : null;
    const certLabel = m.cert ? (cert ? cert.id : m.cert) : "—";
    out += `| ${pad(m.week)} | [${cell(m.title)}](#${m.id}) | ${cell(m.focus)} | ${cell(m.deliverable)} | ${cell(certLabel)} | ${moduleTasks(m).length} | ${moduleHours(m)}h |\n`;
  }
  out += `\n`;
}

out += `## Projects\n\n| # | Project | After | Stack | Proof |\n| --- | --- | --- | --- | --- |\n`;
projects.forEach((pr, i) => {
  out += `| ${i + 1} | ${cell(pr.name)} | ${moduleLabel(pr.after)} | ${cell(pr.tag)} | ${cell(pr.proof)} |\n`;
});
out += `\nEvery project is **Default Spec OR Bring-Your-Own-Build**: apply the same acceptance criteria to your own live side project.\n\n`;
for (const pr of projects) {
  if (pr.byobNote) out += `- **${cell(pr.name)} BYOB:** ${clean(pr.byobNote)}\n`;
}
out += `\n`;

out += `## Free Certificates\n\nAll certificates are free to earn and share on LinkedIn and \`olisemeka.dev\`. They are woven into the week where the matching skill is built.\n\n`;
if (certificates.length) {
  out += `| ID | Certificate | Issuer | Target | What it proves | Link |\n| --- | --- | --- | --- | --- | --- |\n`;
  for (const cert of certificates) {
    const target = cert.week
      ? `W${pad(cert.week)}`
      : cert.module
        ? moduleLabel(cert.module)
        : "—";
    const optional = cert.required === false ? " (optional)" : "";
    out += `| \`${cell(cert.id)}\` | **${cell(cert.name)}** | ${cell(cert.issuer)} | ${target}${optional} | ${cell(cert.note)} | ${cert.url ? `[Course](${clean(cert.url)})` : "—"} |\n`;
  }
} else {
  out += `_No certificates are configured in the current data. Add a \`certificates\` array to \`data/meta.js\`._\n`;
}
out += `\n`;

out += `## Module detail\n\n`;
for (const m of modules) {
  const cert = m.cert ? certById.get(m.cert) : null;
  out += `<a id="${m.id}"></a>\n### W${pad(m.week)} · ${clean(m.title)}\n\n`;
  out += `**Focus:** ${clean(m.focus)}\n\n**Why:** ${clean(m.why)}\n\n`;
  if (m.sideProjectBridge) out += `**Side-project bridge:** ${clean(m.sideProjectBridge)}\n\n`;
  if (m.cert) {
    const certLine = cert
      ? `[${clean(cert.name)}](${clean(cert.url)})${cert.required === false ? " (optional)" : ""}`
      : `\`${clean(m.cert)}\``;
    out += `**Certificate:** ${certLine}\n\n`;
  }
  const lesson = lessonFor(m.id);
  if (lesson) {
    const mentalModel = clean(lesson.mentalModel).replace(/\r\n/g, "\n").trim();
    if (mentalModel) out += `**Mental model**\n\n${mentalModel}\n\n`;
    const path = lessonPathItems(lesson);
    if (path.length) {
      out += `**Study path**\n\n`;
      path.forEach((item, i) => {
        out += `${i + 1}. ${resourceLink(item)}${item.why ? ` — ${item.why}` : ""}\n`;
      });
      out += `\n`;
    }
    const soloRep = clean(lesson.soloRep).trim();
    if (soloRep) out += `**Solo Python rep:** ${soloRep}\n\n`;
  }
  out += `**Tasks** (~${moduleHours(m)}h)\n\n`;
  for (const t of moduleTasks(m)) {
    out += `- [ ] **${clean(t.title)}** — ${clean(t.type)}, ${t.est || 0}m${t.detail ? `. ${clean(t.detail)}` : ""}\n`;
  }
  out += `\n**Deliverable:** ${clean(m.deliverable)}\n\n**Gate:** ${clean(m.gate)}\n\n`;
  const resources = Array.isArray(m.resources) ? m.resources : [];
  if (resources.length) {
    out += `**Reading:** ${resources.map(resourceLink).join(" · ")}\n\n`;
  }
  out += `---\n\n`;
}
out += `\nGenerated from \`data/*.js\`. If you edit the curriculum, regenerate or treat this file as a snapshot.\n`;

fs.writeFileSync(path.join(root, "CURRICULUM.md"), out);
console.log(
  `Wrote CURRICULUM.md (${modules.length} modules, ${tasks} tasks, ~${hours}h, ${certificates.length} certificates).`
);
