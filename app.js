/* Craftpilot: state, map, lessons, rewards, mentor. */
(function () {
  "use strict";
  const W = window.WORLDS, L = window.LESSONS, LEVELS = window.LEVELS;
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const worldOf = (id) => W.find((w) => w.id === id);
  const lessonsIn = (wid) => L.filter((l) => l.world === wid);
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  /* ---------- Shared helpers for demos ---------- */
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
    return e;
  }
  function flip(container, mutate, opts = {}) {
    const kids = [...container.children];
    const first = new Map(kids.map((k) => [k, k.getBoundingClientRect()]));
    mutate();
    if (reduce() || opts.off) return;
    [...container.children].forEach((k) => {
      const f = first.get(k); if (!f) { k.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "cubic-bezier(.2,.8,.2,1)" }); return; }
      const l = k.getBoundingClientRect();
      if (!l.width || !l.height) return;
      const dx = f.left - l.left, dy = f.top - l.top, sx = f.width / l.width, sy = f.height / l.height;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < .01 && Math.abs(sy - 1) < .01) return;
      k.animate([{ transformOrigin: "top left", transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` }, { transformOrigin: "top left", transform: "none" }], { duration: opts.duration || 520, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
  }
  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  function slider(label, min, max, val, step, on) {
    const id = "s" + Math.random().toString(36).slice(2, 8);
    const out = h("span", { class: "tabnum" }, String(val));
    const inp = h("input", { type: "range", id, min, max, step: step || 1, value: val });
    inp.addEventListener("input", () => { out.textContent = inp.value; on(+inp.value); });
    return h("label", { class: "ctl", for: id }, h("span", null, label + " ", out), inp);
  }
  function seg(options, value, on) {
    const wrap = h("div", { class: "seg", role: "group" });
    options.forEach(([v, label]) => {
      const b = h("button", { type: "button", "aria-pressed": String(v === value) }, label);
      b.addEventListener("click", () => { wrap.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); on(v); });
      wrap.append(b);
    });
    return wrap;
  }
  function loop(fn) {
    let id, last = performance.now(), alive = true;
    const tick = (t) => { if (!alive) return; const dt = Math.min(50, t - last); last = t; fn(dt, t); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => { alive = false; cancelAnimationFrame(id); };
  }
  function fitCanvas(cv, hpx) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = cv.clientWidth || 600; const hh = hpx || cv.clientHeight || 300;
    cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr); cv.style.height = hh + "px";
    const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h: hh };
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  window.Q = { h, flip, cssVar, slider, seg, loop, fitCanvas, reduce, esc, wait };
  window.DEMOS = window.DEMOS || {};

  /* ---------- Vibes (seasonal themes) ---------- */
  const VIBES = {
    sky: { name: "Sky", icon: "✈️", eyebrow: "✈️ Your flight plan", gift: "✨", base: "🛫", summit: "🏔", foot: "Clear skies and happy coding!",
      cheer: ["Hi, I'm Bit, your co-pilot! Ready for take-off? ✈️", "Wheels up! Your first stops are cleared 🛫", "Cruising altitude! Keep climbing ☁️", "Portfolio Peak is in sight, Captain! 🏔", "Every stop cleared. Welcome to the summit, Captain! 🏆"],
      behind: (n, e) => `Your ${n} wing is lagging. Fly a${/^[AEIOU]/.test(n) ? "n" : ""} ${n} stop next to keep the plane level! ${e}` },
    xmas: { name: "Christmas", icon: "🎄", eyebrow: "🎄 Your holiday quest", gift: "🎁", base: "⛺", summit: "🏔", foot: "Merry Christmas and happy coding!",
      cheer: ["Ho ho ho! I'm Bit. Let's learn together this Christmas!", "Great start! Your first gifts are unwrapped 🎁", "You're on a roll, like a snowball! ☃️", "The star on top of the tree is close! ⭐", "You unwrapped every lesson! Merry Christmas, legend! 🎄"], behind: (n, e) => `You're behind on the ${n} path. Try a${/^[AEIOU]/.test(n) ? "n" : ""} ${n} stop next! ${e}` },
    spring: { name: "Spring", icon: "🌸", eyebrow: "🌸 Your spring quest", gift: "🌸", base: "🌱", summit: "🌸", foot: "Happy spring and happy coding!",
      cheer: ["Hi, I'm Bit! Let's plant some new skills together! 🌱", "Great start! Your first seeds are sprouting 🌱", "You're blooming! Keep going 🌷", "Almost in full bloom! 🌸", "Every lesson is in bloom! You did it! 🌻"], behind: (n, e) => `Your ${n} path needs some sunshine. Let's grow your ${n} skills next! 🌱` }
  };
  const VIBE_KEY = "craftpilot-vibe";
  const VIBE_ORDER = ["sky", "xmas", "spring"];
  let vibe = (() => { try { const v = localStorage.getItem(VIBE_KEY); if (VIBES[v]) return v; } catch (e) { /* ignore */ } return "sky"; })();
  document.documentElement.dataset.vibe = vibe;
  const V = () => VIBES[vibe];

  /* ---------- Paths: shared Base Camp, two branches, one summit ---------- */
  const PATHS = [
    { id: "base", name: "Flight School", tag: "Shared foundations, by hand · recommended first", blurb: "HTML and CSS, JavaScript and TypeScript, React, design tokens, accessibility and performance.", worlds: ["w1", "w2", "w3"], hue: "var(--c-sun)" },
    { id: "creative", name: "Creative path", emoji: "🎨", blurb: "Design, motion, creative coding, 3D and sound.", worlds: ["w10", "w4", "w9", "w5", "w11"], hue: "var(--c-pink)", label: "Creative",
      ranks: ["Sketcher", "Palette Picker", "Motion Maker", "Spring Tamer", "Canvas Painter", "Shader Sorcerer", "Creative Coder"] },
    { id: "ux", name: "UX path", emoji: "🧭", blurb: "How products work for people: research and flows, heuristics and UX laws, UX writing, forms and navigation, UX metrics and A/B tests, and UX for AI features.", worlds: ["w16", "w26", "w27", "w28", "w29", "w30"], hue: "var(--c-indigo)", label: "UX",
      ranks: ["Observer", "Interviewer", "Flow Mapper", "Heuristic Hunter", "Word Smith", "Metric Minder", "UX Lead"] },
    { id: "design", name: "UI design path", emoji: "🖌️", blurb: "Visual interface design: hierarchy and grids, type and colour systems, states, components, prototypes and handoff, then design systems in code.", worlds: ["w17", "w18", "w19", "w20"], hue: "var(--c-teal)", label: "UI design",
      ranks: ["Doodler", "Wireframer", "Layout Lover", "Pixel Polisher", "System Builder", "Prototype Pro", "Product Designer"] },
    { id: "arch", name: "Architecture path", emoji: "🏛️", blurb: "How real front-end apps are built: rendering strategies, state and caching, structure, testing, CI/CD and security.", worlds: ["w21", "w22", "w23", "w24"], hue: "var(--c-orange)", label: "Architecture",
      ranks: ["Scaffolder", "Router", "State Keeper", "Pattern Picker", "System Thinker", "Quality Guardian", "Front-end Architect"] },
    { id: "ai", name: "AI path", emoji: "🤖", blurb: "How models work, prompting, structured output, RAG, agents, multimodal and safety.", worlds: ["w6", "w12", "w25", "w7", "w13", "w14", "w15"], hue: "var(--c-violet)", label: "AI",
      ranks: ["Token Taster", "Prompt Pilot", "Schema Smith", "Vector Voyager", "Agent Architect", "Guardrail Guardian", "AI Engineer"] },
    { id: "summit", name: "Portfolio Peak", tag: "Capstones that combine the paths", blurb: "Projects that combine everything you learned across the paths.", worlds: ["w8"], hue: "var(--c-gold)" }
  ];
  const pathIcon = (p) => p.emoji || (p.id === "base" ? V().base : V().summit);
  const pathOfWorld = (wid) => PATHS.find((p) => p.worlds.includes(wid));
  const CAP_MIX = { "cap-portfolio": "🎨🎨🎨 · 🖌️🖌️ · 🤖", "cap-moodboard": "🎨🎨 · 🖌️ · 🤖🤖", "cap-docbot": "🎨 · 🖌️ · 🤖🤖🤖", "cap-agent": "🎨🎨 · 🤖🤖🤖", "cap-redesign": "🖌️🖌️🖌️ · 🎨", "cap-design-system": "🖌️🖌️ · 🏛️🏛️", "cap-architecture": "🏛️🏛️🏛️ · 🤖", "cap-ux": "🧭🧭🧭 · 🖌️ · 🤖" };

  /* ---------- State ---------- */
  const KEY = "pixel-to-prompt-v1";
  const fresh = () => ({ learn: {}, quiz: {}, steps: {}, days: [], builds: {}, code: {}, notes: {} });
  let S = fresh();
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) { /* storage unavailable */ }
  ["builds", "code", "notes"].forEach((k) => { if (!S[k]) S[k] = {}; });
  let cloud = null, saveT = null;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
    if (cloud) { clearTimeout(saveT); saveT = setTimeout(() => { cloud.set({ s: JSON.stringify(S), at: Date.now() }).catch(() => {}); }, 1200); }
  }
  function merge(o) {
    if (!o) return;
    Object.assign(S.learn, o.learn || {});
    Object.assign(S.steps, o.steps || {});
    for (const k in o.quiz || {}) if (S.quiz[k] !== "first") S.quiz[k] = o.quiz[k];
    S.days = [...new Set([...(S.days || []), ...(o.days || [])])].sort();
    Object.assign(S.builds, o.builds || {});
    for (const k in o.code || {}) if (!S.code[k] || (o.code[k].t || 0) > (S.code[k].t || 0)) S.code[k] = o.code[k];
    for (const k in o.notes || {}) if (!S.notes[k] || (o.notes[k].t || 0) > (S.notes[k].t || 0)) S.notes[k] = o.notes[k];
  }
  async function initCloud() {
    try {
      if (!window.claude || !window.claude.use) return;
      const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const ref = db.doc("data/users/" + id + "/progress");
      const snap = await ref.get();
      if (snap.exists) { try { merge(JSON.parse(snap.data().s)); } catch (e) { /* bad data */ } }
      cloud = ref; save(); refresh();
    } catch (e) { /* stay local */ }
  }

  /* ---------- Scoring ---------- */
  const qKey = (l, q, i) => l.id + ":" + (q.id || i);
  function lessonXP(l) {
    if (l.type === "project") return l.steps.reduce((a, _, i) => a + (S.steps[l.id + ":" + i] ? 25 : 0), 0);
    let x = S.learn[l.id] ? 20 : 0;
    l.quiz.forEach((q, i) => { const v = S.quiz[qKey(l, q, i)]; if (v === "first") x += 15; else if (v === "later") x += 5; });
    l.mission.steps.forEach((_, i) => { if (S.steps[l.id + ":" + i]) x += 10; });
    const B = window.BUILDS && window.BUILDS[l.id];
    if (B) B.samples.forEach((s) => { if (S.builds[l.id + ":" + s.id]) x += 30; });
    return x;
  }
  function stars(l) {
    if (l.type === "project") { const n = l.steps.filter((_, i) => S.steps[l.id + ":" + i]).length; return [n >= 2, n >= 4, n === l.steps.length]; }
    return [!!S.learn[l.id], l.quiz.every((q, i) => S.quiz[qKey(l, q, i)]), l.mission.steps.every((_, i) => S.steps[l.id + ":" + i])];
  }
  const lessonDone = (l) => stars(l).every(Boolean);
  /* Projects: one "Apply it" task per world (40 XP) and milestones per project (60 XP). */
  const PJ = window.PROJECTS || [], APPLY = window.APPLY || {};
  const projOf = (id) => PJ.find((p) => p.id === id);
  const applyKey = (wid) => "apply:" + wid, msKey = (pid, i) => "ms:" + pid + ":" + i;
  const projApply = (p) => Object.keys(APPLY).filter((wid) => APPLY[wid][0] === p.id && worldOf(wid));
  const projDone = (p) => projApply(p).filter((wid) => S.steps[applyKey(wid)]).length + p.milestones.filter((_, i) => S.steps[msKey(p.id, i)]).length;
  const projTotal = (p) => projApply(p).length + p.milestones.length;
  const projectXP = () => Object.keys(APPLY).reduce((a, wid) => a + (S.steps[applyKey(wid)] ? 40 : 0), 0) + PJ.reduce((a, p) => a + p.milestones.reduce((b, _, i) => b + (S.steps[msKey(p.id, i)] ? 60 : 0), 0), 0);
  const totalXP = () => L.reduce((a, l) => a + lessonXP(l), 0) + projectXP();
  function checkRow(key, text, xp, onDone) {
    const id = "ck-" + key.replace(/[^a-z0-9]/gi, "-");
    const li = h("li"), cb = h("input", { type: "checkbox", id });
    cb.checked = !!S.steps[key];
    cb.onchange = () => { const on = cb.checked; award(() => { if (on) S.steps[key] = true; else delete S.steps[key]; }, on ? xp : 0, cb); if (onDone) onDone(); };
    li.append(h("label", { for: id }, cb, typeof text === "string" ? h("span", null, text) : text)); return li;
  }
  function applyCard(wid, onDone) {
    const a = APPLY[wid], p = a && projOf(a[0]); if (!p) return null;
    const box = h("div", { class: "apply", style: `--pc:${p.hue}` });
    box.append(h("div", { class: "apply-head" }, h("span", { class: "apply-tag" }, "🚀 Apply it"), h("b", null, p.emoji + " " + p.name), h("span", { class: "muted" }, "· 40 XP")));
    const ul = h("ul", { class: "mission-list" }); ul.append(checkRow(applyKey(wid), a[1], 40, onDone));
    box.append(ul, h("a", { class: "apply-link", href: "#", onclick: (e) => { e.preventDefault(); if (location.hash.length > 1) { mapTab = "projects"; try { localStorage.setItem(TAB_KEY, "projects"); } catch (er) { /* ignore */ } location.hash = ""; } else setTab("projects"); } }, "All " + p.name + " tasks →"));
    return box;
  }
  const threshold = (n) => 10 * n * n + 40 * n;
  function levelInfo(xp) {
    let n = 0; while (n < LEVELS.length - 1 && xp >= threshold(n + 1)) n++;
    const lo = n === 0 ? 0 : threshold(n), hi = threshold(n + 1);
    return { n: n + 1, title: LEVELS[n], lo, hi, pct: n === LEVELS.length - 1 ? 1 : (xp - lo) / (hi - lo) };
  }
  function streak() {
    const set = new Set(S.days || []); let c = 0; const d = new Date();
    if (!set.has(today())) d.setDate(d.getDate() - 1);
    for (;;) { const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (set.has(k)) { c++; d.setDate(d.getDate() - 1); } else break; }
    return c;
  }
  const pathLessons = (pth) => pth.worlds.flatMap((wid) => lessonsIn(wid));
  const pathDone = (pth) => pathLessons(pth).filter(lessonDone).length;
  const pathRank = (pth) => { const ls = pathLessons(pth), n = ls.length || 1, d = pathDone(pth); return pth.ranks ? pth.ranks[Math.min(pth.ranks.length - 1, Math.floor((d / n) * (pth.ranks.length - 1)))] : ""; };
  function recommendNext() {
    const base = PATHS.find((x) => x.id === "base"), top = PATHS.find((x) => x.id === "summit"), branches = PATHS.filter((x) => x.ranks);
    const firstOpen = (pth) => pathLessons(pth).find((l) => !lessonDone(l));
    const b = firstOpen(base);
    if (b) return { lesson: b, path: base, behind: null };
    const frac = (pth) => pathDone(pth) / (pathLessons(pth).length || 1);
    const order = branches.slice().sort((x, y) => frac(x) - frac(y));
    const spread = frac(order[order.length - 1]) - frac(order[0]);
    for (const pth of order) { const l = firstOpen(pth); if (l) return { lesson: l, path: pth, behind: spread > 0 ? pth : null }; }
    const s = firstOpen(top);
    return { lesson: s || L[L.length - 1], path: top, behind: null };
  }
  const currentLesson = () => recommendNext().lesson;

  function award(mutate, gained, el) {
    const before = levelInfo(totalXP()).n;
    const doneBefore = W.map((w) => lessonsIn(w.id).every(lessonDone));
    mutate();
    if (!S.days.includes(today())) S.days.push(today());
    save();
    if (gained > 0) { toast("+" + gained + " XP " + V().gift); burst(el, gained >= 15 ? 60 : 26); }
    const after = levelInfo(totalXP());
    renderHUD();
    const wDone = W.findIndex((w, i) => !doneBefore[i] && lessonsIn(w.id).every(lessonDone));
    if (wDone >= 0) setTimeout(() => modal(badgeSVG(W[wDone], true), "Wings earned!", "You completed " + W[wDone].name + ": " + W[wDone].skill + ". Your wings pin is in Wings & stats.", "Pin my wings"), 700);
    else if (after.n > before) setTimeout(() => modal(bitSVG(130, "party"), "Promotion! Level " + after.n, "You are now a " + after.title + ". Keep climbing.", "Fly on"), 700);
  }

  /* ---------- Art ---------- */
  function bitSVG(size, mood) {
    const happy = mood === "party", still = mood === "static";
    const eyes = happy
      ? '<path d="M44 62 q7 -9 14 0 M66 62 q7 -9 14 0" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>'
      : '<g class="blink"><ellipse cx="51" cy="60" rx="7" ry="9" fill="var(--ink)"/><ellipse cx="73" cy="60" rx="7" ry="9" fill="var(--ink)"/><circle cx="53.5" cy="56" r="2.6" fill="#fff"/><circle cx="75.5" cy="56" r="2.6" fill="#fff"/><circle cx="49" cy="64" r="1.3" fill="#fff"/><circle cx="71" cy="64" r="1.3" fill="#fff"/></g>';
    return `<svg viewBox="0 0 124 124" width="${size}" height="${size}" aria-hidden="true" class="${still ? "" : "bob"}">
      <ellipse cx="62" cy="116" rx="30" ry="5" fill="var(--ink)" opacity=".12"/>
      
      
      <rect x="22" y="94" width="20" height="14" rx="7" fill="var(--brand-deep)" stroke="var(--border)" stroke-width="3"/><rect x="82" y="94" width="20" height="14" rx="7" fill="var(--brand-deep)" stroke="var(--border)" stroke-width="3"/>
      <ellipse cx="14" cy="70" rx="8" ry="11" fill="var(--brand-soft)" stroke="var(--border)" stroke-width="3" class="${happy ? "floaty" : ""}"/><ellipse cx="110" cy="70" rx="8" ry="11" fill="var(--brand-soft)" stroke="var(--border)" stroke-width="3" class="${happy ? "floaty" : ""}"/>
      <rect x="16" y="30" width="92" height="74" rx="34" fill="var(--c-leaf)" stroke="var(--border)" stroke-width="3"/>
      <rect x="28" y="40" width="68" height="50" rx="24" fill="#FFFFFF" stroke="var(--border)" stroke-width="2.5"/>${vibe === "sky"
        ? `<ellipse cx="17" cy="66" rx="9" ry="14" fill="#B9774A" stroke="var(--border)" stroke-width="3"/><ellipse cx="107" cy="66" rx="9" ry="14" fill="#B9774A" stroke="var(--border)" stroke-width="3"/><path d="M17 50 C17 12 107 12 107 50 C96 40 28 40 17 50Z" fill="#C98656" stroke="var(--border)" stroke-width="3" stroke-linejoin="round"/><path d="M40 22 C52 16 72 16 84 22" fill="none" stroke="#E3B48C" stroke-width="3" stroke-linecap="round"/><g class="${still ? "" : "floaty"}"><path d="M20 38 H104" stroke="var(--border)" stroke-width="5" stroke-linecap="round"/><circle cx="47" cy="36" r="11" fill="var(--c-sky)" stroke="var(--border)" stroke-width="3"/><circle cx="77" cy="36" r="11" fill="var(--c-sky)" stroke="var(--border)" stroke-width="3"/><path d="M42 32 l4 -3 M72 32 l4 -3" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/><rect x="57" y="33" width="10" height="5" rx="2.5" fill="var(--border)"/></g>`
        : vibe === "spring"
        ? `<g class="${still ? "" : "floaty"}"><path d="M62 30 V18" stroke="var(--border)" stroke-width="3" stroke-linecap="round"/><path d="M62 20 C52 18 50 8 58 3 C66 6 68 14 62 20Z" fill="var(--c-leaf)" stroke="var(--border)" stroke-width="2.5" stroke-linejoin="round"/></g><g stroke="var(--border)" stroke-width="2"><circle cx="30" cy="34" r="7" fill="var(--brand)"/><circle cx="46" cy="28" r="6" fill="var(--c-sun)"/><circle cx="78" cy="28" r="6" fill="var(--c-violet)"/><circle cx="94" cy="34" r="7" fill="var(--brand)"/></g><g fill="#FFFFFF"><circle cx="30" cy="34" r="2.2"/><circle cx="46" cy="28" r="2"/><circle cx="78" cy="28" r="2"/><circle cx="94" cy="34" r="2.2"/></g>`
        : `<g class="${still ? "" : "floaty"}"><path d="M30 36 C36 10 70 2 96 18 C102 22 104 30 100 34 Z" fill="var(--brand)" stroke="var(--border)" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="34" r="7" fill="#FFFFFF" stroke="var(--border)" stroke-width="2.5"/></g><rect x="22" y="28" width="72" height="14" rx="7" fill="#FFFFFF" stroke="var(--border)" stroke-width="2.5"/>`}
      ${eyes}
      <ellipse cx="38" cy="74" rx="7" ry="4.5" fill="var(--blush)"/><ellipse cx="86" cy="74" rx="7" ry="4.5" fill="var(--blush)"/>
      ${vibe === "spring" ? "" : `<path d="M30 98 q32 12 64 0 v8 q-32 12 -64 0z" fill="var(--brand)" stroke="var(--border)" stroke-width="2.5"/><path d="M42 101 v9 M54 104 v9 M66 104 v9 M78 101 v9" stroke="#FFFFFF" stroke-width="3"/><rect x="76" y="100" width="10" height="20" rx="3" fill="var(--brand)" stroke="var(--border)" stroke-width="2.5" transform="rotate(-12 81 110)"/>`}<path d="M55 74 q3.5 ${happy ? 7 : 4} 7 0 q3.5 ${happy ? 7 : 4} 7 0" fill="${happy ? "var(--c-coral)" : "none"}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${happy ? '<g class="spinny"><path d="M104 14 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="var(--c-sun)" stroke="var(--border)" stroke-width="2"/></g><path d="M18 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="var(--c-pink)" stroke="var(--border)" stroke-width="2"/>' : ""}
    </svg>`;
  }
  const kawaii = () => `<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M9 15 q3 -4 6 0 M19 15 q3 -4 6 0" fill="none" stroke="var(--on-accent)" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="8" cy="20" rx="3.2" ry="2" fill="#fff" opacity=".7"/><ellipse cx="26" cy="20" rx="3.2" ry="2" fill="#fff" opacity=".7"/><path d="M13.5 20 q3.5 4 7 0" fill="none" stroke="var(--on-accent)" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  const GLYPHS = {
    box: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
    gear: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    tree: '<rect x="9" y="2.5" width="6" height="5" rx="1"/><rect x="2.5" y="16.5" width="6" height="5" rx="1"/><rect x="15.5" y="16.5" width="6" height="5" rx="1"/><path d="M12 7.5v4.5M5.5 16.5V12h13v4.5"/>',
    curve: '<path d="M3 20C9 20 9 4 21 4"/><circle cx="3" cy="20" r="1.6"/><circle cx="21" cy="4" r="1.6"/>',
    spark: '<path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z"/><path d="M19 17l.8 2.2 2.2.8-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/><circle cx="12" cy="12" r="2"/>',
    loop: '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 3.5V7h-3.5"/><circle cx="12" cy="12" r="2"/>',
    flag: '<path d="M5 21V3.5"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    pen: '<path d="M4 20l4.5-1L19 8.5 15.5 5 5 15.5z"/><path d="M13.5 7l3.5 3.5"/>',
    spring: '<path d="M4 4h16M4 20h16"/><path d="M12 4c-5 1.5 5 3 0 4.5s5 3 0 4.5 5 3 0 4.5"/><circle cx="12" cy="18" r="1.5"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.3 0 1.8-1 1.3-2-.6-1.2.2-2.5 1.5-2.5H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10.5" cy="7" r="1.3"/><circle cx="15.5" cy="7.5" r="1.3"/>',
    wave: '<path d="M2.5 12h2l2-6 3 12 3-15 3 15 3-9 1.5 3h1.5"/>',
    code: '<path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 16.5l9 5 9-5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>'
  };
  const glyph = (g, color) => `<svg viewBox="0 0 24 24" fill="none" stroke="${color || "currentColor"}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[g]}</svg>`;
  const starSVG = (on) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="${on ? "var(--c-sun)" : "var(--card-2)"}" stroke="var(--border)" stroke-width="2" stroke-linejoin="round"/></svg>`;
  function badgeSVG(w, on) {
    return `<svg viewBox="0 0 120 120" class="big" aria-hidden="true">
      <path d="M38 70 L26 112 L44 104 L52 118 L60 80Z M82 70 L94 112 L76 104 L68 118 L60 80Z" fill="var(--c-coral)" stroke="var(--border)" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="54" r="40" fill="${w.hue}" stroke="var(--border)" stroke-width="4"/>
      <circle cx="60" cy="54" r="30" fill="none" stroke="var(--on-accent)" stroke-width="2" stroke-dasharray="4 5" class="${on ? "spinny" : ""}"/>
      <g transform="translate(42 36) scale(1.5)" fill="none" stroke="var(--on-accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[w.glyph]}</g>
    </svg>`;
  }
  function worldArt(w) {
    const c = w.hue, b = 'stroke="var(--border)" stroke-width="2.5" stroke-linejoin="round"';
    const bg = `<rect width="180" height="150" fill="color-mix(in srgb, ${c} 22%, var(--card))"/><g class="drifty"><ellipse cx="40" cy="26" rx="18" ry="7" fill="var(--card)" ${b}/><ellipse cx="140" cy="18" rx="14" ry="6" fill="var(--card)" ${b}/></g>`;
    const art = {
      w1: `<rect x="40" y="50" width="100" height="80" rx="6" fill="var(--card)" ${b}/><rect x="48" y="58" width="84" height="12" rx="3" fill="${c}" ${b}/><rect x="48" y="76" width="24" height="46" rx="3" fill="var(--card-2)" ${b}/><g class="floaty"><rect x="78" y="76" width="54" height="20" rx="3" fill="var(--c-sun)" ${b}/></g><rect x="78" y="102" width="54" height="20" rx="3" fill="var(--card-2)" ${b}/>`,
      w2: `<g class="spinny" style="transform-origin:72px 85px"><circle cx="72" cy="85" r="30" fill="${c}" ${b}/><circle cx="72" cy="85" r="10" fill="var(--card)" ${b}/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="67" y="47" width="10" height="12" rx="2" fill="${c}" ${b} transform="rotate(${a} 72 85)"/>`).join("")}</g><g class="spinny" style="animation-direction:reverse;transform-origin:124px 60px"><circle cx="124" cy="60" r="18" fill="var(--c-coral)" ${b}/><circle cx="124" cy="60" r="6" fill="var(--card)" ${b}/></g>`,
      w3: `<path d="M90 50 V70 M50 82 V70 H130 V82 M90 70 V82" fill="none" ${b}/><rect x="70" y="30" width="40" height="22" rx="5" fill="${c}" ${b}/><g class="floaty"><rect x="30" y="82" width="40" height="22" rx="5" fill="var(--card)" ${b}/></g><rect x="70" y="82" width="40" height="22" rx="5" fill="var(--c-sun)" ${b}/><g class="floaty" style="animation-delay:-2s"><rect x="110" y="82" width="40" height="22" rx="5" fill="var(--card)" ${b}/></g><path d="M50 104 v12 M130 104 v12" ${b}/><circle cx="50" cy="122" r="6" fill="var(--c-pink)" ${b}/><circle cx="130" cy="122" r="6" fill="var(--c-pink)" ${b}/>`,
      w4: `<path d="M24 128 C 70 128, 70 40, 156 40" fill="none" stroke="var(--border)" stroke-width="3" stroke-dasharray="5 6"/><circle r="13" fill="${c}" ${b}><animateMotion dur="2.6s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.75;1" calcMode="spline" keySplines=".2 .8 .2 1;0 0 1 1" path="M24 128 C 70 128, 70 40, 156 40"/></circle>`,
      w5: `${Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, r = 8 + i * 2.6; return `<circle cx="${90 + Math.cos(a) * r}" cy="${80 + Math.sin(a) * r * .7}" r="${2 + (i % 4)}" fill="${["var(--c-sky)", "var(--c-pink)", "var(--c-sun)", "var(--c-mint)"][i % 4]}" stroke="var(--border)" stroke-width="1.5"><animate attributeName="r" values="${2 + (i % 4)};${4 + (i % 4)};${2 + (i % 4)}" dur="${1.5 + (i % 5) * .3}s" repeatCount="indefinite"/></circle>`; }).join("")}`,
      w6: `<path d="M10 140 L70 52 L96 86 L120 60 L172 140Z" fill="${c}" ${b}/><path d="M70 52 L60 68 L70 64 L78 72Z" fill="var(--card)" ${b}/>${["the", " cat", " sat"].map((t, i) => `<g class="floaty" style="animation-delay:${-i * 1.2}s"><rect x="${22 + i * 48}" y="${20 + (i % 2) * 10}" width="40" height="20" rx="6" fill="var(--card)" ${b}/><text x="${42 + i * 48}" y="${34 + (i % 2) * 10}" font-size="10" font-family="JetBrains Mono, monospace" text-anchor="middle" fill="var(--ink)">${t}</text></g>`).join("")}`,
      w7: `<ellipse cx="90" cy="128" rx="80" ry="12" fill="var(--c-sky)" ${b}/><path d="M60 125 Q90 70 120 125Z" fill="${c}" ${b}/><g class="spinny" style="transform-origin:90px 66px"><circle cx="90" cy="66" r="34" fill="none" stroke="var(--border)" stroke-width="2.5" stroke-dasharray="6 6"/><circle cx="124" cy="66" r="7" fill="var(--c-sun)" ${b}/><circle cx="56" cy="66" r="7" fill="var(--c-pink)" ${b}/></g>`,
      w9: `<path d="M20 120 H160" stroke="var(--border)" stroke-width="3"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${28 + i * 28}" y="${30 + i * 14}" width="${30 + (i % 2) * 20}" height="14" rx="5" fill="${i % 2 ? "var(--card)" : c}" ${b}><animate attributeName="x" values="${28 + i * 28};${40 + i * 28};${28 + i * 28}" dur="2.4s" begin="${i * .15}s" repeatCount="indefinite"/></rect>`).join("")}<line x1="96" y1="20" x2="96" y2="128" stroke="var(--c-coral)" stroke-width="3"><animate attributeName="x1" values="30;160;30" dur="4s" repeatCount="indefinite"/><animate attributeName="x2" values="30;160;30" dur="4s" repeatCount="indefinite"/></line>`,
      w10: `<circle cx="90" cy="78" r="48" fill="var(--card)" ${b}/>${[0, 60, 120, 180, 240, 300].map((a, i) => `<circle cx="${90 + Math.cos(a * Math.PI / 180) * 30}" cy="${78 + Math.sin(a * Math.PI / 180) * 30}" r="11" fill="${["var(--c-coral)", "var(--c-sun)", "var(--c-lime)", "var(--c-teal)", "var(--c-indigo)", "var(--c-rose)"][i]}" ${b}/>`).join("")}<g class="floaty"><path d="M128 40 l26 -22 l8 8 l-26 22z" fill="var(--c-sun)" ${b}/><path d="M128 40 l-6 14 l14 -6z" fill="${c}" ${b}/></g>`,
      w11: `<rect x="30" y="92" width="120" height="34" rx="6" fill="var(--card)" ${b}/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${34 + i * 16.5}" y="96" width="13" height="26" rx="2" fill="${i % 3 === 1 ? c : "var(--card-2)"}" ${b}/>`).join("")}<g class="spinny" style="transform-origin:90px 52px"><path d="M90 26 L113 39 L113 65 L90 78 L67 65 L67 39Z" fill="${c}" ${b}/><path d="M90 26 L90 52 L113 65 M90 52 L67 65" fill="none" ${b}/></g>`,
      w12: `<rect x="34" y="30" width="112" height="92" rx="10" fill="var(--card)" ${b}/><text x="48" y="56" font-size="12" font-family="JetBrains Mono, monospace" fill="var(--ink)">{</text><text x="60" y="74" font-size="11" font-family="JetBrains Mono, monospace" fill="var(--ink)">"ok": true</text><text x="48" y="92" font-size="12" font-family="JetBrains Mono, monospace" fill="var(--ink)">}</text><g class="floaty"><circle cx="138" cy="108" r="18" fill="${c}" ${b}/><path d="M129 108 l6 6 l12 -12" fill="none" stroke="var(--on-accent)" stroke-width="3.5" stroke-linecap="round"/></g>`,
      w13: `${[0, 1, 2].map((i) => `<path d="M40 ${70 + i * 18} l50 -24 l50 24 l-50 24z" fill="${i === 0 ? c : "var(--card)"}" ${b} class="${i === 0 ? "floaty" : ""}"/>`).join("")}<circle cx="146" cy="36" r="12" fill="var(--c-sun)" ${b}/><path d="M146 48 V64" ${b}/>`,
      w14: `<path d="M18 80 Q90 20 162 80 Q90 140 18 80Z" fill="var(--card)" ${b}/><circle cx="90" cy="80" r="26" fill="${c}" ${b}/><circle cx="90" cy="80" r="11" fill="var(--on-accent)"/><circle cx="96" cy="74" r="4" fill="var(--card)"/>${[0, 1, 2].map((i) => `<path d="M${140 + i * 8} ${40 - i * 4} q6 -6 0 -12" fill="none" stroke="var(--c-pink)" stroke-width="3" stroke-linecap="round"><animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="${i * .3}s" repeatCount="indefinite"/></path>`).join("")}`,
      w15: `<path d="M50 130 V62 h16 v-14 h14 v14 h20 v-14 h14 v14 h16 V130z" fill="var(--card)" ${b}/><path d="M84 130 v-26 a6 6 0 0 1 12 0 v26" fill="var(--card-2)" ${b}/><g class="floaty"><path d="M90 20 l22 8 v16 c0 12 -9 20 -22 24 c-13 -4 -22 -12 -22 -24 v-16z" fill="${c}" ${b}/><path d="M80 44 l7 7 l13 -13" fill="none" stroke="var(--on-accent)" stroke-width="3.5" stroke-linecap="round"/></g>`,
      w16: `<path d="M0 120 Q45 100 90 118 T180 112 V150 H0Z" fill="var(--c-sun)" ${b}/><g class="floaty"><circle cx="78" cy="62" r="26" fill="var(--card)" ${b}/><circle cx="78" cy="62" r="17" fill="${c}" ${b}/><path d="M97 81 L118 102" stroke="var(--border)" stroke-width="7" stroke-linecap="round"/></g><path d="M130 40 h28 v20 h-12 l-8 8 v-8 h-8z" fill="var(--card)" ${b}/>`,
      w17: `<rect x="34" y="24" width="112" height="104" rx="10" fill="var(--card)" ${b}/><rect x="46" y="36" width="88" height="12" rx="3" fill="${c}" ${b}/><rect x="46" y="56" width="40" height="30" rx="3" fill="var(--card-2)" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 3"/><rect x="94" y="56" width="40" height="30" rx="3" fill="var(--card-2)" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 3"/><rect x="46" y="94" width="88" height="22" rx="3" fill="var(--card-2)" stroke="var(--border)" stroke-width="2" stroke-dasharray="4 3"/><path d="M60 24 V128 M90 24 V128 M120 24 V128" stroke="var(--c-pink)" stroke-width="1.5" opacity=".6"/>`,
      w18: `${[0, 1, 2, 3, 4].map((i) => `<rect x="${28 + i * 26}" y="${40 + (i % 2) * 8}" width="22" height="70" rx="8" fill="${["var(--c-coral)", "var(--c-sun)", "var(--c-leaf)", "var(--c-sky)", "var(--c-violet)"][i]}" ${b}/>`).join("")}<g class="floaty"><text x="90" y="138" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="var(--ink)">Aa</text></g>`,
      w19: `<rect x="22" y="40" width="64" height="80" rx="10" fill="var(--card)" ${b}/><rect x="32" y="52" width="44" height="10" rx="3" fill="${c}" ${b}/><rect x="32" y="96" width="44" height="14" rx="7" fill="var(--brand)" ${b}/><path d="M92 80 H118" stroke="var(--border)" stroke-width="3" stroke-dasharray="4 4"/><path d="M114 74 l8 6 -8 6" fill="none" stroke="var(--border)" stroke-width="3"/><g class="floaty"><rect x="124" y="46" width="40" height="68" rx="8" fill="var(--card-2)" ${b}/><text x="144" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--ink)">24px</text><text x="144" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="var(--ink)">#5F8C</text></g>`,
      w20: `${[0, 1, 2].map((i) => `<rect x="${40 + i * 12}" y="${34 + i * 22}" width="100" height="44" rx="10" fill="${["var(--card)", "var(--card-2)", c][i]}" ${b}/>`).join("")}<rect x="90" y="96" width="38" height="14" rx="7" fill="var(--brand)" ${b}/><text x="54" y="58" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--ink)">--color</text>`,
      w21: `<rect x="24" y="36" width="54" height="80" rx="8" fill="var(--card)" ${b}/><path d="M34 52h34M34 64h34M34 76h20" stroke="var(--border)" stroke-width="3"/><path d="M84 76 H104" stroke="var(--border)" stroke-width="3" stroke-dasharray="4 4"/><g class="floaty"><rect x="108" y="44" width="52" height="64" rx="8" fill="${c}" ${b}/><text x="134" y="82" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="var(--on-accent)">HTML</text></g>`,
      w22: `<g class="spinny" style="transform-origin:90px 78px"><circle cx="90" cy="78" r="40" fill="none" stroke="var(--border)" stroke-width="3" stroke-dasharray="8 8"/></g>${[[90, 38], [130, 78], [90, 118], [50, 78]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="${["var(--c-sun)", c, "var(--c-pink)", "var(--c-leaf)"][i]}" ${b}/>`).join("")}`,
      w23: `<path d="M30 40 h40 l8 10 h72 v74 h-120z" fill="${c}" ${b}/><rect x="44" y="64" width="40" height="28" rx="5" fill="var(--card)" ${b}/><rect x="94" y="64" width="40" height="28" rx="5" fill="var(--card)" ${b}/><rect x="44" y="98" width="90" height="16" rx="5" fill="var(--card-2)" ${b}/>`,
      w24: `<path d="M90 24 l40 14 v30 c0 26 -18 44 -40 52 c-22 -8 -40 -26 -40 -52 v-30z" fill="${c}" ${b}/><path d="M72 76 l12 12 l24 -26" fill="none" stroke="var(--on-accent)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
      w26: `<path d="M20 130 L70 60 L95 95 L120 70 L165 130Z" fill="color-mix(in srgb, ${c} 55%, var(--card))" ${b}/><g class="floaty"><circle cx="120" cy="44" r="20" fill="var(--card)" ${b}/><circle cx="120" cy="44" r="9" fill="${c}" ${b}/><circle cx="120" cy="44" r="3.5" fill="var(--ink)"/></g>`,
      w27: `<path d="M0 120 Q90 100 180 120 V150 H0Z" fill="color-mix(in srgb, ${c} 60%, var(--card))" ${b}/><g class="floaty"><rect x="40" y="40" width="100" height="44" rx="14" fill="var(--card)" ${b}/><path d="M60 84 l-6 14 18 -14" fill="var(--card)" ${b}/><path d="M56 56 h54 M56 68 h36" stroke="var(--ink-3)" stroke-width="5" stroke-linecap="round"/></g><path d="M30 120 v-14 M28 108 q-6 -6 0 -12 q6 6 0 12 M150 118 v-12" stroke="var(--border)" stroke-width="2.5" fill="${c}"/>`,
      w28: `<path d="M0 105 Q45 90 90 105 T180 105 V150 H0Z" fill="color-mix(in srgb, var(--c-sky) 55%, var(--card))" ${b}/><g class="floaty"><rect x="44" y="34" width="92" height="64" rx="12" fill="var(--card)" ${b}/><rect x="56" y="46" width="68" height="12" rx="6" fill="var(--card-2)" ${b}/><rect x="56" y="66" width="68" height="12" rx="6" fill="var(--card-2)" ${b}/><rect x="90" y="84" width="34" height="10" rx="5" fill="${c}" ${b}/></g>`,
      w29: `<path d="M10 130 V96 H50 V72 H130 V96 H170 V130Z" fill="color-mix(in srgb, ${c} 55%, var(--card))" ${b}/><g class="floaty"><rect x="58" y="22" width="16" height="40" rx="3" fill="${c}" ${b}/><rect x="82" y="34" width="16" height="28" rx="3" fill="var(--c-sky)" ${b}/><rect x="106" y="14" width="16" height="48" rx="3" fill="var(--brand)" ${b}/></g>`,
      w30: `<path d="M0 100 Q30 88 60 100 T120 100 T180 100 V150 H0Z" fill="color-mix(in srgb, var(--c-sky) 50%, var(--card))" ${b}/><path d="M0 118 Q30 106 60 118 T120 118 T180 118 V150 H0Z" fill="color-mix(in srgb, ${c} 45%, var(--card))" ${b}/><g class="floaty"><path d="M90 24 C112 24 120 40 120 56 C120 78 100 88 90 92 C80 88 60 78 60 56 C60 40 68 24 90 24Z" fill="var(--card)" ${b}/><path d="M78 56 l8 8 16 -16" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      w25: `<rect x="26" y="34" width="84" height="84" rx="10" fill="var(--c-ink, #24352C)" stroke="var(--border)" stroke-width="2.5"/><path d="M40 56 l10 8 -10 8 M58 76 h20" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><g class="floaty"><rect x="104" y="58" width="56" height="56" rx="16" fill="${c}" stroke="var(--border)" stroke-width="2.5"/><circle cx="122" cy="84" r="4" fill="var(--ink)"/><circle cx="142" cy="84" r="4" fill="var(--ink)"/><path d="M124 96 q8 6 16 0" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/></g>`,
      w8: `<path d="M20 140 L90 34 L160 140Z" fill="${c}" ${b}/><path d="M90 34 L76 56 L90 50 L104 56Z" fill="var(--card)" ${b}/><path d="M90 34 V8" ${b}/><g class="floaty"><path d="M90 8 h26 l-6 6 l6 6 h-26z" fill="var(--c-coral)" ${b}/></g>`
    };
    return `<svg viewBox="0 0 180 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}${art[w.id] || ""}</svg>`;
  }

  /* ---------- HUD ---------- */
  function renderHUD() {
    const xp = totalXP(), li = levelInfo(xp);
    $("#lvlNum").textContent = li.n;
    $("#lvlTitle").textContent = li.title;
    $("#xpFill").style.width = Math.round(li.pct * 100) + "%";
    $("#xpNum").textContent = li.n === LEVELS.length ? xp + " XP · max level" : xp + " / " + li.hi + " XP";
    $("#streak").textContent = streak();
    $("#starCount").textContent = L.reduce((a, l) => a + stars(l).filter(Boolean).length, 0);
  }

  /* ---------- Toast, modal, confetti ---------- */
  function toast(t) { const z = $("#toasts"); const e = h("div", { class: "toast" }, t); z.append(e); setTimeout(() => e.remove(), 2300); }
  function modal(svg, title, text, cta) {
    const m = h("div", { class: "modal", role: "dialog", "aria-modal": "true", "aria-label": title });
    m.innerHTML = `<div class="card">${svg}<h2>${esc(title)}</h2><p>${esc(text)}</p><button class="btn primary" type="button">${esc(cta)}</button></div>`;
    const close = () => m.remove();
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".btn")) close(); });
    document.addEventListener("keydown", function k(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", k); } });
    document.body.append(m); $(".btn", m).focus(); burst(null, 140);
  }
  let confetti = [], confStop = null;
  function burst(el, n) {
    if (reduce()) return;
    const cv = $("#confetti"); const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 3, width: 0, height: 0 };
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ["--c-coral", "--c-sun", "--c-mint", "--c-pink", "--c-sky", "--c-violet"].map(cssVar);
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 7; confetti.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4, r: Math.random() * 6, w: 5 + Math.random() * 5, c: cols[i % cols.length], life: 70 + Math.random() * 40, spin: Math.random() * .4 - .2 }); }
    if (confStop) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    confStop = loop(() => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      confetti = confetti.filter((p) => p.life-- > 0);
      for (const p of confetti) { p.vy += .22; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.spin; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.min(1, p.life / 30); if (p.w > 7.5) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2.2, 0, 6.283); ctx.fill(); } else ctx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); ctx.restore(); }
      if (!confetti.length) { confStop(); confStop = null; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    });
  }

  /* ---------- Map ---------- */
  function cheer(done) {
    const n = L.length, c = V().cheer;
    return done === 0 ? c[0] : done === n ? c[4] : done < 5 ? c[1] : done < n / 2 ? c[2] : c[3];
  }
  function stickers() {
    const host = $("#stickers"); if (!host) return;
    host.innerHTML = "";
    if (reduce()) return;
    let mix;
    if (vibe === "sky") {
      const cloud = '<path d="M6 17h12a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6-1.4A4.2 4.2 0 0 0 6 17z" fill="#FFFFFF" stroke="#C7DDF0" stroke-width="1.2"/>';
      const plane = '<path d="M2.5 11.5 21.5 4 15 20.5l-3.8-6.3z" fill="#FFFFFF" stroke="var(--border)" stroke-width="1.2" stroke-linejoin="round"/><path d="M11.2 14.2 21.5 4" stroke="var(--border)" stroke-width="1.2"/>';
      const star = '<path d="M12 4l1.8 6.2L20 12l-6.2 1.8L12 20l-1.8-6.2L4 12l6.2-1.8z" fill="var(--c-sun)" opacity=".85"/>';
      mix = [[cloud, 34, 26], [cloud, 26, 20], [plane, 18, 8], [cloud, 40, 24], [star, 10, 6], [cloud, 28, 20], [plane, 16, 8], [cloud, 36, 24], [star, 10, 6], [cloud, 24, 18], [plane, 18, 8], [cloud, 30, 22]];
      mix.forEach(([shape, min, range], i) => {
        const big = min + Math.random() * range;
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", big); svg.setAttribute("height", big);
        svg.innerHTML = shape; svg.classList.add(shape === plane ? "fly" : "cloudy");
        svg.style.top = (6 + (i / mix.length) * 86 + Math.random() * 4) + "%"; svg.style.left = "0";
        const dur = shape === plane ? 16 + Math.random() * 10 : 50 + Math.random() * 40;
        svg.style.animationDuration = dur + "s"; svg.style.animationDelay = -Math.random() * dur + "s";
        host.append(svg);
      });
      return;
    }
    if (vibe === "spring") {
      const petal = '<path d="M12 3c4 3 5 9 0 18c-5-9-4-15 0-18z" fill="var(--brand)" opacity=".85"/>';
      const flower = '<g stroke="var(--border)" stroke-width="1"><circle cx="12" cy="6" r="4" fill="#FFFFFF"/><circle cx="18" cy="11" r="4" fill="#FFFFFF"/><circle cx="15" cy="18" r="4" fill="#FFFFFF"/><circle cx="9" cy="18" r="4" fill="#FFFFFF"/><circle cx="6" cy="11" r="4" fill="#FFFFFF"/><circle cx="12" cy="12" r="3.2" fill="var(--c-sun)"/></g>';
      const leaf = '<path d="M4 20C4 9 11 4 20 4c0 9-5 16-16 16z" fill="var(--c-leaf)" opacity=".85"/><path d="M5 19L18 6" stroke="#FFFFFF" stroke-width="1.2" opacity=".7"/>';
      const dot = '<circle cx="12" cy="12" r="5" fill="var(--c-sun)" opacity=".7"/>';
      mix = [[petal, 14, 12], [petal, 12, 10], [flower, 16, 8], [leaf, 14, 10], [petal, 12, 12], [dot, 6, 6], [petal, 14, 10], [flower, 14, 8], [leaf, 12, 10], [petal, 12, 12], [dot, 6, 6], [petal, 14, 10], [flower, 16, 8], [petal, 12, 12]];
    } else {
      const flake = '<g fill="none" stroke="#B8D6EA" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3 10l3.3-1-1-3.3M21 14l-3.3 1 1 3.3M3 14l3.3 1-1 3.3M21 10l-3.3-1 1-3.3"/></g>';
      const dot = '<circle cx="12" cy="12" r="6" fill="#FFFFFF" stroke="#C9DFEE" stroke-width="2"/>';
      const star = '<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="var(--c-sun)" stroke="var(--border)" stroke-width="1.2"/>';
      const gift = '<rect x="4" y="9" width="16" height="12" rx="2" fill="var(--brand)" stroke="var(--border)" stroke-width="1.4"/><rect x="3" y="6" width="18" height="4" rx="1.5" fill="var(--c-leaf)" stroke="var(--border)" stroke-width="1.4"/><path d="M12 6v15" stroke="var(--c-sun)" stroke-width="2.4"/><path d="M12 6c-2-4-6-3-4 0M12 6c2-4 6-3 4 0" fill="none" stroke="var(--c-sun)" stroke-width="1.6"/>';
      mix = [flake, dot, flake, dot, flake, star, dot, flake, gift, dot, flake, dot, star, flake, dot, flake, dot, flake].map((s) => [s, s === flake ? 16 : s === dot ? 6 : 16, s === flake ? 18 : s === dot ? 8 : 8]);
    }
    mix.forEach(([shape, min, range]) => {
      const big = min + Math.random() * range;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", big); svg.setAttribute("height", big);
      svg.innerHTML = shape;
      svg.style.left = Math.random() * 92 + "%"; svg.style.top = "0";
      svg.style.animationDuration = 14 + Math.random() * 14 + "s"; svg.style.animationDelay = -Math.random() * 28 + "s";
      host.append(svg);
    });
  }
  function lights() {
    const host = $("#lights"); if (!host) return;
    if (vibe === "sky") {
      const n = 32, cols = ["var(--c-sky)", "var(--c-sun)"];
      host.innerHTML = '<svg viewBox="0 0 1000 18" preserveAspectRatio="none" aria-hidden="true"><path d="M0 9 H1000" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="14 10" vector-effect="non-scaling-stroke"/></svg>';
      const row = document.createElement("div");
      row.style.cssText = "position:absolute;inset:0;display:flex;justify-content:space-around;align-items:center";
      for (let i = 0; i < n; i++) { const b = document.createElement("span"); b.className = "bulb"; b.style.cssText = `width:8px;height:8px;border-radius:50%;border:1.5px solid var(--border);background:${cols[i % 2]};animation-delay:${-(i % 8) * .3}s;flex:none`; row.append(b); }
      host.append(row);
      return;
    }
    if (vibe === "spring") {
      const n = 26, cols = ["var(--brand)", "var(--c-sun)", "var(--c-leaf)", "var(--c-sky)", "var(--c-violet)"];
      const flags = Array.from({ length: n }, (_, i) => { const x = (i + 0.5) * 1000 / n, y = 2 + 3 * Math.sin((i / n) * Math.PI * 2); return `<path d="M${x - 11} ${y} L${x + 11} ${y} L${x} ${y + 15}Z" fill="${cols[i % cols.length]}" stroke="var(--border)" stroke-width="1.2" vector-effect="non-scaling-stroke"/>`; }).join("");
      host.innerHTML = `<svg viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" style="height:20px"><path d="M0 2 Q250 8 500 2 T1000 2" fill="none" stroke="var(--border)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>${flags}</svg>`;
      return;
    }
    const n = 40, cols = ["var(--brand)", "var(--c-sun)", "var(--c-leaf)", "var(--c-sky)"];
    host.innerHTML = '<svg viewBox="0 0 1000 18" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2 ' + Array.from({ length: n }, (_, i) => `Q${(i + .5) * 1000 / n} 10 ${(i + 1) * 1000 / n} 2`).join(" ") + '" fill="none" stroke="var(--border)" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>';
    const row = document.createElement("div");
    row.style.cssText = "position:absolute;inset:0;display:flex;justify-content:space-around;align-items:flex-start;padding-top:5px";
    for (let i = 0; i < n; i++) { const b = document.createElement("span"); b.className = "bulb"; b.style.cssText = `width:7px;height:10px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;border:1.5px solid var(--border);background:${cols[i % 4]};animation-delay:${-(i % 5) * .5}s;flex:none`; row.append(b); }
    host.append(row);
  }
  function paintVibeBtn() {
    const b = $("#vibeBtn"); if (!b) return;
    const other = VIBE_ORDER[(VIBE_ORDER.indexOf(vibe) + 1) % VIBE_ORDER.length];
    b.textContent = V().icon;
    b.setAttribute("aria-label", `Theme: ${V().name}. Switch to ${VIBES[other].name}`);
    b.title = `Switch to the ${VIBES[other].name} theme`;
  }
  function setVibe(v) {
    vibe = v; document.documentElement.dataset.vibe = v;
    try { localStorage.setItem(VIBE_KEY, v); } catch (e) { /* ignore */ }
    stickers(); lights(); paintVibeBtn();
    $("#brandMark").innerHTML = bitSVG(38, "static");
    const y = window.scrollY; route(); window.scrollTo(0, y);
    toast(V().icon + " " + V().name + " theme");
  }

  const OFFS = [0, 90, 120, 60, -40, -110, -90, 10];
  const TAB_KEY = "craftpilot-maptab";
  let mapTab = (() => { try { const t = localStorage.getItem(TAB_KEY); if (t === "flight" || t === "overview" || t === "projects" || PATHS.some((x) => x.id === t)) return t; } catch (e) { /* ignore */ } return "flight"; })();
  function setTab(t, worldId) {
    mapTab = t; try { localStorage.setItem(TAB_KEY, t); } catch (e) { /* ignore */ }
    renderMap();
    const target = worldId ? document.getElementById("world-" + worldId) : $("#pathTabs");
    if (target) target.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "start" });
  }
  function renderMap() {
    const rec = recommendNext(), cur = rec.lesson;
    const xp = totalXP(), done = L.filter(lessonDone).length;
    const say = rec.behind ? V().behind(rec.behind.label, rec.behind.emoji) : cheer(done);
    const root = $("#view");
    root.innerHTML = `
      <section class="wrap hero">
        <div>
          <span class="eyebrow">${V().eyebrow} · ${done} of ${L.length} stops cleared</span>
          <h1>Learn it by hand. <em>Fly it with AI.</em></h1>
          <p class="hero-lede">Craft the fundamentals yourself at Flight School, then grow your creative, UX, UI design, architecture and AI skills side by side, and learn to pilot AI to build real products. All five paths land at Portfolio Peak.</p>
          <div class="hero-actions">
            <a class="btn primary" href="#${cur.id}">${xp ? "Continue" : "Start"}: ${esc(cur.title)} →</a>
            <a class="btn wide-only" href="#journey">Logbook</a>
            <a class="btn wide-only" href="#badges">Wings & stats</a>
          </div>
        </div>
        <div class="hero-bit"><div class="say">${esc(say)}</div>${bitSVG(160)}</div>
      </section>
      <nav class="wrap ptabs" id="pathTabs" aria-label="Paths"></nav>
      <div class="wrap ptabbody" id="mapBody"></div>
      <footer class="wrap foot">Progress saves to this browser${cloud ? " and your account" : ""}. ${V().foot} Break things, then rebuild them.</footer>`;
    const tabs = $("#pathTabs");
    [["flight", "🗺️ Flight map"], ["overview", "Overview"]].concat(PATHS.map((x) => [x.id, pathIcon(x) + " " + (x.label || x.name)]), PJ.length ? [["projects", "🚀 Projects"]] : []).forEach(([id, label]) => {
      const b = h("button", { type: "button", "aria-pressed": String(mapTab === id) }, label);
      b.onclick = () => setTab(id);
      tabs.append(b);
    });
    const body = $("#mapBody");
    if (mapTab === "flight") renderFlightMap(body, rec);
    else if (mapTab === "overview") renderOverview(body, rec);
    else if (mapTab === "projects") renderProjects(body);
    else { const pth = PATHS.find((x) => x.id === mapTab); body.append(pathCard(pth, rec, false)); renderWorlds(body, pth, cur); drawTrails(); }
  }
  const progHTML = (d, n, hue) => `<span class="pprog"><span class="bar"><i style="width:${n ? (d / n) * 100 : 0}%;background:${hue}"></i></span><span class="tabnum">${d} / ${n} stops</span></span>`;
  function pathCard(pth, rec, withList) {
    const ls = pathLessons(pth), d = pathDone(pth), isRec = rec.path === pth.id || rec.path === pth;
    const firstOpen = ls.find((l) => !lessonDone(l));
    const card = h("section", { class: "pcard" + (isRec && withList && pth.ranks ? " rec" : ""), style: `--pc:${pth.hue}`, id: "p-" + pth.id });
    card.innerHTML = `${isRec && withList && pth.ranks ? `<span class="pribbon">Next waypoint</span>` : ""}
      <div class="pcard-head"><span class="picon" aria-hidden="true">${pathIcon(pth)}</span><h2>${esc(pth.name)}</h2>
        ${pth.tag ? `<span class="pchip" style="background:${pth.hue}">${esc(pth.tag)}</span>` : `<span class="pchip" style="background:${pth.hue}">Rank: ${esc(pathRank(pth))}</span>`}
        ${progHTML(d, ls.length, pth.hue)}</div>
      <p class="muted">${esc(pth.blurb)}</p>`;
    if (withList) {
      if (pth.id === "base") {
        const tiles = h("div", { class: "ptiles" });
        pth.worlds.map(worldOf).forEach((w) => {
          const wl = lessonsIn(w.id), wd = wl.filter(lessonDone).length;
          const t = h("button", { type: "button", class: "ptile" + (wd === wl.length ? " done" : "") }, h("b", null, w.name), h("span", null, `${w.skill} · ${wd}/${wl.length}${wd === wl.length ? " ✓" : ""}`));
          t.onclick = () => setTab(pth.id, w.id);
          tiles.append(t);
        });
        card.append(tiles);
      } else if (pth.id === "summit") {
        const grid = h("div", { class: "pproj" });
        ls.forEach((l) => grid.append(h("a", { href: "#" + l.id, class: lessonDone(l) ? "done" : "" }, h("b", null, l.title + (lessonDone(l) ? " ✓" : "")), h("span", null, CAP_MIX[l.id] || ""))));
        card.append(grid, h("p", { class: "muted", style: "font-size:.85rem" }, "🎨 🖌️ 🏛️ 🤖 show how much each project draws on each path."));
      } else {
        const ol = h("ol", { class: "prows" });
        pth.worlds.map(worldOf).forEach((w) => {
          const wl = lessonsIn(w.id), wd = wl.filter(lessonDone).length, has = wl.includes(rec.lesson), all = wd === wl.length;
          const row = h("button", { type: "button", class: "prow" + (all ? " done" : "") + (has ? " next" : "") }, h("i", { style: `background:${w.hue}` }), h("b", null, w.name),
            has ? h("span", { class: "pnext" }, "Next") : null, h("span", { class: "st" + (all ? " ok" : wd ? " part" : "") }, `${wd}/${wl.length}${all ? " ✓" : ""}`));
          row.onclick = () => setTab(pth.id, w.id);
          ol.append(h("li", null, row));
        });
        card.append(ol);
      }
      if (firstOpen && pth.id !== "summit") card.append(h("a", { class: "btn" + (isRec ? " primary" : ""), href: "#" + firstOpen.id, style: "justify-self:start" }, `Continue ${pth.label || pth.name}: ${firstOpen.title} →`));
    }
    return card;
  }
  function renderOverview(body, rec) {
    const branches = PATHS.filter((x) => x.ranks), n = branches.length, cols = n > 3 ? 2 : n, xs = Array.from({ length: cols }, (_, i) => ((i + 0.5) / cols) * 100);
    const fork = `<svg class="pfork" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M50 0 V14 ${xs.map((x) => `M50 14 C50 26 ${x} 18 ${x} 40`).join(" ")}" fill="none" stroke="var(--ink-3)" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
    const merge = `<svg class="pfork" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="${xs.map((x) => `M${x} 0 C${x} 22 50 14 50 26`).join(" ")} M50 26 V40" fill="none" stroke="var(--ink-3)" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
    body.append(pathCard(PATHS.find((x) => x.id === "base"), rec, true));
    body.insertAdjacentHTML("beforeend", fork);
    body.append(h("div", { class: "pcols", style: `--ncols:${cols}` }, ...branches.map((b) => pathCard(b, rec, true))));
    body.insertAdjacentHTML("beforeend", merge);
    body.append(pathCard(PATHS.find((x) => x.id === "summit"), rec, true));
    if (PJ.length) {
      const card = h("section", { class: "pcard", style: "--pc:var(--brand);margin-top:22px" });
      card.innerHTML = `<div class="pcard-head"><span class="picon" aria-hidden="true">🚀</span><h2>Your projects</h2><span class="pchip" style="background:var(--brand-soft)">Learn here, apply there</span></div><p class="muted">Every world has an “Apply it” task in one of your real apps. Together they become your portfolio.</p>`;
      const grid = h("div", { class: "pproj" });
      PJ.forEach((p) => { const d = projDone(p), n = projTotal(p); const b = h("button", { type: "button", class: "pjmini" + (d === n ? " done" : ""), style: `--pc:${p.hue}` }, h("b", null, p.emoji + " " + p.name), h("span", null, p.role), h("span", { class: "pprog" }, h("span", { class: "bar" }, h("i", { style: `width:${n ? (d / n) * 100 : 0}%;background:${p.hue}` })), h("span", { class: "tabnum" }, `${d} / ${n}`))); b.onclick = () => setTab("projects"); grid.append(b); });
      card.append(grid); body.append(card);
    }
  }
  /* ---------- Flight map: Flight School airfield, four routes over the islands, landing at Portfolio Peak ---------- */
  let mapPortrait = null;
  function renderFlightMap(body, rec) {
    const portrait = window.innerWidth < 720; mapPortrait = portrait;
    const VW = portrait ? 880 : 1200, VH = portrait ? 2060 : 920, wob = portrait ? 0 : 1;
    const G = portrait
      ? { school: [100, 265, 430], b0: 640, b1: 1800, peak: 1910, lanes: [100, 270, 440, 610, 780], mid: 440, start: 10 }
      : { school: [80, 180, 280], b0: 400, b1: 1010, peak: 1115, lanes: [115, 285, 455, 625, 795], mid: 455, start: 0 };
    const P = (along, across) => (portrait ? [across, along] : [along, across]);
    const base = PATHS.find((x) => x.id === "base"), top = PATHS.find((x) => x.id === "summit"), branches = PATHS.filter((x) => x.ranks);
    const nodes = {};
    base.worlds.forEach((wid, i) => { nodes[wid] = { pth: base, pt: P(G.school[i], G.mid + wob * (i % 2 ? -46 : 46)) }; });
    branches.forEach((pth, li) => {
      const n = pth.worlds.length;
      pth.worlds.forEach((wid, i) => { const a = G.b0 + (n === 1 ? 0 : (i / (n - 1)) * (G.b1 - G.b0)); nodes[wid] = { pth, pt: P(a, G.lanes[li] + wob * (i % 2 ? 26 : -26)) }; });
    });
    const peakPt = P(G.peak, G.mid);
    const wDone = (wid) => lessonsIn(wid).every(lessonDone);
    const curve = ([ax, ay], [bx, by]) => portrait ? `M${ax} ${ay} C${ax} ${(ay + by) / 2} ${bx} ${(ay + by) / 2} ${bx} ${by}` : `M${ax} ${ay} C${(ax + bx) / 2} ${ay} ${(ax + bx) / 2} ${by} ${bx} ${by}`;
    const segs = [];
    const lastSchool = base.worlds[base.worlds.length - 1];
    for (let i = 1; i < base.worlds.length; i++) segs.push([base.worlds[i - 1], base.worlds[i], base]);
    branches.forEach((pth) => { segs.push([lastSchool, pth.worlds[0], pth]); for (let i = 1; i < pth.worlds.length; i++) segs.push([pth.worlds[i - 1], pth.worlds[i], pth]); segs.push([pth.worlds[pth.worlds.length - 1], "peak", pth]); });
    const ptOf = (id) => (id === "peak" ? peakPt : nodes[id].pt);
    let routes = "";
    segs.forEach(([a, b, pth]) => { const d = curve(ptOf(a), ptOf(b)); routes += `<path d="${d}" class="fm-route"/>${wDone(a) ? `<path d="${d}" class="fm-flown" style="stroke:${pth.hue}"/>` : ""}`; });
    const runway = portrait
      ? `<g class="fm-runway"><rect x="${G.mid - 22}" y="-20" width="44" height="${G.school[0] - 10}" rx="10"/><path d="M${G.mid} -10 V${G.school[0] - 40}" /></g>`
      : `<g class="fm-runway"><rect x="-20" y="${G.mid - 22}" width="${G.school[0] - 10}" height="44" rx="10"/><path d="M-10 ${G.mid} H${G.school[0] - 40}" /></g>`;
    const lines = (name) => { const ws = name.split(" "); if (ws.length < 2) return [name]; const k = ws.length === 2 ? 1 : ws.length - 1; return [ws.slice(0, k).join(" "), ws.slice(k).join(" ")]; };
    const cur = rec.lesson, curW = cur && cur.world;
    let isles = "";
    Object.keys(nodes).forEach((wid) => {
      const w = worldOf(wid), { pth, pt: [x, y] } = nodes[wid], ls = lessonsIn(wid), d = ls.filter(lessonDone).length, all = d === ls.length, here = wid === curW;
      const lab = lines(w.name).map((t, i) => `<tspan x="${x}" dy="${i ? 1.1 : 0}em">${esc(t)}</tspan>`).join("");
      isles += `<g class="fm-isle${all ? " done" : ""}${here ? " here" : ""}" data-w="${wid}" data-p="${pth.id}" tabindex="0" role="link" aria-label="${esc(w.name)}, ${esc(pth.label || pth.name)}, ${d} of ${ls.length} stops done">
        ${here ? `<circle cx="${x}" cy="${y}" r="52" class="fm-ping" style="stroke:${pth.hue}"/>` : ""}
        <ellipse cx="${x}" cy="${y + 8}" rx="50" ry="30" class="fm-shallow"/>
        <path d="M${x - 40} ${y + 4} C${x - 44} ${y - 22} ${x - 12} ${y - 30} ${x + 6} ${y - 26} C${x + 34} ${y - 30} ${x + 46} ${y - 8} ${x + 40} ${y + 8} C${x + 34} ${y + 26} ${x - 30} ${y + 28} ${x - 40} ${y + 4}Z" class="fm-sand"/>
        <path d="M${x - 30} ${y} C${x - 32} ${y - 18} ${x - 8} ${y - 24} ${x + 6} ${y - 20} C${x + 26} ${y - 22} ${x + 34} ${y - 6} ${x + 30} ${y + 6} C${x + 22} ${y + 18} ${x - 22} ${y + 18} ${x - 30} ${y}Z" style="fill:${w.hue}" class="fm-top"/>
        <g transform="translate(${x - 12} ${y - 14})" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[w.glyph] || GLYPHS.flag}</g>
        ${all ? `<g transform="translate(${x + 22} ${y - 40})"><path d="M0 0 V22" stroke="var(--border)" stroke-width="2.5"/><path d="M1 1 H16 L12 6 L16 11 H1Z" style="fill:${pth.hue}" stroke="var(--border)" stroke-width="2"/></g>` : ""}
        <text x="${x}" y="${y + 48}" class="fm-label">${lab}</text>
        <text x="${x}" y="${y + 48}" dy="${lines(w.name).length === 2 ? "2.35em" : "1.25em"}" class="fm-count">${all ? "✓ " : ""}${d}/${ls.length}</text>
      </g>`;
    });
    const pl = pathLessons(top), pd = pl.filter(lessonDone).length, [px, py] = peakPt;
    const peak = `<g class="fm-isle fm-peak${curW === "w8" ? " here" : ""}" data-w="w8" data-p="summit" tabindex="0" role="link" aria-label="Portfolio Peak, ${pd} of ${pl.length} capstones done">
      <ellipse cx="${px}" cy="${py + 34}" rx="78" ry="26" class="fm-shallow"/>
      <path d="M${px - 70} ${py + 34} L${px - 18} ${py - 46} L${px + 6} ${py - 12} L${px + 24} ${py - 34} L${px + 70} ${py + 34}Z" class="fm-rock"/>
      <path d="M${px - 18} ${py - 46} L${px - 31} ${py - 26} L${px - 20} ${py - 30} L${px - 12} ${py - 22} L${px - 4} ${py - 27}Z M${px + 24} ${py - 34} L${px + 14} ${py - 19} L${px + 24} ${py - 23} L${px + 34} ${py - 18}Z" fill="#FFFFFF" stroke="var(--border)" stroke-width="2" stroke-linejoin="round"/>
      <path d="M${px - 18} ${py - 46} V${py - 74}" stroke="var(--border)" stroke-width="3"/><path d="M${px - 17} ${py - 74} H${px + 6} L${px} ${py - 67} L${px + 6} ${py - 60} H${px - 17}Z" fill="var(--c-gold)" stroke="var(--border)" stroke-width="2"/>
      <text x="${px}" y="${py + 72}" class="fm-label">Portfolio Peak</text><text x="${px}" y="${py + 72}" dy="1.25em" class="fm-count">${pd}/${pl.length} capstones</text></g>`;
    const signs = branches.map((pth, li) => { const [sx, sy] = portrait ? P(G.b0 - 74, G.lanes[li]) : P(G.b0, G.lanes[li] - 84); return `<g class="fm-sign"><rect x="${sx - (portrait ? 80 : 66)}" y="${sy - (portrait ? 20 : 16)}" width="${portrait ? 160 : 132}" height="${portrait ? 40 : 32}" rx="${portrait ? 20 : 16}" style="fill:${pth.hue}"/><text x="${sx}" y="${sy + 6}">${pathIcon(pth)} ${esc(pth.label)}</text></g>`; }).join("");
        const [ssx, ssy] = P(G.school[1], G.mid + (portrait ? -190 : 160));
    const schoolSign = `<g class="fm-sign"><rect x="${ssx - (portrait ? 96 : 76)}" y="${ssy - (portrait ? 20 : 16)}" width="${portrait ? 192 : 152}" height="${portrait ? 40 : 32}" rx="${portrait ? 20 : 16}" style="fill:${base.hue}"/><text x="${ssx}" y="${ssy + (portrait ? 7 : 6)}">${pathIcon(base)} Flight School</text></g>`;
    let prevPt = null;
    if (curW && nodes[curW]) { const p0 = nodes[curW].pth, idx = p0.worlds.indexOf(curW); prevPt = idx > 0 ? nodes[p0.worlds[idx - 1]].pt : p0.id === "base" ? P(G.start + 10, G.mid) : nodes[lastSchool].pt; }
    else if (curW === "w8") prevPt = nodes[branches[0].worlds[branches[0].worlds.length - 1]].pt;
    const tgt = curW && nodes[curW] ? nodes[curW].pt : peakPt;
    const off = portrait ? [62, -8] : [0, -44], dest = [tgt[0] + off[0], tgt[1] + off[1]];
    const flyD = prevPt ? curve(prevPt, dest) : "";
    const planeShape = `<g class="fm-plane-body"><path d="M-22 0 C-22 -5 14 -6 22 0 C14 6 -22 5 -22 0Z" fill="#FFFFFF" stroke="var(--border)" stroke-width="2.5"/><path d="M-4 -2 L-12 -20 L-4 -20 L8 -2Z M-4 2 L-12 20 L-4 20 L8 2Z" fill="var(--brand)" stroke="var(--border)" stroke-width="2.2" stroke-linejoin="round"/><path d="M-18 -1 L-24 -10 L-19 -10 L-13 -1Z" fill="var(--brand)" stroke="var(--border)" stroke-width="2"/><circle cx="12" cy="-1" r="2.6" fill="var(--c-sky)" stroke="var(--border)" stroke-width="1.5"/></g>`;
    const plane = flyD && !reduce()
      ? `<g class="fm-plane">${planeShape}<animateMotion dur="2.6s" fill="freeze" rotate="auto" path="${flyD}" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"/></g>`
      : `<g class="fm-plane" transform="translate(${dest[0]} ${dest[1]})">${planeShape}</g>`;
    const clouds = [[.18, .08], [.55, .04], [.82, .2], [.35, .92], [.7, .86]].map(([cx, cy], i) => `<g class="fm-cloud" style="animation-delay:${-i * 7}s"><path transform="translate(${cx * VW} ${cy * VH}) scale(2.2)" d="M6 17h12a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6-1.4A4.2 4.2 0 0 0 6 17z" fill="#FFFFFF" stroke="var(--border)" stroke-width=".6" opacity=".9"/></g>`).join("");
    const waves = Array.from({ length: 26 }, (_, i) => { const x = ((i * 137) % 100) / 100 * VW, y = ((i * 61) % 100) / 100 * VH; return `<path d="M${x} ${y} q6 -5 12 0 t12 0" class="fm-wave"/>`; }).join("");
    const wrap = h("section", { class: "fmap" });
    wrap.innerHTML = `<div class="fmap-head"><div><span class="eyebrow">Flight map</span><h2>Your route to Portfolio Peak</h2><p class="muted">Take off from Flight School, fly the five routes over the island worlds, and land at Portfolio Peak. Tap an island to fly there.</p></div>
        <a class="btn primary" href="#${cur.id}">Next waypoint: ${esc(cur.title)} →</a></div>
      <div class="fmap-sea"><svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Flight map of all worlds">${waves}${clouds}${runway}<g>${routes}</g>${signs}${schoolSign}${isles}${peak}${plane}</svg></div>
      <div class="fmap-legend"><span><i class="lg-done"></i>Flown</span><span><i class="lg-todo"></i>Still to fly</span><span>🚩 World complete</span><span>✈️ Your next waypoint</span></div>`;
    body.append(wrap);
    wrap.querySelectorAll(".fm-isle").forEach((g) => {
      const go = () => { const p2 = g.dataset.p, wid = g.dataset.w; setTab(p2, wid); };
      g.addEventListener("click", go);
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
  }
  window.addEventListener("resize", () => { if ((!location.hash || location.hash === "#") && mapTab === "flight" && mapPortrait !== null && (window.innerWidth < 720) !== mapPortrait) renderMap(); });

  function renderProjects(body) {
    body.append(h("p", { class: "muted", style: "margin:4px 0 18px;max-width:70ch" }, "Learn a world in Craftpilot, then do its “Apply it” task in one of your apps, with AI under your instructions. Milestones mark what each app can show in your portfolio."));
    PJ.forEach((p) => {
      const d = projDone(p), n = projTotal(p);
      const card = h("section", { class: "pcard", style: `--pc:${p.hue};margin-bottom:22px`, id: "proj-" + p.id });
      card.innerHTML = `<div class="pcard-head"><span class="picon" aria-hidden="true">${p.emoji}</span><h2>${esc(p.name)}</h2><span class="pchip" style="background:${p.hue}">${esc(p.role)}</span>${progHTML(d, n, p.hue).replace("stops", "tasks")}</div>
        <p class="muted">${esc(p.blurb)}</p>
        <p class="pj-meta">${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">${esc(p.repoLabel)} ↗</a>` : `<span class="muted">${esc(p.repoLabel)}</span>`} · Paths: ${p.paths.map((id) => { const x = PATHS.find((q) => q.id === id); return x ? pathIcon(x) + " " + esc(x.label || x.name) : ""; }).join(", ")}</p>`;
      const redraw = () => { const nd = projDone(p); card.querySelector(".pprog").outerHTML = progHTML(nd, n, p.hue).replace("stops", "tasks"); };
      const cols = h("div", { class: "pj-cols" });
      const ap = h("div", null, h("p", { class: "eyebrow" }, "Apply it · 40 XP each"));
      const ul = h("ul", { class: "mission-list" });
      projApply(p).forEach((wid) => { const w = worldOf(wid), pth = pathOfWorld(wid); const lab = h("span", null, h("a", { href: "#", class: "pj-world", onclick: (e) => { e.preventDefault(); setTab(pth.id, wid); } }, (pth ? pathIcon(pth) + " " : "") + w.name), " " + APPLY[wid][1]); ul.append(checkRow(applyKey(wid), lab, 40, redraw)); });
      ap.append(ul);
      const ms = h("div", null, h("p", { class: "eyebrow" }, "Milestones · 60 XP each"));
      const ml = h("ul", { class: "mission-list" });
      p.milestones.forEach((m, i) => ml.append(checkRow(msKey(p.id, i), m, 60, redraw)));
      ms.append(ml);
      cols.append(ap, ms); card.append(cols); body.append(card);
    });
  }
  function renderWorlds(host, pth, cur) {
    pth.worlds.map(worldOf).forEach((w, wi) => {
      const ls = lessonsIn(w.id), nDone = ls.filter(lessonDone).length;
      const sec = h("section", { class: "world", id: "world-" + w.id, style: `--wc:${w.hue}` });
      sec.innerHTML = `
        <div class="world-head">
          <div class="txt">
            <span class="eyebrow">${pathIcon(pth)} ${esc(pth.label || pth.name)} · World ${wi + 1} of ${pth.worlds.length}</span>
            <h2>${esc(w.name)}</h2>
            <span class="skill" style="background:${w.hue}">${esc(w.skill)}</span>
            <p class="muted">${esc(w.intro)}</p>
            <div class="prog"><div class="bar"><i style="width:${(nDone / ls.length) * 100}%;background:${w.hue}"></i></div><span class="tabnum">${nDone}/${ls.length} complete</span></div>
          </div>
          <div class="world-art">${worldArt(w)}</div>
        </div>
        <div class="path"><svg class="trail" aria-hidden="true"></svg></div>`;
      const path = $(".path", sec);
      ls.forEach((l) => {
        const gi = L.indexOf(l), st = stars(l), isCur = l === cur, d = lessonDone(l);
        const dx = OFFS[gi % OFFS.length];
        const row = h("div", { class: "node-row" });
        row.innerHTML = `<a class="node ${d ? "done" : ""} ${isCur ? "current" : ""} ${dx < 0 ? "left" : ""}" href="#${l.id}" style="--dx:${dx}px">
          <span class="orb">${isCur ? `<span class="bit-on-map">${bitSVG(64)}</span>` : ""}${d ? kawaii() : glyph(l.type === "project" ? "flag" : w.glyph, isCur ? "var(--on-accent)" : "var(--ink)")}</span>
          <span class="label"><b>${esc(l.title)}${d ? '<span class="heart" aria-hidden="true">♥</span>' : ""}</b><span>${esc(l.blurb)}</span><span class="stars" aria-label="${st.filter(Boolean).length} of 3 stars">${st.map(starSVG).join("")}</span></span>
        </a>`;
        path.append(row);
      });
      const ac = applyCard(w.id, () => renderMap());
      if (ac) sec.append(ac);
      host.append(sec);
    });
  }
  function drawTrails() {
    document.querySelectorAll(".path").forEach((p) => {
      const svg = $("svg.trail", p); const pr = p.getBoundingClientRect();
      const pts = [...p.querySelectorAll(".orb")].map((o) => { const r = o.getBoundingClientRect(); return [r.left + r.width / 2 - pr.left, r.top + r.height / 2 - pr.top, o.closest(".node").classList.contains("done")]; });
      if (pts.length < 2) { svg.innerHTML = ""; return; }
      let dAll = `M${pts[0][0]},${pts[0][1]}`, dDone = "";
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], my = (y0 + y1) / 2;
        const seg = ` C${x0},${my} ${x1},${my} ${x1},${y1}`;
        dAll += seg;
        if (pts[i - 1][2]) dDone += `M${x0},${y0}` + seg;
      }
      svg.setAttribute("viewBox", `0 0 ${pr.width} ${pr.height}`);
      svg.innerHTML = `<path d="${dAll}" stroke="var(--ink-3)" stroke-dasharray="2 12"/><path d="${dDone}" stroke="var(--wc)"/>`;
    });
  }
  window.addEventListener("resize", () => { if (!location.hash || location.hash === "#") drawTrails(); });

  /* ---------- Tester flags: mark the exact spot that confused you ---------- */
  const FLAG_TYPES = [["typo", "Typo or wrong fact"], ["unclear", "Unclear"], ["demo", "Demo doesn't help"], ["quiz", "Quiz not useful"], ["missing", "Something missing"], ["long", "Too long"]];
  const flagName = (t) => (FLAG_TYPES.find((x) => x[0] === t) || [t, t])[1];
  const noteOf = (l) => (S.notes[l.id] = S.notes[l.id] || { tested: false, clarity: "", needs: false, text: "", t: 0 });
  const flagsOf = (l) => (S.notes[l.id] && S.notes[l.id].flags) || [];
  const snip = (el) => { const t = ((el && el.textContent) || "").replace(/\s+/g, " ").replace(/[?⚑]\d*$/, "").trim(); return t.length > 80 ? t.slice(0, 80) + "…" : t; };
  function attachFlags(l, wrap, onChange) {
    const spots = [];
    const learn = $("#p-learn", wrap);
    if (learn) {
      [...learn.querySelectorAll(".prose > *")].forEach((el, i) => {
        const box = h("div", { class: "flaggable" }); el.replaceWith(box); box.append(el);
        spots.push([box, box, "learn:" + i, "Learn · part " + (i + 1), snip(el)]);
      });
      const keys = $(".keys", learn); if (keys) { const box = h("div", { class: "flaggable" }); keys.replaceWith(box); box.append(keys); spots.push([box, box, "keys", "Key points", ""]); }
      const demo = $(".demo", learn); if (demo) spots.push([$(".demo-head", demo), demo, "demo", "Playground", ""]);
    }
    wrap.querySelectorAll("#p-quiz .q").forEach((q, i) => { q.classList.add("flaggable"); spots.push([q, q, "quiz:" + i, "Check · question " + (i + 1), snip(q.querySelector("h3"))]); });
    const mis = $("#p-mission", wrap); if (mis) { const h2 = mis.querySelector("h2"); h2.classList.add("flaggable"); spots.push([h2, h2, "mission", "Build · mission", snip(h2)]); }
    spots.forEach(([host, anchor, where, label, quote]) => {
      const btn = h("button", { type: "button", class: "flagbtn", title: "Something wrong here? Flag it", "aria-label": "Flag a problem with " + label });
      const paint = () => { const n = flagsOf(l).filter((f) => f.where === where).length; btn.textContent = n ? "⚑" + (n > 1 ? n : "") : "?"; btn.classList.toggle("on", n > 0); };
      paint();
      btn.onclick = (e) => { e.stopPropagation(); openFlagForm(l, anchor, where, label, quote, () => { paint(); if (onChange) onChange(); }); };
      host.append(btn);
    });
  }
  function openFlagForm(l, anchor, where, label, quote, done) {
    document.querySelectorAll(".flagform").forEach((f) => f.remove());
    let type = "unclear";
    const form = h("div", { class: "flagform", role: "group", "aria-label": "Flag a problem" });
    const ta = h("textarea", { rows: "3", placeholder: "What happened? What did you expect? Any idea for a fix?" });
    const list = h("ul", { class: "flaglist" });
    const paintList = () => {
      list.innerHTML = "";
      flagsOf(l).forEach((f, i) => { if (f.where !== where) return; const rm = h("button", { type: "button", class: "btn sm" }, "Remove"); rm.onclick = () => { noteOf(l).flags.splice(i, 1); noteOf(l).t = Date.now(); save(); paintList(); done(); }; list.append(h("li", null, h("b", null, flagName(f.type) + ": "), f.text || "(no note)", " ", rm)); });
    };
    const saveBtn = h("button", { type: "button", class: "btn primary sm" }, "Save flag");
    saveBtn.onclick = () => {
      const n = noteOf(l); n.flags = n.flags || [];
      n.flags.push({ where, label, quote, type, text: ta.value.trim(), t: Date.now() });
      n.needs = true; n.t = Date.now(); save();
      form.remove(); done(); toast("⚑ Flagged · see your Logbook");
    };
    const close = h("button", { type: "button", class: "btn sm" }, "Close");
    close.onclick = () => form.remove();
    form.append(h("p", { class: "eyebrow" }, "⚑ Flag: " + label), window.Q.seg(FLAG_TYPES, type, (v) => { type = v; }), ta, h("div", { class: "done-row", style: "margin-top:0" }, saveBtn, close), list);
    paintList();
    anchor.after(form);
    ta.focus({ preventScroll: true });
  }
  function improveRequest(lessons) {
    const out = ["Please help me improve these Craftpilot lessons. I tested each one as a learner.",
      "For every flag: say whether it needs a small edit or a rewrite, then give the new text, demo idea or quiz question. Keep what already works, and check facts against MDN or web.dev.", ""];
    lessons.forEach((l) => {
      const n = S.notes[l.id] || {}, w = worldOf(l.world);
      out.push(`## ${l.title} (${w.name})${n.clarity ? " · clarity: " + n.clarity : ""}`);
      (n.flags || []).forEach((f) => out.push(`- [${flagName(f.type)}] ${f.label}${f.quote ? ` ("${f.quote}")` : ""}: ${f.text || "no note"}`));
      if (n.types && n.types.length) out.push("- Problem types overall: " + n.types.map(flagName).join(", "));
      if (n.text) out.push("- Overall notes: " + n.text.replace(/\n+/g, " "));
      out.push("");
    });
    return out.join("\n");
  }

  /* ---------- Lesson text: detailed but clean ---------- */
  const BULB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>';
  function ideaBlock(t, i) {
    if (/^\s*<(div|ul|ol|table|pre|section|h3)/.test(t)) return t;
    const m = t.match(/^<b>([^<]{2,60}?)[.:]<\/b>\s*([\s\S]*)$/);
    if (m) {
      const title = m[1], rest = m[2].trim();
      if (!rest) return `<h3 class="idea-h">${title}</h3>`;
      const analogy = /comparison|analogy|imagine|like a/i.test(title);
      return `<section class="idea-sec${analogy ? " idea-analogy" : ""}"><h3 class="idea-h">${analogy ? BULB : ""}${title}</h3><p>${rest}</p></section>`;
    }
    return `<p${i === 0 ? ' class="lede"' : ""}>${t}</p>`;
  }

  /* ---------- Lesson ---------- */
  let cleanup = null;
  function renderLesson(l) {
    const w = worldOf(l.world), gi = L.indexOf(l), prev = L[gi - 1], next = L[gi + 1];
    const root = $("#view");
    root.innerHTML = "";
    const wrap = h("div", { class: "wrap", style: `--wc:${w.hue}` });
    const isProj = l.type === "project";
    let activeTab = 0, mountHangar = null;
    wrap.innerHTML = `
      <header class="lesson-top">
        <div class="crumbs"><a class="btn sm" href="#">← Map</a><span class="eyebrow">World ${W.indexOf(w) + 1} · ${esc(w.name)} · Stop ${lessonsIn(w.id).indexOf(l) + 1} of ${lessonsIn(w.id).length}</span></div>
        <h1>${esc(l.title)}</h1>
        <p class="blurb">${esc(l.blurb)}</p>
        <div class="steps" id="stepPills"></div>
      </header>`;
    root.append(wrap);

    if (isProj) {
      const p = h("section", { class: "panel", id: "p-mission" });
      p.innerHTML = `<h2><span class="tag" style="background:${w.hue}">Capstone</span>The brief</h2>
        <div class="prose idea">${l.body.map(ideaBlock).join("")}</div>
        <p class="eyebrow" style="margin-top:16px">Skills it proves</p><div class="uses">${l.uses.map((u) => `<span>${esc(u)}</span>`).join("")}</div>
        <p class="eyebrow" style="margin-top:18px">Milestones · 25 XP each</p><ul class="mission-list"></ul>`;
      const ul = $(".mission-list", p);
      l.steps.forEach((s, i) => ul.append(stepItem(l, i, s, 25)));
      wrap.append(p);
    } else {
      /* Learn */
      const learn = h("section", { class: "panel", id: "p-learn" });
      learn.innerHTML = `<h2><span class="tag" style="background:${w.hue}">1 · Learn</span>The idea</h2>
        <div class="prose idea">${l.body.map(ideaBlock).join("")}</div>
        <ul class="keys">${l.keys.map((k) => `<li>${glyph("check", "var(--good)")}<span>${esc(k)}</span></li>`).join("")}</ul>
        <div class="demo"><div class="demo-head"><span class="dots"><i style="background:var(--c-coral)"></i><i style="background:var(--c-sun)"></i><i style="background:var(--c-mint)"></i></span><b>Playground</b><span class="hint">${esc(l.hint)}</span></div><div class="demo-body" id="demo"></div></div>
        <div class="done-row" id="learnRow"></div>`;
      wrap.append(learn);
      const lr = $("#learnRow", learn);
      const paintLearn = () => {
        lr.innerHTML = "";
        if (S.learn[l.id]) lr.append(h("span", { class: "got" }, "✓ Lesson learned · 20 XP"));
        else { const b = h("button", { class: "btn primary", type: "button" }, "I've got it · +20 XP"); b.onclick = () => { award(() => { S.learn[l.id] = true; }, 20, b); paintLearn(); paintPills(); }; lr.append(b); }
      };
      paintLearn();

      /* Quiz */
      const quiz = h("section", { class: "panel", id: "p-quiz" });
      quiz.innerHTML = `<h2><span class="tag" style="background:${w.hue}">2 · Check</span>${l.quiz.length > 4 ? "Check your skills" : "Quick quiz"}</h2><p class="muted" style="margin-top:6px">${l.quizIntro ? esc(l.quizIntro) + " " : ""}15 XP for a first-try answer, 5 XP if it takes another go.</p>`;
      const score = h("div", { class: "quiz-score tabnum" });
      const paintScore = () => {
        const done = l.quiz.filter((q, i) => S.quiz[qKey(l, q, i)]).length, first = l.quiz.filter((q, i) => S.quiz[qKey(l, q, i)] === "first").length;
        score.innerHTML = `<b>${done} / ${l.quiz.length}</b> answered · <b>${first}</b> right on the first try` + (done === l.quiz.length ? (first === done ? " · Perfect score! 🌟" : " · All done! Try the ones you missed again tomorrow.") : "");
      };
      if (l.quiz.length > 4) { quiz.append(score); paintScore(); }
      let lastPart = null;
      l.quiz.forEach((q, qi) => {
        const key = qKey(l, q, qi);
        if (q.part && q.part !== lastPart) { lastPart = q.part; quiz.append(h("h3", { class: "quiz-part" }, "Part " + q.part)); }
        const box = h("div", { class: "q" }, h("h3", null, (qi + 1) + ". " + q.q));
        if (q.code) { const pre = h("pre", { class: "codeout", style: "margin-top:8px" }); pre.textContent = q.code; box.append(pre); }
        const opts = h("div", { class: "opts" }); const why = h("p", { class: "why" });
        let missed = false;
        const showWhy = (good, ai) => { why.innerHTML = ""; why.append(good ? h("b", { style: "color:var(--good)" }, "✓ Right! ") : h("b", { style: "color:var(--bad)" }, "✗ Not quite. "), good ? q.why : ((q.wrong && q.wrong[ai]) || "") + " Try another answer."); };
        q.a.forEach((a, ai) => {
          const b = h("button", { class: "opt", type: "button" }, h("i", null, "ABCD"[ai]), h("span", { style: "min-width:0;overflow-wrap:anywhere" }, a));
          if (S.quiz[key] && ai === q.c) { b.classList.add("right"); showWhy(true); }
          b.onclick = () => {
            if (opts.dataset.solved) return;
            if (ai === q.c) {
              b.classList.add("right"); opts.dataset.solved = "1"; showWhy(true);
              if (!S.quiz[key]) { const v = missed ? "later" : "first"; award(() => { S.quiz[key] = v; }, v === "first" ? 15 : 5, b); paintPills(); paintScore(); }
            } else { missed = true; b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); showWhy(false, ai); }
          };
          opts.append(b);
        });
        if (S.quiz[key]) opts.dataset.solved = "1";
        box.append(opts, why); quiz.append(box);
      });
      wrap.append(quiz);

      /* Mission */
      const mis = h("section", { class: "panel", id: "p-mission" });
      mis.innerHTML = `<h2><span class="tag" style="background:${w.hue}">3 · Build</span>Mission: ${esc(l.mission.title)}</h2><p class="muted" style="margin-top:6px">Do these for real in your editor. Tick each one when it's done · 10 XP each.</p><ul class="mission-list"></ul>
        <p class="eyebrow" style="margin-top:18px">Go deeper</p><div class="links">${l.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join("")}</div>`;
      const ul = $(".mission-list", mis);
      l.mission.steps.forEach((s, i) => ul.append(stepItem(l, i, s, 10)));
      const ac = applyCard(l.world);
      if (ac) { ac.style.marginTop = "18px"; mis.insertBefore(ac, mis.querySelector("p.eyebrow")); }
      wrap.append(mis);
      if (window.BUILDS && window.BUILDS[l.id] && window.BuildLab) {
        const host = h("div", { class: "bl" });
        mis.insertBefore(host, mis.querySelector("p.muted"));
        mis.querySelector("p.muted").outerHTML = '<p class="eyebrow" style="margin-top:22px">More practice in your own project</p><p class="muted" style="margin-top:6px">Tick each one when it\'s done · 10 XP each.</p>';
        mountHangar = () => { mountHangar = null; try { window._blCleanup = window.BuildLab.mount(host, l); } catch (e) { host.textContent = "The Hangar couldn't start in this browser."; console.error(e); } };
      }
    }

    /* Mentor (lights up when Claude is available) */
    const men = h("section", { class: "panel", id: "p-mentor", hidden: "" });
    men.innerHTML = `<h2><span class="tag" style="background:var(--c-sky)">Co-pilot</span>Ask your co-pilot</h2>
      <div class="mentor" style="margin-top:12px"><div class="bitface">${bitSVG(56, "static")}</div><div>
        <p class="muted">Stuck, curious or want a code example? Bit is your AI co-pilot, powered by Claude, and knows which lesson you're on.</p>
        <div class="suggest">${["Explain it like I'm new", "Show me a code example", "How is this used in real projects?", "Give me a harder challenge"].map((s) => `<button type="button">${s}</button>`).join("")}</div>
        <form><label class="eyebrow" for="askInput" hidden>Question</label><input id="askInput" type="text" placeholder="Ask about ${esc(l.title)}…" autocomplete="off"><button class="btn primary sm" type="submit">Ask</button><button class="btn sm" type="button" data-stop hidden>Stop</button></form>
        <div class="bubble" hidden aria-live="polite"></div></div></div>`;
    wrap.append(men);
    setupMentor(men, l, w);

    /* Tester notes: your private feedback on this lesson */
    const N = () => (S.notes[l.id] = S.notes[l.id] || { tested: false, clarity: "", needs: false, text: "", t: 0 });
    const tn = h("section", { class: "panel", id: "p-notes" });
    tn.innerHTML = `<h2><span class="tag" style="background:var(--c-sun)">Tester</span>Your notes on this lesson</h2><p class="muted" style="margin-top:6px">Private to you. Everything here appears on your <a href="#journey">Logbook</a> page, ready for the improve step.</p>`;
    const nt = N();
    const tChk = h("input", { type: "checkbox", id: "tnTested" }); tChk.checked = !!nt.tested;
    const nChk = h("input", { type: "checkbox", id: "tnNeeds" }); nChk.checked = !!nt.needs;
    const ta = h("textarea", { id: "tnText", rows: "4", placeholder: "What was unclear, wrong, too easy or missing? Ideas for the demo or quiz?", style: "width:100%;margin-top:6px" }); ta.value = nt.text || "";
    let tnT = null;
    const keep = () => { N().t = Date.now(); clearTimeout(tnT); tnT = setTimeout(save, 500); };
    tChk.onchange = () => { N().tested = tChk.checked; keep(); };
    nChk.onchange = () => { N().needs = nChk.checked; keep(); };
    ta.oninput = () => { N().text = ta.value; keep(); };
    const clar = window.Q.seg([["confusing", "😕 Confusing"], ["ok", "🙂 OK"], ["clear", "🤩 Very clear"]], nt.clarity || "", (v) => { N().clarity = v; keep(); });
    const typeRow = h("div", { class: "seg tn-types", role: "group", "aria-label": "Kinds of problems" });
    FLAG_TYPES.forEach(([k, n]) => { const b = h("button", { type: "button", "aria-pressed": String((nt.types || []).includes(k)) }, n); b.onclick = () => { const x = N(); x.types = x.types || []; const i = x.types.indexOf(k); if (i >= 0) x.types.splice(i, 1); else x.types.push(k); b.setAttribute("aria-pressed", String(i < 0)); if (i < 0) { x.needs = true; nChk.checked = true; } x.t = Date.now(); save(); }; typeRow.append(b); });
    const flagBox = h("div", { class: "tn-flags" });
    const paintFlags = () => {
      const fl = flagsOf(l); flagBox.innerHTML = "";
      if (!fl.length) { flagBox.append(h("p", { class: "muted", style: "font-size:.9rem" }, "Tip: tap the small ? next to any paragraph, the playground, a question or the mission to flag that exact spot.")); return; }
      flagBox.append(h("p", { class: "eyebrow" }, `Flagged spots (${fl.length})`));
      const ul = h("ul", { class: "flaglist" });
      fl.forEach((f, i) => { const rm = h("button", { type: "button", class: "btn sm" }, "Remove"); rm.onclick = () => { N().flags.splice(i, 1); keep(); paintFlags(); repaintFlagBtns(); }; ul.append(h("li", null, h("b", null, f.label + " · " + flagName(f.type) + ": "), f.text || "(no note)", " ", rm)); });
      flagBox.append(ul);
    };
    const repaintFlagBtns = () => attachFlagsLater();
    let attachFlagsLater = () => {};
    tn.append(h("div", { class: "tn-grid" },
      h("label", { for: "tnTested", class: "tn-check" }, tChk, "I tested this lesson as a learner"),
      h("div", null, h("span", { class: "eyebrow" }, "How clear was it?"), clar),
      h("label", { for: "tnNeeds", class: "tn-check" }, nChk, "⚑ Flag it: needs an upgrade")),
      h("p", { class: "eyebrow", style: "margin-top:14px" }, "What kind of problems? (tap all that apply)"), typeRow,
      h("label", { for: "tnText", class: "eyebrow", style: "display:block;margin-top:14px" }, "Notes"), ta, flagBox);
    wrap.append(tn);
    paintFlags();

    const nav = h("nav", { class: "lesson-nav" });
    nav.innerHTML = `${prev ? `<a class="btn" href="#${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn primary" href="#${next.id}">Next: ${esc(next.title)} →</a>` : `<a class="btn primary" href="#badges">See your badges →</a>`}`;
    wrap.append(nav, h("footer", { class: "foot" }, "Tip: everything in the playground is real code running in your browser."));

    function showTab(i, scroll) {
      if (isProj) return;
      activeTab = i;
      ["p-learn", "p-quiz", "p-mission"].forEach((id, k) => { const el = document.getElementById(id); if (el) el.hidden = k !== i; });
      if (i === 2 && mountHangar) mountHangar();
      paintPills();
      if (scroll) { const head = $(".lesson-top"); if (head) { const top = head.getBoundingClientRect().bottom + window.scrollY - 70; if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: reduce() ? "auto" : "smooth" }); } }
    }
    window._showTab = showTab;
    function paintPills() {
      const st = stars(l), names = isProj ? ["Started", "Halfway", "Shipped"] : ["Learn", "Check", "Build"], ids = isProj ? ["p-mission", "p-mission", "p-mission"] : ["p-learn", "p-quiz", "p-mission"];
      const pills = $("#stepPills"); pills.innerHTML = "";
      if (!isProj) { pills.setAttribute("role", "tablist"); pills.setAttribute("aria-label", "Lesson steps"); names.forEach((n, i) => { const b = h("button", { class: "step-pill" + (st[i] ? " ok" : "") + (i === activeTab ? " active" : ""), type: "button", role: "tab", "aria-selected": String(i === activeTab), "aria-controls": ids[i] }, h("i", null, st[i] ? "✓" : String(i + 1)), n); b.onclick = () => showTab(i, true); pills.append(b); }); return; }
      names.forEach((n, i) => { const b = h("button", { class: "step-pill" + (st[i] ? " ok" : ""), type: "button" }, h("i", null, st[i] ? "✓" : String(i + 1)), n); b.onclick = () => document.getElementById(ids[i]).scrollIntoView({ behavior: reduce() ? "auto" : "smooth" }); pills.append(b); });
    }
    window._paintPills = paintPills;
    if (!isProj) {
      const nextBtn = (label, i) => h("button", { class: "btn next-step", type: "button", onclick: () => showTab(i, true) }, label);
      const lp = $("#p-learn"), qp = $("#p-quiz");
      if (lp) lp.append(h("div", { class: "done-row next-row" }, nextBtn("Next: Check →", 1)));
      if (qp) qp.append(h("div", { class: "done-row next-row" }, nextBtn("Next: Build →", 2)));
      ["p-learn", "p-quiz", "p-mission"].forEach((id) => { const el = document.getElementById(id); if (el) el.setAttribute("role", "tabpanel"); });
      showTab(0, false);
    } else paintPills();
    { const sp = $("#stepPills"); sp.classList.add("lesson-steps"); wrap.querySelector(".lesson-top").after(sp); }
    function stepItem(l, i, text, xp) {
      const key = l.id + ":" + i, id = "st-" + key.replace(":", "-");
      const li = h("li"); const cb = h("input", { type: "checkbox", id });
      cb.checked = !!S.steps[key];
      cb.onchange = () => { const on = cb.checked; award(() => { if (on) S.steps[key] = true; else delete S.steps[key]; }, on ? xp : 0, cb); paintPills(); };
      li.append(h("label", { for: id }, cb, h("span", null, text))); return li;
    }

    /* Two-column layout on wide screens: lesson steps on the left, co-pilot beside them */
    {
      const grid = h("div", { class: "lesson-grid" }), mainCol = h("div", { class: "lesson-main" }), side = h("aside", { class: "lesson-side", "aria-label": "Co-pilot" }), notesCol = h("div", { class: "lesson-notes" });
      ["p-learn", "p-quiz", "p-mission"].forEach((id) => { const el = wrap.querySelector("#" + id); if (el) mainCol.append(el); });
      const menEl = wrap.querySelector("#p-mentor"), tnEl = wrap.querySelector("#p-notes");
      if (menEl) side.append(menEl);
      if (tnEl) notesCol.append(tnEl);
      const anchor = wrap.querySelector(".lesson-nav");
      grid.append(mainCol, side, notesCol);
      wrap.insertBefore(grid, anchor);
    }
    if (!isProj && window.DEMOS[l.demo]) {
      try { cleanup = window.DEMOS[l.demo]($("#demo"), { world: w }) || null; } catch (e) { $("#demo").textContent = "This demo couldn't start in your browser."; console.error(e); }
    }
    if (!isProj) {
      const sync = () => { nChk.checked = !!N().needs; paintFlags(); };
      attachFlags(l, wrap, sync);
      attachFlagsLater = () => { wrap.querySelectorAll(".flagform, .flagbtn").forEach((f) => f.remove()); unwrapFlags(wrap); attachFlags(l, wrap, sync); };
    }
  }
  function unwrapFlags(wrap) { wrap.querySelectorAll("div.flaggable").forEach((d) => { if (d.firstElementChild) d.replaceWith(d.firstElementChild); }); }

  /* ---------- Mentor ---------- */
  let samplePromise = null;
  function getSample() { if (!samplePromise) samplePromise = (window.claude && window.claude.use) ? window.claude.use("sample").catch(() => null) : Promise.resolve(null); return samplePromise; }
  window.Q.getSample = getSample;
  function setupMentor(men, l, w) {
    getSample().then((sample) => {
      if (!sample || !document.body.contains(men)) return;
      men.hidden = false;
      const form = $("form", men), input = $("input", men), out = $(".bubble", men), stopB = $("[data-stop]", men);
      let ctl = null;
      async function ask(q) {
        if (!q.trim()) return;
        if (ctl) ctl.abort();
        ctl = new AbortController(); out.hidden = false; out.textContent = "Thinking…"; stopB.hidden = false;
        const ctx = l.type === "project" ? l.body.join(" ") : l.body.join(" ").replace(/<[^>]+>/g, "") + " Key points: " + l.keys.join(" ");
        const prompt = `You are Bit, a warm, encouraging mentor in a learning game that trains creative front-end developers and AI engineers. The learner is on the lesson "${l.title}" in the world "${w.name}" (${w.skill}).\n<lesson>${ctx.replace(/&lt;/g, "<").replace(/&gt;/g, ">")}</lesson>\nAnswer the learner's message below. Keep it under 180 words, use plain language, and include a short code snippet when it helps. Use plain text with no markdown headings.\n<message>${q}</message>`;
        try {
          const r = await sample(prompt, { signal: ctl.signal, cache: false, onText: ({ text }) => { out.textContent = text; } });
          out.textContent = r.text + (r.truncated ? "\n\n(Answer cut short. Ask for a smaller piece.)" : "");
        } catch (e) {
          if (e && e.code === "not_granted") { men.hidden = true; return; }
          if (e && e.code === "cancelled") { out.textContent = (e.text || "") + "\n\n(Stopped.)"; }
          else out.textContent = (e && e.text) ? e.text : "Bit couldn't answer right now. Try again in a moment.";
        } finally { stopB.hidden = true; ctl = null; }
      }
      form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
      stopB.addEventListener("click", () => ctl && ctl.abort());
      men.querySelectorAll(".suggest button").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent; ask(b.textContent); }));
    });
  }

  /* ---------- Badges ---------- */
  function renderBadges() {
    const xp = totalXP(), li = levelInfo(xp), done = L.filter(lessonDone).length, st = L.reduce((a, l) => a + stars(l).filter(Boolean).length, 0);
    const firstTry = Object.values(S.quiz).filter((v) => v === "first").length;
    $("#view").innerHTML = `<div class="wrap">
      <header class="lesson-top"><div class="crumbs"><a class="btn sm" href="#">← Map</a></div><h1>Wings & stats</h1><p class="blurb">Finish every stop in a world to earn its wings pin.</p></header>
      <section class="panel"><h2>Your stats</h2><div class="statgrid">
        <div class="stat"><b>${li.n}</b><span>Level · ${esc(li.title)}</span></div>
        <div class="stat"><b>${xp}</b><span>Total XP</span></div>
        <div class="stat"><b>${st}<small class="muted" style="font-size:.9rem"> / ${L.length * 3}</small></b><span>Stars</span></div>
        <div class="stat"><b>${done}<small class="muted" style="font-size:.9rem"> / ${L.length}</small></b><span>Stops complete</span></div>
        <div class="stat"><b>${firstTry}</b><span>First-try answers</span></div>
        <div class="stat"><b>${streak()}</b><span>Day streak</span></div>
      </div></section>
      <section class="panel"><h2>Wings</h2><div class="badges">${W.map((w) => { const ls = lessonsIn(w.id), n = ls.filter(lessonDone).length, on = n === ls.length; return `<div class="badge ${on ? "" : "locked"}">${badgeSVG(w, on)}<b>${esc(w.name)}</b><span>${on ? "Earned · " + esc(w.skill) : n + " of " + ls.length + " stops"}</span></div>`; }).join("")}</div></section>
      <section class="panel"><h2>Level ladder</h2><div class="prose" style="max-width:none"><p class="muted">XP needed for each title.</p></div>
        <div class="uses" style="margin-top:12px">${LEVELS.map((t, i) => `<span style="${i + 1 <= li.n ? "background:var(--c-sun);color:var(--on-accent)" : ""}">${i + 1}. ${esc(t)} · ${i === 0 ? 0 : threshold(i)}</span>`).join("")}</div>
        <div class="done-row"><button class="btn sm" type="button" id="resetBtn">Reset progress</button><span id="resetAsk" hidden>Erase all XP and stars? <button class="btn sm" type="button" id="resetYes">Yes, reset</button> <button class="btn sm" type="button" id="resetNo">Keep it</button></span></div>
      </section>
      <footer class="foot">Keep going, ${esc(li.title)}.</footer></div>`;
    $("#resetBtn").onclick = () => { $("#resetAsk").hidden = false; };
    $("#resetNo").onclick = () => { $("#resetAsk").hidden = true; };
    $("#resetYes").onclick = () => { S = fresh(); save(); renderHUD(); renderBadges(); toast("Progress reset"); };
  }

  /* ---------- My journey: learner + tester checklist ---------- */
  let jFilter = "all";
  function renderJourney() {
    const lessons = L.filter((l) => l.type !== "project"), projects = L.filter((l) => l.type === "project");
    const note = (l) => S.notes[l.id] || {};
    const deep = (l) => !!l.quizIntro;
    const qDone = (l) => l.type === "project" ? 0 : l.quiz.filter((q, i) => S.quiz[qKey(l, q, i)]).length;
    const B = (l) => (window.BUILDS && window.BUILDS[l.id] ? window.BUILDS[l.id].samples : []);
    const bDone = (l) => B(l).filter((s) => S.builds[l.id + ":" + s.id]).length;
    const mSteps = (l) => (l.type === "project" ? l.steps : l.mission.steps);
    const mDone = (l) => mSteps(l).filter((_, i) => S.steps[l.id + ":" + i]).length;
    const learned = lessons.filter((l) => S.learn[l.id]).length;
    const quizzes = lessons.filter((l) => qDone(l) === l.quiz.length).length;
    const totalB = lessons.reduce((a, l) => a + B(l).length, 0), doneB = lessons.reduce((a, l) => a + bDone(l), 0);
    const isFlagged = (l) => !!note(l).needs || (note(l).flags || []).length > 0;
    const tested = L.filter((l) => note(l).tested).length, flagged = L.filter(isFlagged), upgraded = L.filter(deep).length;
    const cur = currentLesson(), nextTest = L.find((l) => !note(l).tested);
    const tick = (on, part) => on ? '<span class="jy ok" title="Done">✓</span>' : part ? `<span class="jy part">${part}</span>` : '<span class="jy">—</span>';
    const clarity = { confusing: "😕", ok: "🙂", clear: "🤩" };
    const keepRow = (l) => {
      const n = note(l);
      if (jFilter === "todo") return !lessonDone(l);
      if (jFilter === "untested") return !n.tested;
      if (jFilter === "flagged") return isFlagged(l);
      if (jFilter === "upgraded") return deep(l);
      return true;
    };
    const root = $("#view");
    root.innerHTML = `<div class="wrap">
      <header class="lesson-top"><div class="crumbs"><a class="btn sm" href="#">← Map</a></div><h1>Logbook</h1><p class="blurb">Your journey checklist: where you are as a learner, and as the tester who will improve every lesson.</p></header>
      <section class="panel"><h2>You are here</h2>
        <div class="jy-here">
          <div class="jy-card"><span class="eyebrow">Next to learn</span><b>${esc(cur.title)}</b><span class="muted">${esc(worldOf(cur.world).name)}</span><a class="btn primary sm" href="#${cur.id}">Continue →</a></div>
          <div class="jy-card"><span class="eyebrow">Next to test</span>${nextTest ? `<b>${esc(nextTest.title)}</b><span class="muted">${esc(worldOf(nextTest.world).name)}</span><a class="btn sm" href="#${nextTest.id}">Open lesson →</a>` : "<b>Everything tested 🎉</b>"}</div>
        </div>
        <div class="statgrid">
          <div class="stat"><b>${learned}<small class="muted" style="font-size:.9rem"> / ${lessons.length}</small></b><span>Lessons learned</span></div>
          <div class="stat"><b>${quizzes}<small class="muted" style="font-size:.9rem"> / ${lessons.length}</small></b><span>Quizzes finished</span></div>
          <div class="stat"><b>${doneB}<small class="muted" style="font-size:.9rem"> / ${totalB}</small></b><span>Hangar builds</span></div>
          <div class="stat"><b>${tested}<small class="muted" style="font-size:.9rem"> / ${L.length}</small></b><span>Stops tested</span></div>
          <div class="stat"><b>${flagged.length}</b><span>Flagged to upgrade</span></div>
          <div class="stat"><b>${upgraded}<small class="muted" style="font-size:.9rem"> / ${lessons.length}</small></b><span>Lessons upgraded</span></div>
        </div>
      </section>
      ${PJ.length ? `<section class="panel"><h2>Projects</h2><p class="muted" style="margin-top:6px">Your real apps. Tick tasks on the map's 🚀 Projects tab or at the end of each lesson's mission.</p>
        <div class="tagtable"><table class="jy-table"><thead><tr><th>Project</th><th>Apply it</th><th>Milestones</th><th>Next task</th></tr></thead><tbody>${PJ.map((p) => {
          const ap = projApply(p), ad = ap.filter((wid) => S.steps[applyKey(wid)]).length, md = p.milestones.filter((_, i) => S.steps[msKey(p.id, i)]).length, nx = ap.find((wid) => !S.steps[applyKey(wid)]);
          return `<tr><td><b>${p.emoji} ${esc(p.name)}</b></td><td>${tick(ad === ap.length, ad ? ad + "/" + ap.length : "")}</td><td>${tick(md === p.milestones.length, md ? md + "/" + p.milestones.length : "")}</td><td class="jy-note">${nx ? esc(worldOf(nx).name + ": " + APPLY[nx][1].slice(0, 70) + "…") : "All done 🎉"}</td></tr>`;
        }).join("")}</tbody></table></div></section>` : ""}
      <section class="panel"><h2>Checklist by world</h2><p class="muted" style="margin-top:6px">✓ done · numbers = done / total · tick “I tested this lesson” and add notes at the bottom of each lesson.</p><div id="jyFilter" style="margin-top:12px"></div><div id="jyWorlds"></div></section>
      <section class="panel"><h2>To improve</h2><p class="muted" style="margin-top:6px">Lessons you flagged, with every flagged spot and your notes. Press “Copy request for Claude” and paste it into a chat to start an improvement session.</p><div id="jyImprove"></div></section>
      <footer class="foot">Keep going: learn, test, note, improve.</footer></div>`;
    $("#jyFilter").append(window.Q.seg([["all", "All"], ["todo", "Not finished"], ["untested", "Not tested"], ["flagged", "Flagged"], ["upgraded", "Upgraded"]], jFilter, (v) => { jFilter = v; renderJourney(); }));
    const host = $("#jyWorlds");
    PATHS.forEach((pth) => {
    const ws = pth.worlds.map(worldOf).filter(Boolean);
    if (!ws.some((w) => lessonsIn(w.id).some(keepRow))) return;
    const pl = pathLessons(pth);
    host.insertAdjacentHTML("beforeend", `<h3 class="jy-path">${pathIcon(pth)} ${esc(pth.name)} <span class="muted tabnum">${pl.filter(lessonDone).length}/${pl.length} complete${pth.ranks ? " · Rank: " + esc(pathRank(pth)) : ""}</span></h3>`);
    ws.forEach((w) => {
      const rows = lessonsIn(w.id).filter(keepRow);
      if (!rows.length) return;
      const done = lessonsIn(w.id).filter(lessonDone).length, all = lessonsIn(w.id).length;
      host.insertAdjacentHTML("beforeend", `<div class="jy-world"><h3><i style="background:${w.hue}"></i>${esc(w.name)} <span class="muted tabnum" style="font:600 .85rem var(--f-body)">${done}/${all} complete</span></h3>
        <div class="tagtable"><table class="jy-table"><thead><tr><th>Stop</th><th>Learn</th><th>Quiz</th><th>Hangar</th><th>Mission</th><th>Tested</th><th>Clarity</th><th>Upgrade</th><th>Notes</th></tr></thead><tbody>${rows.map((l) => {
          const n = note(l), proj = l.type === "project", qd = qDone(l), bt = B(l).length, bd = bDone(l), md = mDone(l), mt = mSteps(l).length;
          return `<tr><td><a href="#${l.id}">${esc(l.title)}</a></td>
            <td>${proj ? '<span class="jy">—</span>' : tick(S.learn[l.id])}</td>
            <td>${proj ? '<span class="jy">—</span>' : tick(qd === l.quiz.length, qd ? `${qd}/${l.quiz.length}` : "")}</td>
            <td>${bt ? tick(bd === bt, bd ? `${bd}/${bt}` : `0/${bt}`) : '<span class="jy muted">soon</span>'}</td>
            <td>${tick(md === mt, md ? `${md}/${mt}` : "")}</td>
            <td>${tick(n.tested)}</td>
            <td>${n.clarity ? clarity[n.clarity] : '<span class="jy">—</span>'}</td>
            <td>${isFlagged(l) ? `<span class="jy flag">⚑ ${(n.flags || []).length ? (n.flags || []).length + " flag" + ((n.flags || []).length > 1 ? "s" : "") : "Flagged"}</span>` : deep(l) ? '<span class="jy ok">Upgraded</span>' : '<span class="jy">—</span>'}</td>
            <td class="jy-note">${n.text ? esc(n.text.length > 60 ? n.text.slice(0, 60) + "…" : n.text) : ""}</td></tr>`;
        }).join("")}</tbody></table></div></div>`);
    }); });
    if (!host.children.length) host.innerHTML = '<p class="muted" style="margin-top:12px">Nothing matches this filter yet.</p>';
    const imp = $("#jyImprove");
    if (!flagged.length) imp.innerHTML = '<p class="muted" style="margin-top:10px">Nothing flagged yet. In any lesson, tap the small ? next to a paragraph, the playground, a question or the mission, or tick “Flag it” in the tester notes.</p>';
    else {
      const text = improveRequest(flagged);
      imp.innerHTML = `<ul class="jy-improve">${flagged.map((l) => { const n = note(l), fl = n.flags || []; return `<li><a href="#${l.id}"><b>${esc(l.title)}</b></a> <span class="muted">· ${esc(worldOf(l.world).name)}${n.clarity ? " · " + clarity[n.clarity] : ""}</span>${fl.length ? `<ul class="flaglist">${fl.map((f) => `<li><b>${esc(f.label)} · ${esc(flagName(f.type))}:</b> ${esc(f.text || "(no note)")}</li>`).join("")}</ul>` : ""}${n.types && n.types.length ? `<p>Problem types: ${n.types.map((t) => esc(flagName(t))).join(", ")}</p>` : ""}${n.text ? `<p>${esc(n.text)}</p>` : ""}${!fl.length && !n.text ? "<p>No notes yet.</p>" : ""}</li>`; }).join("")}</ul>`;
      const out = h("pre", { class: "codeout", hidden: "" }); out.textContent = text;
      const btn = h("button", { class: "btn primary sm", type: "button" }, "Copy request for Claude");
      btn.onclick = () => { const ok = () => toast("Copied. Paste it into a chat with Claude"); try { navigator.clipboard.writeText(text).then(ok, () => { out.hidden = false; }); } catch (e) { out.hidden = false; } };
      const show = h("button", { class: "btn sm", type: "button" }, "Preview it");
      show.onclick = () => { out.hidden = !out.hidden; show.textContent = out.hidden ? "Preview it" : "Hide preview"; };
      imp.append(h("div", { class: "done-row" }, btn, show), out);
    }
  }

  /* ---------- Router ---------- */
  let lastLesson = null;
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) { /* ignore */ } cleanup = null; }
    if (window._blCleanup) { try { window._blCleanup(); } catch (e) { /* ignore */ } window._blCleanup = null; }
    const id = location.hash.slice(1);
    const l = L.find((x) => x.id === id);
    if (l) { lastLesson = l.id; renderLesson(l); window.scrollTo(0, 0); }
    else if (id === "badges") { renderBadges(); window.scrollTo(0, 0); }
    else if (id === "journey") { renderJourney(); window.scrollTo(0, 0); }
    else if (id === "projects") { mapTab = "projects"; try { localStorage.setItem(TAB_KEY, "projects"); } catch (e) { /* ignore */ } renderMap(); window.scrollTo(0, 0); }
    else {
      if (lastLesson && mapTab !== "overview" && mapTab !== "projects" && mapTab !== "flight") { const lw = (L.find((x) => x.id === lastLesson) || {}).world, lp = lw && pathOfWorld(lw); if (lp) mapTab = lp.id; }
      renderMap();
      const target = lastLesson ? document.querySelector(`a.node[href="#${lastLesson}"]`) : null;
      if (target) target.scrollIntoView({ block: "center" }); else window.scrollTo(0, 0);
    }
    renderHUD(); paintTabbar();
  }
  function paintTabbar() {
    const id = location.hash.slice(1), cur = id === "journey" ? "journey" : id === "badges" ? "badges" : id === "projects" || (!id && mapTab === "projects") ? "projects" : "map";
    document.querySelectorAll("#tabbar a").forEach((a) => { if (a.dataset.tab === cur) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  }
  window.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("#pathTabs")) setTimeout(paintTabbar, 0); });
  function refresh() { const id = location.hash.slice(1); if (!L.find((x) => x.id === id)) route(); else { renderHUD(); if (window._paintPills) window._paintPills(); } }
  window.addEventListener("hashchange", route);
  Object.assign(window.Q, { award: (...a) => award(...a), getS: () => S, save: () => save() });
  document.addEventListener("DOMContentLoaded", () => { $("#brandMark").innerHTML = bitSVG(38, "static"); stickers(); lights(); paintVibeBtn(); const vb = $("#vibeBtn"); if (vb) vb.onclick = () => setVibe(VIBE_ORDER[(VIBE_ORDER.indexOf(vibe) + 1) % VIBE_ORDER.length]); route(); initCloud(); getSample(); });
})();
