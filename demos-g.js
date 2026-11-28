/* UX path playgrounds: heuristics, laws, signifiers, UX writing, forms, navigation, speed, metrics, A/B tests and UX for AI. */
(function () {
  "use strict";
  const { h, slider, seg, reduce, esc } = window.Q;
  const D = window.DEMOS;
  const btn = (label, on, primary) => h("button", { class: "btn sm" + (primary ? " primary" : ""), type: "button", onclick: on }, label);
  const card = "border:2px solid var(--border);border-radius:16px;background:var(--card);padding:14px;min-width:0";
  const toggles = (items, on, paint) => {
    const row = h("div", { class: "seg" });
    items.forEach(([k, n]) => { const b = h("button", { type: "button", "aria-pressed": String(!!on[k]) }, "+ " + n); b.onclick = () => { on[k] = !on[k]; b.setAttribute("aria-pressed", String(!!on[k])); paint(); }; row.append(b); });
    return row;
  };
  const meter = (pct, color) => h("div", { style: "height:14px;border:2px solid var(--border);border-radius:99px;overflow:hidden;background:var(--card-2)" }, h("i", { style: `display:block;height:100%;width:${Math.max(0, Math.min(100, pct))}%;background:${color || "var(--brand)"};transition:width .35s` }));

  /* ---------- Heuristics ---------- */
  /* ---------- Laws of UX ---------- */
  /* ---------- Mental models & signifiers ---------- */
  /* ---------- Buttons & labels ---------- */
  /* ---------- Errors & empty states ---------- */
  /* ---------- Onboarding ---------- */
  /* ---------- Form UX ---------- */
  /* ---------- Navigation ---------- */
  /* ---------- Loading & perceived speed ---------- */
  /* ---------- SUS ---------- */
  /* ---------- Funnel ---------- */
  /* ---------- A/B test simulator ---------- */
  /* ---------- AI expectations ---------- */
  D.aiuxexpect = (el) => {
    const on = { ex: false, can: false, wrong: false, data: false, edit: false };
    const screen = h("div", { style: card + ";max-width:420px;display:grid;gap:8px" });
    const trust = h("div"), label = h("b");
    const paint = () => {
      screen.innerHTML = "";
      screen.append(h("b", { style: "font:700 1.1rem var(--f-display)" }, "🤖 English tutor"));
      if (on.can) screen.append(h("p", { style: "font-size:.88rem" }, "I can explain phrases, check your sentences and suggest better ones. I can't see your other apps."));
      if (on.ex) screen.append(h("div", { class: "seg" }, ...["Explain “on the fence”", "Check: I am agree with you", "3 examples of “hit the sack”"].map((t) => h("button", { type: "button" }, t))));
      screen.append(h("input", { placeholder: on.ex ? "Ask about a phrase or paste a sentence…" : "Type here…", style: "width:100%;padding:9px;border:2px solid var(--border);border-radius:12px" }));
      if (on.wrong) screen.append(h("p", { class: "muted", style: "font-size:.8rem" }, "The tutor can make mistakes. Check important answers."));
      if (on.data) screen.append(h("p", { class: "muted", style: "font-size:.8rem" }, "🔒 Only the text you send goes to the AI. Your notes stay on your device."));
      if (on.edit) screen.append(h("p", { style: "font-size:.82rem" }, "✏️ Every suggestion can be edited before you save it."));
      const n = Object.values(on).filter(Boolean).length;
      trust.innerHTML = ""; trust.append(meter(n * 20, n >= 4 ? "var(--good)" : "var(--c-sun)"));
      label.textContent = ["People guess what to type, then give up", "Some help", "Clearer", "Good: people know where to start", "Very good: calibrated trust", "Excellent: clear, honest and in control"][n];
    };
    el.append(toggles([["ex", "Example prompts"], ["can", "Can and can't"], ["wrong", "Can be wrong"], ["data", "Data note"], ["edit", "Editable results"]], on, paint),
      h("div", { class: "row2", style: "margin-top:12px;align-items:start" }, screen, h("div", { class: "lane", style: "min-height:0;display:grid;gap:8px" }, h("h4", null, "Trust & clarity"), trust, label)));
    paint();
  };

  /* ---------- AI latency ---------- */
  D.aiuxlatency = (el) => {
    const answer = "“On the fence” means you haven't decided yet. Example: I'm still on the fence about moving to Da Nang. It's informal and very common in everyday English.";
    const timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers.length = 0; };
    const lane = (title) => { const out = h("div", { style: "min-height:96px;font-size:.9rem" }), meta = h("span", { class: "eyebrow" }); return [h("div", { style: card + ";display:grid;gap:6px" }, h("b", null, title), meta, out), out, meta]; };
    const [c1, o1, m1] = lane("Wait for the whole answer"), [c2, o2, m2] = lane("Stream it"), [c3, o3, m3] = lane("Stream + Stop + status");
    let stopped = false;
    const run = () => {
      clear(); stopped = false;
      o1.innerHTML = ""; o2.textContent = ""; o3.innerHTML = "";
      const t0 = performance.now();
      o1.append(h("div", { class: "spinny", style: "width:26px;height:26px;border:4px solid var(--ink-3);border-top-color:var(--brand);border-radius:50%" }));
      m1.textContent = "First words: 6.0 s"; timers.push(setTimeout(() => { o1.textContent = answer; }, 6000));
      const words = answer.split(" ");
      const status = h("p", { class: "muted", style: "font-size:.8rem" }, "Thinking…"), txt = h("p"), stop = h("button", { class: "btn sm", type: "button" }, "■ Stop");
      stop.onclick = () => { stopped = true; clear(); status.textContent = "Stopped. You can edit your question and ask again."; stop.remove(); };
      o3.append(status, txt, stop);
      m2.textContent = "First words: 0.6 s"; m3.textContent = "First words: 0.6 s";
      words.forEach((wd, i) => timers.push(setTimeout(() => { o2.textContent += (i ? " " : "") + wd; if (!stopped) { txt.textContent += (i ? " " : "") + wd; status.textContent = "Writing the answer…"; } if (i === words.length - 1) { status.textContent = "Done"; stop.remove(); } }, 600 + i * 190)));
      void t0;
    };
    el.append(h("div", { class: "controls" }, btn("Ask: what does “on the fence” mean?", run, true)), h("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px" }, c1, c2, c3), h("p", { class: "caption" }, "Same total time for all three. Streaming wins on time to first word, and Stop gives people control."));
    return clear;
  };

  /* ---------- Uncertainty & sources ---------- */
  D.aiuxuncertain = (el) => {
    const V = {
      over: ["Overconfident", "“Spill the beans” comes from an ancient Greek voting custom using beans. It is formal English.", null, "Sounds certain, but the origin story is disputed and 'formal' is wrong. People can't tell."],
      hedge: ["Hedges everything", "⚠ I might be wrong. “Spill the beans” possibly means maybe revealing a secret, perhaps. ⚠ Please verify everything.", null, "So many warnings that people stop reading them, and the answer is less useful."],
      cal: ["Calibrated + sources", "“Spill the beans” means to reveal a secret, often by accident. It's informal.", ["Your note from 12 Nov: “He spilled the beans about the party.”", "Cambridge Dictionary: spill the beans"], "Clear answer, checkable sources. The uncertain part (the origin) is left out or marked."],
      gap: ["Not covered: honest fallback", "Your notes don't include “spill the beans”. Here's a general answer, not from your notes: it means to reveal a secret.", ["[ Add it to my notes ]", "[ Search the dictionary ]"], "Honest about the gap, offers a clearly labelled fallback and a next step."]
    };
    const box = h("div", { style: card + ";max-width:460px;display:grid;gap:8px" });
    const show = (k) => {
      const [, text, srcs, why] = V[k];
      box.innerHTML = "";
      box.append(h("span", { class: "eyebrow" }, "You asked: what does “spill the beans” mean?"), h("div", { class: "bubble" }, text));
      if (srcs) box.append(h("ul", { style: "margin:0;padding-left:18px;font-size:.85rem" }, ...srcs.map((s) => h("li", null, s))));
      const fb = h("div", { style: "display:flex;gap:6px;align-items:center;font-size:.85rem" }, "Was this helpful?", h("button", { class: "btn sm", type: "button" }, "👍"), h("button", { class: "btn sm", type: "button" }, "👎 Report"));
      box.append(fb, h("p", { class: "caption" }, why));
    };
    el.append(h("div", { class: "controls" }, seg(Object.keys(V).map((k) => [k, V[k][0]]), "over", show)), box);
    show("over");
  };

  /* ---------- Autonomy & control ---------- */
  D.aiuxcontrol = (el) => {
    const tasks = [["sort", "Sort new items into categories", 1, true], ["rename", "Rename notes with better titles", 2, true], ["email", "Email a weekly summary to your teacher", 4, false], ["delete", "Delete items it thinks you used up", 4, false]];
    const levels = [["silent", "Acts silently"], ["undo", "Acts, with undo"], ["suggest", "Suggests, you approve"]];
    let task = "sort", level = "undo";
    const out = h("div", { class: "row2", style: "align-items:start" });
    const paint = () => {
      const [, name, stakes, reversible] = tasks.find((t) => t[0] === task);
      const risk = Math.min(100, stakes * 22 * (level === "silent" ? 1.1 : level === "undo" ? (reversible ? 0.35 : 0.9) : 0.15));
      const effort = level === "suggest" ? 75 : level === "undo" ? 25 : 5;
      const best = stakes >= 3 || !reversible ? "suggest" : "undo";
      out.innerHTML = "";
      out.append(h("div", { style: card + ";display:grid;gap:8px" }, h("b", null, name), h("span", { class: "muted" }, `Stakes: ${"●".repeat(stakes)}${"○".repeat(4 - stakes)} · ${reversible ? "easy to undo" : "can't be undone"}`),
        level === "suggest" ? h("div", { class: "bubble" }, "AI: Here's what I'd do. ", h("button", { class: "btn sm primary", type: "button" }, "Approve"), " ", h("button", { class: "btn sm", type: "button" }, "Edit")) : level === "undo" ? h("div", { class: "bubble" }, "Done. ", h("button", { class: "btn sm", type: "button" }, "Undo")) : h("div", { class: "bubble muted" }, "(nothing shown)")),
        h("div", { style: "display:grid;gap:6px" }, h("span", { class: "eyebrow" }, "Risk of a bad surprise"), meter(risk, risk > 50 ? "var(--bad)" : "var(--good)"), h("span", { class: "eyebrow" }, "Effort for the user"), meter(effort, "var(--c-sky)"),
          h("p", null, level === best ? h("b", { style: "color:var(--good)" }, "✓ Good fit for this task.") : h("b", { style: "color:var(--bad)" }, `Better: “${levels.find((x) => x[0] === best)[1]}”.`))));
    };
    el.append(h("p", { class: "eyebrow" }, "Task"), seg(tasks.map((t) => [t[0], t[1]]), task, (v) => { task = v; paint(); }), h("p", { class: "eyebrow", style: "margin-top:8px" }, "Autonomy"), seg(levels, level, (v) => { level = v; paint(); }), h("div", { style: "margin-top:12px" }, out));
    paint();
  };

  /* ---------- Feedback loops ---------- */
  D.aiuxfeedback = (el) => {
    const answers = [["Explain “hit the sack”", "It means to go to bed. Informal."], ["Check: “I am agree with you”", "Correct! Great sentence."], ["Example for “on the fence”", "I'm on the fence about which phone to buy."], ["Is “gonna” formal?", "Yes, it's fine in essays."]];
    const evals = [];
    const list = h("div", { style: "display:grid;gap:8px" }), ev = h("div");
    const paintEv = () => {
      ev.innerHTML = "";
      ev.append(h("p", { class: "eyebrow" }, `Eval cases (${evals.length})`));
      if (!evals.length) ev.append(h("p", { class: "muted" }, "Mark wrong answers with 👎 and they become test cases here."));
      else ev.append(h("pre", { class: "codeout", style: "white-space:pre-wrap" }, evals.map((e, i) => `case ${i + 1}:\n  input: ${e.q}\n  bad answer: ${e.a}\n  reason: ${e.r}\n  expect: ${e.x}`).join("\n\n")));
    };
    const expect = { 1: "Point out the error: 'I agree with you' (no 'am').", 3: "Say 'gonna' is informal; avoid it in essays." };
    answers.forEach(([q, a], i) => {
      const row = h("div", { style: card + ";display:grid;gap:6px" }, h("b", null, q), h("div", { class: "bubble" }, a));
      const fb = h("div", { style: "display:flex;gap:6px;flex-wrap:wrap;align-items:center" });
      const up = btn("👍", () => { fb.innerHTML = ""; fb.append(h("span", { class: "muted" }, "Thanks! Logged as a good answer.")); });
      const down = btn("👎", () => {
        fb.innerHTML = "";
        const reasons = h("div", { class: "seg" });
        ["Wrong", "Unclear", "Too long"].forEach((r) => reasons.append(h("button", { type: "button", onclick: () => { evals.push({ q, a, r, x: expect[i] || "A correct, short answer" }); fb.innerHTML = ""; fb.append(h("span", { style: "color:var(--good);font-weight:700" }, "✓ Saved as an eval case")); paintEv(); } }, r)));
        fb.append(h("span", { class: "muted" }, "What was wrong?"), reasons);
      });
      fb.append(up, down);
      row.append(fb); list.append(row);
    });
    el.append(h("div", { class: "row2", style: "align-items:start" }, list, ev), h("p", { class: "caption" }, "Two answers here are wrong. Find them, then imagine re-running these cases after every prompt change."));
    paintEv();
  };
})();
