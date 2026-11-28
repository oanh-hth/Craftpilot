/* Playgrounds for Sketch Studio: positioning & transforms, drawing with CSS, CSS animation, SVG paths, animating SVG. */
(function () {
  "use strict";
  const { h, slider, seg, reduce } = window.Q;
  const D = window.DEMOS;
  const NS = "http://www.w3.org/2000/svg";
  const code = (txt) => { const p = h("pre", { class: "codeout" }); p.textContent = txt; return p; };
  const btn = (label, on, primary) => h("button", { class: "btn sm" + (primary ? " primary" : ""), type: "button", onclick: on }, label);
  const chk = (label, on, checked) => { const id = "c" + Math.random().toString(36).slice(2, 8); const c = h("input", { type: "checkbox", id }); if (checked) c.checked = true; c.onchange = () => on(c.checked); return h("label", { for: id, style: "display:inline-flex;gap:6px;align-items:center;font-weight:700;font-size:.85rem;min-height:44px" }, c, label); };
  const uid = () => Math.random().toString(36).slice(2, 8);
  const sv = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); return e; };
  const stage = (hpx) => h("div", { style: `position:relative;height:${hpx}px;border:2px dashed var(--border);border-radius:16px;background:var(--card);overflow:hidden;margin-top:12px` });
  const ORANGE = "#ff7a5c", GOLD = "#ffd23f", SKY = "#5aa9e6", INK = "#2b3a55";

  /* ---------- Positioning & Transforms ---------- */
  D.posxform = (el) => {
    const s = { left: 50, top: 50, rot: 20, sc: 1, tx: 0, origin: "center", order: "tr", front: "orange" };
    const board = stage(240);
    const ghost = h("div", { style: "position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;border:2px dashed var(--ink-3);border-radius:12px" });
    const blue = h("div", { style: `position:absolute;left:58%;top:38%;width:80px;height:80px;margin:-40px 0 0 -40px;border-radius:50%;background:${SKY};border:2px solid ${INK}` });
    const shape = h("div", { style: `position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:12px;background:${ORANGE};border:2px solid ${INK};display:grid;place-items:center;font:800 1.2rem var(--f-display);color:${INK}` }, "A");
    const pivot = h("i", { style: `position:absolute;width:12px;height:12px;border-radius:50%;background:${INK};border:2px solid #fff;translate:-50% -50%` });
    shape.append(pivot);
    board.append(ghost, blue, shape);
    const caption = h("p", { class: "caption" }, "Dashed outline: where layout thinks the box is. Transforms only change where it's drawn. The dark dot is the transform-origin.");
    const css = code("");
    const ORIG = { center: ["50%", "50%"], "top left": ["0%", "0%"], "bottom center": ["50%", "100%"] };
    const render = () => {
      [ghost, shape].forEach((b) => { b.style.left = s.left + "%"; b.style.top = s.top + "%"; });
      const t = s.order === "tr" ? `translate(${s.tx}px) rotate(${s.rot}deg) scale(${s.sc})` : `rotate(${s.rot}deg) translate(${s.tx}px) scale(${s.sc})`;
      shape.style.transform = t; shape.style.transformOrigin = s.origin;
      const [ox, oy] = ORIG[s.origin]; pivot.style.left = ox; pivot.style.top = oy;
      shape.style.zIndex = s.front === "orange" ? 2 : 1; blue.style.zIndex = s.front === "orange" ? 1 : 2;
      css.textContent = `.board { position: relative; }\n.shape {\n  position: absolute;\n  left: ${s.left}%;\n  top: ${s.top}%;\n  transform: ${t};\n  transform-origin: ${s.origin};\n  z-index: ${s.front === "orange" ? 2 : 1};\n}`;
    };
    el.append(h("div", { class: "controls" },
      slider("left %", 0, 100, s.left, 1, (v) => { s.left = v; render(); }), slider("top %", 0, 100, s.top, 1, (v) => { s.top = v; render(); }),
      slider("rotate deg", -180, 180, s.rot, 1, (v) => { s.rot = v; render(); }), slider("scale", 0.5, 2, s.sc, 0.1, (v) => { s.sc = v; render(); }),
      slider("translate px", -100, 100, s.tx, 1, (v) => { s.tx = v; render(); })),
      h("div", { class: "controls" },
        h("span", { class: "eyebrow" }, "origin"), seg([["center", "center"], ["top left", "top left"], ["bottom center", "bottom center"]], s.origin, (v) => { s.origin = v; render(); }),
        h("span", { class: "eyebrow" }, "order"), seg([["tr", "translate → rotate"], ["rt", "rotate → translate"]], s.order, (v) => { s.order = v; render(); }),
        h("span", { class: "eyebrow" }, "on top"), seg([["orange", "orange (z 2)"], ["blue", "blue (z 2)"]], s.front, (v) => { s.front = v; render(); })),
      board, caption, css);
    render();
  };

  /* ---------- Drawing with CSS ---------- */
  D.cssart = (el) => {
    const s = { tool: "radius", r: [50, 50, 50, 50], gtype: "linear", ang: 135, hard: false, n: 4, gap: 34, blur: 0, inset: true, clip: "star", drop: true };
    const wrap = h("div", { style: "display:grid;place-items:center;height:220px;transition:filter .2s" });
    const art = h("div", { style: "width:140px;height:140px;transition:border-radius .25s, clip-path .3s" });
    wrap.append(art);
    const box = stage(220); box.style.borderStyle = "solid"; box.append(wrap);
    const ctl = h("div", { class: "controls" });
    const css = code("");
    const STOPS = (hard) => hard ? `${ORANGE} 0 33%, ${GOLD} 33% 66%, ${SKY} 66%` : `${ORANGE}, ${GOLD}, ${SKY}`;
    const CLIPS = { triangle: "polygon(50% 0, 100% 100%, 0 100%)", star: "polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)", hexagon: "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)", bubble: "polygon(0 0, 100% 0, 100% 75%, 45% 75%, 22% 100%, 26% 75%, 0 75%)", arrow: "polygon(0 30%, 60% 30%, 60% 0, 100% 50%, 60% 100%, 60% 70%, 0 70%)" };
    const render = () => {
      art.removeAttribute("style"); art.style.cssText = "width:140px;height:140px;transition:border-radius .25s, clip-path .3s"; wrap.style.filter = "";
      let txt = "";
      if (s.tool === "radius") {
        const hz = s.r.map((x) => x + "%").join(" "), vt = s.r.map((x) => (100 - x) + "%").join(" ");
        art.style.background = ORANGE; art.style.borderRadius = `${hz} / ${vt}`;
        txt = `.blob {\n  width: 140px;\n  aspect-ratio: 1;\n  background: ${ORANGE};\n  border-radius: ${hz} / ${vt};\n}`;
      } else if (s.tool === "gradient") {
        const g = s.gtype === "linear" ? `linear-gradient(${s.ang}deg, ${STOPS(s.hard)})` : s.gtype === "radial" ? `radial-gradient(circle at 30% 30%, ${STOPS(s.hard)})` : `conic-gradient(from ${s.ang}deg, ${STOPS(s.hard)})`;
        art.style.background = g; art.style.borderRadius = "50%";
        txt = `.ball {\n  width: 140px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  background: ${g};\n}`;
      } else if (s.tool === "shadow") {
        const cols = [GOLD, SKY, "#6cbf8f", "#c78bf0", "#ff9ec2", ORANGE];
        const list = Array.from({ length: s.n }, (_, i) => `${(i + 1) * s.gap}px 0 ${s.blur}px ${cols[i]}`);
        if (s.inset) list.unshift("inset -8px -8px 0 #0003");
        art.style.cssText += `;width:36px;height:36px;border-radius:50%;background:${ORANGE};translate:${-(s.n * s.gap) / 2}px 0;box-shadow:${list.join(", ")}`;
        txt = `.dot {\n  width: 36px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  background: ${ORANGE};\n  box-shadow:\n    ${list.join(",\n    ")};\n}`;
      } else {
        art.style.background = `linear-gradient(135deg, ${GOLD}, ${ORANGE})`; art.style.clipPath = CLIPS[s.clip];
        if (s.drop) wrap.style.filter = `drop-shadow(0 8px 0 ${INK})`;
        txt = `.shape {\n  width: 140px;\n  aspect-ratio: 1;\n  background: linear-gradient(135deg, ${GOLD}, ${ORANGE});\n  clip-path: ${CLIPS[s.clip]};\n}` + (s.drop ? `\n.wrapper {\n  filter: drop-shadow(0 8px 0 ${INK}); /* box-shadow would be clipped */\n}` : "");
      }
      css.textContent = txt;
    };
    const tools = () => {
      ctl.innerHTML = "";
      if (s.tool === "radius") ["top-left", "top-right", "bottom-right", "bottom-left"].forEach((n, i) => ctl.append(slider(n + " %", 0, 100, s.r[i], 1, (v) => { s.r[i] = v; render(); })));
      else if (s.tool === "gradient") ctl.append(seg([["linear", "linear"], ["radial", "radial"], ["conic", "conic"]], s.gtype, (v) => { s.gtype = v; render(); }), slider("angle", 0, 360, s.ang, 1, (v) => { s.ang = v; render(); }), chk("hard stops", (v) => { s.hard = v; render(); }, s.hard));
      else if (s.tool === "shadow") ctl.append(slider("copies", 1, 6, s.n, 1, (v) => { s.n = v; render(); }), slider("gap", 10, 50, s.gap, 1, (v) => { s.gap = v; render(); }), slider("blur", 0, 20, s.blur, 1, (v) => { s.blur = v; render(); }), chk("inset shading", (v) => { s.inset = v; render(); }, s.inset));
      else ctl.append(seg(Object.keys(CLIPS).map((k) => [k, k]), s.clip, (v) => { s.clip = v; render(); }), chk("drop-shadow on wrapper", (v) => { s.drop = v; render(); }, s.drop));
      render();
    };
    el.append(h("div", { class: "controls" }, seg([["radius", "border-radius"], ["gradient", "gradients"], ["shadow", "box-shadow"], ["clip", "clip-path"]], s.tool, (v) => { s.tool = v; tools(); })), ctl, box, css);
    tools();
  };

  /* ---------- CSS animation ---------- */
  D.keyframes = (el) => {
    const s = { mode: "animation", dur: 1.2, ease: "ease-in-out", dir: "alternate", iter: "infinite", fill: "none" };
    const name = "kf" + uid();
    const style = h("style");
    document.head.append(style);
    const track = stage(110);
    const ball = h("div", { style: `position:absolute;left:12px;top:33px;width:40px;height:40px;border-radius:50%;background:${ORANGE};border:2px solid ${INK}` });
    track.append(ball);
    const css = code("");
    const EASES = [["linear", "linear"], ["ease-in-out", "ease-in-out"], ["cubic-bezier(.34, 1.56, .64, 1)", "back"], ["steps(5)", "steps(5)"]];
    let at = false;
    const dist = () => Math.max(40, track.clientWidth - 68);
    const text = () => s.mode === "transition"
      ? `.ball {\n  transition: translate ${s.dur}s ${s.ease};\n}\n.ball.moved {\n  translate: ${dist()}px 0;\n}`
      : `@keyframes slide {\n  from { translate: 0 0; }\n  to   { translate: ${dist()}px 0; }\n}\n.ball {\n  animation: slide ${s.dur}s ${s.ease} ${s.iter} ${s.dir} ${s.fill};\n}`;
    const play = () => {
      style.textContent = `@keyframes ${name} { from { translate: 0 0; } to { translate: ${dist()}px 0; } }`;
      ball.style.animation = "none"; ball.style.transition = "none"; void ball.offsetWidth;
      if (s.mode === "transition") { ball.style.transition = `translate ${s.dur}s ${s.ease}`; at = !at; ball.style.translate = at ? dist() + "px 0" : "0 0"; }
      else { ball.style.translate = ""; at = false; ball.style.animation = `${name} ${s.dur}s ${s.ease} 0s ${s.iter} ${s.dir} ${s.fill}`; }
      css.textContent = text();
    };
    const stop = () => { ball.style.animation = "none"; ball.style.transition = "none"; ball.style.translate = ""; at = false; };
    const upd = () => { css.textContent = text(); };
    el.append(
      h("div", { class: "controls" }, seg([["animation", "@keyframes"], ["transition", "transition"]], s.mode, (v) => { s.mode = v; stop(); upd(); }), slider("duration s", 0.2, 3, s.dur, 0.1, (v) => { s.dur = v; upd(); })),
      h("div", { class: "controls" }, h("span", { class: "eyebrow" }, "easing"), seg(EASES, s.ease, (v) => { s.ease = v; upd(); })),
      h("div", { class: "controls" }, h("span", { class: "eyebrow" }, "direction"), seg([["normal", "normal"], ["alternate", "alternate"]], s.dir, (v) => { s.dir = v; upd(); }),
        h("span", { class: "eyebrow" }, "count"), seg([["1", "1"], ["3", "3"], ["infinite", "infinite"]], s.iter, (v) => { s.iter = v; upd(); }),
        h("span", { class: "eyebrow" }, "fill"), seg([["none", "none"], ["forwards", "forwards"]], s.fill, (v) => { s.fill = v; upd(); })),
      h("div", { class: "controls" }, btn("▶ Play", play, true), btn("■ Stop", stop)),
      track, h("p", { class: "caption" }, "Tip: with count 1 and fill none, the ball jumps back at the end. Switch fill to forwards and it stays."), css);
    upd();
    if (!reduce()) setTimeout(play, 300);
    return () => style.remove();
  };

  /* ---------- SVG paths ---------- */
  D.svgpath = (el) => {
    const P = { p0: [30, 160], c1: [70, 30], c2: [230, 30], p3: [270, 160] };
    const s = { kind: "C", close: false };
    const svg = sv("svg", { viewBox: "0 0 300 200", role: "img", "aria-label": "A curve with draggable control points" });
    svg.style.cssText = "width:100%;max-width:560px;display:block;margin:12px auto 0;background:var(--card);border:2px solid var(--border);border-radius:16px;touch-action:none";
    const grid = sv("g", { stroke: "var(--border)", "stroke-opacity": ".18", "stroke-width": "1" });
    for (let x = 50; x < 300; x += 50) grid.append(sv("line", { x1: x, y1: 0, x2: x, y2: 200 }));
    for (let y = 50; y < 200; y += 50) grid.append(sv("line", { x1: 0, y1: y, x2: 300, y2: y }));
    const labels = sv("g", { fill: "var(--ink-3)", "font-size": "8", "font-family": "monospace" });
    for (let x = 0; x < 300; x += 50) { const t = sv("text", { x: x + 2, y: 9 }); t.textContent = x; labels.append(t); }
    for (let y = 50; y < 200; y += 50) { const t = sv("text", { x: 2, y: y - 2 }); t.textContent = y; labels.append(t); }
    const guides = sv("g", { stroke: SKY, "stroke-width": "1.5", "stroke-dasharray": "4 4" });
    const g1 = sv("line"), g2 = sv("line"); guides.append(g1, g2);
    const path = sv("path", { stroke: ORANGE, "stroke-width": "5", "stroke-linecap": "round", "stroke-linejoin": "round" });
    svg.append(grid, labels, guides, path);
    const handles = {};
    Object.keys(P).forEach((k) => {
      const c = sv("circle", { r: "8", tabindex: "0", role: "slider", "aria-label": k.startsWith("c") ? "control point " + k[1] : k === "p0" ? "start point" : "end point" });
      c.style.cssText = "cursor:grab;outline:none"; c.setAttribute("fill", k.startsWith("c") ? SKY : INK); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", "2");
      const move = (x, y) => { P[k] = [Math.round(Math.min(300, Math.max(0, x))), Math.round(Math.min(200, Math.max(0, y)))]; render(); };
      c.addEventListener("pointerdown", (e) => { c.setPointerCapture(e.pointerId); c.style.cursor = "grabbing"; });
      c.addEventListener("pointermove", (e) => { if (!c.hasPointerCapture(e.pointerId)) return; const r = svg.getBoundingClientRect(); move((e.clientX - r.left) / r.width * 300, (e.clientY - r.top) / r.height * 200); });
      c.addEventListener("pointerup", () => (c.style.cursor = "grab"));
      c.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (d) { e.preventDefault(); move(P[k][0] + d[0], P[k][1] + d[1]); } });
      c.addEventListener("focus", () => c.setAttribute("stroke", ORANGE)); c.addEventListener("blur", () => c.setAttribute("stroke", "#fff"));
      handles[k] = c; svg.append(c);
    });
    const css = code("");
    const render = () => {
      const f = (p) => p.join(" ");
      const d = s.kind === "C" ? `M ${f(P.p0)} C ${f(P.c1)}, ${f(P.c2)}, ${f(P.p3)}${s.close ? " Z" : ""}` : `M ${f(P.p0)} Q ${f(P.c1)}, ${f(P.p3)}${s.close ? " Z" : ""}`;
      path.setAttribute("d", d); path.setAttribute("fill", s.close ? GOLD : "none");
      Object.keys(P).forEach((k) => { handles[k].setAttribute("cx", P[k][0]); handles[k].setAttribute("cy", P[k][1]); handles[k].setAttribute("aria-valuetext", P[k].join(", ")); });
      handles.c2.style.display = s.kind === "C" ? "" : "none";
      [[g1, P.p0, P.c1], [g2, s.kind === "C" ? P.p3 : P.p3, s.kind === "C" ? P.c2 : P.c1]].forEach(([l, a, b]) => { l.setAttribute("x1", a[0]); l.setAttribute("y1", a[1]); l.setAttribute("x2", b[0]); l.setAttribute("y2", b[1]); });
      css.textContent = `<svg viewBox="0 0 300 200">\n  <path d="${d}"\n        fill="${s.close ? GOLD : "none"}" stroke="${ORANGE}" stroke-width="5" />\n</svg>`;
    };
    el.append(h("div", { class: "controls" }, seg([["C", "C · two control points"], ["Q", "Q · one control point"]], s.kind, (v) => { s.kind = v; render(); }), chk("close with Z and fill", (v) => { s.close = v; render(); }, false)),
      svg, h("p", { class: "caption" }, "Drag the dots (or focus one and use the arrow keys). Dark dots are the start and end, blue dots are the control points that pull the curve."), css);
    render();
  };

  /* ---------- Animating SVG ---------- */
  D.svganim = (el) => {
    const s = { box: "view-box", flap: !reduce(), morphed: false };
    const name = "fl" + uid();
    const style = h("style", null, `@keyframes ${name} { to { rotate: -35deg; } }`);
    document.head.append(style);
    const svg = sv("svg", { viewBox: "0 0 300 170", role: "img", "aria-label": "A bird with a flapping wing, and a blob that morphs" });
    svg.style.cssText = "width:100%;max-width:560px;display:block;margin:12px auto 0;background:#bde4ff;border:2px solid var(--border);border-radius:16px";
    const A = "M 40 90 C 40 60, 100 60, 100 90 C 100 120, 40 120, 40 90 Z";
    const B = "M 40 90 C 50 40, 90 40, 100 90 C 90 140, 50 140, 40 90 Z";
    const blob = sv("path", { d: A, fill: "#fff", stroke: INK, "stroke-width": "2" });
    const anim = sv("animate", { attributeName: "d", dur: "0.8s", begin: "indefinite", fill: "freeze", values: A + ";" + B });
    blob.append(anim);
    const body = sv("ellipse", { cx: "200", cy: "105", rx: "40", ry: "26", fill: ORANGE, stroke: INK, "stroke-width": "2" });
    const head = sv("circle", { cx: "240", cy: "86", r: "16", fill: ORANGE, stroke: INK, "stroke-width": "2" });
    const beak = sv("path", { d: "M 254 84 L 272 90 L 254 95 Z", fill: GOLD, stroke: INK, "stroke-width": "2" });
    const wing = sv("path", { d: "M 186 98 C 174 62, 210 54, 220 96 Z", fill: "#e2553a", stroke: INK, "stroke-width": "2" });
    const pin = sv("circle", { r: "5", fill: INK, stroke: "#fff", "stroke-width": "2" });
    svg.append(blob, body, head, beak, wing, pin);
    const css = code("");
    const render = () => {
      wing.style.transformBox = s.box; wing.style.transformOrigin = "left bottom";
      wing.style.animation = s.flap ? `${name} .45s ease-in-out infinite alternate` : "none";
      if (s.box === "fill-box") { const b = wing.getBBox(); pin.setAttribute("cx", b.x); pin.setAttribute("cy", b.y + b.height); }
      else { pin.setAttribute("cx", 0); pin.setAttribute("cy", 170); }
      css.textContent = `.wing {\n  transform-box: ${s.box};${s.box === "view-box" ? "   /* the default for SVG shapes */" : ""}\n  transform-origin: left bottom;\n  animation: flap .45s ease-in-out infinite alternate;\n}\n@keyframes flap { to { rotate: -35deg; } }\n\nThe blob, with SMIL:\n<animate attributeName="d" dur="0.8s" fill="freeze"\n         values="${s.morphed ? "B; A" : "A; B"}" />`;
    };
    const morph = () => { anim.setAttribute("values", s.morphed ? B + ";" + A : A + ";" + B); s.morphed = !s.morphed; if (anim.beginElement) anim.beginElement(); render(); };
    el.append(h("div", { class: "controls" }, h("span", { class: "eyebrow" }, "transform-box"), seg([["view-box", "view-box (default)"], ["fill-box", "fill-box"]], s.box, (v) => { s.box = v; render(); }),
      chk("flap", (v) => { s.flap = v; render(); }, s.flap), btn("✨ Morph the blob", morph, true)),
      svg, h("p", { class: "caption" }, "The dark dot is where the wing turns. With view-box it's the corner of the whole drawing; with fill-box it's the wing's own shoulder."), css);
    render();
    return () => style.remove();
  };
})();
