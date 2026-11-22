import fs from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { APPLY_TASKS, LEVELS, PATHS, PROJECTS, STOPS, WORLDS } from "./index.ts";
import type { Lesson } from "./types.ts";

const lessons = STOPS.filter((s): s is Lesson => s.kind === "lesson");
const worldIds = new Set(WORLDS.map((w) => w.id));
const dupes = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i);

describe("course data", () => {
  it("has the whole course", () => {
    expect(WORLDS).toHaveLength(30);
    expect(STOPS).toHaveLength(111);
    expect(lessons).toHaveLength(103);
    expect(PATHS).toHaveLength(7);
    expect(PROJECTS).toHaveLength(3);
    expect(LEVELS).toHaveLength(20);
  });

  it("uses each id once", () => {
    expect(dupes(WORLDS.map((w) => w.id))).toEqual([]);
    expect(dupes(STOPS.map((s) => s.id))).toEqual([]);
    expect(dupes(PATHS.map((p) => p.id))).toEqual([]);
    for (const l of lessons) expect(dupes(l.quiz.flatMap((q) => (q.id ? [q.id] : [])))).toEqual([]);
  });

  it("puts every world on exactly one path, with at least one stop", () => {
    const onPaths = PATHS.flatMap((p) => p.worlds);
    expect(onPaths.toSorted()).toEqual([...worldIds].toSorted());
    for (const w of WORLDS) expect(STOPS.some((s) => s.world === w.id)).toBe(true);
  });

  it("keeps stops in map order, world by world", () => {
    const order = WORLDS.map((w) => w.id);
    const seen = STOPS.map((s) => order.indexOf(s.world));
    expect(seen).toEqual(seen.toSorted((a, b) => a - b));
  });

  it("has a valid answer and explanations for every quiz question", () => {
    for (const l of lessons) {
      expect(l.quiz.length, l.id).toBeGreaterThan(0);
      for (const q of l.quiz) {
        expect(q.answer, q.question).toBeGreaterThanOrEqual(0);
        expect(q.answer, q.question).toBeLessThan(q.options.length);
        if (q.wrong) {
          expect(q.wrong, q.question).toHaveLength(q.options.length);
          expect(q.wrong[q.answer], q.question).toBe("");
        }
      }
    }
  });

  it("links Apply it tasks and projects to things that exist", () => {
    const projectIds = new Set(PROJECTS.map((p) => p.id));
    const pathIds = new Set(PATHS.map((p) => p.id));
    for (const [wid, task] of Object.entries(APPLY_TASKS)) {
      expect(worldIds.has(wid as never), wid).toBe(true);
      expect(projectIds.has(task.project), wid).toBe(true);
    }
    for (const p of PROJECTS) for (const id of p.paths) expect(pathIds.has(id), p.id).toBe(true);
  });

  it("uses only https links", () => {
    for (const l of lessons) for (const link of l.links) expect(link.url, l.id).toMatch(/^https:\/\//);
  });
});

/* The move must not lose or change any words. Compare with the reference app. */
describe("matches the reference app", () => {
  const ctx = { window: {} as Record<string, any> };
  vm.createContext(ctx);
  for (const f of ["content.js", "content-2.js", "content-3.js", "content-4.js", "content-5.js", "content-6.js", "projects.js"]) {
    vm.runInContext(fs.readFileSync(new URL(`../../reference/${f}`, import.meta.url), "utf8"), ctx);
  }
  const old = ctx.window;

  it("has the same worlds in the same order", () => {
    expect(WORLDS.map((w) => [w.id, w.name, w.skill, w.intro])).toEqual(old.WORLDS.map((w: any) => [w.id, w.name, w.skill, w.intro]));
  });

  it("has the same words in every stop", () => {
    expect(STOPS.map((s) => s.id)).toEqual(old.LESSONS.map((l: any) => l.id));
    STOPS.forEach((s, i) => {
      const o = old.LESSONS[i];
      expect([s.title, s.blurb, s.body], s.id).toEqual([o.title, o.blurb, o.body]);
      if (s.kind === "capstone") {
        expect([s.skills, s.steps], s.id).toEqual([o.uses, o.steps]);
      } else {
        expect([s.demo, s.keyPoints, s.hint, s.quizIntro, s.mission], s.id).toEqual([o.demo, o.keys, o.hint, o.quizIntro, o.mission]);
        expect(s.links.map((k) => [k.label, k.url]), s.id).toEqual(o.links);
        expect(s.quiz.map((q) => [q.id, q.part, q.question, q.code, q.options, q.answer, q.wrong, q.why]), s.id).toEqual(
          o.quiz.map((q: any) => [q.id, q.part, q.q, q.code, q.a, q.c, q.wrong, q.why]),
        );
      }
    });
  });

  it("has the same levels, milestones and Apply it tasks", () => {
    expect(LEVELS).toEqual(old.LEVELS);
    expect(PROJECTS.map((p) => p.milestones)).toEqual(old.PROJECTS.map((p: any) => p.milestones));
    expect(Object.entries(APPLY_TASKS).map(([w, t]) => [w, t.project, t.task])).toEqual(Object.entries(old.APPLY).map(([w, [p, t]]: any) => [w, p, t]));
  });
});
