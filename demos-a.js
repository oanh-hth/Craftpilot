/* Playground demos: worlds 1-4 (layout, JavaScript, components, motion). */
(function () {
  "use strict";
  const { h, flip, slider, seg, loop, reduce, wait, esc } = window.Q;
  const D = window.DEMOS = window.DEMOS || {};
  const COLS = ["var(--c-coral)", "var(--c-sun)", "var(--c-mint)", "var(--c-sky)", "var(--c-pink)", "var(--c-violet)"];
  const code = (txt) => { const p = h("pre", { class: "codeout" }); p.textContent = txt; return p; };

  /* ---------- Semantic HTML ---------- */
  D.semantic = (el) => {
    const R = {
      header: { color: "var(--c-coral)", div: '<div class="top">', sem: "<header>", name: "Header", what: "The top area of the site with the logo. A screen reader calls it the banner landmark." },
      nav: { color: "var(--c-sun)", div: '<div class="menu">', sem: "<nav>", name: "Navigation", what: "The menu of links to other pages. Inside it, each item is a real link, <a href>, so it can be reached with Tab and opened with Enter." },
      main: { color: "var(--brand)", div: '<div class="content">', sem: "<main>", name: "Main content", what: "The reason this page exists. Only one per page. Users can skip the menu and jump straight here." },
      article: { color: "var(--c-sky)", div: '<div class="post">', sem: "<article>", name: "Article", what: "One complete piece that would make sense on its own, like this blog post. A list of posts would have one article each." },
      h1: { color: "var(--c-pink)", div: '<div class="big-title">', sem: "<h1>", name: "Main heading", what: "The title of the page. Screen reader users press H to jump from heading to heading, like a table of contents." },
      aside: { color: "var(--c-violet)", div: '<div class="side">', sem: "<aside>", name: "Aside", what: "Extra content next to the main story: an about box or related links. Nice to have, not essential." },
      footer: { color: "var(--c-orange)", div: '<div class="bottom">', sem: "<footer>", name: "Footer", what: "The closing area: copyright and contact. A screen reader calls it the content info landmark." }
    };
    const LINES = [
      [0, '<div class="top">', "<header>", "header"],
      [1, '<div class="logo">Mai\'s Studio</div>', '<a href="/">Mai\'s Studio</a>', "header"],
      [1, '<div class="menu">', "<nav>", "nav"],
      [2, "<div onclick=\"go('/')\">Home</div>", '<a href="/">Home</a>', "nav"],
      [2, "<div onclick=\"go('/work')\">Work</div>", '<a href="/work">Work</a>', "nav"],
      [2, "<div onclick=\"go('/blog')\">Blog</div>", '<a href="/blog">Blog</a>', "nav"],
      [1, "</div>", "</nav>", "nav"],
      [0, "</div>", "</header>", "header"],
      [0, '<div class="content">', "<main>", "main"],
      [1, '<div class="post">', "<article>", "article"],
      [2, '<div class="big-title">My first shader</div>', "<h1>My first shader</h1>", "h1"],
      [2, '<div class="date">Nov 2026</div>', '<time datetime="2026-11">Nov 2026</time>', "article"],
      [2, "<div>Today I made pixels dance…</div>", "<p>Today I made pixels dance…</p>", "article"],
      [1, "</div>", "</article>", "article"],
      [0, "</div>", "</main>", "main"],
      [0, '<div class="side">About me…</div>', "<aside>About me…</aside>", "aside"],
      [0, '<div class="bottom">© 2026 Mai</div>', "<footer>© 2026 Mai</footer>", "footer"]
    ];
    const SR = {
      div: [["header", "Mai's Studio"], ["nav", "Home"], ["nav", "Work"], ["nav", "Blog"], ["h1", "My first shader"], ["article", "Nov 2026"], ["article", "Today I made pixels dance…"], ["aside", "About me. I make shaders and cute robots."], ["footer", "© 2026 Mai"]],
      sem: [["header", "Banner landmark."], ["header", "Link, Mai's Studio."], ["nav", "Navigation landmark."], ["nav", "Link, Home."], ["nav", "Link, Work."], ["nav", "Link, Blog."], ["main", "Main landmark."], ["article", "Article."], ["h1", "Heading level 1: My first shader."], ["article", "Nov 2026."], ["article", "Today I made pixels dance…"], ["aside", "Complementary landmark. About me. I make shaders and cute robots."], ["footer", "Content info landmark. © 2026 Mai."]]
    };
    let ver = "div", sel = "nav", tab = "look", timers = [], aloud = false;
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { /* ignore */ } };
    const say = (t) => { if (!aloud) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 1.05; speechSynthesis.speak(u); } catch (e) { /* no speech */ } };

    /* --- the mini web page (looks identical in both versions) --- */
    const regs = {};
    const reg = (k, style, ...kids) => { const r = h("div", { class: "sem-region", "data-k": k, style }, h("span", { class: "sem-tag", style: `background:${R[k].color}` }), ...kids); r.addEventListener("click", (e) => { e.stopPropagation(); select(k); }); regs[k] = r; return r; };
    const link = (t) => h("span", { style: "font-weight:700;text-decoration:underline;text-underline-offset:3px;font-size:.82rem" }, t);
    const page = h("div", { style: "display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:10px;padding:14px 10px 10px;border:2px solid var(--border);border-radius:16px;background:var(--card);font-size:.85rem;min-width:0" },
      reg("header", "grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:12px 10px 8px;background:color-mix(in srgb, var(--c-coral) 12%, var(--card))",
        h("b", { style: "font:700 1rem var(--f-display)" }, "🍵 Mai's Studio"),
        reg("nav", "display:flex;gap:12px;padding:10px 8px 6px", link("Home"), link("Work"), link("Blog"))),
      reg("main", "padding:18px 8px 8px;min-width:0",
        reg("article", "padding:20px 8px 8px;display:grid;gap:4px",
          reg("h1", "padding:14px 6px 4px", h("b", { style: "font:700 1.15rem/1.2 var(--f-display)" }, "My first shader")),
          h("span", { class: "muted", style: "font-size:.75rem;padding-left:6px" }, "Nov 2026"),
          h("span", { style: "padding-left:6px" }, "Today I made pixels dance with a tiny GPU program…"))),
      reg("aside", "padding:18px 8px 8px;background:color-mix(in srgb, var(--c-violet) 12%, var(--card));min-width:0", h("b", null, "About me"), h("div", { style: "font-size:.78rem" }, "I make shaders and cute robots.")),
      reg("footer", "grid-column:1/-1;padding:10px 8px 6px;font-size:.75rem;text-align:center", "© 2026 Mai · Contact"));

    /* --- right-hand panels --- */
    const codeBox = h("div", { class: "codebox sem-code", style: "font-size:.76rem" });
    const explain = h("div", { class: "caption" });
    const look = h("div", { style: "display:grid;gap:10px;min-width:0" }, explain, codeBox);
    const bubble = h("div", { class: "sr-bubble", "aria-live": "polite" }, h("span", { class: "spk", "aria-hidden": "true" }, "🔊"), h("div", null, "Press a button to hear the page the way a blind user hears it."));
    const counter = h("div", { class: "caption" });
    const aloudChk = h("input", { type: "checkbox", id: "semAloud" });
    aloudChk.onchange = () => { aloud = aloudChk.checked; };
    const sr = h("div", { style: "display:grid;gap:10px;min-width:0" },
      h("div", { class: "controls", style: "margin:0" },
        h("button", { class: "btn sm primary", type: "button", onclick: () => listen() }, "▶ Listen to the page"),
        h("button", { class: "btn sm", type: "button", onclick: () => jump() }, "Find the blog post"),
        window.speechSynthesis ? h("label", { for: "semAloud", style: "display:flex;gap:6px;align-items:center;font-weight:700;font-size:.85rem" }, aloudChk, "Read aloud") : null),
      bubble, counter);

    /* --- keyboard panel --- */
    const kb = buildKeyboard();
    const lookRow = h("div", { class: "row2", style: "align-items:start" }, page, h("div", { style: "min-width:0" }, look, sr));
    const verSeg = seg([["div", "Version A: only <div>"], ["sem", "Version B: semantic tags"]], ver, (v) => { ver = v; clearTimers(); renderAll(); });
    const tabSeg = seg([["look", "1 · Look & code"], ["sr", "2 · Screen reader"], ["kb", "3 · Keyboard"]], tab, (t) => { tab = t; clearTimers(); renderAll(); });
    const note = h("p", { class: "muted", style: "font-size:.85rem;margin:-4px 0 12px" });
    el.append(h("div", { class: "controls" }, tabSeg), h("div", { class: "controls" }, verSeg), note, lookRow, kb.root);

    function select(k) { if (tab !== "look") return; sel = k; renderLook(); Object.entries(regs).forEach(([kk, r]) => { r.classList.toggle("on", kk === k); r.style.background = kk === k ? `color-mix(in srgb, ${R[kk].color} 30%, var(--card))` : ""; }); }
    function renderTags() { Object.entries(regs).forEach(([k, r]) => { r.querySelector(".sem-tag").textContent = ver === "div" ? R[k].div : R[k].sem; }); }
    function renderLook() {
      codeBox.innerHTML = "";
      LINES.forEach(([ind, dv, sm, k]) => {
        const line = h("div", { style: k === sel ? `background:color-mix(in srgb, ${R[k].color} 40%, transparent);border-left-color:${R[k].color}` : "" }, "  ".repeat(ind) + (ver === "div" ? dv : sm));
        line.addEventListener("click", () => select(k));
        codeBox.append(line);
      });
      const r = R[sel];
      explain.innerHTML = `<b style="display:inline-block;padding:3px 10px;border-radius:999px;border:1.5px solid var(--border);background:${r.color};color:var(--on-accent)">${r.name}</b>
        <p style="margin-top:8px">${esc(r.what)}</p>
        <p style="margin-top:8px;font-size:.88rem">${ver === "div"
          ? `In version A it's <code>${esc(r.div)}</code>. The class name is only for you and your CSS: <b>the browser has no idea this is a ${r.name.toLowerCase()}.</b>`
          : `In version B it's <code>${esc(r.sem)}</code>. <b>The tag itself tells everyone what this part is</b>, with no extra code.`}</p>`;
    }
    function renderAll() {
      renderTags();
      lookRow.hidden = tab === "kb"; kb.root.hidden = tab !== "kb";
      verSeg.hidden = tab === "kb";
      look.hidden = tab !== "look"; sr.hidden = tab !== "sr";
      Object.values(regs).forEach((r) => r.classList.remove("speak"));
      note.textContent = tab === "look" ? "Both versions look exactly the same on screen. Click any part of the page (or a line of code) to see what it is." : tab === "sr" ? "A screen reader turns the page into speech. It can only describe what the tags tell it." : "Many people use a keyboard instead of a mouse. Try it below.";
      if (tab === "look") select(sel);
      if (tab === "sr") { bubble.lastChild.textContent = "Press a button to hear the page the way a blind user hears it."; counter.innerHTML = ""; Object.values(regs).forEach((r) => { r.classList.remove("on"); r.style.background = ""; }); }
    }
    function speakAt(k, text, i) {
      Object.entries(regs).forEach(([kk, r]) => r.classList.toggle("speak", kk === k));
      bubble.lastChild.innerHTML = `<span class="eyebrow">${i}</span><div style="font-weight:700;margin-top:2px">“${esc(text)}”</div>`;
      say(text);
    }
    function listen() {
      clearTimers(); const seq = SR[ver]; counter.innerHTML = "";
      seq.forEach(([k, t], i) => timers.push(setTimeout(() => speakAt(k, t, `Line ${i + 1} of ${seq.length}`), i * (reduce() ? 300 : 1500))));
      timers.push(setTimeout(() => {
        Object.values(regs).forEach((r) => r.classList.remove("speak"));
        counter.innerHTML = ver === "div"
          ? "<b>Notice:</b> the menu items were read as plain words, not links, and the title as plain text. There are no landmarks or headings to jump to."
          : "<b>Notice:</b> every part announced its role: landmarks, links, the article and the heading level. The user always knows where they are.";
      }, seq.length * (reduce() ? 300 : 1500)));
    }
    function jump() {
      clearTimers(); counter.innerHTML = "";
      if (ver === "sem") {
        bubble.lastChild.innerHTML = '<span class="eyebrow">The user presses H (next heading)</span>';
        timers.push(setTimeout(() => { speakAt("h1", "Heading level 1: My first shader.", "Press 1 · the H key"); counter.innerHTML = '<b style="color:var(--good)">1 key press.</b> The heading works like a signpost, so the user jumps straight to the post.'; }, reduce() ? 50 : 800));
        return;
      }
      bubble.lastChild.innerHTML = '<span class="eyebrow">The user presses H (next heading)</span><div style="font-weight:700;margin-top:2px">“No headings found.”</div>';
      say("No headings found.");
      const seq = SR.div.slice(0, 5);
      seq.forEach(([k, t], i) => timers.push(setTimeout(() => { speakAt(k, t, `Press ${i + 1} · the Down arrow`); counter.innerHTML = `Key presses so far: <b>${i + 1}</b>`; }, (reduce() ? 300 : 1300) * (i + 1.5))));
      timers.push(setTimeout(() => { counter.innerHTML = '<b style="color:var(--bad)">5 key presses</b>, listening to every line on the way, and they only <i>guess</i> that “My first shader” is the title. On a real page with a big menu this can be 50+ presses.'; }, (reduce() ? 300 : 1300) * 6.5));
    }

    /* --- keyboard demo: a fake div button vs a real button --- */
    function buildKeyboard() {
      let fixed = false, prev = null, likesDiv = 0, likesBtn = 0;
      const log = h("ol", { style: "margin:0;padding-left:22px;display:grid;gap:4px;font-size:.88rem;max-height:200px;overflow:auto" });
      const add = (t, c) => { log.append(h("li", { style: c ? `color:${c};font-weight:700` : "" }, t)); log.scrollTop = log.scrollHeight; };
      const input = h("input", { type: "text", id: "kbStart", placeholder: "Click here first", style: "font:inherit;padding:9px 12px;border:2px solid var(--border);border-radius:999px;background:var(--card);color:var(--ink);width:170px;max-width:100%" });
      const divCount = h("b", { class: "tabnum" }, "0"), btnCount = h("b", { class: "tabnum" }, "0");
      const fake = h("div", { class: "fake-btn" }, "♥ Like (div)");
      const real = h("button", { class: "real", type: "button" }, "♥ Like (button)");
      const likeDiv = (how) => { likesDiv++; divCount.textContent = likesDiv; add(`♥ The <div> was liked with the ${how}.`, "var(--good)"); };
      fake.addEventListener("click", () => likeDiv("mouse"));
      fake.addEventListener("keydown", (e) => { if (fixed && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); likeDiv(e.key === "Enter" ? "Enter key" : "Space key"); } });
      real.addEventListener("click", (e) => { likesBtn++; btnCount.textContent = likesBtn; add(`♥ The <button> was liked with the ${e.detail === 0 ? "keyboard (Enter or Space)" : "mouse"}.`, "var(--good)"); });
      input.addEventListener("focus", () => { add("Focus is on the text box. Now press Tab."); prev = "input"; });
      fake.addEventListener("focus", () => { add("Tab reached the <div> Like."); prev = "div"; });
      real.addEventListener("focus", () => { if (prev === "input" && !fixed) add("Tab jumped over the <div> Like! A div can't receive keyboard focus, so keyboard users can never press it.", "var(--bad)"); add("Tab reached the <button> Like. Press Enter or Space."); prev = "btn"; });
      const fixChk = h("input", { type: "checkbox", id: "kbFix" });
      fixChk.onchange = () => {
        fixed = fixChk.checked;
        if (fixed) { fake.setAttribute("tabindex", "0"); fake.setAttribute("role", "button"); add("Fixed the div: added tabindex, role and a key handler. It works now, but that's 3 extra things <button> gives you for free.", "var(--warn)"); }
        else { fake.removeAttribute("tabindex"); fake.removeAttribute("role"); }
        fixCode.hidden = !fixed;
      };
      const fixCode = code('<div class="btn" role="button" tabindex="0"\n     onclick="like()"\n     onkeydown="if (event.key === \'Enter\' || event.key === \' \') like()">\n  ♥ Like\n</div>');
      fixCode.hidden = true;
      const root = h("div", { style: "display:grid;gap:12px" },
        h("div", { class: "caption" }, h("b", null, "Try it: "), "click in the text box, then press the ", h("kbd", null, "Tab"), " key to move forward. When a Like button is highlighted, press ", h("kbd", null, "Enter"), ". (On a phone, connect a keyboard or just read the result below.)"),
        h("div", { class: "kb-zone" }, h("div", { class: "kb-row" }, h("label", { for: "kbStart", class: "eyebrow" }, "Start"), input),
          h("div", { class: "kb-row" }, fake, h("span", { class: "muted" }, "likes: ", divCount)),
          h("div", { class: "kb-row" }, real, h("span", { class: "muted" }, "likes: ", btnCount))),
        h("label", { for: "kbFix", style: "display:flex;gap:8px;align-items:center;font-weight:700" }, fixChk, "Fix the div by hand"),
        h("div", { class: "lane", style: "min-height:0" }, h("h4", null, "What happened"), log),
        code('<!-- ✗ Looks like a button, but it isn\'t one -->\n<div class="btn" onclick="like()">♥ Like</div>\n\n<!-- ✓ A real button: Tab, Enter, Space and "button" announcement for free -->\n<button class="btn" onclick="like()">♥ Like</button>'),
        fixCode);
      return { root };
    }

    renderAll();
    return clearTimers;
  };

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
  D.flex = (el) => {
    const s = { dir: "row", jc: "flex-start", ai: "stretch", gap: 10, wrap: "wrap" };
    const box = h("div", { style: "display:flex;border:2px dashed var(--ink-3);border-radius:12px;padding:10px;height:230px;background:var(--card)" });
    const sizes = [[50, 50], [76, 66], [44, 86], [64, 40]];
    sizes.forEach(([w, hh], i) => box.append(h("div", { style: `min-width:${w}px;min-height:${hh}px;background:${COLS[i]};border:2px solid var(--border);border-radius:10px;display:grid;place-items:center;font:800 1rem var(--f-display);color:var(--on-accent)` }, String(i + 1))));
    const css = code("");
    const apply = () => flip(box, () => {
      Object.assign(box.style, { flexDirection: s.dir, justifyContent: s.jc, alignItems: s.ai, gap: s.gap + "px", flexWrap: s.wrap });
      css.textContent = `.container {\n  display: flex;\n  flex-wrap: wrap;\n  flex-direction: ${s.dir};\n  justify-content: ${s.jc};  /* main axis */\n  align-items: ${s.ai};      /* cross axis */\n  gap: ${s.gap}px;\n}`;
    });
    const sel = (label, opts, key) => { const id = "f-" + key; const e = h("select", { id }, ...opts.map((o) => h("option", { value: o }, o))); e.value = s[key]; e.onchange = () => { s[key] = e.value; apply(); }; return h("label", { class: "ctl", for: id }, label, e); };
    el.append(h("div", { class: "controls" }, sel("flex-direction", ["row", "column", "row-reverse", "column-reverse"], "dir"), sel("justify-content", ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"], "jc"), sel("align-items", ["stretch", "flex-start", "center", "flex-end"], "ai"), slider("gap", 0, 40, s.gap, 2, (v) => { s.gap = v; apply(); })), box, css);
    apply();
  };

  /* ---------- Grid ---------- */
  D.grid = (el) => {
    const P = {
      "Holy grail": ["minmax(0, 110px) minmax(0, 1fr) minmax(0, 90px)", '"head head head" "nav main side" "foot foot foot"', "auto 1fr auto"],
      "Sidebar": ["minmax(0, 1fr) minmax(0, 2fr)", '"head head" "nav main" "side main" "foot foot"', "auto 1fr 1fr auto"],
      "Magazine": ["minmax(0, 2fr) minmax(0, 1fr)", '"main head" "main nav" "main side" "foot foot"', "auto auto 1fr auto"],
      "Phone": ["minmax(0, 1fr)", '"head" "main" "nav" "side" "foot"', "auto"]
    };
    const box = h("div", { style: "display:grid;gap:8px;height:280px;border:2px dashed var(--ink-3);border-radius:12px;padding:8px;background:var(--card)" });
    ["head", "nav", "main", "side", "foot"].forEach((n, i) => box.append(h("div", { style: `grid-area:${n};background:${COLS[i]};border:2px solid var(--border);border-radius:10px;display:grid;place-items:center;font:700 .85rem var(--f-mono);color:var(--on-accent);min-height:28px;min-width:0;overflow:hidden` }, n)));
    const css = code("");
    const apply = (k) => flip(box, () => { const [c, a, r] = P[k]; box.style.gridTemplateColumns = c; box.style.gridTemplateAreas = a; box.style.gridTemplateRows = r; css.textContent = `.page {\n  display: grid;\n  grid-template-columns: ${c};\n  grid-template-rows: ${r};\n  grid-template-areas:\n    ${a.split('" "').join('"\n    "')};\n}`; });
    el.append(h("div", { class: "controls" }, seg(Object.keys(P).map((k) => [k, k]), "Holy grail", apply)), box, css);
    apply("Holy grail");
  };

  /* ---------- Event loop ---------- */
  D.eventloop = (el) => {
    const lines = ["console.log('A');", "setTimeout(() => console.log('B'), 0);", "Promise.resolve().then(() => console.log('C'));", "console.log('D');"];
    const S = [
      { ln: -1, st: ["main()"], api: [], mac: [], mic: [], out: "", cap: "The whole script starts as one task on the call stack." },
      { ln: 0, st: ["main()", "console.log('A')"], api: [], mac: [], mic: [], out: "A", cap: "Synchronous code runs right away. A is printed." },
      { ln: 1, st: ["main()", "setTimeout(cb, 0)"], api: ["timer 0ms → B"], mac: [], mic: [], out: "A", cap: "setTimeout hands the timer to the browser's Web APIs and returns at once." },
      { ln: 1, st: ["main()"], api: [], mac: ["() => log('B')"], mic: [], out: "A", cap: "The 0ms timer is done, so its callback waits in the task queue. It can't run yet: the stack is busy." },
      { ln: 2, st: ["main()", "Promise.then(cb)"], api: [], mac: ["() => log('B')"], mic: ["() => log('C')"], out: "A", cap: "The promise is already resolved, so its callback goes to the microtask queue." },
      { ln: 3, st: ["main()", "console.log('D')"], api: [], mac: ["() => log('B')"], mic: ["() => log('C')"], out: "A D", cap: "D prints. The script still runs synchronously, top to bottom." },
      { ln: -1, st: [], api: [], mac: ["() => log('B')"], mic: ["() => log('C')"], out: "A D", cap: "Script finished and the stack is empty. The event loop drains ALL microtasks before the next task." },
      { ln: -1, st: ["() => log('C')"], api: [], mac: ["() => log('B')"], mic: [], out: "A D C", cap: "The promise callback runs: C." },
      { ln: -1, st: ["() => log('B')"], api: [], mac: [], mic: [], out: "A D C B", cap: "No microtasks left, so the loop takes the next task: the timer callback prints B." },
      { ln: -1, st: [], api: [], mac: [], mic: [], out: "A D C B", cap: "Done! Final output: A D C B. Promises beat timers, even 0ms ones." }
    ];
    let i = 0, timer = null;
    const cb = h("div", { class: "codebox" }, ...lines.map((l) => h("div", null, l)));
    const lane = (t, cls) => h("div", { class: "lane " + (cls || "") }, h("h4", null, t));
    const L = { st: lane("Call stack", "stack"), api: lane("Web APIs"), mic: lane("Microtask queue"), mac: lane("Task queue") };
    const out = h("div", { class: "lane", style: "min-height:0;flex-direction:row;align-items:center;gap:10px" }, h("h4", null, "Console"), h("b", { style: "font:800 1.2rem var(--f-mono);letter-spacing:.3em" }));
    const cap = h("div", { class: "caption" });
    const colorOf = { st: "var(--c-sun)", api: "var(--c-sky)", mic: "var(--c-pink)", mac: "var(--c-mint)" };
    const render = () => {
      const s = S[i];
      [...cb.children].forEach((d, k) => d.classList.toggle("on", k === s.ln));
      for (const k in L) { const lane = L[k]; [...lane.querySelectorAll(".tok")].forEach((t) => t.remove()); s[k].forEach((t) => lane.append(h("div", { class: "tok", style: `background:${colorOf[k]}` }, t))); }
      out.querySelector("b").textContent = s.out; cap.textContent = `Step ${i + 1}/${S.length}: ${s.cap}`;
    };
    const step = () => { if (i < S.length - 1) { i++; render(); } else stop(); };
    const stop = () => { clearInterval(timer); timer = null; playB.textContent = "▶ Play"; };
    const playB = h("button", { class: "btn sm primary", type: "button" }, "▶ Play");
    playB.onclick = () => { if (timer) return stop(); if (i === S.length - 1) { i = 0; render(); } playB.textContent = "❚❚ Pause"; timer = setInterval(step, 1500); };
    el.append(h("div", { class: "controls" }, playB, h("button", { class: "btn sm", type: "button", onclick: () => { stop(); step(); } }, "Step →"), h("button", { class: "btn sm", type: "button", onclick: () => { stop(); i = 0; render(); } }, "Reset")),
      cb, h("div", { class: "lanes", style: "margin-top:12px" }, L.st, L.api, L.mic, L.mac), h("div", { style: "margin-top:10px" }, out), cap);
    render();
    return stop;
  };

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
  D.types = (el) => {
    const vals = [
      ['{ name: "Mai", age: 24 }', null],
      ['{ name: "Long", age: "24" }', "Type 'string' is not assignable to type 'number'. (age)"],
      ['{ name: "An" }', "Property 'age' is missing in type '{ name: string }'."],
      ['{ name: "Hà", age: 30, email: "ha@x.dev" }', null],
      ['{ nam: "Kim", age: 19 }', "Object literal may only specify known properties. Did you mean 'name'?"]
    ];
    const slot = h("div", { style: "border:3px dashed var(--c-violet);border-radius:16px;padding:14px;min-height:96px;display:grid;place-items:center;background:var(--card);transition:background .3s" }, h("span", { class: "muted" }, "Pick a value below"));
    const verdict = h("div", { class: "caption" }, "The compiler is waiting.");
    const pool = h("div", { style: "display:flex;flex-wrap:wrap;gap:8px;margin-top:12px" });
    vals.forEach(([v, err]) => {
      const b = h("button", { class: "opt", type: "button", style: "font:600 .82rem var(--f-mono)" }, v);
      b.onclick = () => {
        const chip = h("code", { style: "font-size:.9rem;padding:8px 12px;white-space:normal" }, v);
        slot.innerHTML = ""; slot.append(chip);
        if (!reduce()) chip.animate([{ transform: "translateY(60px) scale(.7)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 400, easing: "cubic-bezier(.34,1.56,.64,1)" });
        if (err) { slot.style.background = "color-mix(in srgb, var(--bad) 15%, var(--card))"; chip.style.textDecoration = "underline wavy var(--bad)"; if (!reduce()) slot.animate([{ transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "none" }], { duration: 300, delay: 300 }); verdict.innerHTML = `<b style="color:var(--bad)">✗ error TS2322</b> ${err}`; }
        else { slot.style.background = "color-mix(in srgb, var(--good) 18%, var(--card))"; verdict.innerHTML = `<b style="color:var(--good)">✓ Fits!</b> The value matches the User shape.`; }
      };
      pool.append(b);
    });
    el.append(code("type User = {\n  name: string;\n  age: number;\n  email?: string;   // optional\n};\n\nconst user: User = ▢"), h("div", { style: "margin-top:12px" }, slot), verdict, pool);
  };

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
  D.tokens = (el) => {
    const s = { hue: 250, radius: 12, density: 1, dark: false };
    const prev = h("div", { style: "border:2px solid var(--border);border-radius:14px;padding:clamp(10px, 4vw, 18px);min-width:0;transition:background .4s,color .4s;font-family:var(--f-body)" });
    prev.innerHTML = `<div style="display:grid;gap:calc(12px*var(--d));">
      <div style="display:flex;align-items:center;gap:calc(10px*var(--d));flex-wrap:wrap"><span style="width:34px;height:34px;border-radius:calc(var(--rad) * .8);background:var(--ds-primary)"></span><b style="font:800 1.2rem var(--f-display);color:var(--ds-text)">Nebula Notes</b><span style="padding:calc(3px*var(--d)) calc(10px*var(--d));border-radius:99px;background:var(--ds-subtle);color:var(--ds-primary-text);font-size:.75rem;font-weight:700">BETA</span></div>
      <div style="background:var(--ds-surface);border:1px solid var(--ds-border);border-radius:var(--rad);padding:calc(14px*var(--d));display:grid;gap:calc(10px*var(--d));transition:all .3s;min-width:0">
        <b style="color:var(--ds-text)">Generate a moodboard</b><span style="color:var(--ds-muted);font-size:.88rem">Describe a feeling and we'll pick colors and type.</span>
        <input aria-label="Mood" value="Rainy Saturday in Hanoi" style="width:100%;min-width:0;box-sizing:border-box;font:inherit;padding:calc(9px*var(--d)) 12px;border-radius:calc(var(--rad)*.7);border:1.5px solid var(--ds-border);background:var(--ds-bg);color:var(--ds-text)">
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" style="font:inherit;font-weight:700;padding:calc(9px*var(--d)) calc(16px*var(--d));border-radius:calc(var(--rad)*.7);border:0;background:var(--ds-primary);color:var(--ds-on-primary)">Generate</button><button type="button" style="font:inherit;font-weight:600;padding:calc(9px*var(--d)) calc(16px*var(--d));border-radius:calc(var(--rad)*.7);border:1.5px solid var(--ds-border);background:transparent;color:var(--ds-text)">Cancel</button></div>
      </div></div>`;
    const json = code("");
    const tiers = h("div", { style: "display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:12px;font:600 .78rem var(--f-mono)" });
    const render = () => {
      const H = s.hue, d = s.dark;
      const t = d ? { bg: `hsl(${H} 25% 10%)`, surface: `hsl(${H} 22% 15%)`, border: `hsl(${H} 15% 30%)`, text: `hsl(${H} 30% 95%)`, muted: `hsl(${H} 12% 70%)`, primary: `hsl(${H} 85% 68%)`, onp: `hsl(${H} 40% 10%)`, subtle: `hsl(${H} 40% 25%)`, ptext: `hsl(${H} 90% 82%)` }
        : { bg: `hsl(${H} 30% 98%)`, surface: "hsl(0 0% 100%)", border: `hsl(${H} 15% 85%)`, text: `hsl(${H} 30% 12%)`, muted: `hsl(${H} 10% 42%)`, primary: `hsl(${H} 75% 50%)`, onp: "hsl(0 0% 100%)", subtle: `hsl(${H} 80% 93%)`, ptext: `hsl(${H} 70% 35%)` };
      Object.entries({ "--ds-bg": t.bg, "--ds-surface": t.surface, "--ds-border": t.border, "--ds-text": t.text, "--ds-muted": t.muted, "--ds-primary": t.primary, "--ds-on-primary": t.onp, "--ds-subtle": t.subtle, "--ds-primary-text": t.ptext, "--rad": s.radius + "px", "--d": s.density }).forEach(([k, v]) => prev.style.setProperty(k, v));
      prev.style.background = t.bg;
      json.textContent = `{\n  "primitive": { "brand-${d ? 300 : 500}": "${t.primary}", "radius-md": "${s.radius}px", "space-unit": "${4 * s.density}px" },\n  "semantic":  { "color.action.primary": "{brand-${d ? 300 : 500}}", "color.bg": "${t.bg}" },\n  "component": { "button.bg": "{color.action.primary}", "button.radius": "{radius-md}" }\n}`;
      tiers.innerHTML = "";
      [["brand-" + (d ? 300 : 500), t.primary], ["color.action.primary", t.primary], ["button.bg", t.primary]].forEach(([n, c], i) => { if (i) tiers.append(h("span", null, "→")); tiers.append(h("span", { style: "display:flex;gap:6px;align-items:center;padding:5px 9px;border:2px solid var(--border);border-radius:9px;background:var(--card)" }, h("i", { style: `width:14px;height:14px;border-radius:4px;background:${c};border:1px solid var(--border)` }), n)); });
    };
    el.append(h("div", { class: "controls" }, slider("brand hue", 0, 360, s.hue, 1, (v) => { s.hue = v; render(); }), slider("radius", 0, 24, s.radius, 1, (v) => { s.radius = v; render(); }),
      seg([[0.75, "Compact"], [1, "Cozy"], [1.35, "Roomy"]], 1, (v) => { s.density = v; render(); }), seg([[false, "Light"], [true, "Dark"]], false, (v) => { s.dark = v; render(); })),
      prev, tiers, json);
    render();
  };

  /* ---------- Contrast checker ---------- */
  D.contrast = (el) => {
    const s = { fg: "#5c6b8a", bg: "#ffffff" };
    const lum = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); };
    const sample = h("div", { style: "border:2px solid var(--border);border-radius:14px;padding:20px;transition:all .3s" }, h("div", { style: "font:800 1.6rem var(--f-display)" }, "Large heading"), h("p", { style: "margin-top:6px" }, "Body text should be easy to read for everyone, in sunlight and on old screens."));
    const needle = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    needle.setAttribute("viewBox", "0 0 200 120"); needle.style.cssText = "width:100%;max-width:260px";
    const ratioEl = h("b", { class: "tabnum", style: "font:800 2rem var(--f-display)" });
    const checks = h("div", { style: "display:flex;flex-wrap:wrap;gap:6px" });
    const render = () => {
      const a = lum(s.fg), b = lum(s.bg), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      sample.style.color = s.fg; sample.style.background = s.bg; ratioEl.textContent = r.toFixed(2) + " : 1";
      const ang = -90 + Math.min(1, (r - 1) / 20) * 180;
      needle.innerHTML = `<path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--bad)" stroke-width="14"/><path d="M${100 + 80 * Math.cos(Math.PI - Math.PI * 2.5 / 20)} ${100 - 80 * Math.sin(Math.PI - Math.PI * 2.5 / 20)} A80 80 0 0 1 180 100" fill="none" stroke="var(--warn)" stroke-width="14"/><path d="M${100 + 80 * Math.cos(Math.PI - Math.PI * 3.5 / 20)} ${100 - 80 * Math.sin(Math.PI - Math.PI * 3.5 / 20)} A80 80 0 0 1 180 100" fill="none" stroke="var(--good)" stroke-width="14"/>
        <g style="transition:transform .6s cubic-bezier(.34,1.56,.64,1);transform-origin:100px 100px;transform:rotate(${ang}deg)"><path d="M100 100 L100 30" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/></g><circle cx="100" cy="100" r="9" fill="var(--ink)"/>`;
      checks.innerHTML = "";
      [["AA body text", 4.5], ["AA large text", 3], ["AAA body text", 7]].forEach(([n, t]) => { const ok = r >= t; checks.append(h("span", { style: `padding:5px 10px;border-radius:99px;border:2px solid var(--border);font-weight:700;font-size:.8rem;background:${ok ? "var(--good)" : "var(--bad)"};color:var(--on-accent)` }, (ok ? "✓ " : "✗ ") + n + " (" + t + ")")); });
    };
    const pick = (label, key) => { const id = "cc-" + key; const i = h("input", { type: "color", id, value: s[key], style: "width:56px;height:36px;border:2px solid var(--border);border-radius:8px;background:var(--card)" }); i.oninput = () => { s[key] = i.value; render(); }; return h("label", { class: "ctl", for: id }, label, i); };
    el.append(h("div", { class: "controls" }, pick("Text", "fg"), pick("Background", "bg"), h("button", { class: "btn sm", type: "button", onclick: () => { [s.fg, s.bg] = [s.bg, s.fg]; el.querySelector("#cc-fg").value = s.fg; el.querySelector("#cc-bg").value = s.bg; render(); } }, "Swap")),
      h("div", { class: "row2" }, sample, h("div", { style: "display:grid;justify-items:center;gap:8px" }, needle, ratioEl, checks)));
    render();
  };

  /* ---------- Core Web Vitals ---------- */
  D.vitals = (el) => {
    const fix = { preload: false, reserve: false, split: false };
    const page = h("div", { style: "border:2px solid var(--border);border-radius:12px;background:var(--card);height:300px;overflow:hidden;padding:12px;display:flex;flex-direction:column;gap:8px;position:relative" });
    const gauges = h("div", { class: "statgrid", style: "margin-top:0" });
    const g = {}; [["LCP", "s"], ["CLS", ""], ["INP", "ms"]].forEach(([k, u]) => { const b = h("b", { class: "tabnum" }, "–"); const st = h("div", { class: "stat" }, b, h("span", null, k + (u ? " (" + u + ")" : ""))); g[k] = { b, st }; gauges.append(st); });
    const grade = (k, v) => { const [good, poor] = { LCP: [2.5, 4], CLS: [.1, .25], INP: [200, 500] }[k]; return v <= good ? "var(--good)" : v <= poor ? "var(--warn)" : "var(--bad)"; };
    const setG = (k, v, txt) => { g[k].b.textContent = txt; g[k].st.style.background = `color-mix(in srgb, ${grade(k, v)} 25%, var(--card-2))`; };
    let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const at = (ms, fn) => timers.push(setTimeout(fn, reduce() ? ms / 4 : ms));
    const play = () => {
      clear(); page.innerHTML = ""; Object.keys(g).forEach((k) => { g[k].b.textContent = "–"; g[k].st.style.background = ""; });
      const sk = (hh, w) => h("div", { style: `height:${hh}px;width:${w};border-radius:8px;background:var(--card-2)` });
      const title = sk(22, "60%"); page.append(title);
      const ad = h("div", { style: `height:${fix.reserve ? 60 : 0}px;border-radius:8px;background:${fix.reserve ? "var(--card-2)" : "transparent"};transition:none;display:grid;place-items:center;font-size:.75rem;overflow:hidden;flex:none` }, fix.reserve ? "space reserved" : "");
      page.append(ad);
      const hero = h("div", { style: "height:110px;border-radius:10px;background:var(--card-2);flex:none" }); page.append(hero);
      const txt = [sk(12, "95%"), sk(12, "88%"), sk(12, "70%")]; txt.forEach((t) => page.append(t));
      const buy = h("button", { class: "btn sm primary", type: "button", style: "align-self:flex-start" }, "Add to cart");
      page.append(buy);
      const lcp = fix.preload ? 1.4 : 3.6;
      at(lcp * 700, () => { hero.style.background = "linear-gradient(135deg, var(--c-sky), var(--c-pink))"; hero.innerHTML = '<div style="padding:12px;font:800 1.2rem var(--f-display);color:var(--on-accent)">Hero image</div>'; setG("LCP", lcp, lcp.toFixed(1)); });
      at(2900, () => {
        ad.style.background = "var(--c-sun)"; ad.style.color = "var(--on-accent)"; ad.textContent = "Late ad banner"; ad.style.height = "60px";
        const cls = fix.reserve ? 0 : .27; setG("CLS", cls, cls.toFixed(2));
        if (!fix.reserve && !reduce()) [hero, ...txt, buy].forEach((n) => n.animate([{ transform: "translateY(-60px)" }, { transform: "none" }], { duration: 120 }));
      });
      buy.onclick = () => {
        const inp = fix.split ? 90 : 480; buy.textContent = "…"; buy.disabled = true;
        setTimeout(() => { buy.textContent = "Added ✓"; setG("INP", inp, String(inp)); }, reduce() ? 50 : inp * 1.6);
      };
    };
    const tog = (k, label) => { const id = "cwv-" + k; const c = h("input", { type: "checkbox", id }); c.onchange = () => { fix[k] = c.checked; play(); }; return h("label", { for: id, style: "display:flex;gap:6px;align-items:center;font-weight:600;font-size:.88rem" }, c, label); };
    el.append(h("div", { class: "controls" }, h("button", { class: "btn sm primary", type: "button", onclick: play }, "▶ Load page"), tog("preload", "Preload hero image"), tog("reserve", "Reserve ad space"), tog("split", "Split long task")),
      h("div", { class: "row2" }, page, h("div", null, gauges, h("div", { class: "caption" }, "After the page loads, tap Add to cart to measure INP. Green is good, amber needs work, red is poor."))));
    play();
    return clear;
  };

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
