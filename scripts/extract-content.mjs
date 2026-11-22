/**
 * One-off: turns the reference app's content (reference/content*.js,
 * reference/projects.js and the PATHS list in reference/app.js) into typed
 * TypeScript files in src/data/.
 *
 * Run with: node scripts/extract-content.mjs
 *
 * Careful: src/data/ is now the source of truth. Running this again
 * overwrites any edits you made there with the reference content.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ref = (f) => fs.readFileSync(path.join(root, "reference", f), "utf8");
const out = (f, text) => {
  const file = path.join(root, "src/data", f);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};

/* ---------- Load the old globals ---------- */

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["content.js", "content-2.js", "content-3.js", "content-4.js", "content-5.js", "content-6.js", "projects.js"]) {
  vm.runInContext(ref(f), ctx, { filename: f });
}
const app = ref("app.js");
const pathsSrc = app.match(/const PATHS = (\[[\s\S]*?\n {2}\]);/);
if (!pathsSrc) throw new Error("PATHS not found in reference/app.js");
const PATHS_OLD = vm.runInNewContext(`(${pathsSrc[1]})`);
const { WORLDS: worldsOld, LESSONS: lessonsOld, LEVELS, PROJECTS: projectsOld, APPLY } = ctx.window;

/* ---------- Map old shapes to the new types ---------- */

const color = (hue) => {
  const m = /^var\(--c-([a-z]+)\)$/.exec(hue);
  if (!m) throw new Error(`Unexpected colour: ${hue}`);
  return m[1];
};
const only = (obj, keys, what) => {
  const extra = Object.keys(obj).filter((k) => !keys.includes(k));
  if (extra.length) throw new Error(`${what} has unmapped fields: ${extra.join(", ")}`);
};

const worlds = worldsOld.map((w) => {
  only(w, ["id", "name", "skill", "hue", "glyph", "intro"], `World ${w.id}`);
  return { id: w.id, name: w.name, skill: w.skill, color: color(w.hue), glyph: w.glyph, intro: w.intro };
});

const paths = PATHS_OLD.map((p) => {
  only(p, ["id", "name", "label", "emoji", "tag", "blurb", "worlds", "hue", "ranks"], `Path ${p.id}`);
  return { id: p.id, name: p.name, label: p.label, emoji: p.emoji, tag: p.tag, blurb: p.blurb, worlds: p.worlds, color: color(p.hue), ranks: p.ranks };
});

const quizQuestion = (q) => {
  only(q, ["id", "part", "q", "code", "a", "c", "wrong", "why"], `Quiz question "${q.q}"`);
  return { id: q.id, part: q.part, question: q.q, code: q.code, options: q.a, answer: q.c, wrong: q.wrong, why: q.why };
};

const stop = (l) => {
  if (l.type === "project") {
    only(l, ["id", "world", "title", "type", "blurb", "body", "uses", "steps"], `Capstone ${l.id}`);
    return { kind: "capstone", id: l.id, world: l.world, title: l.title, blurb: l.blurb, body: l.body, skills: l.uses, steps: l.steps };
  }
  only(l, ["id", "world", "title", "demo", "blurb", "body", "keys", "hint", "quizIntro", "quiz", "mission", "links"], `Lesson ${l.id}`);
  return {
    kind: "lesson", id: l.id, world: l.world, title: l.title, demo: l.demo, blurb: l.blurb, body: l.body,
    keyPoints: l.keys, hint: l.hint, quizIntro: l.quizIntro, quiz: l.quiz.map(quizQuestion),
    mission: { title: l.mission.title, steps: l.mission.steps },
    links: l.links.map(([label, url]) => ({ label, url })),
  };
};

const NEW_REPOS = { p2p: { url: "https://github.com/oanh-hth/Craftpilot", label: "oanh-hth/Craftpilot" } };
const projects = projectsOld.map((p) => {
  only(p, ["id", "name", "emoji", "hue", "role", "repo", "repoLabel", "blurb", "paths", "milestones"], `Project ${p.id}`);
  const repo = p.repo ? { url: p.repo, label: p.repoLabel } : NEW_REPOS[p.id] ?? null;
  return { id: p.id, name: p.name, emoji: p.emoji, color: color(p.hue), role: p.role, repo, blurb: p.blurb, paths: p.paths, milestones: p.milestones };
});

const applyTasks = Object.fromEntries(Object.entries(APPLY).map(([wid, [project, task]]) => [wid, { project, task }]));

/* ---------- Write TypeScript ---------- */

const IDENT = /^[A-Za-z_$][\w$]*$/;
function ts(value, indent = "") {
  const next = indent + "  ";
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((v) => ts(v, next));
    const inline = `[${items.join(", ")}]`;
    if (value.every((v) => typeof v !== "object") && inline.length + indent.length < 100) return inline;
    return `[\n${items.map((i) => next + i).join(",\n")},\n${indent}]`;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value).filter(([, v]) => v !== undefined);
    const lines = entries.map(([k, v]) => `${next}${IDENT.test(k) ? k : JSON.stringify(k)}: ${ts(v, next)}`);
    return `{\n${lines.join(",\n")},\n${indent}}`;
  }
  return JSON.stringify(value);
}

const HEADER = "/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */\n";
const slug = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

out("worlds.ts", `${HEADER}import type { World } from "./types.ts";\n\n/** Every world, in the order the map shows them. */\nexport const WORLDS: World[] = ${ts(worlds)};\n`);
out("paths.ts", `${HEADER}import type { Path } from "./types.ts";\n\n/** Flight School first, then the five branch paths, then Portfolio Peak. */\nexport const PATHS: Path[] = ${ts(paths)};\n`);
out("projects.ts", `${HEADER}import type { ApplyTasks, Project } from "./types.ts";\n\n/** Your three real projects. */\nexport const PROJECTS: Project[] = ${ts(projects)};\n\n/** One "Apply it" task per world, in one of your projects. */\nexport const APPLY_TASKS: ApplyTasks = ${ts(applyTasks)};\n`);
out("levels.ts", `${HEADER}/** Shared XP level titles, lowest first. */\nexport const LEVELS: string[] = ${ts(LEVELS)};\n`);

const lessonsDir = path.join(root, "src/data/lessons");
fs.rmSync(lessonsDir, { recursive: true, force: true });
const imports = [];
for (const w of worldsOld) {
  const stops = lessonsOld.filter((l) => l.world === w.id).map(stop);
  const file = `${w.id}-${slug(w.name)}`;
  const name = w.id;
  imports.push([name, file]);
  out(`lessons/${file}.ts`, `${HEADER}import type { Stop } from "../types.ts";\n\n/** ${w.name}: ${w.skill} */\nconst stops: Stop[] = ${ts(stops)};\n\nexport default stops;\n`);
}

out("index.ts", `${HEADER}import type { Stop } from "./types.ts";
${imports.map(([n, f]) => `import ${n} from "./lessons/${f}.ts";`).join("\n")}

export type * from "./types.ts";
export { WORLDS } from "./worlds.ts";
export { PATHS } from "./paths.ts";
export { PROJECTS, APPLY_TASKS } from "./projects.ts";
export { LEVELS } from "./levels.ts";

/** Every lesson and capstone, world by world in map order. */
export const STOPS: Stop[] = [
${imports.map(([n]) => `  ...${n},`).join("\n")}
];
`);

console.log(`Wrote ${worlds.length} worlds, ${lessonsOld.length} stops, ${paths.length} paths, ${projects.length} projects, ${Object.keys(applyTasks).length} Apply it tasks, ${LEVELS.length} levels.`);
