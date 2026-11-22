/* Build Lab: pick a design sample, code it in the browser, compare with the target, get automatic checks. */
(function () {
  "use strict";
  const { h, reduce, esc } = window.Q;
  const BL = (window.BuildLab = {});
  const LEVEL = { starter: ["🟢", "Starter"], challenge: ["🟡", "Challenge"], own: ["🎨", "Your own design"] };
  const VIEW = { desktop: [1024, 360], phone: [375, 480] };
  const PREF = "p2p-build-pick:";

  /* ---------- tiny syntax highlighter ---------- */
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
      pre.innerHTML = (lang === "css" ? hlCSS(v) : hlHTML(v)) + "\n ";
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
        const opens = prev === "{" || (prev === ">" && /<([a-zA-Z][\w-]*)[^>]*>\s*$/.test(line) && !/<\/|\/>\s*$|<(br|img|input|meta|link|hr)\b[^>]*>\s*$/i.test(line.slice(line.lastIndexOf("<"))));
        insert("\n" + ind + (opens ? "  " : ""));
      }
    });
    ta.addEventListener("input", () => { paint(); onChange(ta.value); });
    ta.addEventListener("scroll", sync);
    paint();
    return { root, get: () => ta.value, set: (v) => { ta.value = v; paint(); }, focus: () => ta.focus() };
  }

  const docFor = (html, css) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}</style></head><body>${html}</body></html>`;
  const frame = (title) => { const f = h("iframe", { title, sandbox: "allow-same-origin", class: "pv-frame", tabindex: "-1" }); return f; };
  const measure = (f) => { try { const d = f.contentDocument; f._h = d ? Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0) : 0; } catch (e) { f._h = 0; } };
  const loadDoc = (f, src) => new Promise((res) => { const done = () => { f.removeEventListener("load", done); measure(f); res(); }; f.addEventListener("load", done); f.srcdoc = src; setTimeout(res, 1500); });

  /* ---------- mount ---------- */
  BL.mount = (host, lesson) => {
    const data = window.BUILDS[lesson.id];
    const S = () => window.Q.getS();
    let cleanups = [];
    const pickKey = PREF + lesson.id;
    let pick = null;
    try { pick = localStorage.getItem(pickKey); } catch (e) { /* ignore */ }
    const all = data.samples.concat([Object.assign({ id: "own", level: "own", title: "Your own design" }, data.own)]);
    if (!all.find((s) => s.id === pick)) pick = all[0].id;

    const picker = h("div", { class: "bl-pick", role: "radiogroup", "aria-label": "Choose a build sample" });
    const work = h("div", { class: "bl-work" });
    host.append(h("div", { class: "bl-head" }, h("h3", null, "Hangar · build it yourself"), h("p", { class: "muted" }, "Look at a design, then code it right here: no setup, nothing to install. Your code saves to your account automatically.")), picker, work);

    const doneKey = (s) => lesson.id + ":" + s.id;
    const paintPicker = () => {
      picker.innerHTML = "";
      all.forEach((s) => {
        const [ico, lvl] = LEVEL[s.level];
        const done = S().builds && S().builds[doneKey(s)];
        const b = h("button", { type: "button", class: "bl-card", role: "radio", "aria-checked": String(s.id === pick) },
          h("span", { class: "eyebrow" }, ico + " " + lvl), h("b", null, s.title),
          h("span", { class: "bl-card-sub" }, s.level === "own" ? "Design it yourself, then code it" : s.level === "starter" ? "Fix existing code" : "Build from a design"),
          done ? h("span", { class: "bl-done" }, "✓ Completed") : s.level === "own" ? null : h("span", { class: "bl-xp" }, "+30 XP"));
        b.onclick = () => { if (pick === s.id) return; pick = s.id; try { localStorage.setItem(pickKey, pick); } catch (e) { /* ignore */ } paintPicker(); open(s); };
        picker.append(b);
      });
    };

    function open(s) {
      cleanups.forEach((f) => f()); cleanups = [];
      work.innerHTML = "";
      const key = doneKey(s), isOwn = s.level === "own";
      const st = S(); st.code = st.code || {}; st.builds = st.builds || {};
      const saved = st.code[key];
      const cur = { html: saved ? saved.html : s.html, css: saved ? saved.css : s.css };

      /* brief + specs */
      const brief = h("div", { class: "bl-brief" }, h("p", null, s.brief));
      if (s.specs) {
        const tbl = h("table", { class: "bl-specs" }, h("thead", null, h("tr", null, h("th", null, "Spec"), h("th", null, "Value"))));
        const tb = h("tbody");
        s.specs.forEach(([k, v, sw]) => tb.append(h("tr", null, h("td", null, k), h("td", null, sw ? h("i", { class: "bl-sw", style: `background:${sw}` }) : null, v))));
        tbl.append(tb);
        brief.append(h("details", { class: "bl-specs-wrap", open: "" }, h("summary", null, "Design specs"), h("div", { class: "tagtable" }, tbl)));
      }

      /* editors */
      let saveT = null, runT = null, prevT = null;
      const persist = () => { clearTimeout(saveT); saveT = setTimeout(() => { const s2 = S(); s2.code = s2.code || {}; s2.code[key] = { html: cur.html, css: cur.css, t: Date.now() }; window.Q.save(); }, 700); };
      const changed = () => { persist(); clearTimeout(prevT); prevT = setTimeout(refreshMine, 350); clearTimeout(runT); runT = setTimeout(runChecks, 800); };
      const edH = editor(cur.html, "html", (v) => { cur.html = v; changed(); });
      const edC = editor(cur.css, "css", (v) => { cur.css = v; changed(); });
      edC.root.hidden = true;
      const tabs = window.Q.seg([["html", "HTML"], ["css", "CSS"]], "html", (t) => { edH.root.hidden = t !== "html"; edC.root.hidden = t !== "css"; (t === "html" ? edH : edC).focus(); });
      const resetAsk = h("span", { class: "bl-inline", hidden: "" }, "Go back to the starter code? Your changes will be lost. ",
        h("button", { class: "btn sm", type: "button", onclick: () => { cur.html = s.html; cur.css = s.css; edH.set(s.html); edC.set(s.css); resetAsk.hidden = true; changed(); } }, "Reset"), " ",
        h("button", { class: "btn sm", type: "button", onclick: () => (resetAsk.hidden = true) }, "Keep my code"));
      const editCol = h("div", { class: "bl-edit" },
        h("div", { class: "bl-bar" }, tabs, s.lockHtml ? h("span", { class: "muted", style: "font-size:.8rem" }, "Tip: this sample is about CSS; the HTML is already right.") : null, h("button", { class: "btn sm", type: "button", style: "margin-left:auto", onclick: () => (resetAsk.hidden = false) }, "Reset")),
        resetAsk, edH.root, edC.root);

      /* preview + compare */
      const mineF = frame("Your result"), targetF = isOwn ? null : frame("Target design");
      let mode = isOwn ? "mine" : "side", vp = "phone", op = 50, diff = false;
      const stageWrap = h("div", { class: "pv-wrap" });
      const opRow = h("div", { class: "bl-bar", hidden: "" },
        h("label", { class: "ctl", for: "blOp-" + key.replace(/\W/g, "") }, h("span", null, "Your layer: ", h("b", { class: "tabnum" }, "50%")), h("input", { type: "range", min: 0, max: 100, value: 50, id: "blOp-" + key.replace(/\W/g, "") })),
        h("label", { style: "display:flex;gap:6px;align-items:center;font-weight:700;font-size:.85rem" }, h("input", { type: "checkbox" }), "Highlight differences"));
      const opIn = opRow.querySelector("input[type=range]"), opOut = opRow.querySelector("b"), diffIn = opRow.querySelector("input[type=checkbox]");
      opIn.oninput = () => { op = +opIn.value; opOut.textContent = op + "%"; layout(); };
      diffIn.onchange = () => { diff = diffIn.checked; layout(); };
      const modes = isOwn ? [["mine", "Your result"]] : [["side", "Side by side"], ["overlay", "Overlay"], ["mine", "Yours"], ["target", "Target"]];
      const viewCol = h("div", { class: "bl-view" },
        h("div", { class: "bl-bar" }, window.Q.seg(modes, mode, (m) => { mode = m; arrange(); }), window.Q.seg([["phone", "📱 Phone"], ["desktop", "🖥 Desktop"]], vp, (v) => { vp = v; [mineF, targetF].forEach((f) => f && (f.style.width = VIEW[v][0] + "px")); setTimeout(() => { [mineF, targetF].forEach((f) => f && measure(f)); layout(); }, 60); })),
        opRow, stageWrap);
      const boxes = [];
      function arrange() {
        stageWrap.innerHTML = ""; boxes.length = 0;
        opRow.hidden = mode !== "overlay";
        const mk = (label, frames) => { const box = h("div", { class: "pv-box" }); frames.forEach((f) => box.append(f)); const col = h("div", { class: "pv-col" }, h("span", { class: "eyebrow" }, label), box); boxes.push(box); return col; };
        if (mode === "side") stageWrap.append(h("div", { class: "pv-side" }, mk("Target", [targetF]), mk("Yours", [mineF])));
        else if (mode === "overlay") stageWrap.append(mk("Target with your layer on top", [targetF, mineF]));
        else if (mode === "target") stageWrap.append(mk("Target", [targetF]));
        else stageWrap.append(mk("Your result", [mineF]));
        if (targetF && targetF.isConnected) loadDoc(targetF, docFor(s.solution.html, s.solution.css)).then(layout);
        if (mineF.isConnected) refreshMine();
        layout();
      }
      function layout() {
        const [vw, minH] = VIEW[vp];
        // all previews share one height: the tallest content, so target and yours line up
        const vh = Math.min(2400, Math.max(minH, ...[mineF, targetF].filter((f) => f && f.isConnected).map((f) => { if (f.style.width !== vw + "px") { f.style.width = vw + "px"; measure(f); } return f._h || 0; })));
        boxes.forEach((box) => {
          const sc = Math.min(1, (box.clientWidth || 300) / vw);
          box.style.height = Math.round(vh * sc) + "px";
          [...box.querySelectorAll("iframe")].forEach((f) => {
            Object.assign(f.style, { width: vw + "px", height: vh + "px", transform: `scale(${sc})` });
            const top = mode === "overlay" && f === mineF;
            f.style.opacity = top ? (diff ? 1 : op / 100) : 1;
            f.style.mixBlendMode = top && diff ? "difference" : "normal";
          });
        });
      }
      function refreshMine() { if (mineF.isConnected) loadDoc(mineF, docFor(cur.html, cur.css)).then(layout); }
      const ro = new ResizeObserver(() => layout());
      ro.observe(stageWrap);
      cleanups.push(() => ro.disconnect(), () => { clearTimeout(saveT); clearTimeout(runT); clearTimeout(prevT); });

      /* checks */
      const chk = frame("Check runner");
      chk.className = "pv-check";
      const list = h("ul", { class: "bl-checks" });
      const score = h("span", { class: "bl-score tabnum" });
      const hintBox = h("div", { class: "bl-hint", hidden: "" });
      const solBox = h("div", { hidden: "" });
      const bitBox = h("div", { class: "bubble", hidden: "", "aria-live": "polite" });
      let hintN = 0, runId = 0, lastResults = [];
      async function runChecks() {
        const my = ++runId;
        await loadDoc(chk, docFor(cur.html, cur.css));
        if (my !== runId) return;
        const d = chk.contentDocument, w = chk.contentWindow;
        if (!d || !w) { list.innerHTML = ""; list.append(h("li", null, "Checks can't run in this browser view.")); return; }
        const x = { d, w, q: (sel) => d.querySelector(sel), qa: (sel) => d.querySelectorAll(sel), r: (el) => el.getBoundingClientRect(), cs: (el) => w.getComputedStyle(el), near: (a, b, t) => Math.abs(a - b) <= (t == null ? 1 : t) };
        lastResults = s.checks.map((c) => { let ok = false; try { ok = !!c.test(x); } catch (e) { ok = false; } return { c, ok }; });
        list.innerHTML = "";
        lastResults.forEach(({ c, ok }) => list.append(h("li", { class: ok ? "ok" : c.bonus ? "bonus" : "no" }, h("i", { "aria-hidden": "true" }, ok ? "✓" : c.bonus ? "☆" : "○"), h("span", null, c.label), h("span", { class: "sr-only" }, ok ? " (passing)" : " (not yet)"))));
        const req = lastResults.filter((r) => !r.c.bonus), pass = req.filter((r) => r.ok).length;
        score.textContent = `${pass} / ${req.length} checks passing`;
        const st2 = S(); st2.builds = st2.builds || {};
        if (pass === req.length && req.length) {
          score.textContent += " · 🎉 Complete!";
          if (!isOwn && !st2.builds[key]) { window.Q.award(() => { st2.builds[key] = true; }, 30, score); paintPicker(); }
          if (isOwn && !st2.builds[key]) { st2.builds[key] = true; window.Q.save(); paintPicker(); }
        }
      }
      const actions = h("div", { class: "bl-bar" });
      if (s.hints && s.hints.length) actions.append(h("button", { class: "btn sm", type: "button", onclick: (e) => { if (hintN < s.hints.length) { hintBox.hidden = false; hintBox.append(h("p", null, h("b", null, `Hint ${hintN + 1}: `), s.hints[hintN])); hintN++; e.currentTarget.textContent = hintN < s.hints.length ? `Show another hint (${hintN}/${s.hints.length})` : "No more hints"; } } }, `Show a hint (0/${s.hints.length})`));
      const bitBtn = h("button", { class: "btn sm", type: "button", hidden: "" }, "🤖 Ask Bit to review my code");
      actions.append(bitBtn);
      if (s.solution) {
        const solAsk = h("span", { class: "bl-inline", hidden: "" }, "Peeking is fine, but you learn more by trying a little longer first. ", h("button", { class: "btn sm", type: "button", onclick: () => { solAsk.hidden = true; showSol(); } }, "Show it"), " ", h("button", { class: "btn sm", type: "button", onclick: () => (solAsk.hidden = true) }, "Keep trying"));
        actions.append(h("button", { class: "btn sm", type: "button", onclick: () => { if (S().builds[key]) showSol(); else solAsk.hidden = false; } }, "Show solution"), solAsk);
      }
      function showSol() {
        solBox.hidden = false; solBox.innerHTML = "";
        const mk = (t) => { const p = h("pre", { class: "codeout" }); p.textContent = t; return p; };
        solBox.append(h("p", { class: "eyebrow", style: "margin-top:12px" }, "Solution HTML"), mk(s.solution.html), h("p", { class: "eyebrow", style: "margin-top:12px" }, "Solution CSS"), mk(s.solution.css),
          h("button", { class: "btn sm", type: "button", style: "margin-top:10px", onclick: () => { cur.html = s.solution.html; cur.css = s.solution.css; edH.set(cur.html); edC.set(cur.css); changed(); } }, "Load the solution into the editor"));
      }
      window.Q.getSample().then((sample) => {
        if (!sample || !document.body.contains(host)) return;
        bitBtn.hidden = false;
        let ctl = null;
        bitBtn.onclick = async () => {
          if (ctl) ctl.abort(); ctl = new AbortController();
          bitBox.hidden = false; bitBox.textContent = "Bit is reading your code…";
          const failing = lastResults.filter((r) => !r.ok && !r.c.bonus).map((r) => "- " + r.c.label).join("\n") || "(all required checks pass)";
          const prompt = `You are Bit, a friendly coding mentor in a learning game. The learner is doing a Hangar build exercise in the lesson "${lesson.title}".\n<exercise>${s.brief}</exercise>\n<failing_checks>\n${failing}\n</failing_checks>\n<html>\n${cur.html.slice(0, 6000)}\n</html>\n<css>\n${cur.css.slice(0, 6000)}\n</css>\nReview their code in under 150 words: one thing they did well, then the single most important next fix, explained as a hint with a tiny example. Do not paste the full solution. Plain text, no headings.`;
          try { const r = await sample(prompt, { signal: ctl.signal, cache: false, onText: ({ text }) => (bitBox.textContent = text) }); bitBox.textContent = r.text; }
          catch (e) { bitBox.textContent = e && e.code === "not_granted" ? "Claude access was declined for this page." : (e && e.text) || "Bit couldn't review right now. Try again in a moment."; }
          finally { ctl = null; }
        };
      });

      work.append(brief,
        h("div", { class: "bl-grid" }, editCol, viewCol),
        h("div", { class: "bl-results" }, h("div", { class: "bl-bar" }, h("b", null, "Automatic checks"), score), list, actions, hintBox, bitBox, solBox),
        chk);
      arrange(); runChecks();
    }

    paintPicker();
    open(all.find((s) => s.id === pick));
    return () => cleanups.forEach((f) => f());
  };
})();
