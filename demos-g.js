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
  D.uxheur = (el) => {
    const spots = [
      ["Visibility of system status", "Pay shows no loading state, so people press it twice.", "The button says 'Paying…' with a spinner and is disabled."],
      ["Recognition rather than recall", "You must type a promo code from an email.", "Your saved codes are listed; tap one to apply it."],
      ["User control and freedom", "There's no way to remove an item from the order.", "Each item has a Remove button with Undo."],
      ["Help users recover from errors", "The error just says 'Error 402'.", "'Card declined. Try another card or contact your bank.'"],
      ["Consistency and standards", "'Proceed', 'Continue' and 'Next' all mean the same step.", "One label, 'Continue', everywhere."]
    ];
    let fixed = false, open = -1;
    const ui = h("div", { style: card + ";display:grid;gap:10px;max-width:420px" });
    const info = h("div", { class: "caption" });
    const dot = (i) => { const b = h("button", { type: "button", class: "btn sm", style: `width:30px;height:30px;padding:0;border-radius:50%;background:${open === i ? "var(--c-sun)" : "var(--brand-soft)"}`, "aria-label": "Issue " + (i + 1) }, String(i + 1)); b.onclick = () => { open = i; paint(); }; return b; };
    const row = (i, bad, good) => h("div", { style: "display:flex;gap:10px;align-items:center" }, fixed ? null : dot(i), h("div", { style: "flex:1;min-width:0" }, fixed ? good : bad));
    const paint = () => {
      ui.innerHTML = "";
      ui.append(h("b", { style: "font:700 1.1rem var(--f-display)" }, "Checkout"),
        row(2, h("span", null, "Sourdough loaf × 1 · 65.000 ₫"), h("span", null, "Sourdough loaf × 1 · 65.000 ₫ ", h("button", { class: "btn sm", type: "button" }, "Remove"))),
        row(1, h("input", { placeholder: "Promo code", style: "width:100%;padding:8px;border:2px solid var(--border);border-radius:10px" }), h("div", { class: "seg" }, h("button", { type: "button" }, "SPRING10"), h("button", { type: "button" }, "FREESHIP"))),
        row(3, h("span", { style: "color:var(--bad);font-weight:700" }, "Error 402"), h("span", { style: "color:var(--bad);font-weight:700" }, "Card declined. Try another card or contact your bank.")),
        row(4, h("span", { class: "muted" }, "Steps: Proceed → Continue → Next"), h("span", { class: "muted" }, "Steps: Continue → Continue → Continue")),
        row(0, h("button", { class: "btn primary", type: "button", style: "width:100%" }, "Pay"), h("button", { class: "btn primary", type: "button", style: "width:100%;opacity:.75", disabled: "" }, "⏳ Paying…")));
      info.innerHTML = "";
      if (fixed) info.append(h("b", { style: "color:var(--good)" }, "Fixed version: "), "each issue solved with the heuristic in mind.");
      else if (open < 0) info.textContent = "Tap a numbered spot to see which heuristic it breaks.";
      else info.append(h("b", null, "#" + (open + 1) + " " + spots[open][0] + ": "), spots[open][1], h("br"), h("b", { style: "color:var(--good)" }, "Fix: "), spots[open][2]);
    };
    el.append(h("div", { class: "controls" }, seg([["bad", "Original"], ["good", "Fixed"]], "bad", (v) => { fixed = v === "good"; paint(); })), ui, info);
    paint();
  };

  /* ---------- Laws of UX ---------- */
  D.uxlaws = (el) => {
    const body = h("div");
    const hick = () => {
      body.innerHTML = "";
      let n = 6;
      const menu = h("div", { style: "display:flex;flex-wrap:wrap;gap:6px" }), out = h("div", { class: "statgrid" });
      const paint = () => {
        menu.innerHTML = ""; for (let i = 0; i < n; i++) menu.append(h("span", { class: "btn sm", style: "pointer-events:none" }, "Option " + (i + 1)));
        const t = 200 + 150 * Math.log2(n + 1);
        out.innerHTML = `<div class="stat"><b>${n}</b><span>choices</span></div><div class="stat"><b>${Math.round(t)} ms</b><span>predicted decision time</span></div><div class="stat"><b>${n > 7 ? "Group them" : "OK"}</b><span>${n > 7 ? "split into sections, recommend one" : "small enough to scan"}</span></div>`;
      };
      body.append(h("div", { class: "controls" }, slider("choices", 2, 30, n, 1, (v) => { n = v; paint(); })), out, menu, h("p", { class: "caption" }, "Hick's law: time = a + b·log₂(n + 1). It grows with every option, so group and prioritise."));
      paint();
    };
    let stop = null;
    const fitts = () => {
      body.innerHTML = "";
      let size = 44, times = [], t0 = 0;
      const arena = h("div", { style: "position:relative;height:240px;border:2px solid var(--border);border-radius:16px;background:var(--card-2);overflow:hidden" });
      const target = h("button", { type: "button", "aria-label": "Target", style: "position:absolute;border-radius:50%;border:2px solid var(--border);background:var(--brand);cursor:pointer" });
      const stat = h("div", { class: "caption" }, "Tap the circle as fast as you can, 5 times.");
      const place = () => { const W = arena.clientWidth || 300; target.style.width = target.style.height = size + "px"; target.style.left = Math.random() * (W - size) + "px"; target.style.top = Math.random() * (240 - size) + "px"; t0 = performance.now(); };
      target.onclick = () => { times.push(performance.now() - t0); if (times.length >= 5) { const avg = times.reduce((a, b) => a + b, 0) / times.length; stat.innerHTML = `<b>Average ${Math.round(avg)} ms</b> with ${size}px targets. Try another size and compare.`; times = []; } else stat.textContent = `Hit ${times.length} of 5…`; place(); };
      arena.append(target);
      body.append(h("div", { class: "controls" }, slider("target size (px)", 16, 96, size, 4, (v) => { size = v; times = []; stat.textContent = "Tap the circle 5 times."; place(); })), arena, stat, h("p", { class: "caption" }, "Fitts's law: smaller and farther targets take longer. Keep touch targets at least about 44 px."));
      requestAnimationFrame(place);
    };
    el.append(h("div", { class: "controls" }, seg([["hick", "Hick's law"], ["fitts", "Fitts's law"]], "hick", (v) => (v === "hick" ? hick() : fitts()))), body);
    hick();
    return () => { if (stop) stop(); };
  };

  /* ---------- Mental models & signifiers ---------- */
  D.uxmental = (el) => {
    const items = [["Garden notes", true, "card"], ["Last edited 2 days ago", false, "meta"], ["Share", true, "text"], ["⋯", true, "icon"], ["Tip: notes sync every hour", false, "meta"], ["View all", true, "text"]];
    let picked = new Set(), checked = false, signified = false;
    const box = h("div", { style: card + ";display:grid;gap:10px;max-width:420px" });
    const res = h("div", { class: "caption" });
    const paint = () => {
      box.innerHTML = "";
      items.forEach(([t, click, kind], i) => {
        let style = "padding:8px 10px;border-radius:10px;cursor:pointer;border:2px solid transparent;";
        if (signified && click) style += kind === "card" ? "border-color:var(--border);box-shadow:0 3px 0 var(--shadow);font-weight:700;" : kind === "icon" ? "border-color:var(--border);border-radius:50%;width:38px;text-align:center;" : "color:var(--pine);text-decoration:underline;font-weight:700;";
        if (!signified && kind === "meta") style += "color:var(--ink-2);";
        if (picked.has(i)) style += "background:color-mix(in srgb, var(--c-sun) 40%, transparent);";
        if (checked) style += click ? (picked.has(i) ? "outline:3px solid var(--good);" : "outline:3px dashed var(--bad);") : (picked.has(i) ? "outline:3px solid var(--bad);" : "");
        const d = h("div", { style, role: "button", tabindex: "0" }, t + (signified && kind === "card" ? " →" : ""));
        d.onclick = () => { if (checked) return; picked.has(i) ? picked.delete(i) : picked.add(i); paint(); };
        box.append(d);
      });
    };
    const check = () => { checked = true; paint(); const miss = items.filter(([, c], i) => c && !picked.has(i)).length, wrong = [...picked].filter((i) => !items[i][1]).length; res.innerHTML = `<b>${miss ? miss + " clickable item" + (miss > 1 ? "s" : "") + " you couldn't tell" : "You found every clickable item"}</b>${wrong ? `, and ${wrong} you thought was clickable but isn't` : ""}. Dashed red = missed. Now turn on signifiers and try again.`; };
    el.append(h("div", { class: "controls" }, seg([["flat", "Flat (no signifiers)"], ["sig", "With signifiers"]], "flat", (v) => { signified = v === "sig"; picked = new Set(); checked = false; res.textContent = "Tap everything you think is clickable, then check."; paint(); }), btn("Check my guesses", check, true)), box, res);
    res.textContent = "Tap everything you think is clickable, then check.";
    paint();
  };

  /* ---------- Buttons & labels ---------- */
  D.uxlabels = (el) => {
    const titles = [["vague", "Are you sure?"], ["specific", "Delete “Garden notes”?"]];
    const msgs = [["none", "(no message)"], ["cons", "Its 42 notes will be gone for good."]];
    const pairs = [["okc", "OK / Cancel"], ["yn", "Yes / No"], ["verb", "Delete project / Keep it"]];
    let t = "vague", m = "none", p = "okc";
    const dlg = h("div", { style: card + ";max-width:380px;display:grid;gap:10px;box-shadow:0 8px 0 var(--shadow)" });
    const list = h("ul", { style: "margin:0;padding-left:18px;display:grid;gap:4px" });
    const paint = () => {
      const [a, b] = { okc: ["OK", "Cancel"], yn: ["Yes", "No"], verb: ["Delete project", "Keep it"] }[p];
      dlg.innerHTML = "";
      dlg.append(h("b", { style: "font:700 1.15rem var(--f-display)" }, titles.find((x) => x[0] === t)[1]), m === "cons" ? h("p", null, msgs[1][1]) : null,
        h("div", { style: "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap" }, h("button", { class: "btn sm", type: "button" }, b), h("button", { class: "btn sm", type: "button", style: "background:var(--bad);color:#fff" }, a)));
      const checks = [["Names the object", t === "specific"], ["Explains the consequence", m === "cons"], ["Buttons are specific verbs", p === "verb"], ["Makes sense from the buttons alone", p === "verb"]];
      list.innerHTML = "";
      checks.forEach(([n, ok]) => list.append(h("li", { style: `color:${ok ? "var(--good)" : "var(--bad)"};font-weight:700` }, (ok ? "✓ " : "✗ ") + n)));
    };
    el.append(h("p", { class: "eyebrow" }, "Title"), seg(titles, t, (v) => { t = v; paint(); }), h("p", { class: "eyebrow", style: "margin-top:8px" }, "Message"), seg(msgs, m, (v) => { m = v; paint(); }), h("p", { class: "eyebrow", style: "margin-top:8px" }, "Buttons"), seg(pairs, p, (v) => { p = v; paint(); }),
      h("div", { class: "row2", style: "margin-top:12px;align-items:start" }, dlg, h("div", { class: "lane", style: "min-height:0" }, h("h4", null, "Clarity checklist"), list)));
    paint();
  };

  /* ---------- Errors & empty states ---------- */
  D.uxerrors = (el) => {
    const on = { what: false, how: false, near: false, keep: false };
    const out = h("div", { style: card + ";display:grid;gap:8px;max-width:420px" });
    const score = h("b", { class: "tabnum" });
    const paint = () => {
      out.innerHTML = "";
      const input = h("input", { value: on.keep ? "oanh.example.com" : "", placeholder: "Email", style: `width:100%;padding:8px;border:2px solid ${on.near ? "var(--bad)" : "var(--border)"};border-radius:10px` });
      const msg = on.what || on.how ? [on.what ? "That email is missing an @." : "", on.how ? "Use the format name@example.com." : ""].filter(Boolean).join(" ") : "Invalid input.";
      const err = h("p", { style: "color:var(--bad);font-weight:700;font-size:.9rem" }, "⚠ " + msg);
      out.append(on.near ? null : err, h("label", { class: "eyebrow" }, "Email"), input, on.near ? err : null, h("button", { class: "btn primary sm", type: "button" }, "Create account"));
      const n = Object.values(on).filter(Boolean).length;
      score.textContent = ["Unhelpful", "A little better", "Getting there", "Good", "Excellent: easy to recover"][n];
    };
    const emptyBox = h("div", { style: card + ";max-width:420px;text-align:center;display:grid;gap:8px;justify-items:center;min-height:150px;align-content:center" });
    const paintEmpty = (v) => { emptyBox.innerHTML = ""; if (v === "bad") emptyBox.append(h("p", { class: "muted" }, "No cards.")); else emptyBox.append(h("div", { style: "font-size:2rem" }, "🌱"), h("b", null, "Nothing due yet"), h("p", { class: "muted", style: "font-size:.9rem" }, "New notes come back for review tomorrow."), h("button", { class: "btn primary sm", type: "button" }, "Add a note")); };
    el.append(h("p", { class: "eyebrow" }, "Build the error message"), toggles([["what", "What happened"], ["how", "How to fix it"], ["near", "Next to the field"], ["keep", "Keep what they typed"]], on, paint), h("div", { style: "margin:8px 0" }, score), out,
      h("p", { class: "eyebrow", style: "margin-top:16px" }, "Empty state: Lexigrow's Review on day one"), seg([["bad", "Blank"], ["good", "Helpful"]], "bad", paintEmpty), h("div", { style: "margin-top:8px" }, emptyBox));
    paint(); paintEmpty("bad");
  };

  /* ---------- Onboarding ---------- */
  D.uxonboard = (el) => {
    const S = {
      tour: ["7-screen product tour", 95, "Most people tap Skip after screen 2, then forget what they saw.", ["Welcome!", "This is the garden", "This is review", "This is notes", "This is your plant", "Settings live here", "You're ready!"]],
      empty: ["Helpful empty state", 25, "One clear first action: 'Add your first phrase'. People learn by doing.", ["🌱 Your notebook is empty", "[ Add your first phrase ]"]],
      sample: ["Sample content", 20, "Three example notes to review right away; delete them anytime.", ["“break the ice” · example", "“on the fence” · example", "[ Start a 1-minute review ]"]],
      jit: ["Just-in-time tips", 30, "No upfront lesson; a one-time tip appears the first time you reach each feature.", ["[ Add note ]  ← Tip: add a phrase you heard today", "(tips for review appear later)"]]
    };
    const out = h("div", { class: "row2", style: "align-items:start" });
    const show = (k) => {
      const [name, secs, why, screens] = S[k];
      out.innerHTML = "";
      const phone = h("div", { style: "border:3px solid var(--border);border-radius:26px;padding:14px;min-height:200px;max-width:240px;background:var(--card-2);display:grid;gap:6px;align-content:start;font-size:.88rem" });
      screens.forEach((s, i) => phone.append(h("div", { style: `padding:6px 8px;border-radius:10px;background:var(--card);border:1.5px solid var(--border);${reduce() ? "" : `animation:pop .3s ${i * 0.06}s both`}` }, s)));
      out.append(phone, h("div", { style: "display:grid;gap:8px" }, h("b", null, name), h("span", { class: "eyebrow" }, "Time to first value"), meter((secs / 100) * 100, secs > 60 ? "var(--bad)" : "var(--good)"), h("b", { class: "tabnum" }, "about " + secs + " s"), h("p", { class: "muted" }, why)));
    };
    el.append(h("div", { class: "controls" }, seg(Object.keys(S).map((k) => [k, S[k][0]]), "tour", show)), out, h("p", { class: "caption" }, "Illustrative times for a new Lexigrow user reaching their first review."));
    show("tour");
  };

  /* ---------- Form UX ---------- */
  D.uxforms = (el) => {
    let mode = "blurlive", label = "above";
    const host = h("div", { style: card + ";max-width:420px;display:grid;gap:8px" });
    const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    const build = () => {
      host.innerHTML = "";
      let touched = false, shown = false;
      const inp = h("input", { type: "email", autocomplete: "email", id: "uxfEmail", placeholder: label === "placeholder" ? "Email address" : "name@example.com", style: "width:100%;padding:10px;border:2px solid var(--border);border-radius:12px" });
      const err = h("p", { style: "color:var(--bad);font-weight:700;font-size:.9rem;min-height:1.3em", "aria-live": "polite" });
      const set = (on) => { shown = on; err.textContent = on ? "Add an email like name@example.com" : ""; inp.style.borderColor = on ? "var(--bad)" : valid(inp.value) ? "var(--good)" : "var(--border)"; };
      inp.oninput = () => { if (mode === "typing") set(!valid(inp.value) && inp.value.length > 0); else if (mode === "blurlive" && shown) set(!valid(inp.value)); else inp.style.borderColor = "var(--border)"; };
      inp.onblur = () => { touched = true; if (mode === "blur" || mode === "blurlive") set(!valid(inp.value) && inp.value.length > 0); };
      const submit = h("button", { class: "btn primary sm", type: "button" }, "Continue");
      submit.onclick = () => set(!valid(inp.value));
      void touched;
      host.append(label === "above" ? h("label", { for: "uxfEmail", style: "font-weight:700" }, "Email") : null, inp, err, h("input", { placeholder: "Then tab here to leave the email field", style: "width:100%;padding:10px;border:2px dashed var(--ink-3);border-radius:12px" }), submit);
    };
    const notes = { submit: "Only on Submit: people fix mistakes late, after scrolling back.", typing: "While typing: shouts 'invalid' after the first letter. Feels like nagging.", blur: "When leaving the field: calm, but the error stays until you leave again.", blurlive: "Reward early, punish late: check on leaving, then live once there's an error, so it clears the moment it's fixed." };
    const cap = h("p", { class: "caption" });
    el.append(h("div", { class: "controls" }, seg([["submit", "On submit"], ["typing", "While typing"], ["blur", "On leaving field"], ["blurlive", "Leave, then live"]], mode, (v) => { mode = v; cap.textContent = notes[v]; build(); })),
      h("div", { class: "controls" }, seg([["above", "Visible label"], ["placeholder", "Placeholder only"]], label, (v) => { label = v; build(); })), host, cap);
    cap.textContent = notes[mode]; build();
  };

  /* ---------- Navigation ---------- */
  D.uxnav = (el) => {
    let n = 4, dev = "phone";
    const out = h("div", { class: "row2", style: "align-items:start" });
    const names = ["Home", "Notes", "Review", "Garden", "Me", "Stats", "Words", "Audio", "Goals", "Friends", "Shop", "Help"];
    const paint = () => {
      out.innerHTML = "";
      let pattern, why;
      if (dev === "phone") { if (n <= 5) { pattern = "Bottom tab bar"; why = "3 to 5 sections stay visible and within thumb reach."; } else { pattern = "Tab bar (4) + 'More' tab"; why = "Keep the top 4 visible; put the rest under More. A hamburger hides everything."; } }
      else { if (n <= 6) { pattern = "Top navigation bar"; why = "A few sections fit in one visible row."; } else { pattern = "Sidebar with groups"; why = "Sidebars scale to many sections and can group them."; } }
      const screen = h("div", { style: `border:3px solid var(--border);border-radius:${dev === "phone" ? 26 : 12}px;background:var(--card-2);overflow:hidden;display:flex;${dev === "phone" ? "flex-direction:column;width:220px;height:300px" : n > 6 ? "width:100%;max-width:440px;height:240px" : "flex-direction:column;width:100%;max-width:440px;height:240px"}` });
      const item = (t, i) => h("span", { style: `padding:6px 8px;border-radius:8px;font-size:.78rem;font-weight:700;${i === 1 ? "background:var(--brand);color:var(--on-accent)" : ""}` }, t);
      const main = h("div", { style: "flex:1;padding:12px;font-size:.85rem" }, h("b", null, "Notes"), h("p", { class: "muted" }, "You are here"));
      if (dev === "phone") { const bar = h("div", { style: "display:flex;justify-content:space-around;border-top:2px solid var(--border);padding:6px;background:var(--card)" }); (n <= 5 ? names.slice(0, n) : names.slice(0, 4).concat(["More"])).forEach((t, i) => bar.append(item(t, i))); screen.append(main, bar); }
      else if (n <= 6) { const bar = h("div", { style: "display:flex;gap:4px;flex-wrap:wrap;border-bottom:2px solid var(--border);padding:6px;background:var(--card)" }); names.slice(0, n).forEach((t, i) => bar.append(item(t, i))); screen.append(bar, main); }
      else { const side = h("div", { style: "display:grid;align-content:start;gap:2px;border-right:2px solid var(--border);padding:6px;background:var(--card);width:110px" }); names.slice(0, n).forEach((t, i) => side.append(item(t, i))); screen.append(side, main); }
      out.append(screen, h("div", { style: "display:grid;gap:6px" }, h("span", { class: "eyebrow" }, "Recommended"), h("b", { style: "font:700 1.2rem var(--f-display)" }, pattern), h("p", { class: "muted" }, why)));
    };
    el.append(h("div", { class: "controls" }, seg([["phone", "Phone"], ["desktop", "Desktop"]], dev, (v) => { dev = v; paint(); }), slider("main sections", 2, 12, n, 1, (v) => { n = v; paint(); })), out);
    paint();
  };

  /* ---------- Loading & perceived speed ---------- */
  D.uxspeed = (el) => {
    let secs = 3, style = "skeleton", timer = null, start = 0;
    const box = h("div", { style: card + ";max-width:420px;min-height:170px;display:grid;gap:8px;align-content:start" });
    const note = h("p", { class: "caption" });
    const list = () => ["Break the ice", "On the fence", "Hit the sack"].map((t) => h("div", { style: "padding:8px 10px;border:2px solid var(--border);border-radius:10px;background:var(--card-2)" }, "📗 " + t));
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    const run = () => {
      stop(); box.innerHTML = ""; start = performance.now();
      if (style === "optimistic") { box.append(h("b", null, "★ Starred!"), h("p", { class: "muted" }, "Saved in the background. If it fails, it rolls back with a message.")); note.textContent = "Optimistic UI: feels instant (under 0.1 s), whatever the network does."; return; }
      if (style === "blank") box.append(h("p", { class: "muted" }, " "));
      if (style === "spinner") box.append(h("div", { class: "spinny", style: "width:34px;height:34px;border:4px solid var(--ink-3);border-top-color:var(--brand);border-radius:50%;justify-self:center;margin-top:40px" }));
      if (style === "skeleton") for (let i = 0; i < 3; i++) box.append(h("div", { style: "height:38px;border-radius:10px;background:linear-gradient(90deg,var(--card-2),color-mix(in srgb,var(--ink-3) 35%,var(--card)),var(--card-2));background-size:200% 100%;animation:shimmer 1.2s linear infinite" }));
      const bar = h("i", { style: "display:block;height:100%;width:0;background:var(--brand)" }), left = h("span", { class: "muted tabnum" });
      if (style === "progress") box.append(h("div", { style: "height:14px;border:2px solid var(--border);border-radius:99px;overflow:hidden" }, bar), left);
      timer = setInterval(() => {
        const t = (performance.now() - start) / 1000;
        if (style === "progress") { bar.style.width = Math.min(100, (t / secs) * 100) + "%"; left.textContent = `About ${Math.max(0, Math.ceil(secs - t))} s left · you can keep working`; }
        if (t >= secs) { stop(); box.innerHTML = ""; list().forEach((x) => box.append(x)); }
      }, 100);
      note.textContent = secs < 1 ? "Under 1 s: no loading indicator needed." : secs <= 10 ? (style === "skeleton" ? "1 to 10 s: a skeleton shows the shape and feels faster." : "For 1 to 10 s, a skeleton usually beats a spinner or blank screen.") : (style === "progress" ? "Over 10 s: progress plus time left, and let people do something else." : "Over 10 s: use a progress bar with time left.");
    };
    el.append(h("div", { class: "controls" }, slider("wait (seconds)", 0.5, 15, secs, 0.5, (v) => { secs = v; }), seg([["blank", "Blank"], ["spinner", "Spinner"], ["skeleton", "Skeleton"], ["progress", "Progress bar"], ["optimistic", "Optimistic"]], style, (v) => { style = v; }), btn("Run", run, true)), box, note);
    note.textContent = "Pick a wait time and a style, then Run.";
    return stop;
  };

  /* ---------- SUS ---------- */
  D.uxmetrics = (el) => {
    const Q = ["I'd like to use this app often", "It was unnecessarily complex", "It was easy to use", "I'd need help to use it", "Its functions were well integrated", "It was too inconsistent", "Most people would learn it quickly", "It was awkward to use", "I felt confident using it", "I had to learn a lot first"];
    const presets = { good: [5, 1, 5, 1, 4, 2, 5, 1, 4, 2], poor: [2, 4, 2, 4, 3, 4, 2, 4, 2, 4] };
    let v = presets.good.slice();
    const rows = h("div", { style: "display:grid;gap:6px" }), out = h("div", { class: "statgrid" }), bar = h("div");
    const paint = () => {
      const sum = v.reduce((a, x, i) => a + (i % 2 === 0 ? x - 1 : 5 - x), 0), score = sum * 2.5;
      const grade = score >= 80.3 ? "A · excellent" : score >= 68 ? "B/C · above average" : score >= 51 ? "D · below average" : "F · poor";
      out.innerHTML = `<div class="stat"><b>${score.toFixed(1)}</b><span>SUS score (0 to 100)</span></div><div class="stat"><b>${grade}</b><span>average is about 68</span></div>`;
      bar.innerHTML = ""; bar.append(meter(score, score >= 68 ? "var(--good)" : "var(--bad)"));
    };
    const build = () => { rows.innerHTML = ""; Q.forEach((q, i) => { const s = h("input", { type: "range", min: 1, max: 5, step: 1, value: v[i], "aria-label": q }); const lab = h("b", { class: "tabnum" }, String(v[i])); s.oninput = () => { v[i] = +s.value; lab.textContent = s.value; paint(); }; rows.append(h("label", { style: "display:grid;grid-template-columns:minmax(0,1fr) 110px 18px;gap:8px;align-items:center;font-size:.88rem" }, h("span", null, (i + 1) + ". " + q), s, lab)); }); };
    el.append(h("div", { class: "controls" }, seg([["good", "A well-liked app"], ["poor", "A frustrating app"]], "good", (k) => { v = presets[k].slice(); build(); paint(); })), out, bar, h("p", { class: "caption" }, "1 = strongly disagree, 5 = strongly agree. Odd items count up, even items count down; the total × 2.5 gives the score."), rows);
    build(); paint();
  };

  /* ---------- Funnel ---------- */
  D.uxfunnel = (el) => {
    const steps = [["Visit", 100], ["Sign up", 40], ["First note", 95], ["Back next day", 24], ["Active after 7 days", 55]];
    const rates = steps.map((s) => s[1]);
    const chart = h("div", { style: "display:grid;gap:8px" }), verdict = h("div", { class: "caption" }), ctr = h("div", { style: "display:grid;gap:6px" });
    const paint = () => {
      let n = 1000; const counts = steps.map((_, i) => (i === 0 ? n : (n = Math.round(n * rates[i] / 100))));
      let worst = 1; for (let i = 2; i < steps.length; i++) if (counts[i - 1] - counts[i] > counts[worst - 1] - counts[worst]) worst = i;
      chart.innerHTML = "";
      steps.forEach(([name], i) => chart.append(h("div", { style: "display:grid;grid-template-columns:130px minmax(0,1fr) 60px;gap:8px;align-items:center;font-size:.88rem" }, h("b", null, name), h("div", { style: "height:22px;background:var(--card-2);border:2px solid var(--border);border-radius:8px;overflow:hidden" }, h("i", { style: `display:block;height:100%;width:${(counts[i] / 1000) * 100}%;background:${i === worst ? "var(--bad)" : "var(--c-sky)"};transition:width .3s` })), h("span", { class: "tabnum" }, counts[i]))));
      verdict.innerHTML = `<b>Biggest drop:</b> ${steps[worst - 1][0]} → ${steps[worst][0]}, losing ${counts[worst - 1] - counts[worst]} people (only ${rates[worst]}% continue). Look here first, then research why.`;
    };
    steps.forEach(([name], i) => { if (i) ctr.append(slider(`${steps[i - 1][0]} → ${name} (%)`, 5, 100, rates[i], 1, (v) => { rates[i] = v; paint(); })); });
    el.append(h("div", { class: "row2", style: "align-items:start" }, h("div", { class: "controls", style: "display:grid" }, ctr), h("div", null, chart, verdict)));
    paint();
  };

  /* ---------- A/B test simulator ---------- */
  D.uxab = (el) => {
    let base = 10, lift = 10, n = 500;
    const out = h("div", { style: "display:grid;gap:8px" }), tally = h("div", { class: "statgrid" });
    let runs = 0, wins = 0, falseWins = 0;
    const binom = (k, p) => { let s = 0; for (let i = 0; i < k; i++) if (Math.random() < p) s++; return s; };
    const phi = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
    const once = (trueLift) => {
      const pa = base / 100, pb = pa * (1 + trueLift / 100);
      const a = binom(n, pa), b = binom(n, Math.min(0.99, pb));
      const ra = a / n, rb = b / n, pp = (a + b) / (2 * n), se = Math.sqrt(pp * (1 - pp) * (2 / n)) || 1e-9, z = (rb - ra) / se, pv = 2 * (1 - phi(Math.abs(z)));
      return { a, b, ra, rb, pv, sig: pv < 0.05 && rb > ra };
    };
    const show = (r, label) => {
      out.innerHTML = "";
      out.append(h("div", { style: "display:grid;grid-template-columns:60px minmax(0,1fr) 120px;gap:8px;align-items:center" }, h("b", null, "A"), meter(r.ra * 100 * 3, "var(--c-sky)"), h("span", { class: "tabnum" }, `${r.a}/${n} · ${(r.ra * 100).toFixed(1)}%`), h("b", null, "B"), meter(r.rb * 100 * 3, "var(--brand)"), h("span", { class: "tabnum" }, `${r.b}/${n} · ${(r.rb * 100).toFixed(1)}%`)),
        h("p", null, h("b", { style: `color:${r.sig ? "var(--good)" : "var(--ink-2)"}` }, r.sig ? `B wins (p = ${r.pv.toFixed(3)})` : `No clear winner (p = ${r.pv.toFixed(2)})`), label));
    };
    const paintTally = () => { tally.innerHTML = `<div class="stat"><b>${runs}</b><span>tests run</span></div><div class="stat"><b>${runs ? Math.round((wins / runs) * 100) : 0}%</b><span>found the real lift</span></div><div class="stat"><b>${falseWins}</b><span>false wins in A/A tests</span></div>`; };
    const run = () => { const r = once(lift); runs++; if (r.sig) wins++; show(r, lift ? ` The true lift is ${lift}%.` : ""); paintTally(); };
    const aa = () => { let fw = 0; for (let i = 0; i < 20; i++) if (once(0).pv < 0.05) fw++; falseWins += fw; out.innerHTML = ""; out.append(h("p", null, h("b", null, `20 A/A tests (no real difference): ${fw} looked “significant” by luck.`), " About 1 in 20 is expected at p < 0.05, and peeking makes it much worse.")); paintTally(); };
    el.append(h("div", { class: "controls" }, slider("baseline sign-up rate (%)", 2, 40, base, 1, (v) => { base = v; }), slider("true lift of B (%)", 0, 50, lift, 1, (v) => { lift = v; }), slider("visitors per version", 50, 5000, n, 50, (v) => { n = v; runs = wins = 0; paintTally(); })),
      h("div", { class: "controls" }, btn("Run test", run, true), btn("Run 20 A/A tests", aa), btn("Reset", () => { runs = wins = falseWins = 0; out.innerHTML = ""; paintTally(); })), out, tally, h("p", { class: "caption" }, "Try 200 visitors and a 10% lift: most runs miss it. Then try 5,000."));
    paintTally();
  };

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
