#!/usr/bin/env node
/**
 * Regenerate CURRICULUM.md from the curriculum data.
 * Usage: node tools/build-curriculum.cjs
 */
const fs = require("fs");
const path = require("path");

global.window = {};
const root = path.join(__dirname, "..");
for (const f of ["meta", "modules-1", "modules-2", "modules-3", "modules-4", "modules-5"]) {
  require(path.join(root, "data", f + ".js"));
}

const C = global.window.CURRICULUM;
const moduleMinutes = (m) => m.tasks.reduce((a, t) => a + (t.est || 0), 0);
const moduleHours = (m) => Math.round(moduleMinutes(m) / 60);
const tasks = C.modules.reduce((n, m) => n + m.tasks.length, 0);
const hours = Math.round(C.modules.reduce((n, m) => n + moduleMinutes(m), 0) / 60);
const pad = (n) => String(n).padStart(2, "0");
const mods = C.modules.slice().sort((a, b) => a.week - b.week);

let out = `# Curriculum Index\n\n> Generated from the tracker data. This is the map; \`PLAN.md\` is the reasoning and the website is the instrument.\n\n`;
out += `**${C.meta.weeks} weeks · ${C.modules.length} modules · ${tasks} tasks · ~${hours} task-hours · ${C.projects.length} projects · ${C.phases.length} phases**\n\n`;
out += `| Phase | Weeks | Theme | Modules |\n| --- | --- | --- | --- |\n`;
for (const p of C.phases) {
  const ms = mods.filter((m) => m.phase === p.id);
  out += `| **${p.index} ${p.name}** | ${p.weeks.replace("Weeks ", "")} | ${p.tagline} | ${ms[0].id.toUpperCase()}–${ms[ms.length - 1].id.toUpperCase()} |\n`;
}
out += `\nEach module lists its focus, deliverable, task count and estimated task hours. The website adds tasks, gates, readings and notes.\n\n`;

for (const p of C.phases) {
  const ms = mods.filter((m) => m.phase === p.id);
  out += `## ${p.index} · ${p.name} — ${p.weeks}\n\n${p.promise}\n\n`;
  out += `| Week | Module | Focus | Deliverable | Tasks | Est. |\n| --- | --- | --- | --- | --- | --- |\n`;
  for (const m of ms) {
    out += `| ${pad(m.week)} | [${m.title}](#${m.id}) | ${m.focus} | ${m.deliverable} | ${m.tasks.length} | ${moduleHours(m)}h |\n`;
  }
  out += `\n`;
}

out += `## Projects\n\n| # | Project | After | Stack | Proof |\n| --- | --- | --- | --- | --- |\n`;
C.projects.forEach((pr, i) => {
  const m = mods.find((x) => x.id === pr.after);
  out += `| ${i + 1} | ${pr.name} | W${pad(m ? m.week : "—")} | ${pr.tag} | ${pr.proof} |\n`;
});

out += `\n## Module detail\n\n`;
for (const m of mods) {
  out += `<a id="${m.id}"></a>\n### W${pad(m.week)} · ${m.title}\n\n**Focus:** ${m.focus}\n\n**Why:** ${m.why}\n\n`;
  out += `**Tasks** (~${moduleHours(m)}h)\n\n`;
  for (const t of m.tasks) {
    out += `- [ ] **${t.title}** — ${t.type}, ${t.est}m${t.detail ? `. ${t.detail}` : ""}\n`;
  }
  out += `\n**Deliverable:** ${m.deliverable}\n\n**Gate:** ${m.gate}\n\n`;
  if (m.resources && m.resources.length) {
    out += `**Reading:** ${m.resources.map((r) => `[${r.t}](${r.u})`).join(" · ")}\n\n`;
  }
  out += `---\n\n`;
}
out += `\nGenerated from \`data/*.js\`. If you edit the curriculum, regenerate or treat this file as a snapshot.\n`;

fs.writeFileSync(path.join(root, "CURRICULUM.md"), out);
console.log(`Wrote CURRICULUM.md (${C.modules.length} modules, ${tasks} tasks, ~${hours}h).`);
