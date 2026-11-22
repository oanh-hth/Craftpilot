/* Playground demos: worlds 5-7 (creative coding, LLMs, AI systems). */
(function () {
  "use strict";
  const { h, slider, seg, loop, fitCanvas, cssVar, reduce, wait } = window.Q;
  const D = window.DEMOS;
  const COLS = ["var(--c-coral)", "var(--c-sun)", "var(--c-mint)", "var(--c-sky)", "var(--c-pink)", "var(--c-violet)"];
  const palette = () => ["--c-coral", "--c-sun", "--c-mint", "--c-sky", "--c-pink", "--c-violet"].map(cssVar);
  const code = (txt) => { const p = h("pre", { class: "codeout" }); p.textContent = txt; return p; };
  function observeSize(cv, hpx, onFit) { let st = fitCanvas(cv, hpx); onFit(st); const ro = new ResizeObserver(() => { st = fitCanvas(cv, hpx); onFit(st); }); ro.observe(cv); return () => ro.disconnect(); }

  /* ---------- Particles ---------- */
  D.particles = (el) => {
    const s = { n: 260, g: .05, trails: true };
    const cv = h("canvas", { class: "fill", "aria-label": "Particle playground" });
    el.append(h("div", { class: "controls" }, slider("particles", 20, 800, s.n, 10, (v) => { s.n = v; sync(); }), slider("gravity", -.2, .3, s.g, .01, (v) => (s.g = v)),
      seg([[true, "Trails"], [false, "Clean"]], true, (v) => (s.trails = v))), cv,
      code("function frame() {\n  for (const p of particles) {\n    p.vy += gravity;          // forces change velocity\n    p.x += p.vx; p.y += p.vy; // velocity changes position\n  }\n  draw(); requestAnimationFrame(frame);\n}"));
    let W = 600, H = 320, ctx, P = [], cols = palette(), mouse = null;
    const mk = () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * 2, vy: (Math.random() - .5) * 2, r: 1.5 + Math.random() * 3, c: cols[Math.floor(Math.random() * cols.length)] });
    const sync = () => { while (P.length < s.n) P.push(mk()); P.length = s.n; };
    const unobs = observeSize(cv, 320, (st) => { ctx = st.ctx; W = st.w; H = st.h; sync(); });
    cv.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; });
    cv.addEventListener("pointerleave", () => (mouse = null));
    const bg = cssVar("--card");
    const stop = loop(() => {
      ctx.globalAlpha = s.trails ? .18 : 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      for (const p of P) {
        if (mouse) { const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy) + 20; p.vx += dx / d * .35; p.vy += dy / d * .35; }
        p.vy += s.g; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) { p.vx *= -.9; p.x = Math.max(0, Math.min(W, p.x)); }
        if (p.y < 0 || p.y > H) { p.vy *= -.9; p.y = Math.max(0, Math.min(H, p.y)); }
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    });
    return () => { stop(); unobs(); };
  };

  /* ---------- Flow field ---------- */
  D.flowfield = (el) => {
    const s = { seed: 7, scale: 0.006 };
    const cv = h("canvas", { class: "fill", "aria-label": "Generative flow field" });
    const seedEl = h("b", { class: "tabnum" });
    el.append(h("div", { class: "controls" }, h("button", { class: "btn sm primary", type: "button", onclick: () => { s.seed = Math.floor(Math.random() * 9999); start(); } }, "New seed"), h("span", null, "seed ", seedEl), slider("noise scale", 2, 20, 6, 1, (v) => { s.scale = v / 1000; start(); })), cv,
      code("const angle = noise(x * scale, y * scale) * TWO_PI * 2;\nparticle.x += Math.cos(angle);\nparticle.y += Math.sin(angle);"));
    // Seeded value noise
    let perm;
    const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const grid = (x, y) => perm[(perm[x & 255] + y) & 255];
    const fade = (t) => t * t * (3 - 2 * t);
    const noise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const a = grid(xi, yi), b = grid(xi + 1, yi), c = grid(xi, yi + 1), d = grid(xi + 1, yi + 1); const u = fade(xf), v = fade(yf); return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v; };
    let ctx, W, H, P = [], stop = null, frames = 0;
    const start = () => {
      const r = rng(s.seed); perm = Array.from({ length: 256 }, () => r());
      perm = perm.map((v) => Math.floor(v * 256)); const vals = Array.from({ length: 256 }, () => r());
      const g2 = (x, y) => vals[perm[(perm[x & 255] + y) & 255]];
      noiseFn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), u = fade(x - xi), v = fade(y - yi); return (g2(xi, yi) * (1 - u) + g2(xi + 1, yi) * u) * (1 - v) + (g2(xi, yi + 1) * (1 - u) + g2(xi + 1, yi + 1) * u) * v; };
      seedEl.textContent = s.seed;
      ctx.fillStyle = cssVar("--card"); ctx.fillRect(0, 0, W, H);
      const cols = palette();
      P = Array.from({ length: 700 }, (_, i) => ({ x: r() * W, y: r() * H, c: cols[i % 4 === 0 ? 4 : i % 3], life: 80 + r() * 160 }));
      frames = 0;
      if (stop) stop();
      stop = loop(() => {
        const steps = reduce() ? 8 : 2;
        for (let k = 0; k < steps; k++) {
          for (const p of P) {
            if (p.life-- <= 0) continue;
            const a = noiseFn(p.x * s.scale * 10, p.y * s.scale * 10) * Math.PI * 4;
            const nx = p.x + Math.cos(a) * 1.4, ny = p.y + Math.sin(a) * 1.4;
            ctx.strokeStyle = p.c; ctx.globalAlpha = .35; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
            p.x = nx; p.y = ny;
          }
        }
        ctx.globalAlpha = 1;
        if (++frames > 160) { stop(); stop = null; }
      });
    };
    let noiseFn = noise;
    const unobs = observeSize(cv, 340, (st) => { ctx = st.ctx; W = st.w; H = st.h; start(); });
    return () => { if (stop) stop(); unobs(); };
  };

  /* ---------- 3D projection ---------- */
  D.cube = (el) => {
    const s = { f: 320, persp: true, shape: "cube" };
    const cv = h("canvas", { class: "fill", "aria-label": "Rotating 3D shape" });
    const out = code("");
    el.append(h("div", { class: "controls" }, slider("focal length", 120, 900, s.f, 10, (v) => (s.f = v)), seg([[true, "Perspective"], [false, "Orthographic"]], true, (v) => (s.persp = v)), seg([["cube", "Cube"], ["pyramid", "Pyramid"], ["grid", "Floor grid"]], "cube", (v) => (s.shape = v))), cv, out);
    const shapes = {
      cube: { v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]] },
      pyramid: { v: [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1], [0, -1.2, 0]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]] },
      grid: (() => { const v = [], e = []; for (let i = -2; i <= 2; i++) { v.push([i * .6, .8, -1.2], [i * .6, .8, 1.2], [-1.2, .8, i * .6], [1.2, .8, i * .6]); const k = v.length; e.push([k - 4, k - 3], [k - 2, k - 1]); } return { v, e }; })()
    };
    let ctx, W, H, ax = -.5, ay = .6, drag = null;
    const unobs = observeSize(cv, 320, (st) => { ctx = st.ctx; W = st.w; H = st.h; });
    cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => { if (!drag) return; ay += (e.clientX - drag[0]) * .01; ax += (e.clientY - drag[1]) * .01; drag = [e.clientX, e.clientY]; });
    cv.addEventListener("pointerup", () => (drag = null));
    const ink = cssVar("--ink"), cols = palette(), bg = cssVar("--card");
    let tick = 0;
    const stop = loop((dt) => {
      if (!drag && !reduce()) ay += dt * .0006;
      const sh = shapes[s.shape], D3 = 4;
      const P = sh.v.map(([x, y, z]) => {
        let c = Math.cos(ay), sn = Math.sin(ay); [x, z] = [x * c - z * sn, x * sn + z * c];
        c = Math.cos(ax); sn = Math.sin(ax); [y, z] = [y * c - z * sn, y * sn + z * c];
        const zz = z + D3; const k = s.persp ? s.f / zz : s.f / D3;
        return [W / 2 + x * k * .5, H / 2 + y * k * .5, zz];
      });
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.lineWidth = 3; ctx.lineCap = "round";
      sh.e.forEach(([a, b], i) => { ctx.strokeStyle = cols[i % cols.length]; ctx.globalAlpha = Math.max(.35, Math.min(1, 6 / (P[a][2] + P[b][2]))); ctx.beginPath(); ctx.moveTo(P[a][0], P[a][1]); ctx.lineTo(P[b][0], P[b][1]); ctx.stroke(); });
      ctx.globalAlpha = 1; ctx.fillStyle = ink; P.forEach((p) => { ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, 6.283); ctx.fill(); });
      if (++tick % 10 === 0) { const v = sh.v[0]; out.textContent = `// first vertex (${v.join(", ")}) after rotation\nz' = ${P[0][2].toFixed(2)}\nscale = ${s.persp ? `f / z' = ${s.f} / ${P[0][2].toFixed(2)} = ${(s.f / P[0][2]).toFixed(1)}` : `constant (orthographic) = ${(s.f / 4).toFixed(1)}`}\nscreenX = ${P[0][0].toFixed(0)}, screenY = ${P[0][1].toFixed(0)}`; }
    });
    return () => { stop(); unobs(); };
  };

  /* ---------- Shaders ---------- */
  D.shader = (el) => {
    const PRE = {
      Gradient: "void main() {\n  vec2 uv = gl_FragCoord.xy / u_res;\n  vec3 col = 0.5 + 0.5 * cos(u_time + uv.xyx + vec3(0.0, 2.0, 4.0));\n  gl_FragColor = vec4(col, 1.0);\n}",
      Rings: "void main() {\n  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;\n  vec2 m = (u_mouse - 0.5 * u_res) / u_res.y;\n  float d = length(uv - m);\n  float rings = sin(d * 40.0 - u_time * 4.0);\n  float glow = smoothstep(0.0, 0.1, rings) * exp(-d * 3.0);\n  gl_FragColor = vec4(vec3(1.0, 0.42, 0.34) * glow + vec3(0.07, 0.08, 0.16), 1.0);\n}",
      Plasma: "void main() {\n  vec2 uv = gl_FragCoord.xy / u_res * 6.0;\n  float t = u_time * 0.8;\n  float v = sin(uv.x + t) + sin(uv.y + t * 1.3)\n          + sin(uv.x + uv.y + t) + sin(length(uv - 3.0) * 2.0 - t);\n  vec3 col = vec3(sin(v), sin(v + 2.1), sin(v + 4.2)) * 0.5 + 0.5;\n  gl_FragColor = vec4(col, 1.0);\n}",
      Blob: "void main() {\n  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;\n  float a = atan(uv.y, uv.x);\n  float r = 0.3 + 0.05 * sin(a * 6.0 + u_time * 2.0);\n  float shape = smoothstep(r, r - 0.01, length(uv));\n  vec3 bg = vec3(0.92, 0.94, 0.97);\n  gl_FragColor = vec4(mix(bg, vec3(0.52, 0.4, 1.0), shape), 1.0);\n}"
    };
    const cv = h("canvas", { class: "fill", "aria-label": "Shader output" });
    const ta = h("textarea", { id: "glsl", spellcheck: "false", "aria-label": "Fragment shader code", style: "width:100%;min-height:200px;font:.82rem/1.5 var(--f-mono);resize:vertical" });
    const err = h("div", { class: "caption", style: "font:.8rem var(--f-mono);white-space:pre-wrap" }, "Uniforms: u_time (seconds), u_res (pixels), u_mouse (pixels)");
    const gl = cv.getContext("webgl");
    el.append(h("div", { class: "controls" }, seg(Object.keys(PRE).map((k) => [k, k]), "Rings", (k) => { ta.value = PRE[k]; compile(); }), h("button", { class: "btn sm primary", type: "button", onclick: () => compile() }, "▶ Run")), h("div", { class: "row2" }, cv, h("div", null, ta)), err);
    ta.value = PRE.Rings;
    if (!gl) { err.textContent = "WebGL isn't available in this browser, so the shader can't run here. You can still read and edit the code."; return; }
    const head = "precision mediump float;\nuniform float u_time;\nuniform vec2 u_res;\nuniform vec2 u_mouse;\n";
    const vs = gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(vs, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"); gl.compileShader(vs);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    let prog = null, U = {}, mouse = [0, 0], dpr = 1;
    const resize = () => { dpr = Math.min(2, devicePixelRatio || 1); cv.style.height = "300px"; cv.width = cv.clientWidth * dpr; cv.height = 300 * dpr; mouse = [cv.width / 2, cv.height / 2]; gl.viewport(0, 0, cv.width, cv.height); };
    const ro = new ResizeObserver(resize); ro.observe(cv); resize();
    cv.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse = [(e.clientX - r.left) * dpr, (r.bottom - e.clientY) * dpr]; });
    function compile() {
      const fs = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(fs, head + ta.value); gl.compileShader(fs);
      if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) { err.innerHTML = ""; err.append(h("b", { style: "color:var(--bad)" }, "Compile error: "), (gl.getShaderInfoLog(fs) || "").replace(/ERROR: 0:(\d+)/g, (_, n) => "line " + (n - 4))); return; }
      const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { err.textContent = "Link error: " + gl.getProgramInfoLog(p); return; }
      prog = p; gl.useProgram(p);
      const loc = gl.getAttribLocation(p, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      U = { t: gl.getUniformLocation(p, "u_time"), r: gl.getUniformLocation(p, "u_res"), m: gl.getUniformLocation(p, "u_mouse") };
      err.innerHTML = '<b style="color:var(--good)">✓ Compiled.</b> Your function now runs once for every one of the ' + (cv.width * cv.height).toLocaleString() + " pixels, every frame.";
    }
    ta.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); compile(); } });
    compile();
    const t0 = performance.now();
    const stop = loop(() => { if (!prog) return; gl.uniform1f(U.t, reduce() ? 1 : (performance.now() - t0) / 1000); gl.uniform2f(U.r, cv.width, cv.height); gl.uniform2f(U.m, mouse[0], mouse[1]); gl.drawArrays(gl.TRIANGLES, 0, 3); });
    return () => { stop(); ro.disconnect(); };
  };

  /* ---------- Tokenizer ---------- */
  D.tokenizer = (el) => {
    const COMMON = new Set("the a an and of to in is it for on with as at by this that be are was you we they i my your our from or not but can will just so if what how all one more about creative coders animate ideas code design web learn build model models token tokens text".split(" "));
    const tokenize = (t) => {
      const out = [];
      (t.match(/ ?[A-Za-z\u00C0-\u1EF9]+| ?\d{1,3}|[^\sA-Za-z\u00C0-\u1EF9\d]| +|\n/g) || []).forEach((w) => {
        const core = w.trim().toLowerCase();
        if (/[^\x00-\x7F]/.test(w)) { for (let i = 0; i < w.length; i += 2) out.push(w.slice(i, i + 2)); return; }
        if (core.length <= 4 || COMMON.has(core)) { out.push(w); return; }
        const lead = w.startsWith(" ") ? " " : ""; const word = w.trim();
        let i = 0; const first = Math.min(word.length, Math.max(3, Math.ceil(word.length / 2))); out.push(lead + word.slice(0, first)); i = first;
        while (i < word.length) { out.push(word.slice(i, i + 4)); i += 4; }
      });
      return out;
    };
    const ta = h("textarea", { id: "tokText", "aria-label": "Text to tokenize", style: "width:100%;min-height:80px" });
    ta.value = "Creative coders animate ideas. Tokenization splits unbelievably long words into pieces!";
    const chips = h("div", { style: "display:flex;flex-wrap:wrap;gap:3px;margin-top:12px;font:600 .85rem var(--f-mono)" });
    const stats = h("div", { class: "statgrid" });
    const win = h("div", { style: "margin-top:14px" });
    const hash = (s) => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) % 100000; return x; };
    const render = () => {
      const toks = tokenize(ta.value); chips.innerHTML = "";
      toks.forEach((t, i) => { const c = h("span", { title: "id " + hash(t), style: `padding:3px 4px;border-radius:5px;border:1.5px solid var(--border);background:color-mix(in srgb, ${COLS[i % 6]} 45%, var(--card));white-space:pre;${reduce() ? "" : `animation:pop .3s ${Math.min(i * 18, 600)}ms both`}` }, t === "\n" ? "↵" : t.replace(/ /g, "·")); chips.append(c); });
      const chars = ta.value.length;
      stats.innerHTML = `<div class="stat"><b>${toks.length}</b><span>tokens</span></div><div class="stat"><b>${chars}</b><span>characters</span></div><div class="stat"><b>${(chars / Math.max(1, toks.length)).toFixed(1)}</b><span>chars per token</span></div>`;
      const sys = 900, doc = 5200, hist = 1400, you = toks.length, ans = 1500, total = 16000;
      const parts = [["System prompt", sys, "var(--c-violet)"], ["Retrieved docs", doc, "var(--c-sky)"], ["Chat history", hist, "var(--c-mint)"], ["Your text", you, "var(--c-coral)"], ["Room for the answer", ans, "var(--c-sun)"]];
      win.innerHTML = `<p class="eyebrow">A 16K-token context window, filled</p><div style="display:flex;height:34px;border:2px solid var(--border);border-radius:10px;overflow:hidden;margin-top:8px;background:var(--card)">${parts.map(([n, v, c]) => `<div title="${n}: ${v} tokens" style="width:${Math.max(.8, (v / total) * 100)}%;background:${c};border-right:2px solid var(--border);transition:width .5s"></div>`).join("")}</div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;font-size:.78rem">${parts.map(([n, v, c]) => `<span style="display:flex;gap:5px;align-items:center"><i style="width:12px;height:12px;border-radius:3px;background:${c};border:1.5px solid var(--border)"></i>${n} · ${v.toLocaleString()}</span>`).join("")}<span class="muted">Free: ${(total - sys - doc - hist - you - ans).toLocaleString()}</span></div>`;
    };
    ta.addEventListener("input", render);
    el.append(h("label", { class: "eyebrow", for: "tokText" }, "Type anything"), ta, chips, stats, win);
    render();
  };

  /* ---------- Temperature ---------- */
  D.temperature = (el) => {
    const ctxTxt = "The best way to learn shaders is to";
    const toks = [[" practice", 3.1], [" play", 2.6], [" experiment", 2.2], [" read", 1.6], [" copy", 1.1], [" dance", -.2], [" banana", -1.4]];
    let T = 1, counts = toks.map(() => 0), total = 0;
    const sent = h("div", { style: "font:700 1.15rem var(--f-display);padding:12px;border:2px solid var(--border);border-radius:12px;background:var(--card)" }, ctxTxt, h("span", { style: "color:var(--c-pink)" }, " ▢"));
    const bars = h("div", { style: "display:grid;gap:6px;margin-top:12px" });
    const rows = toks.map(([t], i) => { const fill = h("div", { style: `height:100%;width:0;background:${COLS[i % 6]};border-right:2px solid var(--border);transition:width .4s cubic-bezier(.2,.8,.2,1)` }); const pct = h("span", { class: "tabnum", style: "font-size:.8rem;width:54px;text-align:right" }); const hits = h("span", { class: "tabnum muted", style: "font-size:.75rem;width:40px" }); bars.append(h("div", { style: "display:grid;grid-template-columns:100px 1fr 54px 40px;gap:8px;align-items:center" }, h("code", null, t), h("div", { style: "height:22px;border:2px solid var(--border);border-radius:7px;overflow:hidden;background:var(--card)" }, fill), pct, hits)); return { fill, pct, hits }; });
    const probs = () => { const e = toks.map(([, l]) => Math.exp(l / Math.max(.05, T))); const s = e.reduce((a, b) => a + b, 0); return e.map((x) => x / s); };
    const render = () => { const p = probs(); rows.forEach((r, i) => { r.fill.style.width = p[i] * 100 + "%"; r.pct.textContent = (p[i] * 100).toFixed(1) + "%"; r.hits.textContent = total ? "×" + counts[i] : ""; }); };
    const sample = (n) => {
      const p = probs(); let pick = 0;
      for (let k = 0; k < n; k++) { let r = Math.random(); pick = 0; while (pick < p.length - 1 && (r -= p[pick]) > 0) pick++; counts[pick]++; total++; }
      sent.lastChild.textContent = toks[pick][0];
      if (!reduce()) sent.lastChild.animate([{ transform: "translateY(-12px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300 });
      render();
    };
    el.append(h("div", { class: "controls" }, slider("temperature", 0.1, 2, 1, 0.05, (v) => { T = v; render(); }), h("button", { class: "btn sm primary", type: "button", onclick: () => sample(1) }, "Sample once"), h("button", { class: "btn sm", type: "button", onclick: () => sample(50) }, "Sample ×50"), h("button", { class: "btn sm", type: "button", onclick: () => { counts = counts.map(() => 0); total = 0; render(); } }, "Clear")),
      sent, bars, code("p_i = exp(logit_i / T) / Σ exp(logit_j / T)\n// T < 1 sharpens, T > 1 flattens"));
    render();
  };

  /* ---------- Prompt lab ---------- */
  D.promptlab = (el) => {
    const parts = [
      ["role", "Role", "var(--c-violet)", "You are a senior brand copywriter for indie creative studios."],
      ["task", "Task", "var(--c-coral)", "Write 3 headline options for the product below."],
      ["context", "Context", "var(--c-sky)", "<product>\nPixelPal: a pocket-sized e-ink sketchbook that turns doodles into SVG.\nAudience: illustrators and creative coders, 20-35.\n</product>"],
      ["rules", "Constraints", "var(--c-sun)", "Each headline must be under 8 words, playful but clear, and avoid the word \"revolutionary\"."],
      ["format", "Format", "var(--c-mint)", "Reply only with JSON: {\"headlines\": [string, string, string]}"],
      ["example", "Example", "var(--c-pink)", "Example of the tone: \"Doodle now. Vector later.\""]
    ];
    const on = { role: true, task: true, context: false, rules: false, format: false, example: false };
    const toggles = h("div", { class: "seg" });
    const pre = h("div", { style: "font:.82rem/1.6 var(--f-mono);white-space:pre-wrap;border:2px solid var(--border);border-radius:12px;padding:12px;background:var(--card);min-height:120px" });
    const meter = h("div", { style: "height:14px;border:2px solid var(--border);border-radius:99px;overflow:hidden;background:var(--card)" }, h("i", { style: "display:block;height:100%;width:0;background:var(--c-mint);transition:width .4s" }));
    const label = h("span", { class: "muted", style: "font-size:.85rem" });
    const out = h("div", { class: "bubble", hidden: "" });
    const runRow = h("div", { class: "done-row", hidden: "" });
    const prompt = () => parts.filter((p) => on[p[0]]).map((p) => p[3]).join("\n\n");
    const render = () => {
      pre.innerHTML = "";
      parts.filter((p) => on[p[0]]).forEach((p) => pre.append(h("div", { style: `border-left:4px solid ${p[2]};padding-left:8px;margin-bottom:8px` }, p[3])));
      const n = Object.values(on).filter(Boolean).length;
      meter.firstChild.style.width = (n / parts.length) * 100 + "%";
      label.textContent = ["", "Vague: expect generic output.", "Better, but the model has to guess a lot.", "Getting clear.", "Clear brief.", "Strong brief.", "Excellent: specific, grounded and parseable."][n];
    };
    parts.forEach(([k, n, c]) => { const b = h("button", { type: "button", "aria-pressed": String(on[k]) }, n); b.style.borderLeft = `6px solid ${c}`; b.onclick = () => { on[k] = !on[k]; b.setAttribute("aria-pressed", String(on[k])); render(); }; toggles.append(b); });
    el.append(h("p", { class: "eyebrow" }, "Prompt parts"), toggles, h("div", { style: "margin-top:12px" }, pre), h("div", { style: "display:grid;gap:4px;margin-top:10px" }, meter, label), runRow, out);
    render();
    let ctl = null;
    window.Q.getSample().then((sample) => {
      if (!sample || !document.body.contains(el)) { runRow.hidden = false; runRow.append(h("span", { class: "muted" }, "Running prompts needs Claude, which isn't available in this view. Copy the prompt into any chat to try it.")); return; }
      runRow.hidden = false;
      const btn = h("button", { class: "btn primary", type: "button" }, "▶ Run this prompt with Claude");
      btn.onclick = async () => {
        if (ctl) ctl.abort(); ctl = new AbortController(); out.hidden = false; out.textContent = "Thinking…"; btn.disabled = true;
        try { const r = await sample(prompt(), { signal: ctl.signal, cache: false, modelTier: "quick", onText: ({ text }) => { out.textContent = text; } }); out.textContent = r.text; }
        catch (e) { out.textContent = e && e.code === "not_granted" ? "Claude access was declined for this page." : (e && e.text) || "That didn't run. Try again in a moment."; }
        finally { btn.disabled = false; ctl = null; }
      };
      runRow.append(btn, h("span", { class: "muted", style: "font-size:.85rem" }, "Try it with few parts, then with all six."));
    });
    return () => ctl && ctl.abort();
  };

  /* ---------- Streaming ---------- */
  D.streaming = (el) => {
    const NS = "http://www.w3.org/2000/svg";
    const arch = document.createElementNS(NS, "svg"); arch.setAttribute("viewBox", "0 0 600 120"); arch.style.cssText = "width:100%;min-width:480px";
    const boxes = [[20, "Browser", "no keys here", "var(--c-sky)"], [230, "Your server", "API key in env", "var(--c-mint)"], [440, "Model API", "generates tokens", "var(--c-violet)"]];
    arch.innerHTML = boxes.map(([x, t, s, c]) => `<rect x="${x}" y="25" width="140" height="70" rx="14" fill="${c}" stroke="var(--border)" stroke-width="3"/><text x="${x + 70}" y="56" text-anchor="middle" font-weight="800" font-size="16" fill="var(--on-accent)">${t}</text><text x="${x + 70}" y="76" text-anchor="middle" font-size="12" fill="var(--on-accent)">${s}</text>`).join("") +
      `<path d="M160 50 H230 M370 50 H440" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="5 5"/><path d="M440 72 H370 M230 72 H160" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="5 5"/><g id="pk"></g>`;
    const pk = arch.querySelector("#pk");
    const answer = "Streaming sends each token as soon as the model makes it, so your interface can start showing words almost at once. The total time is about the same, but it feels much faster.".split(/(?= )/);
    const col = (t) => { const out = h("div", { class: "bubble", style: "min-height:110px;margin-top:6px" }); const time = h("span", { class: "tabnum muted", style: "font-size:.8rem" }, "first words: –"); return { box: h("div", null, h("b", null, t), " ", time, out), out, time }; };
    const A = col("Wait for everything"), B = col("Stream tokens");
    let timers = [], stopL = null;
    const clear = () => { timers.forEach(clearTimeout); timers = []; if (stopL) { stopL(); stopL = null; } };
    const run = () => {
      clear(); A.out.textContent = "⏳ waiting…"; B.out.textContent = ""; A.time.textContent = B.time.textContent = "first words: –";
      const ttft = 450, per = reduce() ? 10 : 85, full = ttft + answer.length * per;
      answer.forEach((w, i) => timers.push(setTimeout(() => { B.out.textContent += w; if (i === 0) B.time.textContent = "first words: " + ttft + " ms"; }, ttft + i * per)));
      timers.push(setTimeout(() => { A.out.textContent = answer.join(""); A.time.textContent = "first words: " + full + " ms"; }, full));
      let t = 0;
      stopL = loop((dt) => {
        t += dt; pk.innerHTML = "";
        if (t < ttft) { const p = t / ttft; pk.innerHTML = `<circle cx="${160 + p * 280}" cy="50" r="7" fill="var(--c-coral)" stroke="var(--border)" stroke-width="2"/>`; }
        else if (t < full) { for (let k = 0; k < 4; k++) { const p = (((t - ttft) / 600) + k / 4) % 1; pk.innerHTML += `<rect x="${430 - p * 270}" y="66" width="12" height="12" rx="3" fill="var(--c-sun)" stroke="var(--border)" stroke-width="2"/>`; } }
        else { stopL(); stopL = null; }
      });
    };
    el.append(h("div", { class: "controls" }, h("button", { class: "btn sm primary", type: "button", onclick: run }, "▶ Send request")), h("div", { style: "overflow-x:auto" }, arch), h("div", { class: "row2", style: "margin-top:10px" }, A.box, B.box),
      code("// server.js (Node). The key stays on the server.\nimport Anthropic from \"@anthropic-ai/sdk\";\nconst client = new Anthropic(); // reads ANTHROPIC_API_KEY\n\napp.post(\"/api/chat\", async (req, res) => {\n  const stream = client.messages.stream({\n    model: \"claude-sonnet-5-5\", max_tokens: 1024,\n    messages: [{ role: \"user\", content: req.body.prompt }],\n  });\n  stream.on(\"text\", (delta) => res.write(delta));\n  await stream.finalMessage();\n  res.end();\n});\n\n// browser\nconst res = await fetch(\"/api/chat\", { method: \"POST\", body, signal });\nconst reader = res.body.pipeThrough(new TextDecoderStream()).getReader();\nfor (;;) { const { value, done } = await reader.read(); if (done) break; out.textContent += value; }"));
    setTimeout(run, 400);
    return clear;
  };

  /* ---------- Embeddings ---------- */
  D.embeddings = (el) => {
    const items = [
      ["cat sleeping on a sofa", 12, 140], ["playful kitten", 30, 98], ["dog chasing a ball", 52, 140], ["parrot that talks", 72, 98],
      ["undefined is not a function", 100, 140], ["fix a null pointer bug", 122, 98], ["write unit tests", 146, 140], ["React hook error", 160, 92],
      ["spicy pho recipe", 196, 140], ["homemade pizza dough", 218, 98], ["fresh mango smoothie", 240, 140],
      ["jazz piano chords", 284, 140], ["guitar solo practice", 304, 98], ["lo-fi beats to study", 326, 140]
    ];
    const queries = [["feline nap", 24], ["my app crashes", 126], ["dinner ideas", 214], ["learn an instrument", 300]];
    const NS = "http://www.w3.org/2000/svg", C = 170;
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 340 340"); svg.style.cssText = "width:100%;max-width:380px;background:var(--card);border:2px solid var(--border);border-radius:12px";
    const pos = (deg, r) => [C + Math.cos(deg * Math.PI / 180) * r, C - Math.sin(deg * Math.PI / 180) * r];
    const groupCol = (deg) => deg < 80 ? "var(--c-pink)" : deg < 160 ? "var(--c-sky)" : deg < 260 ? "var(--c-sun)" : "var(--c-mint)";
    const list = h("ol", { style: "margin:0;padding-left:22px;display:grid;gap:6px" });
    const draw = (q) => {
      let s = `<circle cx="${C}" cy="${C}" r="3" fill="var(--ink)"/>`;
      items.forEach(([t, d, r]) => { const [x, y] = pos(d, r); s += `<circle cx="${x}" cy="${y}" r="7" fill="${groupCol(d)}" stroke="var(--border)" stroke-width="2"/><text x="${x}" y="${r > 120 ? y - 11 : y + 19}" font-size="9.5" text-anchor="middle" fill="var(--ink)">${t}</text>`; });
      list.innerHTML = "";
      if (q) {
        const [qt, qd] = q;
        const ranked = items.map(([t, d, r]) => ({ t, d, r, sim: Math.cos((d - qd) * Math.PI / 180) })).sort((a, b) => b.sim - a.sim);
        const [qx, qy] = pos(qd, 50);
        ranked.slice(0, 3).forEach((r, k) => { const [x, y] = pos(r.d, r.r); s += `<line x1="${qx}" y1="${qy}" x2="${x}" y2="${y}" stroke="var(--c-coral)" stroke-width="${4 - k}" stroke-dasharray="${k ? "4 4" : "0"}"/>`; list.append(h("li", null, h("b", null, r.t), h("span", { class: "muted tabnum" }, " · cosine " + r.sim.toFixed(3)))); });
        s += `<line x1="${C}" y1="${C}" x2="${qx}" y2="${qy}" stroke="var(--ink)" stroke-width="2"/><rect x="${qx - 44}" y="${qy - 12}" width="88" height="22" rx="8" fill="var(--c-coral)" stroke="var(--border)" stroke-width="2"/><text x="${qx}" y="${qy + 4}" font-size="10.5" font-weight="700" text-anchor="middle" fill="var(--on-accent)">${qt}</text>`;
      }
      svg.innerHTML = s;
      if (q && !reduce()) svg.lastElementChild.previousElementSibling.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    };
    el.append(h("div", { class: "controls" }, h("span", { class: "eyebrow" }, "Search for"), seg(queries.map((q) => [q[0], "“" + q[0] + "”"]), queries[0][0], (v) => draw(queries.find((q) => q[0] === v)))),
      h("div", { class: "row2", style: "align-items:start" }, svg, h("div", null, h("p", { class: "eyebrow" }, "Top 3 by cosine similarity"), list, h("div", { class: "caption" }, "Notice: no result shares a word with the query. The match is by meaning."))),
      code("const cosine = (a, b) => dot(a, b) / (norm(a) * norm(b));\nconst q = await embed(\"feline nap\");          // e.g. 1024 numbers\nconst top = docs.map(d => ({ d, s: cosine(q, d.vec) }))\n                .sort((x, y) => y.s - x.s).slice(0, 3);"));
    draw(queries[0]);
  };

  /* ---------- RAG pipeline ---------- */
  D.rag = (el) => {
    const stations = ["Chunk", "Embed", "Store", "Retrieve", "Augment", "Generate"];
    const q = "Can I bring my dog to the café on Sunday?";
    const chunks = ["§1 Opening hours: Mon–Fri 7–19, Sat–Sun 8–17.", "§2 Pets: well-behaved dogs are welcome on the terrace every day.", "§3 Wi-Fi password is printed on your receipt.", "§4 Sunday brunch runs 9–13; booking recommended."];
    const S = [
      () => `<p>The café handbook is split into small passages, so search can return just the relevant part.</p><div style="display:grid;gap:6px;margin-top:8px">${chunks.map((c, i) => `<div class="tok" style="background:${COLS[i]};animation-delay:${i * 120}ms">${c}</div>`).join("")}</div>`,
      () => `<p>Each chunk goes through an embedding model and becomes a vector, a fingerprint of its meaning.</p><div style="display:grid;gap:6px;margin-top:8px">${chunks.map((c, i) => `<div style="display:flex;gap:8px;align-items:center"><code>§${i + 1}</code><div style="display:flex;gap:2px;align-items:flex-end;height:26px">${Array.from({ length: 16 }, (_, k) => `<i style="width:7px;height:${4 + ((i * 7 + k * 13) % 22)}px;background:${COLS[i]};border:1px solid var(--border)"></i>`).join("")}</div><span class="muted" style="font-size:.78rem">[${[.12, -.4, .33].map((v) => (v * (i + 1) % 1).toFixed(2)).join(", ")}, …]</span></div>`).join("")}</div>`,
      () => `<p>Vectors go into a vector store (pgvector, a vector DB, or a JSON file for small projects). This happens once, ahead of time.</p><div style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap">${chunks.map((_, i) => `<span class="tok" style="background:${COLS[i]}">vec §${i + 1}</span>`).join("")}<span style="font-size:1.6rem">→</span><span class="tok" style="background:var(--card);color:var(--ink);font-size:1rem">🗄 vector store</span></div>`,
      () => `<p>Now the user asks: <b>“${q}”</b>. We embed the question and find the closest chunks.</p><div style="display:grid;gap:6px;margin-top:8px">${[[1, .89], [3, .71], [0, .52], [2, .08]].map(([i, s], k) => `<div style="display:grid;grid-template-columns:1fr 120px 44px;gap:8px;align-items:center;opacity:${k < 2 ? 1 : .45}"><span style="font-size:.85rem">${chunks[i]}</span><span style="height:12px;border:2px solid var(--border);border-radius:99px;overflow:hidden"><i style="display:block;height:100%;width:${s * 100}%;background:${k < 2 ? "var(--c-leaf)" : "var(--ink-3)"}"></i></span><b class="tabnum">${s.toFixed(2)}</b></div>`).join("")}</div><p class="muted" style="margin-top:8px;font-size:.85rem">Top 2 are kept. Notice §1 (opening hours) scores lower: the question is mostly about dogs.</p>`,
      () => `<p>The retrieved chunks are pasted into the prompt, clearly separated from the instructions.</p><pre class="codeout">Answer using only the sources. Cite them like [§2].\n\n&lt;sources&gt;\n[§2] ${chunks[1]}\n[§4] ${chunks[3]}\n&lt;/sources&gt;\n\n&lt;question&gt;${q}&lt;/question&gt;</pre>`,
      () => `<p>The model answers from the sources, with citations the UI can turn into links.</p><div class="bubble">Yes! Well-behaved dogs are welcome on the terrace every day, Sunday included <b style="color:var(--c-leaf)">[§2]</b>. If you're coming for Sunday brunch (9–13), booking is recommended <b style="color:var(--c-leaf)">[§4]</b>.</div>`
    ];
    let i = 0, timer = null;
    const rail = h("div", { style: "display:flex;gap:6px;flex-wrap:wrap" });
    const pills = stations.map((t, k) => { const p = h("button", { type: "button", class: "step-pill" }, h("i", null, String(k + 1)), t); p.onclick = () => { stop(); i = k; render(); }; rail.append(p); return p; });
    const panel = h("div", { class: "caption", style: "min-height:180px" });
    const render = () => { pills.forEach((p, k) => { p.style.background = k === i ? "var(--c-leaf)" : k < i ? "color-mix(in srgb, var(--c-leaf) 25%, var(--card))" : "var(--card)"; p.style.color = k === i ? "var(--on-accent)" : ""; }); panel.innerHTML = `<p class="eyebrow" style="margin-bottom:6px">Step ${i + 1} · ${stations[i]}</p>` + S[i](); };
    const stop = () => { clearInterval(timer); timer = null; };
    el.append(h("div", { class: "controls" }, h("button", { class: "btn sm primary", type: "button", onclick: () => { stop(); i = 0; render(); timer = setInterval(() => { if (i < S.length - 1) { i++; render(); } else stop(); }, 3200); } }, "▶ Play pipeline"), h("button", { class: "btn sm", type: "button", onclick: () => { stop(); i = Math.min(S.length - 1, i + 1); render(); } }, "Next step →")), rail, panel);
    render();
    return stop;
  };

  /* ---------- Agent loop ---------- */
  D.agent = (el) => {
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 300 230"); svg.style.cssText = "width:100%;max-width:340px";
    const nodes = { user: [150, 30, "User", "var(--c-sun)"], model: [60, 140, "Model", "var(--c-violet)"], tools: [240, 140, "Your code\n(tools)", "var(--c-mint)"], answer: [150, 205, "Answer", "var(--c-leaf)"] };
    const base = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--ink-3)"/></marker></defs>
      <path d="M135 45 L75 120" stroke="var(--ink-3)" stroke-width="2.5" marker-end="url(#ah)"/><path d="M90 130 Q150 95 210 130" fill="none" stroke="var(--ink-3)" stroke-width="2.5" marker-end="url(#ah)"/><path d="M210 152 Q150 185 90 152" fill="none" stroke="var(--ink-3)" stroke-width="2.5" marker-end="url(#ah)"/><path d="M75 160 L130 198" stroke="var(--ink-3)" stroke-width="2.5" marker-end="url(#ah)"/>` +
      Object.entries(nodes).map(([k, [x, y, t, c]]) => `<g data-k="${k}"><rect x="${x - 44}" y="${y - 18}" width="88" height="36" rx="12" fill="${c}" stroke="var(--border)" stroke-width="3"/>${t.split("\n").map((l, i, a) => `<text x="${x}" y="${y + 5 + (i - (a.length - 1) / 2) * 12}" text-anchor="middle" font-size="${a.length > 1 ? 10.5 : 13}" font-weight="800" fill="var(--on-accent)">${l}</text>`).join("")}</g>`).join("") + `<circle id="dot" r="8" fill="var(--c-coral)" stroke="var(--border)" stroke-width="2.5" cx="150" cy="30"/>`;
    svg.innerHTML = base;
    const dot = svg.querySelector("#dot");
    const steps = [
      ["user", "model", "user", "I want to do an outdoor sketch walk in Hanoi tomorrow afternoon. Will it rain, and what should I bring?"],
      ["model", "tools", "tool_use", 'get_weather({ "city": "Hanoi", "day": "tomorrow" })'],
      ["tools", "model", "tool_result", '{ "rain_chance": 0.7, "after": "14:00", "temp_c": 27 }'],
      ["model", "tools", "tool_use", 'find_places({ "near": "Hoan Kiem", "type": "covered", "limit": 2 })'],
      ["tools", "model", "tool_result", '[{ "name": "Old Quarter arcade" }, { "name": "Bookstreet café terrace" }]'],
      ["model", "answer", "assistant", "70% chance of rain after 2pm. Start at 1pm, then move under cover: the Old Quarter arcade or the Bookstreet café terrace. Bring a waterproof sketchbook, a pencil case with a zip, and a light rain jacket."]
    ];
    const log = h("div", { style: "display:grid;gap:8px;max-height:330px;overflow:auto" });
    const roleCol = { user: "var(--c-sun)", tool_use: "var(--c-violet)", tool_result: "var(--c-mint)", assistant: "var(--c-leaf)" };
    let i = 0, timer = null, anim = null;
    const move = (a, b) => { const [x1, y1] = nodes[a], [x2, y2] = nodes[b]; if (anim) anim.cancel(); if (reduce()) { dot.setAttribute("cx", x2); dot.setAttribute("cy", y2); return; } dot.setAttribute("cx", 0); dot.setAttribute("cy", 0); anim = dot.animate([{ transform: `translate(${x1}px,${y1}px)` }, { transform: `translate(${x2}px,${y2}px)` }], { duration: 700, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }); };
    const step = () => {
      if (i >= steps.length) return stop();
      const [a, b, role, text] = steps[i++]; move(a, b);
      log.append(h("div", { style: `border:2px solid var(--border);border-left:8px solid ${roleCol[role]};border-radius:10px;padding:8px 10px;background:var(--card);${reduce() ? "" : "animation:pop .35s"}` }, h("span", { class: "eyebrow" }, role), h("div", { style: `font:${role.startsWith("tool") ? ".8rem var(--f-mono)" : ".9rem var(--f-body)"};margin-top:4px;word-break:break-word` }, text)));
      log.scrollTop = log.scrollHeight;
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const reset = () => { stop(); i = 0; log.innerHTML = ""; if (anim) anim.cancel(); dot.setAttribute("cx", 150); dot.setAttribute("cy", 30); };
    el.append(h("div", { class: "controls" }, h("button", { class: "btn sm primary", type: "button", onclick: () => { reset(); step(); timer = setInterval(step, 1900); } }, "▶ Run agent"), h("button", { class: "btn sm", type: "button", onclick: () => { stop(); step(); } }, "Step →"), h("button", { class: "btn sm", type: "button", onclick: reset }, "Reset")),
      h("div", { class: "row2", style: "align-items:start" }, svg, log),
      code('const tools = [{\n  name: "get_weather",\n  description: "Forecast for a city. Use before planning outdoor plans.",\n  input_schema: { type: "object",\n    properties: { city: { type: "string" }, day: { type: "string" } },\n    required: ["city"] }\n}];\n\nwhile (response.stop_reason === "tool_use") {\n  const results = await runTools(response.content); // YOUR code runs them\n  messages.push({ role: "assistant", content: response.content },\n                { role: "user", content: results });\n  response = await client.messages.create({ model, tools, messages, max_tokens: 1024 });\n}'));
    return stop;
  };

  /* ---------- Evals ---------- */
  D.evals = (el) => {
    const cases = ["Launch: PixelPal e-ink sketchbook, $89, ships May 3", "Sale: 30% off shader course until Friday", "Event: Creative coding meetup, Hanoi, Sat 7pm", "Update: v2.1 adds SVG export", "Hiring: motion designer, remote", "Recap: 120 sketches made at Genuary jam"];
    const V = {
      v1: { prompt: "Summarize this as a tweet.", res: [[1, 0, .6], [1, 1, .7], [0, 1, .5], [1, 1, .8], [1, 0, .4], [0, 1, .6]] },
      v2: { prompt: "Write one tweet under 280 characters. Keep every number, date and price from the input. Friendly, no hashtags spam (max 2).", res: [[1, 1, .9], [1, 1, .85], [1, 1, .8], [1, 1, .9], [1, 1, .75], [1, 1, .85]] }
    };
    const checks = ["≤ 280 chars", "keeps key facts", "tone ≥ 0.7"];
    let ver = "v1", timers = [];
    const table = h("div", { style: "overflow-x:auto" });
    const score = h("b", { class: "tabnum", style: "font:800 2rem var(--f-display)" }, "–");
    const pr = code("");
    const run = () => {
      timers.forEach(clearTimeout); timers = [];
      const v = V[ver]; pr.textContent = "// prompt " + ver + "\n" + v.prompt;
      table.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:.85rem;min-width:520px"><thead><tr><th style="text-align:left;padding:6px">Test input</th>${checks.map((c) => `<th style="padding:6px">${c}</th>`).join("")}</tr></thead><tbody>${cases.map((c) => `<tr style="border-top:2px solid var(--border)"><td style="padding:6px">${c}</td>${checks.map(() => `<td style="text-align:center;padding:6px"><span class="cell">·</span></td>`).join("")}</tr>`).join("")}</tbody></table>`;
      const cells = [...table.querySelectorAll(".cell")];
      let pass = 0, done = 0;
      v.res.forEach((r, i) => r.forEach((val, j) => {
        timers.push(setTimeout(() => {
          const ok = j === 2 ? val >= .7 : !!val; const c = cells[i * 3 + j];
          c.textContent = j === 2 ? val.toFixed(2) : ok ? "✓" : "✗";
          c.style.cssText = `display:inline-block;padding:2px 8px;border-radius:7px;border:2px solid var(--border);font-weight:800;background:${ok ? "var(--good)" : "var(--bad)"};color:var(--on-accent);${reduce() ? "" : "animation:pop .3s"}`;
          done++; if (r.every((x, k) => (k === 2 ? x >= .7 : x))) { if (j === 2) pass++; }
          if (j === 2) score.textContent = `${pass} / ${i + 1}`;
          if (done === v.res.length * 3) score.textContent = `${pass} / ${cases.length} passed · ${Math.round((pass / cases.length) * 100)}%`;
        }, (reduce() ? 10 : 160) * (i * 3 + j)));
      }));
    };
    el.append(h("div", { class: "controls" }, seg([["v1", "Prompt v1"], ["v2", "Prompt v2"]], "v1", (v) => { ver = v; run(); }), h("button", { class: "btn sm primary", type: "button", onclick: run }, "▶ Run evals"), score), pr, h("div", { style: "margin-top:12px" }, table),
      h("div", { class: "caption" }, "Columns 1–2 are code checks (exact, cheap). Column 3 is a model grader scoring tone against a rubric."));
    run();
    return () => timers.forEach(clearTimeout);
  };
})();
