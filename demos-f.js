/* Co-pilot Cove playgrounds: specs, small steps, reviewing AI code, testing AI code, debugging. */
(function () {
  "use strict";
  const { h, slider, seg, reduce, esc } = window.Q;
  const D = window.DEMOS;
  const code = (txt) => { const p = h("pre", { class: "codeout" }); p.textContent = txt; return p; };
  const btn = (label, on, primary) => h("button", { class: "btn sm" + (primary ? " primary" : ""), type: "button", onclick: on }, label);
  const card = "border:2px solid var(--border);border-radius:16px;background:var(--card);padding:14px";

  /* ---------- Specs before code ---------- */
  D.aispec = (el) => {
    const parts = [
      ["goal", "Goal", "var(--c-teal)", "Let learners mark notes as favourites so they can review hard words first.", [0, 1]],
      ["scope", "Scope & non-goals", "var(--c-coral)", "In: a star toggle on each note, a Favourites filter. Out: sharing, folders, new pages.", [2, 3]],
      ["data", "Data model", "var(--c-violet)", "Add favourite: boolean to the existing Note type. No new tables or stores.", [4, 5]],
      ["rules", "Constraints", "var(--c-sun)", "React + TypeScript, TanStack Query for saving, existing Button component, files in features/notes/.", [6, 7]],
      ["accept", "Acceptance criteria", "var(--c-leaf)", "Star toggles instantly (optimistic), survives reload, works with keyboard, has an aria-pressed state, 2 tests pass.", [8, 9]]
    ];
    const guesses = ["What is the feature for?", "Who uses it?", "Should it add a new page?", "Should favourites be shareable?", "New database table or a field?", "Global store or server state?", "Which libraries and components?", "Where do the files go?", "How do I know it's done?", "Does it need tests or accessibility?"];
    const on = {};
    const toggles = h("div", { class: "seg" });
    const out = h("div", { style: card + ";display:grid;gap:8px" });
    const guessBox = h("ul", { style: "margin:0;padding-left:18px;display:grid;gap:3px;font-size:.88rem" });
    const meter = h("b", { class: "tabnum", style: "font:800 1.4rem var(--f-display)" });
    const render = () => {
      out.innerHTML = ""; out.append(h("div", { style: "font:700 1rem var(--f-display)" }, "Prompt: “Add favourites to my app.”"));
      const solved = new Set();
      parts.forEach(([k, n, c, txt, res]) => { if (on[k]) { res.forEach((r) => solved.add(r)); out.append(h("div", { style: `border-left:5px solid ${c};padding:4px 10px;${reduce() ? "" : "animation:pop .3s"}` }, h("span", { class: "eyebrow" }, n), h("div", { style: "font-size:.9rem" }, txt))); } });
      guessBox.innerHTML = "";
      guesses.forEach((g, i) => guessBox.append(h("li", { style: solved.has(i) ? "text-decoration:line-through;color:var(--ink-3)" : "color:var(--bad);font-weight:700" }, g)));
      const left = guesses.length - solved.size;
      meter.textContent = left ? `${left} decisions the AI must guess` : "✓ Nothing left to guess";
    };
    parts.forEach(([k, n, c]) => { const b = h("button", { type: "button", "aria-pressed": "false" }, "+ " + n); b.style.borderLeft = `6px solid ${c}`; b.onclick = () => { on[k] = !on[k]; b.setAttribute("aria-pressed", String(!!on[k])); render(); }; toggles.append(b); });
    el.append(h("p", { class: "eyebrow" }, "Add to the spec"), toggles, h("div", { class: "row2", style: "align-items:start;margin-top:12px" }, out, h("div", { class: "lane", style: "min-height:0" }, h("h4", null, "What the AI would have to guess"), meter, guessBox)));
    render();
  };

  /* ---------- Small steps ---------- */
  D.aisteps = (el) => {
    let size = 600;
    const stats = h("div", { class: "statgrid" });
    const bar = h("div", { style: "height:18px;border:2px solid var(--border);border-radius:99px;overflow:hidden;background:var(--card)" }, h("i", { style: "display:block;height:100%;background:var(--c-mint);transition:width .3s" }));
    const render = () => {
      const careful = Math.max(8, Math.min(100, 100 * Math.exp(-(size - 100) / 500)));
      const slip = Math.min(95, (size / 100) * (100 - careful) * 0.12);
      bar.firstChild.style.width = careful + "%";
      stats.innerHTML = `<div class="stat"><b>${size}</b><span>lines changed per AI step</span></div><div class="stat"><b>${Math.round(careful)}%</b><span>of the change reviewed carefully</span></div><div class="stat"><b>${slip.toFixed(1)}</b><span>bugs likely to slip through</span></div>`;
    };
    const steps = [["Add favourite: boolean to the Note type and the API", "1 file · ~15 lines"], ["Write 2 tests for toggling a favourite (they fail)", "1 file · ~30 lines"], ["FavouriteButton component with aria-pressed", "1 file · ~40 lines"], ["useToggleFavourite hook with an optimistic update", "1 file · ~35 lines"], ["Favourites filter on the notes list", "2 files · ~25 lines"], ["Run tests, check keyboard use, update CLAUDE.md", "review only"]];
    const list = h("ol", { style: "margin:0;padding:0;list-style:none;display:grid;gap:6px" });
    steps.forEach(([s, m], i) => { const c = h("input", { type: "checkbox", id: "st" + i }); c.onchange = () => (row.style.background = c.checked ? "color-mix(in srgb, var(--good) 14%, var(--card))" : "var(--card)"); const row = h("label", { for: "st" + i, style: "display:flex;gap:10px;align-items:center;padding:8px 12px;border:2px solid var(--border);border-radius:12px;background:var(--card)" }, c, h("span", { style: "flex:1" }, h("b", null, `Step ${i + 1}: `), s), h("span", { class: "muted", style: "font-size:.8rem" }, m), h("code", { style: "font-size:.72rem" }, "commit")); list.append(h("li", null, row)); });
    el.append(h("div", { class: "controls" }, slider("lines per AI step", 20, 1500, size, 20, (v) => { size = v; render(); })), h("p", { class: "eyebrow" }, "How much of the change you can really review"), bar, stats,
      h("p", { class: "caption" }, "Illustrative model: reviewers stay sharp for a few hundred lines, then attention drops."),
      h("p", { class: "eyebrow", style: "margin-top:14px" }, "Favourites, broken into reviewable steps"), list,
      code("# CLAUDE.md\n- Stack: React + TypeScript + Vite, TanStack Query, Vitest\n- Folders: src/features/<feature>/, shared UI in src/shared/ui\n- Use existing components from shared/ui before creating new ones\n- Run `npm test` and `npm run typecheck` after every change\n- Never add dependencies without asking"));
    render();
  };

  /* ---------- Reviewing AI code ---------- */
  D.aireview = (el) => {
    const lines = [
      ['import { useFetchy } from "react";', 1, "Invented API: React has no useFetchy. Use your API layer with TanStack Query (useQuery)."],
      ["", 0], ["export function NoteList({ userId }) {", 0],
      ["  const notes = useFetchy(`/api/notes?user=${userId}`);", 0],
      ["  return (", 0], ["    <div>", 0],
      ["      {notes.map((n) => (", 1, "No loading, empty or error state: notes may be undefined while loading, so .map() crashes, and an empty list shows nothing."],
      ["        <div onClick={() => open(n.id)}>", 1, "Clickable div: keyboard users can't reach it. Use a <button> or a link. Also missing a key prop on list items."],
      ["          <span dangerouslySetInnerHTML={{ __html: n.text }} />", 1, "XSS risk: note text is user content rendered as raw HTML. Render it as text: {n.text}."],
      ["          <small>{new Date(n.created).toLocaleDateString()}</small>", 0],
      ["        </div>", 0], ["      ))}", 0], ["    </div>", 0], ["  );", 0], ["}", 0], ["", 0],
      ["function formatDate(d) { return d.toISOString().slice(0, 10); }", 1, "Unused duplicate helper: the project already has shared/formatDate.ts. Delete it and reuse the existing one."]
    ];
    const flagged = new Set();
    let checked = false;
    const pre = h("div", { class: "codebox", style: "font-size:.8rem" });
    const res = h("div", { class: "caption" }, "Click the lines you'd flag in review, then press Check my review.");
    const render = () => {
      pre.innerHTML = "";
      lines.forEach(([t, bad], i) => {
        const isF = flagged.has(i);
        let style = isF ? "background:color-mix(in srgb, var(--c-sun) 45%, transparent);border-left-color:var(--c-sun)" : "";
        if (checked && bad) style = isF ? "background:color-mix(in srgb, var(--good) 30%, transparent);border-left-color:var(--good)" : "background:color-mix(in srgb, var(--bad) 25%, transparent);border-left-color:var(--bad)";
        const d = h("div", { style: style + ";cursor:pointer", role: "button", tabindex: "0", "aria-pressed": String(isF) }, String(i + 1).padStart(2, " ") + "  " + t);
        const tog = () => { if (checked) return; isF ? flagged.delete(i) : flagged.add(i); render(); };
        d.onclick = tog; d.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tog(); } };
        pre.append(d);
      });
    };
    const check = () => {
      checked = true; render();
      const bad = lines.map((l, i) => [i, l]).filter(([, l]) => l[1]);
      const found = bad.filter(([i]) => flagged.has(i)).length, falsePos = [...flagged].filter((i) => !lines[i][1]).length;
      res.innerHTML = ""; res.append(h("b", null, `You found ${found} of ${bad.length} issues${falsePos ? ` (and flagged ${falsePos} fine line${falsePos > 1 ? "s" : ""})` : ""}.`));
      const ul = h("ul", { style: "margin:8px 0 0;padding-left:18px;display:grid;gap:4px" });
      bad.forEach(([i, l]) => ul.append(h("li", null, h("b", { style: `color:${flagged.has(i) ? "var(--good)" : "var(--bad)"}` }, `Line ${i + 1} ${flagged.has(i) ? "✓" : "✗ missed"}: `), l[2])));
      res.append(ul);
    };
    el.append(h("div", { class: "controls" }, btn("Check my review", check, true), btn("Reset", () => { flagged.clear(); checked = false; res.textContent = "Click the lines you'd flag in review, then press Check my review."; render(); })), h("p", { class: "eyebrow" }, "AI-written NoteList.jsx"), pre, res);
    render();
  };

  /* ---------- Testing AI code ---------- */
  D.aitests = (el) => {
    const IV = [1, 3, 7, 14, 30, 60, 120];
    const impl = {
      none: (st, r) => { if (r === "again") { const s = Math.max(0, st - 2); return { stage: s, days: IV[s] }; } const s = Math.min(IV.length - 1, st + 1); return { stage: s, days: IV[s] }; },
      reset: (st, r) => { if (r === "again") return { stage: 0, days: IV[0] }; const s = Math.min(IV.length - 1, st + 1); return { stage: s, days: IV[s] }; },
      offbyone: (st, r) => { if (r === "again") { const s = Math.max(0, st - 2); return { stage: s, days: IV[s] }; } const s = Math.min(IV.length - 1, st + 1); return { stage: s, days: IV[st] }; },
      nocap: (st, r) => { if (r === "again") { const s = Math.max(0, st - 2); return { stage: s, days: IV[s] }; } const s = st + 1; return { stage: s, days: IV[s] }; }
    };
    const base = [
      ["returns a result", "expect(nextReview(2, 'good')).toBeDefined()", (f) => f(2, "good") !== undefined],
      ["good moves up one stage", "expect(nextReview(2, 'good').stage).toBe(3)", (f) => f(2, "good").stage === 3],
      ["good from stage 2 is due in 14 days", "expect(nextReview(2, 'good').days).toBe(14)", (f) => f(2, "good").days === 14],
      ["again returns a number of days", "expect(typeof nextReview(3, 'again').days).toBe('number')", (f) => typeof f(3, "again").days === "number"],
      ["again never goes below stage 0", "expect(nextReview(1, 'again').stage).toBe(0)", (f) => f(1, "again").stage === 0]
    ];
    const extra = [
      ["again drops two stages", "expect(nextReview(4, 'again').stage).toBe(2)", (f) => f(4, "again").stage === 2],
      ["good stays at the last stage", "expect(nextReview(6, 'good')).toEqual({ stage: 6, days: 120 })", (f) => { const r = f(6, "good"); return r.stage === 6 && r.days === 120; }]
    ];
    let bug = "none", added = false;
    const list = h("div", { style: "display:grid;gap:6px" });
    const verdict = h("div", { class: "caption" });
    const addBtn = btn("Add the 2 missing tests", () => { added = true; addBtn.disabled = true; render(); });
    const render = () => {
      const tests = added ? base.concat(extra) : base;
      const f = impl[bug];
      list.innerHTML = ""; let fails = 0;
      tests.forEach(([name, src, fn], i) => { let ok; try { ok = fn(f); } catch (e) { ok = false; } if (!ok) fails++; list.append(h("div", { style: `display:grid;grid-template-columns:auto 1fr;gap:4px 10px;padding:8px 12px;border:2px solid var(--border);border-radius:12px;background:${ok ? "color-mix(in srgb, var(--good) 12%, var(--card))" : "color-mix(in srgb, var(--bad) 16%, var(--card))"};${i >= base.length ? "border-style:dashed" : ""}` }, h("b", { style: `color:${ok ? "var(--good)" : "var(--bad)"}` }, ok ? "✓ pass" : "✕ fail"), h("b", null, name), h("code", { style: "grid-column:1/-1;font-size:.74rem;white-space:normal;overflow-wrap:anywhere;justify-self:start" }, src))); });
      verdict.innerHTML = bug === "none" ? (fails ? "<b>Some tests fail on correct code.</b>" : "<b>Correct code:</b> every test passes. Now introduce a bug.") : fails ? `<b style="color:var(--good)">✓ Caught.</b> ${fails} test${fails > 1 ? "s" : ""} turned red, so this bug can't sneak in.` : '<b style="color:var(--bad)">⚠ Not caught.</b> Every test still passes even though the code is broken. The AI-written tests are too weak here.';
    };
    el.append(h("div", { class: "controls" }, seg([["none", "No bug"], ["reset", "Bug: again resets to 0"], ["offbyone", "Bug: wrong interval"], ["nocap", "Bug: no cap at last stage"]], bug, (b) => { bug = b; render(); }), addBtn),
      code("// AI-written scheduler: intervals in days for each stage\nconst INTERVALS = [1, 3, 7, 14, 30, 60, 120];\nexport function nextReview(stage, rating) {\n  if (rating === 'again') { const s = Math.max(0, stage - 2); return { stage: s, days: INTERVALS[s] }; }\n  const s = Math.min(INTERVALS.length - 1, stage + 1);\n  return { stage: s, days: INTERVALS[s] };\n}"),
      h("p", { class: "eyebrow", style: "margin-top:12px" }, "AI-written tests"), list, verdict);
    render();
  };

  /* ---------- Debug first, then ask ---------- */
  D.aidebug = (el) => {
    const S = {
      start: ["Bug: “Review shows 0 cards due, but I added 3 notes today.” What do you do first?", [["Paste “review is broken, fix it” into the AI", "bad1"], ["Reproduce it: add 3 notes, open Review", "repro"], ["Rewrite the review screen", "bad2"]]],
      bad1: ["The AI rewrites the scheduler and now old cards never come back. You've added a second bug without understanding the first.", [["Roll back and start properly", "start"]], "bad"],
      bad2: ["Two hours later the new screen shows… 0 cards. The cause wasn't the screen.", [["Roll back and start properly", "start"]], "bad"],
      repro: ["Reproduced: 3 notes added, Review says 0 due. The console shows no errors. Next?", [["Log each note's due date", "log"], ["Clear the browser's storage and hope", "bad3"], ["Ask AI to refactor the whole app", "bad1"]]],
      bad3: ["After clearing storage all your notes are gone, and new notes still show 0 due.", [["Go back", "repro"]], "bad"],
      log: ["The log says each new note is due on 2026-11-23: tomorrow. Which hypothesis fits?", [["New notes are scheduled for tomorrow on purpose; check the spec", "win"], ["The date library is broken", "bad4"], ["The database is corrupted", "bad4"]]],
      bad4: ["Nothing supports that: other dates are correct and saved data looks fine. Look at the spec again.", [["Go back", "log"]], "bad"],
      win: ["Found it: the spec says new notes come back tomorrow. It's not a code bug, it's a confusing empty state. The fix: “0 due today · 3 new notes will be ready tomorrow”, plus a test for that message.", [["Start again", "start"]], "good"]
    };
    const box = h("div", { style: card + ";display:grid;gap:10px" });
    const show = (k) => {
      const [txt, opts, tone] = S[k];
      box.innerHTML = "";
      box.append(h("p", { style: `font-weight:700;${tone === "bad" ? "color:var(--bad)" : tone === "good" ? "color:var(--good)" : ""}` }, txt));
      const row = h("div", { style: "display:grid;gap:6px" });
      opts.forEach(([t, nx]) => row.append(h("button", { class: "opt", type: "button", onclick: () => show(nx) }, h("span", null, t))));
      box.append(row);
      if (!reduce()) box.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 250 });
    };
    const parts = [["expected", "Expected vs actual", "Expected 3 due cards, got 0."], ["steps", "Steps to reproduce", "Add 3 notes, open Review."], ["error", "Errors / console", "No console errors."], ["where", "Code & recent change", "Due dates come from srs.js nextDue(); I changed it yesterday."], ["tried", "What I tried", "Logged due dates: all are tomorrow."]];
    const on = {};
    const report = h("div", { class: "bubble", style: "white-space:pre-wrap" });
    const q = h("b", { class: "tabnum" });
    const paint = () => { const n = Object.values(on).filter(Boolean).length; report.textContent = n ? "Bug report for AI:\n" + parts.filter((p) => on[p[0]]).map((p) => `• ${p[1]}: ${p[2]}`).join("\n") : "“The review is broken, fix it.”"; q.textContent = ["Vague: expect random guesses", "A little better", "Getting useful", "Good report", "Very good report", "Excellent: you'll probably spot the bug while writing it"][n]; };
    const tg = h("div", { class: "seg" });
    parts.forEach(([k, n]) => { const b = h("button", { type: "button", "aria-pressed": "false" }, "+ " + n); b.onclick = () => { on[k] = !on[k]; b.setAttribute("aria-pressed", String(!!on[k])); paint(); }; tg.append(b); });
    el.append(h("p", { class: "eyebrow" }, "Choose your next debugging step"), box, h("p", { class: "eyebrow", style: "margin-top:16px" }, "Then: build a bug report for AI"), tg, h("div", { style: "margin-top:8px" }, q), report);
    show("start"); paint();
  };
})();
