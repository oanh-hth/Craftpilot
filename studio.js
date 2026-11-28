/* Studio: draw anything with HTML, CSS, SVG, canvas, Three.js and GSAP. Every piece saves automatically. */
(function () {
  "use strict";
  const { h, esc } = window.Q;
  const ST = (window.Studio = {});
  const THREE_V = "0.170.0", GSAP_V = "3.12.5";
  const IMPORTS = {
    three: `https://cdn.jsdelivr.net/npm/three@${THREE_V}/build/three.module.js`,
    "three/addons/": `https://cdn.jsdelivr.net/npm/three@${THREE_V}/examples/jsm/`,
    gsap: `https://cdn.jsdelivr.net/npm/gsap@${GSAP_V}/index.js`,
    "gsap/": `https://cdn.jsdelivr.net/npm/gsap@${GSAP_V}/`
  };
  ST.IMPORTS = IMPORTS;

  /* ---------- starter templates ---------- */
  const L = (...a) => a.join("\n");
  const TPL = {
    blank: { icon: "✏️", name: "Blank", line: "An empty page: start from nothing.",
      html: "", css: L("body {", "  margin: 0;", "  min-height: 100vh;", "  display: grid;", "  place-items: center;", "  background: #fdf6ec;", "  font-family: system-ui, sans-serif;", "}"),
      js: "// Your code here. Three.js and GSAP are ready: import * as THREE from \"three\"; import { gsap } from \"gsap\";\n" },
    css: { icon: "🎨", name: "CSS drawing", line: "Shapes from boxes: border-radius, gradients, shadows.",
      html: L('<div class="sun">', '  <div class="eye left"></div>', '  <div class="eye right"></div>', '  <div class="smile"></div>', "</div>"),
      css: L("body {", "  margin: 0;", "  min-height: 100vh;", "  display: grid;", "  place-items: center;", "  background: linear-gradient(#bde4ff, #fdf6ec);", "}",
        ".sun {", "  position: relative;", "  width: 180px;", "  aspect-ratio: 1;", "  border-radius: 50%;", "  background: radial-gradient(circle at 35% 30%, #ffe58a, #ffb340);", "  box-shadow: 0 0 0 14px #ffd36b55, 0 0 0 30px #ffd36b33;", "  animation: bob 3s ease-in-out infinite;", "}",
        ".eye {", "  position: absolute;", "  top: 70px;", "  width: 16px;", "  height: 22px;", "  border-radius: 50%;", "  background: #3a2a1a;", "}", ".left { left: 56px; }", ".right { right: 56px; }",
        ".smile {", "  position: absolute;", "  left: 60px;", "  top: 96px;", "  width: 60px;", "  height: 30px;", "  border: 6px solid #3a2a1a;", "  border-color: transparent transparent #3a2a1a;", "  border-radius: 0 0 60px 60px;", "}",
        "@keyframes bob {", "  50% { transform: translateY(-14px) rotate(4deg); }", "}", "@media (prefers-reduced-motion: reduce) {", "  .sun { animation: none; }", "}"),
      js: "" },
    svg: { icon: "〰️", name: "SVG drawing", line: "Paths and curves that draw themselves.",
      html: L('<svg viewBox="0 0 300 200" role="img" aria-label="A hill under a sun">', '  <circle cx="230" cy="60" r="28" fill="#ffc94d" />', '  <path class="line" d="M10 170 C 80 60, 160 60, 290 170" />', '  <path class="line" d="M40 170 Q 120 110, 200 170" />', "</svg>"),
      css: L("body {", "  margin: 0;", "  min-height: 100vh;", "  display: grid;", "  place-items: center;", "  background: #fdf6ec;", "}", "svg { width: min(90vw, 480px); }",
        ".line {", "  fill: none;", "  stroke: #2f7a5b;", "  stroke-width: 6;", "  stroke-linecap: round;", "  stroke-dasharray: 400;", "  stroke-dashoffset: 400;", "  animation: draw 2.4s ease-out forwards;", "}", ".line + .line { animation-delay: .6s; stroke: #6cbf8f; }",
        "@keyframes draw { to { stroke-dashoffset: 0; } }", "@media (prefers-reduced-motion: reduce) {", "  .line { animation: none; stroke-dashoffset: 0; }", "}"),
      js: "" },
    canvas: { icon: "🖌️", name: "Canvas sketch", line: "Paint with the pointer, frame by frame.",
      html: '<canvas id="c"></canvas>',
      css: L("body { margin: 0; background: #1d2b3a; }", "canvas { display: block; width: 100vw; height: 100vh; touch-action: none; }"),
      js: L('const c = document.getElementById("c");', 'const ctx = c.getContext("2d");', "const dots = [];", "",
        "function resize() {", "  c.width = innerWidth * devicePixelRatio;", "  c.height = innerHeight * devicePixelRatio;", "  ctx.scale(devicePixelRatio, devicePixelRatio);", "}", "resize();", 'addEventListener("resize", resize);', "",
        'c.addEventListener("pointermove", (e) => {', "  dots.push({ x: e.clientX, y: e.clientY, r: 4 + Math.random() * 10, hue: (Date.now() / 20) % 360, life: 1 });", "});", "",
        "function frame() {", '  ctx.fillStyle = "rgba(29, 43, 58, 0.18)";', "  ctx.fillRect(0, 0, innerWidth, innerHeight);", "  for (const d of dots) {", "    d.life -= 0.012;", "    d.y -= 0.6;", "    ctx.beginPath();", "    ctx.arc(d.x, d.y, d.r * d.life, 0, Math.PI * 2);", '    ctx.fillStyle = "hsl(" + d.hue + " 90% 65%)";', "    ctx.fill();", "  }",
        "  while (dots.length && dots[0].life <= 0) dots.shift();", "  requestAnimationFrame(frame);", "}", "frame();", 'console.log("Move the pointer over the preview to paint.");') },
    three: { icon: "🧊", name: "Three.js scene", line: "A lit 3D object you can orbit.",
      html: "",
      css: L("body { margin: 0; background: #0f1724; }", "canvas { display: block; }"),
      js: L('import * as THREE from "three";', 'import { OrbitControls } from "three/addons/controls/OrbitControls.js";', "",
        "const scene = new THREE.Scene();", "const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);", "camera.position.set(0, 1.2, 5);", "",
        "const renderer = new THREE.WebGLRenderer({ antialias: true });", "renderer.setPixelRatio(devicePixelRatio);", "renderer.setSize(innerWidth, innerHeight);", "document.body.append(renderer.domElement);", "",
        "const knot = new THREE.Mesh(", "  new THREE.TorusKnotGeometry(1, 0.32, 160, 24),", '  new THREE.MeshStandardMaterial({ color: "#ff8a5c", roughness: 0.35, metalness: 0.2 })', ");", "scene.add(knot);",
        'scene.add(new THREE.HemisphereLight("#bde4ff", "#2b1d3a", 1.2));', 'const sun = new THREE.DirectionalLight("#ffffff", 2.5);', "sun.position.set(3, 4, 2);", "scene.add(sun);", "",
        "const controls = new OrbitControls(camera, renderer.domElement);", "controls.enableDamping = true;", "",
        'addEventListener("resize", () => {', "  camera.aspect = innerWidth / innerHeight;", "  camera.updateProjectionMatrix();", "  renderer.setSize(innerWidth, innerHeight);", "});", "",
        "renderer.setAnimationLoop((t) => {", "  knot.rotation.x = t / 2000;", "  knot.rotation.y = t / 1500;", "  controls.update();", "  renderer.render(scene, camera);", "});") },
    gsap: { icon: "🎬", name: "GSAP animation", line: "A timeline with stagger and easing.",
      html: L('<div class="row">', '  <div class="dot"></div>', '  <div class="dot"></div>', '  <div class="dot"></div>', '  <div class="dot"></div>', '  <div class="dot"></div>', "</div>"),
      css: L("body {", "  margin: 0;", "  min-height: 100vh;", "  display: grid;", "  place-items: center;", "  background: #fdf6ec;", "}", ".row { display: flex; gap: 14px; }",
        ".dot {", "  width: 36px;", "  aspect-ratio: 1;", "  border-radius: 50%;", "  background: #ff7a8a;", "}", ".dot:nth-child(2n) { background: #6cbf8f; }", ".dot:nth-child(3n) { background: #5aa9e6; }"),
      js: L('import { gsap } from "gsap";', "", "const tl = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.3 });", "",
        'tl.from(".dot", { y: -120, opacity: 0, duration: 0.8, ease: "bounce.out", stagger: 0.12 })', '  .to(".dot", { scale: 1.4, duration: 0.3, ease: "back.out(3)", stagger: 0.06 })', '  .to(".dot", { scale: 1, rotate: 180, borderRadius: "30%", duration: 0.5, ease: "power2.inOut" });', "",
        'if (matchMedia("(prefers-reduced-motion: reduce)").matches) tl.progress(1).pause();') }
  };
  ST.TPL = TPL;
  const ORDER = ["blank", "css", "svg", "canvas", "three", "gsap"];

  /* Which starter fits a lesson. */
  const BY_WORLD = { w1: "css", w2: "canvas", w10: "css", w4: "css", w9: "gsap", w5: "canvas", w32: "three", w11: "three" };
  const BY_LESSON = { "svg-draw": "svg", "rive-lottie": "svg", "scroll-motion": "gsap", "gsap-timeline": "gsap", "three-d": "three", "shaders": "three", "pointer-art": "canvas", "flip": "gsap" };
  ST.templateFor = (lesson) => BY_LESSON[lesson.id] || BY_WORLD[lesson.world] || "blank";

  /* ---------- storage: S.studio.pieces[id] = { id, title, tpl, html, css, js, lesson?, gallery, t } ---------- */
  const S = () => window.Q.getS();
  const store = () => { const s = S(); s.studio = s.studio || {}; s.studio.pieces = s.studio.pieces || {}; return s.studio.pieces; };
  const newId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  function create(tpl, extra) {
    const t = TPL[tpl] || TPL.blank, id = (extra && extra.id) || newId();
    const p = Object.assign({ id, title: tpl === "blank" ? "Untitled" : t.name, tpl, html: t.html, css: t.css, js: t.js, gallery: true, t: Date.now() }, extra || {});
    store()[id] = p; window.Q.save();
    return p;
  }
  ST.lessonPiece = (lesson) => store()["lesson:" + lesson.id] || null;
  /* The code "Start over" goes back to: the lesson's own challenge, or the template. */
  function starterOf(p) {
    const lesson = p.lesson && window.LESSONS.find((l) => l.id === p.lesson);
    if (lesson && lesson.studio) return Object.assign({ name: "lesson" }, lesson.studio);
    const t = TPL[p.tpl] || TPL.blank;
    return { name: t.name.toLowerCase(), html: t.html, css: t.css, js: t.js };
  }
  ST.galleryCount = () => Object.values(store()).filter((p) => p.gallery && !p.deleted).length;

  /* ---------- tiny syntax highlighters ---------- */
  const E = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const sp = (c, t) => (t ? `<span class="tk-${c}">${E(t)}</span>` : "");
  function hlAttrs(s) {
    let out = "", m; const re = /(\s+)|([^\s="'>]+)(\s*=\s*)?("[^"]*"?|'[^']*'?|[^\s"'>]+)?|([\s\S])/g;
    while ((m = re.exec(s))) { if (!m[0]) break; if (m[1]) out += m[1]; else if (m[2]) out += sp("attr", m[2]) + sp("punc", m[3] || "") + sp("str", m[4] || ""); else out += E(m[5]); }
    return out;
  }
  function hlHTML(src) {
    let out = "", m; const re = /(<!--[\s\S]*?(?:-->|$))|(<\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"?|'[^']*'?)*?)(\/?>|$)|(&[#\w]+;)|([^<&]+)|([\s\S])/g;
    while ((m = re.exec(src))) {
      if (!m[0]) { re.lastIndex++; continue; }
      if (m[1]) out += sp("com", m[1]);
      else if (m[3]) out += sp("punc", m[2]) + sp("tag", m[3]) + hlAttrs(m[4]) + sp("punc", m[5]);
      else if (m[6]) out += sp("num", m[6]);
      else out += E(m[0]);
    }
    return out;
  }
  function hlCSS(src) {
    let out = "", depth = 0, val = false, m;
    const re = /(\/\*[\s\S]*?(?:\*\/|$))|("[^"]*"?|'[^']*'?)|([{}])|(;)|(:)|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?)|([@\w-]+)|(\s+)|([\s\S])/g;
    while ((m = re.exec(src))) {
      const t = m[0];
      if (m[1]) out += sp("com", t);
      else if (m[2]) out += sp("str", t);
      else if (m[3]) { depth = Math.max(0, depth + (t === "{" ? 1 : -1)); val = false; out += sp("punc", t); }
      else if (m[4]) { val = false; out += sp("punc", t); }
      else if (m[5]) { if (depth > 0) val = true; out += sp(depth > 0 ? "punc" : "sel", t); }
      else if (m[6]) out += sp(depth > 0 ? "num" : "sel", t);
      else if (m[7]) out += sp(depth > 0 ? (val ? "num" : "prop") : "sel", t);
      else if (m[8]) out += sp(depth === 0 ? "sel" : val ? "val" : "prop", t);
      else out += m[9] ? t : E(t);
    }
    return out;
  }
  const KW = /^(const|let|var|function|return|if|else|for|while|do|of|in|new|class|extends|import|from|export|default|await|async|try|catch|finally|throw|this|true|false|null|undefined|typeof|instanceof|break|continue|switch|case)$/;
  function hlJS(src) {
    let out = "", m;
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(`(?:\\[\s\S]|[^`\\])*`?|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d*\.?\d+(?:e[+-]?\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;
    while ((m = re.exec(src))) {
      const t = m[0];
      if (m[1]) out += sp("com", t);
      else if (m[2]) out += sp("str", t);
      else if (m[3]) out += sp("num", t);
      else if (m[4]) out += KW.test(t) ? sp("kw", t) : /^[A-Z]/.test(t) ? sp("prop", t) : E(t);
      else if (m[5]) out += t;
      else out += sp("punc", t);
    }
    return out;
  }
  const HL = { html: hlHTML, css: hlCSS, js: hlJS };

  /* ---------- code editor: textarea over a highlighted <pre> ---------- */
  function editor(value, lang, onChange) {
    const gutIn = h("div", { class: "ed-gut-in" });
    const gutter = h("div", { class: "ed-gut", "aria-hidden": "true" }, gutIn);
    const pre = h("pre", { class: "ed-hl", "aria-hidden": "true" });
    const ta = h("textarea", { class: "ed-ta", spellcheck: "false", autocapitalize: "off", autocomplete: "off", wrap: "off", "aria-label": lang.toUpperCase() + " code. Press Escape, then Tab, to leave the editor." });
    ta.value = value;
    const root = h("div", { class: "ed" }, gutter, h("div", { class: "ed-main" }, pre, ta));
    let lines = 0, escaped = false;
    const sync = () => { pre.style.transform = `translate(${-ta.scrollLeft}px, ${-ta.scrollTop}px)`; gutIn.style.transform = `translateY(${-ta.scrollTop}px)`; };
    const paint = () => {
      const v = ta.value;
      pre.innerHTML = HL[lang](v) + "\n ";
      const n = v.split("\n").length;
      if (n !== lines) { lines = n; gutIn.textContent = Array.from({ length: n }, (_, i) => i + 1).join("\n"); }
      sync();
    };
    const insert = (t) => { ta.focus(); if (!document.execCommand || !document.execCommand("insertText", false, t)) { ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); } };
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { escaped = true; return; }
      if (e.key === "Tab" && !escaped) {
        e.preventDefault();
        if (e.shiftKey) {
          const s = ta.selectionStart, ls = ta.value.lastIndexOf("\n", s - 1) + 1;
          const lead = ta.value.slice(ls, ls + 2).match(/^ {1,2}/);
          if (lead) { ta.setSelectionRange(ls, ls + lead[0].length); insert(""); ta.setSelectionRange(Math.max(ls, s - lead[0].length), Math.max(ls, s - lead[0].length)); }
        } else insert("  ");
        return;
      }
      escaped = false;
      if (e.key === "Enter" && !e.isComposing && !e.shiftKey) {
        e.preventDefault();
        const s = ta.selectionStart, ls = ta.value.lastIndexOf("\n", s - 1) + 1, line = ta.value.slice(ls, s);
        const ind = (line.match(/^\s*/) || [""])[0], prev = line.trimEnd().slice(-1);
        const opens = prev === "{" || prev === "(" || prev === "[" || (lang === "html" && prev === ">" && /<([a-zA-Z][\w-]*)[^>]*>\s*$/.test(line) && !/<\/|\/>\s*$|<(br|img|input|meta|link|hr|circle|path|rect|line|ellipse|polygon|polyline)\b[^>]*>\s*$/i.test(line.slice(line.lastIndexOf("<"))));
        insert("\n" + ind + (opens ? "  " : ""));
      }
    });
    ta.addEventListener("input", () => { paint(); onChange(ta.value); });
    ta.addEventListener("scroll", sync);
    paint();
    return { root, get: () => ta.value, set: (v) => { ta.value = v; paint(); }, focus: () => ta.focus() };
  }

  /* ---------- the page that runs inside the preview ---------- */
  const BRIDGE = "<script>(function(){var send=function(k,a,l){try{parent.postMessage({__studio:1,k:k,l:l||0,m:[].map.call(a,function(x){try{return typeof x===\"object\"&&x!==null?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(\" \")},\"*\")}catch(e){}};[\"log\",\"info\",\"warn\",\"error\"].forEach(function(k){var o=console[k];console[k]=function(){send(k,arguments);o.apply(console,arguments)}});addEventListener(\"error\",function(e){send(\"error\",[e.message],e.lineno)});addEventListener(\"unhandledrejection\",function(e){var r=e.reason;send(\"error\",[r&&r.message?r.message:String(r)])});})();</" + "script>";
  const docFor = (p, bridge) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.title || "Studio piece")}</title><script type="importmap">${JSON.stringify({ imports: IMPORTS })}</` + `script>${bridge ? BRIDGE : ""}<style>\n${p.css}\n</style></head><body>\n${p.html}\n<script type="module">\n${p.js}\n</` + "script></body></html>";
  ST.docFor = docFor;
  const frame = (title) => h("iframe", { title, sandbox: "allow-scripts allow-pointer-lock", class: "st-frame" });

  /* ---------- the editor + preview (used in lessons and on the Studio page) ---------- */
  function workbench(host, p, opts) {
    const cleanups = [];
    let saveT = null, runT = null, auto = true;
    const persist = () => { clearTimeout(saveT); saveT = setTimeout(() => { saveT = null; p.t = Date.now(); if (opts.onSave) opts.onSave(p); window.Q.save(); }, 600); };
    const changed = () => { persist(); if (auto) { clearTimeout(runT); runT = setTimeout(run, 700); } };
    const eds = {
      html: editor(p.html, "html", (v) => { p.html = v; changed(); }),
      css: editor(p.css, "css", (v) => { p.css = v; changed(); }),
      js: editor(p.js, "js", (v) => { p.js = v; changed(); })
    };
    const first = p.js && !p.html.trim() ? "js" : "html";
    Object.keys(eds).forEach((k) => (eds[k].root.hidden = k !== first));
    const tabs = window.Q.seg([["html", "HTML"], ["css", "CSS"], ["js", "JS"]], first, (t) => { Object.keys(eds).forEach((k) => (eds[k].root.hidden = k !== t)); eds[t].focus(); });

    const tpl = starterOf(p);
    const resetAsk = h("span", { class: "bl-inline", hidden: "" }, `Go back to the ${tpl.name} starter? Your changes will be lost. `,
      h("button", { class: "btn sm", type: "button", onclick: () => { ["html", "css", "js"].forEach((k) => { p[k] = tpl[k] || ""; eds[k].set(p[k]); }); resetAsk.hidden = true; changed(); run(); } }, "Start over"), " ",
      h("button", { class: "btn sm", type: "button", onclick: () => (resetAsk.hidden = true) }, "Keep my code"));
    const editCol = h("div", { class: "bl-edit" },
      h("div", { class: "bl-bar" }, tabs, h("button", { class: "btn sm", type: "button", style: "margin-left:auto", onclick: () => (resetAsk.hidden = false) }, "Start over")),
      resetAsk, eds.html.root, eds.css.root, eds.js.root,
      h("p", { class: "muted st-tip" }, "Three.js and GSAP are ready: ", h("code", null, 'import * as THREE from "three"'), " · ", h("code", null, 'import { gsap } from "gsap"')));

    const pv = frame("Preview of " + (p.title || "your piece"));
    const box = h("div", { class: "st-box" }, pv);
    const con = h("ol", { class: "st-console", "aria-live": "polite", hidden: "" });
    const autoChk = h("input", { type: "checkbox", id: "stAuto-" + p.id.replace(/\W/g, "") }); autoChk.checked = true;
    autoChk.onchange = () => { auto = autoChk.checked; if (auto) run(); };
    const full = h("button", { class: "btn sm", type: "button", onclick: () => { const f = box.requestFullscreen || box.webkitRequestFullscreen; if (f) f.call(box); } }, "⛶ Full screen");
    const viewCol = h("div", { class: "bl-view" },
      h("div", { class: "bl-bar" }, h("button", { class: "btn primary sm", type: "button", onclick: () => run() }, "▶ Run"),
        h("label", { class: "st-auto", for: autoChk.id }, autoChk, "Run as I type"), full),
      box, con);

    function log(kind, msg) {
      con.hidden = false;
      const li = h("li", { class: "st-" + kind }, h("b", null, kind === "error" ? "✗ " : kind === "warn" ? "⚠ " : "› "), msg);
      con.append(li);
      while (con.children.length > 60) con.firstChild.remove();
      con.scrollTop = con.scrollHeight;
    }
    function run() {
      con.innerHTML = ""; con.hidden = true;
      const doc = docFor(p, true), lines = doc.split("\n");
      jsFrom = lines.indexOf('<script type="module">') + 2; jsTo = jsFrom + p.js.split("\n").length - 1;
      pv.srcdoc = doc;
    }
    let jsFrom = 0, jsTo = 0;
    const where = (n) => (!n ? "" : n >= jsFrom && n <= jsTo ? ` (JS line ${n - jsFrom + 1})` : n < jsFrom - 1 ? ` (line ${n} of the page)` : "");
    const onMsg = (e) => { if (e.source === pv.contentWindow && e.data && e.data.__studio) log(e.data.k, String(e.data.m).slice(0, 500) + where(e.data.l)); };
    window.addEventListener("message", onMsg);
    cleanups.push(() => window.removeEventListener("message", onMsg), () => { clearTimeout(saveT); clearTimeout(runT); if (saveT) { p.t = Date.now(); if (opts.onSave) opts.onSave(p); window.Q.save(); } });

    host.append(h("div", { class: "bl-grid st-grid" }, editCol, viewCol));
    run();
    return () => cleanups.forEach((f) => f());
  }

  /* ---------- in a lesson's Build tab ---------- */
  ST.mountLesson = (host, lesson, opts) => {
    const key = "lesson:" + lesson.id;
    let p = store()[key];
    if (p && p.deleted) p = null;
    if (!p) {
      const ch = lesson.studio, tp = (ch && ch.tpl) || ST.templateFor(lesson), src = ch || TPL[tp];
      p = { id: key, title: lesson.title, tpl: tp, html: src.html || "", css: src.css || "", js: src.js || "", lesson: lesson.id, gallery: false, t: 0 };
    }
    const ensure = () => { const cur = store()[key]; if (!cur || cur.deleted) { store()[key] = p; window.Q.save(); } };
    const status = h("div", { class: "done-row st-lesson-row" });
    const paint = () => {
      status.innerHTML = "";
      if (p.gallery) status.append(h("span", { class: "got" }, "✓ In your gallery · 20 XP"));
      else {
        const b = h("button", { class: "btn primary", type: "button" }, "Add to my gallery · +20 XP");
        b.onclick = () => { ensure(); window.Q.award(() => { p.gallery = true; p.t = Date.now(); }, 20, b); paint(); if (opts && opts.onAward) opts.onAward(); };
        status.append(b);
      }
      status.append(h("a", { class: "btn", href: "#studio/" + encodeURIComponent(key), onclick: () => ensure() }, "Open in the Studio ↗"));
    };
    const ch = lesson.studio;
    host.append(h("div", { class: "bl-head" }, h("h3", null, ch ? "Studio challenge" : "Studio · make it yourself"),
      ch ? h("p", { class: "st-brief" }, ch.brief) : null,
      h("p", { class: "muted" }, (ch ? "The starter code has numbered comments to guide you. " : "Try the idea in real code right here. ") + "It saves automatically. Add it to your gallery when you like it.")));
    const wb = h("div", { class: "st-wb" });
    host.append(wb, status);
    paint();
    return workbench(wb, p, { onSave: ensure });
  };

  /* ---------- the Studio page: #studio and #studio/<id> ---------- */
  const when = (t) => { if (!t) return ""; const d = new Date(t); return d.toLocaleDateString(undefined, { day: "numeric", month: "short" }); };
  function thumbs(root) {
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const f = e.target; f.srcdoc = f.dataset.doc; io.unobserve(f); } }), { rootMargin: "200px" }) : null;
    root.querySelectorAll("iframe[data-doc]").forEach((f) => { if (io) io.observe(f); else f.srcdoc = f.dataset.doc; });
    return () => io && io.disconnect();
  }
  function card(p) {
    const t = TPL[p.tpl] || TPL.blank;
    const a = h("a", { class: "st-card", href: "#studio/" + encodeURIComponent(p.id) });
    const f = h("iframe", { class: "st-thumb", sandbox: "allow-scripts", tabindex: "-1", "aria-hidden": "true", title: "" });
    f.dataset.doc = docFor(p, false);
    a.append(h("div", { class: "st-thumb-box" }, f), h("b", null, p.title || "Untitled"), h("span", { class: "muted" }, t.icon + " " + t.name + (p.t ? " · " + when(p.t) : "")));
    return a;
  }
  ST.page = (root, id) => {
    root.innerHTML = "";
    const wrap = h("div", { class: "wrap" });
    root.append(wrap);
    const pieces = store();
    const found = id ? pieces[decodeURIComponent(id)] : null, p = found && !found.deleted ? found : null;
    if (id && !p) {
      wrap.append(h("header", { class: "lesson-top" }, h("div", { class: "crumbs" }, h("a", { class: "btn sm", href: "#studio" }, "← Studio")), h("h1", null, "Piece not found"), h("p", { class: "blurb" }, "It may have been deleted.")));
      return null;
    }
    if (p) return editorPage(wrap, p);

    wrap.append(h("header", { class: "lesson-top" },
      h("div", { class: "crumbs" }, h("a", { class: "btn sm", href: "#" }, "← Map")),
      h("h1", null, "Studio"),
      h("p", { class: "blurb" }, "Draw anything with HTML, CSS, SVG, canvas, Three.js and GSAP. Everything saves automatically.")));
    const starters = h("div", { class: "st-starters" });
    ORDER.forEach((k) => {
      const t = TPL[k];
      starters.append(h("button", { class: "st-starter", type: "button", onclick: () => { const np = create(k); location.hash = "studio/" + encodeURIComponent(np.id); } },
        h("span", { class: "st-ico", "aria-hidden": "true" }, t.icon), h("b", null, t.name), h("span", { class: "muted" }, t.line)));
    });
    wrap.append(h("section", { class: "panel" }, h("h2", null, "Start something new"), starters));

    const all = Object.values(pieces).filter((x) => !x.deleted).sort((a, b) => (b.t || 0) - (a.t || 0));
    const gal = all.filter((x) => x.gallery), drafts = all.filter((x) => !x.gallery && x.t);
    const g = h("section", { class: "panel" }, h("h2", null, "Your gallery ", h("span", { class: "muted tabnum", style: "font:600 1rem var(--f-body)" }, String(gal.length))));
    if (gal.length) { const grid = h("div", { class: "st-gallery" }); gal.forEach((x) => grid.append(card(x))); g.append(grid); }
    else g.append(h("p", { class: "muted", style: "margin-top:8px" }, "Nothing here yet. Start a piece above, or add your work from a lesson's Build tab."));
    wrap.append(g);
    if (drafts.length) {
      const d = h("section", { class: "panel" }, h("h2", null, "Drafts from lessons"), h("p", { class: "muted", style: "margin-top:6px" }, "Work you started in a lesson but haven't added to your gallery yet."));
      const grid = h("div", { class: "st-gallery" }); drafts.forEach((x) => grid.append(card(x))); d.append(grid);
      wrap.append(d);
    }
    return thumbs(wrap);
  };

  function editorPage(wrap, p) {
    const title = h("input", { class: "st-title", type: "text", value: p.title || "", "aria-label": "Title of this piece", maxlength: "80" });
    let tT = null;
    title.oninput = () => { p.title = title.value; clearTimeout(tT); tT = setTimeout(() => { p.t = Date.now(); window.Q.save(); }, 500); };
    const lesson = p.lesson && window.LESSONS.find((l) => l.id === p.lesson);
    wrap.append(h("header", { class: "lesson-top" },
      h("div", { class: "crumbs" }, h("a", { class: "btn sm", href: "#studio" }, "← Studio"), lesson ? h("a", { class: "btn sm", href: "#" + lesson.id }, "Lesson: " + lesson.title) : null),
      h("label", { class: "eyebrow", for: "stTitle" }, (TPL[p.tpl] || TPL.blank).icon + " " + (TPL[p.tpl] || TPL.blank).name), title));
    title.id = "stTitle";
    const wb = h("section", { class: "panel st-wb" });
    wrap.append(wb);
    const stop = workbench(wb, p, {});

    const delAsk = h("span", { class: "bl-inline", hidden: "" }, "Delete this piece for good? ",
      h("button", { class: "btn sm", type: "button", onclick: () => { store()[p.id] = { id: p.id, deleted: true, t: Date.now() }; window.Q.save(); location.hash = "studio"; } }, "Delete"), " ",
      h("button", { class: "btn sm", type: "button", onclick: () => (delAsk.hidden = true) }, "Keep it"));
    const actions = h("div", { class: "bl-bar", style: "margin-top:14px" },
      p.gallery ? null : h("button", { class: "btn primary sm", type: "button", onclick: (e) => { p.gallery = true; p.t = Date.now(); window.Q.save(); e.target.replaceWith(h("span", { class: "got" }, "✓ In your gallery")); } }, "Add to my gallery"),
      h("button", { class: "btn sm", type: "button", onclick: () => download(p) }, "⬇ Download .html"),
      h("button", { class: "btn sm", type: "button", onclick: () => { const c = create(p.tpl, { title: (p.title || "Untitled") + " (copy)", html: p.html, css: p.css, js: p.js }); location.hash = "studio/" + encodeURIComponent(c.id); } }, "Duplicate"),
      h("button", { class: "btn sm", type: "button", onclick: () => (delAsk.hidden = false) }, "Delete"), delAsk);
    wb.append(actions);
    return () => { clearTimeout(tT); stop(); };
  }

  function download(p) {
    const blob = new Blob([docFor(p, false)], { type: "text/html" });
    const a = h("a", { href: URL.createObjectURL(blob), download: (p.title || "piece").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() + ".html" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
})();
