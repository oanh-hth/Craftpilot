/* Playground demos: worlds 1-4 (layout, JavaScript, components, motion). */
(function () {
  "use strict";
  const { h, flip, slider, seg, loop, reduce, wait, esc } = window.Q;
  const D = window.DEMOS = window.DEMOS || {};
  const COLS = ["var(--c-coral)", "var(--c-sun)", "var(--c-mint)", "var(--c-sky)", "var(--c-pink)", "var(--c-violet)"];
  const code = (txt) => { const p = h("pre", { class: "codeout" }); p.textContent = txt; return p; };

  /* ---------- Semantic HTML ---------- */
  /* ---------- Box model ---------- */
  D.boxmodel = (el) => {
    const s = { m: 20, b: 6, p: 18, w: 120, bb: false };
    const outer = h("div", { style: "background:repeating-linear-gradient(45deg, color-mix(in srgb, var(--c-sun) 45%, transparent) 0 6px, transparent 6px 12px);display:inline-block;transition:padding .3s;position:relative" });
    const box = h("div", { style: "border-style:solid;border-color:var(--c-coral);background:color-mix(in srgb, var(--c-mint) 40%, var(--card));transition:all .3s;position:relative" });
    const content = h("div", { style: "background:var(--c-sky);color:var(--on-accent);font:700 .8rem/1 var(--f-mono);display:grid;place-items:center;height:70px;transition:width .3s" }, "content");
    box.append(content); outer.append(box);
    const legend = h("div", { style: "display:flex;flex-wrap:wrap;gap:10px;font-size:.8rem;margin-top:12px" },
      ...[["var(--c-sun)", "margin"], ["var(--c-coral)", "border"], ["var(--c-mint)", "padding"], ["var(--c-sky)", "content"]].map(([c, t]) => h("span", { style: "display:flex;align-items:center;gap:6px" }, h("i", { style: `width:14px;height:14px;border-radius:4px;border:2px solid var(--border);background:${c}` }), t)));
    const math = h("div", { class: "caption tabnum" });
    const css = code("");
    const render = () => {
      outer.style.padding = s.m + "px"; box.style.borderWidth = s.b + "px"; box.style.padding = s.p + "px";
      const cw = s.bb ? Math.max(0, s.w - 2 * s.p - 2 * s.b) : s.w;
      content.style.width = cw + "px";
      const total = cw + 2 * s.p + 2 * s.b;
      math.innerHTML = s.bb ? `<b>border-box:</b> width ${s.w}px already includes padding and border → content shrinks to ${cw}px. Box on screen = <b>${total}px</b>, plus ${s.m}px margin on each side.`
        : `<b>content-box:</b> ${s.w} content + ${s.p}×2 padding + ${s.b}×2 border = <b>${total}px</b> wide, plus ${s.m}px margin on each side.`;
      css.textContent = `.card {\n  box-sizing: ${s.bb ? "border-box" : "content-box"};\n  width: ${s.w}px;\n  padding: ${s.p}px;\n  border: ${s.b}px solid coral;\n  margin: ${s.m}px;\n}`;
    };
    el.append(h("div", { class: "controls" }, slider("margin", 0, 40, s.m, 1, (v) => { s.m = v; render(); }), slider("border", 0, 16, s.b, 1, (v) => { s.b = v; render(); }), slider("padding", 0, 40, s.p, 1, (v) => { s.p = v; render(); }),
      seg([[false, "content-box"], [true, "border-box"]], false, (v) => { s.bb = v; render(); })),
      h("div", { style: "overflow-x:auto;padding:8px 0" }, outer), legend, math, css);
    render();
  };

  /* ---------- Flexbox ---------- */
  /* ---------- Grid ---------- */
  /* ---------- Event loop ---------- */
  /* ---------- Event bubbling ---------- */
  D.bubbling = (el) => {
    let stopAt = false, busy = false;
    const mk = (name, color, pad) => h("div", { "data-n": name, style: `border:2px solid var(--border);border-radius:14px;padding:${pad}px;padding-top:30px;position:relative;background:color-mix(in srgb, ${color} 18%, var(--card));transition:box-shadow .2s, background .2s` }, h("code", { style: "position:absolute;top:6px;left:10px;font-size:.75rem" }, name));
    const win = mk("window", "var(--c-violet)", 12), card = mk("div.card", "var(--c-sky)", 12), body = mk("div.body", "var(--c-mint)", 14);
    const btn = h("button", { class: "btn primary", type: "button" }, "Click me");
    body.append(btn); card.append(body); win.append(card);
    const log = h("ol", { style: "margin:0;padding-left:20px;font:.82rem/1.8 var(--f-mono);max-height:240px;overflow:auto" });
    const chain = [win, card, body, btn];
    const flash = (n, c) => { n.style.boxShadow = `0 0 0 5px ${c}`; setTimeout(() => (n.style.boxShadow = ""), 380); };
    btn.addEventListener("click", async () => {
      if (busy) return; busy = true; log.innerHTML = ""; const d = reduce() ? 60 : 420;
      for (const n of chain.slice(0, 3)) { flash(n, "var(--c-sky)"); log.append(h("li", null, "⬇ capture: " + n.dataset.n)); await wait(d); }
      flash(btn, "var(--c-sun)"); log.append(h("li", null, "◎ target: button")); await wait(d);
      for (const n of [body, card, win]) {
        if (stopAt && n === card) { log.append(h("li", { style: "color:var(--bad)" }, "✋ stopPropagation() in div.body: the event stops here")); break; }
        flash(n, "var(--c-coral)"); log.append(h("li", null, "⬆ bubble: " + n.dataset.n)); await wait(d);
      }
      busy = false;
    });
    const chk = h("input", { type: "checkbox", id: "stopProp" }); chk.onchange = () => (stopAt = chk.checked);
    el.append(h("div", { class: "controls" }, h("label", { for: "stopProp", style: "display:flex;gap:8px;align-items:center;font-weight:600" }, chk, "Call stopPropagation() in div.body")),
      h("div", { class: "row2" }, win, h("div", { class: "lane" }, h("h4", null, "Event path"), log)),
      code("list.addEventListener('click', (e) => {\n  const item = e.target.closest('li'); // delegation\n  if (item) toggle(item);\n});"));
  };

  /* ---------- Async: sequential vs parallel ---------- */
  D.async = (el) => {
    const reqs = [["getUser()", 1200, "var(--c-coral)"], ["getDocs()", 600, "var(--c-sky)"], ["getSettings()", 900, "var(--c-mint)"]];
    const SCALE = 2700;
    const track = h("div", { style: "display:grid;gap:10px" });
    const bars = reqs.map(([n, ms, c]) => {
      const bar = h("div", { style: `position:absolute;top:0;bottom:0;left:0;width:0;background:${c};border-radius:8px;border:2px solid var(--border)` });
      track.append(h("div", { style: "display:grid;grid-template-columns:110px 1fr;gap:10px;align-items:center" }, h("code", null, n), h("div", { style: "position:relative;height:30px;background:var(--card);border:2px solid var(--border);border-radius:10px" }, bar)));
      return bar;
    });
    const timeEl = h("b", { class: "tabnum", style: "font:800 1.6rem var(--f-display)" }, "0 ms");
    const css = code("");
    let stopL = null;
    const run = (mode) => {
      if (stopL) stopL();
      bars.forEach((b) => (b.style.width = "0"));
      let off = 0; const plan = reqs.map(([, ms]) => { const p = { start: mode === "seq" ? off : 0, ms }; off += ms; return p; });
      const total = mode === "seq" ? off : Math.max(...reqs.map((r) => r[1]));
      css.textContent = mode === "seq" ? "// one after another: 1200 + 600 + 900 ms\nconst user = await getUser();\nconst docs = await getDocs();\nconst settings = await getSettings();" : "// all at once: as slow as the slowest\nconst [user, docs, settings] = await Promise.all([\n  getUser(), getDocs(), getSettings()\n]);";
      let t = 0;
      stopL = loop((dt) => {
        t += reduce() ? 400 : dt;
        plan.forEach((p, i) => { const e = Math.max(0, Math.min(p.ms, t - p.start)); bars[i].style.left = (p.start / SCALE) * 100 + "%"; bars[i].style.width = (e / SCALE) * 100 + "%"; });
        timeEl.textContent = Math.round(Math.min(t, total)) + " ms";
        if (t >= total) { stopL(); stopL = null; }
      });
    };
    el.append(h("div", { class: "controls" }, h("button", { class: "btn sm", type: "button", onclick: () => run("seq") }, "await one by one"), h("button", { class: "btn sm primary", type: "button", onclick: () => run("all") }, "Promise.all"), h("span", { class: "muted" }, "Total:"), timeEl), track, css);
    run("seq");
    return () => stopL && stopL();
  };

  /* ---------- TypeScript shapes ---------- */
  /* ---------- React rendering ---------- */
  D.react = (el) => {
    const N = { App: [50, 12, null], Header: [18, 45, "App"], Counter: [50, 45, "App"], List: [82, 45, "App"], Item1: [66, 80, "List"], Item2: [82, 80, "List"], Item3: [98, 80, "List"] };
    let memo = false, count = 0, local = 0;
    const renders = {}; Object.keys(N).forEach((k) => (renders[k] = 1));
    const stage = h("div", { style: "position:relative;height:280px;min-width:520px" });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none"); svg.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    svg.innerHTML = Object.entries(N).filter(([, v]) => v[2]).map(([, [x, y, p]]) => `<line x1="${N[p][0] * .88}" y1="${N[p][1]}" x2="${x * .88}" y2="${y}" stroke="var(--ink-3)" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join("");
    stage.append(svg);
    const nodes = {};
    Object.entries(N).forEach(([k, [x, y]]) => {
      const n = h("div", { style: `position:absolute;left:${x * .88}%;top:${y}%;transform:translate(-50%,-50%);background:var(--card);border:2px solid var(--border);border-radius:12px;padding:6px 10px;text-align:center;min-width:84px;box-shadow:0 3px 0 var(--shadow);transition:background .5s` },
        h("b", { style: "font:700 .85rem var(--f-mono);display:block" }, "<" + k.replace(/\d/, "") + (k.match(/\d/) ? " " + k.slice(-1) : "") + ">"), h("span", { class: "tabnum", style: "font-size:.72rem;color:var(--ink-2)" }));
      nodes[k] = n; stage.append(n);
    });
    const paint = () => Object.keys(N).forEach((k) => { nodes[k].lastChild.textContent = "renders: " + renders[k] + (k === "App" ? ` · count=${count}` : k === "Counter" ? ` · local=${local}` : ""); });
    const flash = (k, skipped, depth) => setTimeout(() => {
      const n = nodes[k];
      if (skipped) { n.style.background = "var(--card-2)"; n.style.opacity = ".55"; setTimeout(() => { n.style.opacity = "1"; }, 700); return; }
      renders[k]++; paint(); n.style.transition = "none"; n.style.background = "var(--c-sun)"; void n.offsetWidth; n.style.transition = "background .9s"; n.style.background = "var(--card)";
    }, reduce() ? 0 : depth * 180);
    const renderFrom = (root) => {
      const walk = (k, depth, skipping) => {
        const isMemo = memo && (k === "Header" || k === "List");
        const skip = skipping || (k !== root && isMemo);
        flash(k, skip, depth);
        Object.keys(N).filter((c) => N[c][2] === k).forEach((c) => walk(c, depth + 1, skip));
      };
      walk(root, 0, false);
    };
    const memoChk = h("input", { type: "checkbox", id: "memoChk" }); memoChk.onchange = () => (memo = memoChk.checked);
    el.append(h("div", { class: "controls" },
      h("button", { class: "btn sm primary", type: "button", onclick: () => { count++; renderFrom("App"); } }, "setCount() in App"),
      h("button", { class: "btn sm", type: "button", onclick: () => { local++; renderFrom("Counter"); } }, "setLocal() in Counter"),
      h("label", { for: "memoChk", style: "display:flex;gap:8px;align-items:center;font-weight:600" }, memoChk, "Wrap Header & List in React.memo")),
      h("div", { style: "overflow-x:auto" }, stage),
      h("div", { class: "caption" }, "Yellow flash = the component function ran again. Faded = memo skipped it because its props didn't change."),
      code("const List = React.memo(function List({ items }) {\n  return items.map((it) => <Item key={it.id} {...it} />);\n});"));
    paint();
  };

  /* ---------- Design tokens ---------- */
  /* ---------- Contrast checker ---------- */
  /* ---------- Core Web Vitals ---------- */
  /* ---------- Easing curve editor ---------- */
  D.easing = (el) => {
    let p = [.22, 1, .36, 1];
    const presets = { "ease-out": [0, 0, .58, 1], "ease-in": [.42, 0, 1, 1], "ease-in-out": [.42, 0, .58, 1], "back-out": [.34, 1.56, .64, 1], "snappy": [.22, 1, .36, 1] };
    const S = 220, PAD = 40;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", `0 0 ${S + PAD * 2} ${S + PAD * 2}`); svg.style.cssText = "width:100%;max-width:300px;touch-action:none;background:var(--card);border:2px solid var(--border);border-radius:12px";
    const X = (v) => PAD + v * S, Y = (v) => PAD + (1 - v) * S;
    const css = code("");
    const lanes = h("div", { style: "display:grid;gap:10px" });
    const ball = (label, c) => { const b = h("div", { style: `width:34px;height:34px;border-radius:50%;background:${c};border:2px solid var(--border);position:absolute;left:0;top:3px` }); lanes.append(h("div", null, h("span", { class: "eyebrow" }, label), h("div", { style: "position:relative;height:44px;border-bottom:2px dashed var(--ink-3)" }, b))); return b; };
    const b1 = ball("your curve", "var(--c-pink)"), b2 = ball("linear", "var(--ink-3)");
    let anims = [];
    const race = () => {
      anims.forEach((a) => a.cancel());
      const w = lanes.clientWidth - 40, dur = reduce() ? 1 : 1100;
      anims = [b1.animate([{ transform: "translateX(0)" }, { transform: `translateX(${w}px)` }], { duration: dur, easing: `cubic-bezier(${p.join(",")})`, fill: "forwards" }), b2.animate([{ transform: "translateX(0)" }, { transform: `translateX(${w}px)` }], { duration: dur, easing: "linear", fill: "forwards" })];
    };
    const draw = () => {
      const pts = p.map((v) => +v.toFixed(2));
      svg.innerHTML = `<rect x="${PAD}" y="${PAD}" width="${S}" height="${S}" fill="none" stroke="var(--ink-3)" stroke-dasharray="4 4"/>
        <text x="${PAD}" y="${PAD + S + 22}" font-size="12" fill="var(--ink-2)">time →</text><text x="12" y="${PAD - 10}" font-size="12" fill="var(--ink-2)">progress</text>
        <line x1="${X(0)}" y1="${Y(0)}" x2="${X(pts[0])}" y2="${Y(pts[1])}" stroke="var(--c-sky)" stroke-width="2"/><line x1="${X(1)}" y1="${Y(1)}" x2="${X(pts[2])}" y2="${Y(pts[3])}" stroke="var(--c-coral)" stroke-width="2"/>
        <path d="M${X(0)},${Y(0)} C${X(pts[0])},${Y(pts[1])} ${X(pts[2])},${Y(pts[3])} ${X(1)},${Y(1)}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>
        <circle data-h="0" cx="${X(pts[0])}" cy="${Y(pts[1])}" r="11" fill="var(--c-sky)" stroke="var(--border)" stroke-width="2.5" style="cursor:grab"/>
        <circle data-h="1" cx="${X(pts[2])}" cy="${Y(pts[3])}" r="11" fill="var(--c-coral)" stroke="var(--border)" stroke-width="2.5" style="cursor:grab"/>`;
      css.textContent = `transition: transform 400ms cubic-bezier(${pts.join(", ")});`;
    };
    let drag = -1;
    svg.addEventListener("pointerdown", (e) => { const t = e.target.closest("[data-h]"); if (t) { drag = +t.dataset.h; svg.setPointerCapture(e.pointerId); } });
    svg.addEventListener("pointermove", (e) => {
      if (drag < 0) return;
      const r = svg.getBoundingClientRect(), k = (S + PAD * 2) / r.width;
      const x = Math.min(1, Math.max(0, ((e.clientX - r.left) * k - PAD) / S)), y = Math.min(1.6, Math.max(-.6, 1 - ((e.clientY - r.top) * k - PAD) / S));
      p[drag * 2] = x; p[drag * 2 + 1] = y; draw();
    });
    svg.addEventListener("pointerup", () => { if (drag >= 0) { drag = -1; race(); } });
    el.append(h("div", { class: "controls" }, seg(Object.keys(presets).map((k) => [k, k]), "snappy", (k) => { p = presets[k].slice(); draw(); race(); }), h("button", { class: "btn sm primary", type: "button", onclick: race }, "▶ Race")),
      h("div", { class: "row2", style: "align-items:center" }, svg, h("div", null, lanes)), css);
    draw(); setTimeout(race, 300);
  };

  /* ---------- FLIP ---------- */
  D.flip = (el) => {
    let on = true;
    const grid = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px;min-height:160px" });
    const items = Array.from({ length: 12 }, (_, i) => h("div", { "data-n": i + 1, style: `aspect-ratio:1;max-width:100%;border-radius:12px;border:2px solid var(--border);background:${COLS[i % 6]};display:grid;place-items:center;font:800 1.2rem var(--f-display);color:var(--on-accent)` }, String(i + 1)));
    items.forEach((i) => grid.append(i));
    const letters = h("div", { style: "display:flex;gap:6px" }, ...["First", "Last", "Invert", "Play"].map((t) => h("span", { style: "padding:6px 10px;border-radius:9px;border:2px solid var(--border);font-weight:800;transition:background .2s;background:var(--card)" }, t)));
    const lit = async () => { const ls = [...letters.children]; for (let i = 0; i < 4; i++) { ls.forEach((l, k) => (l.style.background = k === i ? "var(--c-sun)" : "var(--card)")); await wait(reduce() ? 20 : 140); } setTimeout(() => ls.forEach((l) => (l.style.background = "var(--card)")), 500); };
    const act = (fn) => { if (on) lit(); flip(grid, fn, { off: !on, duration: 650 }); };
    const shuffle = () => act(() => { const k = [...grid.children]; for (let i = k.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [k[i], k[j]] = [k[j], k[i]]; } k.forEach((c) => grid.append(c)); });
    const sort = () => act(() => { items.forEach((c) => { c.hidden = false; grid.append(c); }); });
    const evens = () => act(() => items.forEach((c) => (c.hidden = c.dataset.n % 2 === 1)));
    const chk = h("input", { type: "checkbox", id: "flipOn", checked: "" }); chk.onchange = () => (on = chk.checked);
    el.append(h("div", { class: "controls" }, h("button", { class: "btn sm primary", type: "button", onclick: shuffle }, "Shuffle"), h("button", { class: "btn sm", type: "button", onclick: sort }, "Sort"), h("button", { class: "btn sm", type: "button", onclick: evens }, "Only evens"),
      h("label", { for: "flipOn", style: "display:flex;gap:6px;align-items:center;font-weight:600" }, chk, "Animate with FLIP")), letters, h("div", { style: "margin-top:12px" }, grid),
      code("const first = el.getBoundingClientRect();   // F\nchangeLayout();\nconst last = el.getBoundingClientRect();    // L\nconst dx = first.left - last.left, dy = first.top - last.top;\nel.animate([                               // I + P\n  { transform: `translate(${dx}px, ${dy}px)` },\n  { transform: 'none' }\n], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });"));
  };

  /* ---------- SVG line drawing ---------- */
  D.svgdraw = (el) => {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 400 220"); svg.style.cssText = "width:100%;background:var(--card);border:2px solid var(--border);border-radius:12px";
    const heart = []; for (let t = 0; t <= Math.PI * 2 + .01; t += .05) heart.push([300 + 3.2 * 16 * Math.pow(Math.sin(t), 3), 100 - 3.2 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]);
    const spiral = []; for (let t = 0; t < Math.PI * 6; t += .08) spiral.push([110 + Math.cos(t) * t * 4.2, 110 + Math.sin(t) * t * 4.2]);
    const toD = (pts) => "M" + pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" L");
    const paths = [[toD(spiral), "var(--c-sky)"], [toD(heart), "var(--c-pink)"], ["M20 200 C 80 160, 120 230, 180 195 S 300 160, 380 200", "var(--c-mint)"]].map(([d, c]) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", c); p.setAttribute("stroke-width", "6"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); svg.append(p); return p; });
    const lens = paths.map((p) => p.getTotalLength());
    paths.forEach((p, i) => (p.style.strokeDasharray = lens[i]));
    const css = code("");
    const set = (v) => { paths.forEach((p, i) => (p.style.strokeDashoffset = lens[i] * (1 - v))); css.textContent = `path.getTotalLength();   // ${Math.round(lens[0])}\npath {\n  stroke-dasharray: ${Math.round(lens[0])};\n  stroke-dashoffset: ${Math.round(lens[0] * (1 - v))};   /* ${Math.round(v * 100)}% drawn */\n}`; };
    const sl = h("input", { type: "range", min: 0, max: 100, value: 30, id: "drawP", style: "width:200px;accent-color:var(--c-pink)" }); sl.oninput = () => set(sl.value / 100);
    let stop = null;
    const play = () => { if (stop) stop(); let t = 0; stop = loop((dt) => { t += dt / 2200; const v = Math.min(1, t); const e = 1 - Math.pow(1 - v, 3); sl.value = e * 100; set(e); if (v >= 1) { stop(); stop = null; } }); };
    el.append(h("div", { class: "controls" }, h("label", { class: "ctl", for: "drawP" }, "draw progress", sl), h("button", { class: "btn sm primary", type: "button", onclick: play }, "▶ Play")), svg, css);
    set(.3); if (!reduce()) setTimeout(play, 300);
    return () => stop && stop();
  };

  /* ---------- Scroll storytelling ---------- */
  D.scroll = (el) => {
    const NS = "http://www.w3.org/2000/svg";
    const view = h("div", { style: "height:300px;overflow-y:auto;border:2px solid var(--border);border-radius:12px;position:relative;background:var(--card);overscroll-behavior:contain", tabindex: "0", "aria-label": "Scrollable story" });
    const sticky = h("div", { style: "position:sticky;top:0;height:300px;overflow:hidden" });
    const sky = document.createElementNS(NS, "svg"); sky.setAttribute("viewBox", "0 0 400 300"); sky.setAttribute("preserveAspectRatio", "xMidYMid slice"); sky.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    sky.innerHTML = `<rect width="400" height="300" fill="color-mix(in srgb, var(--c-sky) 25%, var(--card))"/>
      <g id="sun"><circle cx="320" cy="80" r="30" fill="var(--c-sun)" stroke="var(--border)" stroke-width="3"/></g>
      <g id="far"><path d="M-50 230 L40 150 L110 210 L190 130 L280 220 L360 140 L460 230 V320 H-50Z" fill="color-mix(in srgb, var(--c-violet) 45%, var(--card))" stroke="var(--border)" stroke-width="3"/></g>
      <g id="mid"><path d="M-50 260 Q60 190 150 250 T350 240 T470 250 V320 H-50Z" fill="color-mix(in srgb, var(--c-mint) 70%, var(--card))" stroke="var(--border)" stroke-width="3"/></g>
      <g id="rocket"><path d="M0 -22 C10 -10 10 10 6 18 H-6 C-10 10 -10 -10 0 -22Z" fill="var(--c-coral)" stroke="var(--border)" stroke-width="3"/><circle cy="-4" r="4" fill="var(--card)" stroke="var(--border)" stroke-width="2"/><path d="M-5 18 L0 30 L5 18Z" fill="var(--c-sun)"/></g>
      <g id="near"><path d="M-50 300 Q100 250 200 285 T470 280 V320 H-50Z" fill="var(--c-leaf)" stroke="var(--border)" stroke-width="3"/></g>`;
    const label = h("div", { style: "position:absolute;left:14px;top:12px;font:800 1.2rem var(--f-display);background:var(--card);border:2px solid var(--border);border-radius:10px;padding:6px 12px;transition:opacity .3s" });
    const bar = h("div", { style: "position:absolute;left:0;top:0;height:6px;background:var(--c-pink);width:0" });
    sticky.append(sky, label, bar);
    view.append(sticky, h("div", { style: "height:900px" }));
    const g = (id) => sky.querySelector("#" + id);
    const chapters = ["1 · Scroll down", "2 · Layers drift apart", "3 · Liftoff!", "4 · To the stars"];
    const out = code("");
    const onScroll = () => {
      const p = view.scrollTop / (view.scrollHeight - view.clientHeight || 1);
      g("far").setAttribute("transform", `translate(0 ${p * 30})`); g("mid").setAttribute("transform", `translate(0 ${p * 70})`); g("near").setAttribute("transform", `translate(0 ${p * 140})`);
      g("sun").setAttribute("transform", `translate(${-p * 60} ${p * 90})`);
      const rp = Math.max(0, (p - .35) / .65);
      g("rocket").setAttribute("transform", `translate(${120 + rp * 160} ${250 - rp * 260}) rotate(${rp * 25})`);
      bar.style.width = p * 100 + "%"; label.textContent = chapters[Math.min(3, Math.floor(p * 4))];
      out.textContent = `progress = ${p.toFixed(2)}\nfar.y  = progress × 30   → ${(p * 30).toFixed(0)}px\nmid.y  = progress × 70   → ${(p * 70).toFixed(0)}px\nnear.y = progress × 140  → ${(p * 140).toFixed(0)}px\n\n/* Pure CSS version */\n.layer { animation: drift linear; animation-timeline: scroll(); }`;
    };
    view.addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
    el.append(view, out); onScroll();
  };
})();
