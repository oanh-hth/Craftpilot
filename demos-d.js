/* Design path playgrounds: briefs, research, flows, hierarchy, grids, gestalt, UI type & colour, states, variants, prototypes, testing, handoff. */
(function () {
  "use strict";
  const { h, slider, seg, flip, reduce, wait, esc } = window.Q;
  const D = window.DEMOS;
  const code = (txt) => { const p = h("pre", { class: "codeout" }); p.textContent = txt; return p; };
  const btn = (label, on, primary) => h("button", { class: "btn sm" + (primary ? " primary" : ""), type: "button", onclick: on }, label);
  const chk = (id, label, on, checked) => { const c = h("input", { type: "checkbox", id }); if (checked) c.checked = true; c.onchange = () => on(c.checked); return h("label", { for: id, style: "display:flex;gap:6px;align-items:center;font-weight:700;font-size:.88rem" }, c, label); };
  const box = (style, ...kids) => h("div", { style }, ...kids);
  const card = "border:2px solid var(--border);border-radius:16px;background:var(--card);padding:14px";

  /* ---------- Design brief ---------- */
  D.brief = (el) => {
    const parts = [
      ["who", "User", "var(--c-teal)", "Busy freelancers who track time between client calls."],
      ["problem", "Problem", "var(--c-coral)", "Logging hours takes 6 taps and about 40 seconds, so they forget or guess."],
      ["insight", "Insight", "var(--c-violet)", "In interviews, 5 of 6 said they log time from their phone, while walking."],
      ["goal", "Success metric", "var(--c-leaf)", "Median time to log an entry drops from 40s to under 10s within one release."],
      ["limits", "Constraints", "var(--c-sun)", "Mobile first, no new backend in this release, must work one-handed."]
    ];
    const on = { who: false, problem: false, insight: false, goal: false, limits: false };
    const out = h("div", { style: card + ";display:grid;gap:8px" });
    const meter = h("div", { style: "height:14px;border:2px solid var(--border);border-radius:99px;overflow:hidden;background:var(--card)" }, h("i", { style: "display:block;height:100%;width:0;background:var(--c-teal);transition:width .4s" }));
    const label = h("span", { class: "muted", style: "font-size:.88rem" });
    const toggles = h("div", { class: "seg" });
    const render = () => {
      out.innerHTML = "";
      out.append(h("div", { style: "font:700 1rem var(--f-display)" }, "Request: “Make the time tracker look modern.”"));
      const n = Object.values(on).filter(Boolean).length;
      if (!n) out.append(h("p", { class: "muted" }, "That's a solution guess. Add the parts of a brief to find the real problem."));
      parts.filter((p) => on[p[0]]).forEach((p) => out.append(h("div", { style: `border-left:5px solid ${p[2]};padding:4px 10px;${reduce() ? "" : "animation:pop .3s"}` }, h("span", { class: "eyebrow" }, p[1]), h("div", null, p[3]))));
      if (on.who && on.problem && on.insight) out.append(h("div", { style: "padding:10px 12px;border-radius:12px;background:color-mix(in srgb, var(--c-teal) 18%, var(--card));font-weight:700" }, "Problem statement: Busy freelancers need a way to log hours in seconds, one-handed on their phone, because they track time on the move between calls."));
      meter.firstChild.style.width = (n / parts.length) * 100 + "%";
      label.textContent = ["Vague: everyone will argue about taste.", "A start, but still guessing.", "Getting clearer.", "Now there's a real problem to solve.", "Measurable: you'll know if it worked.", "Complete brief: ready to design."][n];
    };
    parts.forEach(([k, n, c]) => { const b = h("button", { type: "button", "aria-pressed": "false" }, "+ " + n); b.style.borderLeft = `6px solid ${c}`; b.onclick = () => { on[k] = !on[k]; b.setAttribute("aria-pressed", String(on[k])); render(); }; toggles.append(b); });
    el.append(h("p", { class: "eyebrow" }, "Add to the brief"), toggles, h("div", { style: "margin-top:12px" }, out), h("div", { style: "display:grid;gap:4px;margin-top:10px" }, meter, label));
    render();
  };

  /* ---------- Affinity mapping ---------- */
  D.affinity = (el) => {
    const notes = [
      ["I gave up when it asked me to create an account.", 0], ["Where is the delivery cost? I only saw it at the very end.", 1], ["I compare prices in three tabs before buying.", 2],
      ["I just want to pay with my phone wallet.", 0], ["The total jumped at the last step, that felt sneaky.", 1], ["Reviews matter more to me than photos.", 2],
      ["Typing my address on a phone is painful.", 0], ["I wasn't sure if returns were free.", 1], ["I look for a badge or something that shows it's legit.", 2],
      ["Too many steps, I was on the bus.", 0], ["I want to know when it arrives before I pay.", 1], ["My friend recommended it, so I trusted it.", 2]
    ];
    const themes = [
      ["Checkout is too slow on mobile", "var(--c-coral)", "Mobile shoppers drop out when checkout needs accounts and typing.", "How might we let people pay in under a minute on a phone?"],
      ["Costs feel hidden", "var(--c-sun)", "Surprise costs at the end break trust, even when the total is fair.", "How might we show the full cost, delivery and returns early?"],
      ["People need proof to trust", "var(--c-teal)", "Shoppers look for social proof before buying from an unfamiliar shop.", "How might we show trustworthy proof at the moment of doubt?"]
    ];
    let sorted = false;
    const wall = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px" });
    const els = notes.map(([t, g], i) => h("div", { "data-g": g, style: `padding:10px;border:1.5px solid var(--border);border-radius:6px 6px 14px 6px;background:color-mix(in srgb, ${themes[g][1]} 30%, var(--card));font-size:.85rem;transform:rotate(${(i % 3) - 1}deg);box-shadow:0 2px 0 var(--shadow)` }, "“" + t + "”"));
    els.forEach((e) => wall.append(e));
    const insight = h("div", { class: "caption" }, "These are 12 quotes from 6 interviews. Sort them into themes to find the patterns.");
    const themeBar = h("div", { class: "seg", hidden: "" });
    const sort = () => {
      sorted = !sorted;
      flip(wall, () => { const order = sorted ? [...els].sort((a, b) => a.dataset.g - b.dataset.g) : els; order.forEach((e) => wall.append(e)); wall.style.gridTemplateColumns = sorted ? "repeat(3, minmax(0, 1fr))" : "repeat(auto-fill,minmax(170px,1fr))"; }, { duration: 700 });
      themeBar.hidden = !sorted;
      insight.textContent = sorted ? "Three themes appeared. Pick one to read its insight." : "These are 12 quotes from 6 interviews. Sort them into themes to find the patterns.";
      sortBtn.textContent = sorted ? "Shuffle back" : "Sort into themes";
    };
    themes.forEach(([n, c, ins, hmw], i) => { const b = h("button", { type: "button", "aria-pressed": "false" }, n); b.style.borderLeft = `6px solid ${c}`; b.onclick = () => { themeBar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); els.forEach((e) => (e.style.opacity = +e.dataset.g === i ? 1 : 0.35)); insight.innerHTML = ""; insight.append(h("b", null, "Insight: "), ins, h("br"), h("b", null, "How might we: "), hmw); }; themeBar.append(b); });
    const sortBtn = btn("Sort into themes", sort, true);
    el.append(h("div", { class: "controls" }, sortBtn, themeBar), wall, insight);
  };

  /* ---------- User flow ---------- */
  D.flow = (el) => {
    const base = ["Cart", "Create account", "Verify email", "Shipping address", "Shipping method", "Payment", "Review order", "Done"];
    const fix = { guest: false, merge: false, autofill: false };
    const flowRow = h("div", { style: "display:flex;flex-wrap:wrap;gap:6px;align-items:center" });
    const stats = h("div", { class: "statgrid" });
    const render = () => {
      let steps = base.slice();
      if (fix.guest) steps = steps.filter((s) => s !== "Create account" && s !== "Verify email");
      if (fix.merge) steps = steps.filter((s) => s !== "Shipping method").map((s) => (s === "Shipping address" ? "Address & delivery" : s));
      if (fix.autofill) steps = steps.filter((s) => s !== "Review order").map((s) => (s === "Payment" ? "Pay (wallet)" : s));
      flowRow.innerHTML = "";
      steps.forEach((s, i) => { flowRow.append(h("span", { style: `padding:8px 12px;border:2px solid var(--border);border-radius:12px;background:${i === steps.length - 1 ? "var(--c-leaf)" : "var(--card)"};font-weight:700;font-size:.85rem;color:var(--ink);${reduce() ? "" : "animation:pop .3s"}` }, s)); if (i < steps.length - 1) flowRow.append(h("span", { "aria-hidden": "true", style: "color:var(--ink-3);font-weight:800" }, "→")); });
      const middle = steps.length - 2, rate = Math.pow(0.9, middle);
      stats.innerHTML = `<div class="stat"><b>${middle}</b><span>steps between cart and done</span></div><div class="stat"><b>${Math.round(rate * 100)}%</b><span>estimated completion (example: 10% drop per step)</span></div>`;
    };
    el.append(h("div", { class: "controls" }, chk("flGuest", "Guest checkout", (v) => { fix.guest = v; render(); }), chk("flMerge", "Merge address & delivery", (v) => { fix.merge = v; render(); }), chk("flPay", "Phone wallet (skips review)", (v) => { fix.autofill = v; render(); })), flowRow, stats);
    render();
  };

  /* ---------- Visual hierarchy ---------- */
  D.hierarchy = (el) => {
    const f = { cta: false, head: false, calm: false, group: false };
    let blur = 0, grey = false;
    const mock = h("div", { style: card + ";max-width:520px;transition:filter .3s;display:grid;gap:10px" });
    const render = () => {
      mock.style.filter = `blur(${blur}px)` + (grey ? " grayscale(1)" : "");
      const loud = f.calm ? "var(--ink-2)" : "var(--c-coral)";
      mock.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="color:${loud}">PlantPal</b><span style="display:flex;gap:6px">${["Shop", "Care", "Blog"].map((t) => `<span style="padding:4px 10px;border-radius:99px;background:${f.calm ? "transparent" : "var(--c-sun)"};font-size:.8rem;font-weight:700">${t}</span>`).join("")}</span></div>
        <div style="height:110px;border-radius:12px;background:${f.calm ? "color-mix(in srgb, var(--c-leaf) 35%, var(--card))" : "repeating-linear-gradient(45deg, var(--c-pink) 0 12px, var(--c-sun) 12px 24px)"}"></div>
        <div style="font:${f.head ? "700 1.9rem/1.15" : "600 1.05rem/1.3"} var(--f-display);color:var(--ink)">Keep every houseplant alive</div>
        <div style="font-size:${f.head ? ".95rem" : "1.05rem"};color:${f.head ? "var(--ink-2)" : "var(--ink)"};${f.group ? "margin-top:-6px" : "margin-top:14px"}">Weekly care reminders for 2,000+ plants.</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;${f.group ? "margin-top:4px" : "margin-top:18px"}">
          <span style="padding:10px 18px;border-radius:99px;border:2px solid var(--border);font-weight:800;background:${f.cta ? "var(--brand)" : "var(--c-sky)"};${f.cta ? "font-size:1.05rem" : ""}">Start free</span>
          <span style="padding:10px 18px;border-radius:99px;border:2px solid ${f.cta ? "transparent" : "var(--border)"};font-weight:800;background:${f.cta ? "transparent" : "var(--c-violet)"}">See plans</span>
          <span style="padding:10px 18px;border-radius:99px;border:2px solid ${f.cta ? "transparent" : "var(--border)"};font-weight:800;background:${f.cta ? "transparent" : "var(--c-mint)"}">Watch video</span>
        </div>`;
      const n = Object.values(f).filter(Boolean).length;
      verdict.textContent = ["Squint: the striped picture and three equal buttons fight for attention. What's the main message?", "Better, one thing improved.", "Getting clearer.", "Almost: the eye now has a path.", "Clear: headline first, then one primary action. It survives the squint test."][n];
    };
    const verdict = h("div", { class: "caption" });
    el.append(h("div", { class: "controls" }, slider("squint (blur)", 0, 6, 0, 1, (v) => { blur = v; render(); }), chk("hiH", "Bigger headline", (v) => { f.head = v; render(); }), chk("hiC", "One primary button", (v) => { f.cta = v; render(); }), chk("hiQ", "Calm the decoration", (v) => { f.calm = v; render(); }), chk("hiG", "Group text with its button", (v) => { f.group = v; render(); }), chk("hiY", "Greyscale", (v) => { grey = v; render(); })), mock, verdict);
    render();
  };

  /* ---------- Grids & spacing ---------- */
  D.grid8 = (el) => {
    let sys = false, base = false, cols = false;
    const stage = h("div", { style: "position:relative;max-width:560px" });
    const render = () => {
      const s = sys ? [8, 16, 24, 32] : [11, 13, 22, 27];
      stage.innerHTML = `<div style="${card};position:relative;display:grid;gap:${s[2]}px;padding:${s[2]}px">
        <div style="display:grid;gap:${s[0]}px"><b style="font:700 1.25rem var(--f-display)">Monstera care</b><span class="muted" style="font-size:.88rem">Bright, indirect light · water weekly</span></div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:${s[1]}px">${["Light", "Water", "Humidity"].map((t, i) => `<div style="padding:${s[1]}px ${sys ? 16 : 9 + i * 3}px;border:2px solid var(--border);border-radius:12px;background:var(--card-2);font-weight:700;font-size:.85rem">${t}</div>`).join("")}</div>
        <span style="justify-self:start;padding:${sys ? 8 : 7}px ${sys ? 16 : 19}px;border-radius:99px;border:2px solid var(--border);background:var(--brand);font-weight:800">Set reminder</span>
        ${base ? '<div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;border-radius:14px;background:repeating-linear-gradient(0deg, color-mix(in srgb, var(--c-sky) 45%, transparent) 0 1px, transparent 1px 8px)"></div>' : ""}
        ${cols ? `<div aria-hidden="true" style="position:absolute;inset:0 ${s[2]}px;pointer-events:none;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px">${"<i style='background:color-mix(in srgb, var(--c-pink) 25%, transparent)'></i>".repeat(12)}</div>` : ""}
      </div>`;
      vals.textContent = sys ? "Spacing used: 8 · 16 · 24 · 32. Every value is a multiple of 8." : "Spacing used: 11 · 13 · 22 · 27 · 9 · 12 · 15 · 19. Nothing repeats, so it feels slightly off.";
    };
    const vals = h("div", { class: "caption" });
    el.append(h("div", { class: "controls" }, seg([[false, "Random spacing"], [true, "8-point system"]], false, (v) => { sys = v; render(); }), chk("g8b", "8px baseline grid", (v) => { base = v; render(); }), chk("g8c", "12-column grid", (v) => { cols = v; render(); })), stage, vals,
      code(":root {\n  --space-1: 4px;  --space-2: 8px;  --space-3: 16px;\n  --space-4: 24px; --space-5: 32px; --space-6: 48px;\n}"));
    render();
  };

  /* ---------- Gestalt ---------- */
  D.gestalt = (el) => {
    let pr = "proximity", fixed = false;
    const stage = h("div", { style: card + ";min-height:180px" });
    const P = {
      proximity: ["Proximity", "Labels sit equally far from both fields, so which label belongs to which input?", "Each label is close to its own input and far from the next group."],
      similarity: ["Similarity", "Links, tags and plain text all look the same. What can I click?", "All links share one style, so people know they behave the same."],
      region: ["Common region", "Settings float in one long list with no grouping.", "Related settings share a card, so the groups are obvious without dividers."]
    };
    const render = () => {
      const g = fixed;
      if (pr === "proximity") stage.innerHTML = ["Email", "Password"].map((t) => `<div style="display:grid;gap:${g ? 4 : 14}px;margin-bottom:${g ? 22 : 14}px"><b style="font-size:.85rem">${t}</b><span style="height:34px;border:2px solid var(--border);border-radius:10px;background:var(--card-2)"></span></div>`).join("");
      else if (pr === "similarity") stage.innerHTML = `<p style="line-height:2">Read the ${g ? '<a href="#" style="color:var(--brand-deep);font-weight:700">care guide</a>' : "care guide"} or browse ${g ? '<a href="#" style="color:var(--brand-deep);font-weight:700">all plants</a>' : "all plants"}. Tags: <span style="${g ? "padding:2px 8px;border-radius:99px;background:var(--card-2);border:1.5px solid var(--border)" : ""}">indoor</span> <span style="${g ? "padding:2px 8px;border-radius:99px;background:var(--card-2);border:1.5px solid var(--border)" : ""}">low light</span>. Plants need water.</p>`;
      else stage.innerHTML = g ? [["Notifications", "Email · Push"], ["Privacy", "Profile visibility · Data export"]].map(([t, s]) => `<div style="border:2px solid var(--border);border-radius:14px;padding:10px 12px;margin-bottom:10px;background:var(--card-2)"><b>${t}</b><div class="muted" style="font-size:.85rem">${s}</div></div>`).join("") : ["Email", "Push", "Profile visibility", "Data export"].map((t) => `<div style="padding:8px 0;border-bottom:1px solid var(--ink-3)">${t}</div>`).join("");
      cap.innerHTML = `<b>${P[pr][0]}:</b> ${esc(P[pr][g ? 2 : 1])}`;
    };
    const cap = h("div", { class: "caption" });
    el.append(h("div", { class: "controls" }, seg(Object.keys(P).map((k) => [k, P[k][0]]), pr, (v) => { pr = v; render(); }), seg([[false, "Broken"], [true, "Fixed"]], false, (v) => { fixed = v; render(); })), stage, cap);
    render();
  };

  /* ---------- Type for interfaces ---------- */
  D.uitype = (el) => {
    const s = { h: 22, b: 15, lh: 1.2, w: 90, wt: 600 };
    const cardEl = h("div", { style: card });
    const checks = h("ul", { class: "bl-checks" });
    const render = () => {
      cardEl.innerHTML = `<div style="max-width:${s.w}ch"><div style="font:${s.wt} ${s.h}px/1.2 var(--f-body);color:var(--ink)">Fiddle-leaf fig care guide</div><p style="margin-top:6px;font-size:${s.b}px;line-height:${s.lh};color:var(--ink-2)">Fiddle-leaf figs like bright, indirect light and a steady routine. Water when the top 3cm of soil is dry, rotate the pot every few weeks so the plant grows evenly, and wipe the leaves so they can soak up light. Avoid moving it often: it sulks after every change of spot.</p></div>`;
      const res = [["Body line height 1.4–1.7", s.lh >= 1.4 && s.lh <= 1.7], ["Line length 45–75 characters", s.w >= 45 && s.w <= 75], ["Body text at least 15px", s.b >= 15], ["Heading clearly bigger than body (1.3× or more)", s.h / s.b >= 1.3], ["Heading weight 600 or more", s.wt >= 600]];
      checks.innerHTML = ""; res.forEach(([t, ok]) => checks.append(h("li", { class: ok ? "ok" : "no" }, h("i", { "aria-hidden": "true" }, ok ? "✓" : "○"), h("span", null, t))));
    };
    el.append(h("div", { class: "controls" }, slider("heading px", 14, 36, s.h, 1, (v) => { s.h = v; render(); }), slider("body px", 12, 20, s.b, 1, (v) => { s.b = v; render(); }), slider("line height", 1, 2, s.lh, .05, (v) => { s.lh = v; render(); }), slider("line length (ch)", 30, 120, s.w, 5, (v) => { s.w = v; render(); }), seg([[400, "Regular"], [600, "Semibold"], [800, "Bold"]], 600, (v) => { s.wt = v; render(); })), cardEl, h("div", { class: "bl-results", style: "margin-top:12px" }, h("b", null, "Readability checks"), checks));
    render();
  };

  /* ---------- UI colour system ---------- */
  D.uicolor = (el) => {
    let hue = 150;
    const L = [0.97, 0.93, 0.86, 0.76, 0.66, 0.56, 0.47, 0.39, 0.31, 0.24];
    const steps = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"];
    const ramps = h("div", { style: "display:grid;gap:6px" });
    const ui = h("div", { style: "display:grid;gap:8px" });
    const ramp = (name, H, C) => h("div", { style: "display:grid;grid-template-columns:90px repeat(10,minmax(0,1fr));gap:3px;align-items:center" }, h("b", { style: "font-size:.8rem" }, name), ...L.map((l, i) => h("i", { title: `${name} ${steps[i]}: oklch(${l} ${C} ${H})`, style: `height:26px;border-radius:5px;border:1px solid var(--border);background:oklch(${l} ${C} ${H})` })));
    const render = () => {
      ramps.innerHTML = "";
      ramps.append(ramp("Neutral", hue, 0.012), ramp("Primary", hue, 0.13), ramp("Success", 150, 0.13), ramp("Warning", 75, 0.13), ramp("Danger", 25, 0.15), ramp("Info", 240, 0.12));
      const alert = (H, C, t) => `<div style="padding:10px 12px;border-radius:12px;border:1.5px solid oklch(0.76 ${C} ${H});background:oklch(0.97 ${C / 3} ${H});color:oklch(0.31 ${C} ${H});font-size:.88rem"><b>${t[0]}</b> ${t[1]}</div>`;
      ui.innerHTML = `<div style="padding:16px;border-radius:16px;background:oklch(0.97 0.012 ${hue});border:1.5px solid oklch(0.86 0.012 ${hue});display:grid;gap:8px;color:oklch(0.24 0.012 ${hue})">
        <b style="font:700 1.1rem var(--f-display)">Plant order</b>
        ${alert(150, 0.13, ["✓ Paid.", "Your order is confirmed."])}${alert(75, 0.13, ["⚠ Low stock.", "Only 2 pots left."])}${alert(25, 0.15, ["✕ Card declined.", "Try another card."])}
        <div style="display:flex;gap:8px;flex-wrap:wrap"><span style="padding:9px 16px;border-radius:99px;background:oklch(0.47 0.13 ${hue});color:#fff;font-weight:800">Primary action</span><span style="padding:9px 16px;border-radius:99px;border:1.5px solid oklch(0.76 0.012 ${hue});color:oklch(0.39 0.012 ${hue});font-weight:700">Secondary</span></div></div>`;
    };
    el.append(h("div", { class: "controls" }, slider("brand hue", 0, 360, hue, 1, (v) => { hue = v; render(); })), h("div", { class: "row2", style: "align-items:start" }, ramps, ui),
      h("div", { class: "caption" }, "Each alert uses three shades of one colour: a 50 background, a 300 border and 700–800 text, so it reads well and keeps contrast. Icons and words carry the meaning too, not colour alone."));
    render();
  };

  /* ---------- States & feedback ---------- */
  D.states = (el) => {
    const S = {
      default: ["", "Create account", "var(--brand)", ""], hover: ["", "Create account", "color-mix(in srgb, var(--brand) 80%, black)", "Pointer over the button: slightly darker."], focus: ["", "Create account", "var(--brand)", "Keyboard focus: a clear ring, never removed."],
      loading: ["mai@studio.dev", "Creating…", "var(--brand)", "Shows progress and blocks double clicks."], error: ["mai@studio", "Create account", "var(--brand)", "Says what's wrong, where, and how to fix it."], success: ["mai@studio.dev", "✓ Account created", "var(--good)", "Confirms what happened and what comes next."],
      disabled: ["", "Create account", "var(--ink-3)", "Shows the button can't be used yet. Say why nearby."], empty: ["", "", "", "No data yet: explain what this is and how to start."]
    };
    let st = "default";
    const stage = h("div", { style: card + ";max-width:420px;display:grid;gap:10px" });
    const render = () => {
      const [val, label, bg, note] = S[st];
      if (st === "empty") { stage.innerHTML = `<div style="text-align:center;padding:20px;display:grid;gap:8px;justify-items:center"><span style="font-size:2rem" aria-hidden="true">🪴</span><b>No plants yet</b><span class="muted" style="font-size:.9rem">Add your first plant to get care reminders.</span><span style="padding:8px 16px;border-radius:99px;border:2px solid var(--border);background:var(--brand);font-weight:800">Add a plant</span></div>`; }
      else stage.innerHTML = `<label style="display:grid;gap:4px;font-weight:700;font-size:.88rem">Email<span style="display:block;padding:9px 12px;border-radius:10px;border:2px solid ${st === "error" ? "var(--bad)" : "var(--border)"};background:var(--card);font-weight:400;${st === "focus" ? "" : ""}">${val || '<span class="muted">you@example.com</span>'}</span></label>
        ${st === "error" ? '<span style="color:var(--bad);font-size:.85rem;font-weight:700">⚠ This email is missing a domain, like .com</span>' : ""}
        <span style="justify-self:start;padding:10px 18px;border-radius:99px;border:2px solid var(--border);background:${bg};font-weight:800;${st === "focus" ? "box-shadow:0 0 0 4px var(--c-sky)" : ""};${st === "disabled" ? "opacity:.6" : ""}">${st === "loading" ? "⏳ " : ""}${label}</span>`;
      note_.textContent = note || "The happy path. Now step through the states designs often forget.";
    };
    const note_ = h("div", { class: "caption" });
    el.append(h("div", { class: "controls" }, seg(Object.keys(S).map((k) => [k, k[0].toUpperCase() + k.slice(1)]), st, (v) => { st = v; render(); })), stage, note_);
    render();
  };

  /* ---------- Components & variants ---------- */
  D.variants = (el) => {
    const props = { size: ["S", "M", "L"], variant: ["Primary", "Secondary", "Ghost"], state: ["Default", "Hover", "Disabled"], icon: ["No icon", "Icon"] };
    const on = { size: true, variant: true, state: false, icon: false };
    const grid = h("div", { style: "display:flex;flex-wrap:wrap;gap:8px;align-items:center;max-height:320px;overflow:auto;padding:4px" });
    const count = h("b", { class: "tabnum", style: "font:800 1.4rem var(--f-display)" });
    const render = () => {
      const keys = Object.keys(props).filter((k) => on[k]);
      let combos = [{}];
      keys.forEach((k) => { combos = combos.flatMap((c) => props[k].map((v) => Object.assign({}, c, { [k]: v }))); });
      count.textContent = `${combos.length} variant${combos.length === 1 ? "" : "s"}`;
      grid.innerHTML = "";
      combos.forEach((c) => {
        const pad = { S: "4px 10px", M: "8px 16px", L: "12px 22px" }[c.size || "M"], fs = { S: ".78rem", M: ".9rem", L: "1rem" }[c.size || "M"];
        const v = c.variant || "Primary", stt = c.state || "Default";
        const bg = v === "Primary" ? "var(--brand)" : v === "Secondary" ? "var(--card)" : "transparent";
        const b = h("span", { title: Object.entries(c).map(([k, x]) => `${k}=${x}`).join(", "), style: `padding:${pad};font-size:${fs};font-weight:800;border-radius:99px;border:2px solid ${v === "Ghost" ? "transparent" : "var(--border)"};background:${bg};${stt === "Hover" ? "filter:brightness(.92);box-shadow:0 3px 0 var(--shadow)" : ""};${stt === "Disabled" ? "opacity:.45" : ""}` }, (c.icon === "Icon" ? "＋ " : "") + "Button");
        grid.append(b);
      });
    };
    el.append(h("div", { class: "controls" }, ...Object.keys(props).map((k) => chk("vp" + k, `${k}: ${props[k].join(" / ")}`, (v) => { on[k] = v; render(); }, on[k])), count), grid,
      code('// the same properties, as a React component\n<Button size="M" variant="Primary" disabled={false} icon={<Plus />}>Button</Button>'));
    render();
  };

  /* ---------- Prototyping ---------- */
  D.proto = (el) => {
    let tr = "slide", dur = 260, i = 0;
    const screens = [["🪴", "Pick a plant", "Monstera"], ["📅", "Choose a reminder", "Every Sunday"], ["✅", "All set!", "We'll remind you on Sunday."]];
    const phone = h("div", { style: "width:220px;height:380px;border:3px solid var(--border);border-radius:30px;overflow:hidden;position:relative;background:var(--card);margin:0 auto" });
    const show = (dir) => {
      const [ic, t, sub] = screens[i];
      const scr = h("div", { style: "position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:10px;padding:20px;text-align:center" },
        h("span", { style: "font-size:3rem" }, ic), h("b", { style: "font:700 1.2rem var(--f-display)" }, t), h("span", { class: "muted" }, sub),
        i < 2 ? h("button", { class: "btn sm primary", type: "button", onclick: () => { i++; show(1); } }, "Next") : h("button", { class: "btn sm", type: "button", onclick: () => { i = 0; show(-1); } }, "Start over"));
      const old = phone.firstChild; phone.append(scr);
      const d = reduce() || tr === "instant" ? 1 : dur;
      if (old) {
        const out = tr === "slide" ? [{ transform: "none" }, { transform: `translateX(${-dir * 100}%)` }] : tr === "dissolve" ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: "none", opacity: 1 }, { transform: "scale(.85)", opacity: 0 }];
        const inn = tr === "slide" ? [{ transform: `translateX(${dir * 100}%)` }, { transform: "none" }] : tr === "dissolve" ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: "scale(1.15)", opacity: 0 }, { transform: "none", opacity: 1 }];
        old.animate(out, { duration: d, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }).finished.then(() => old.remove()).catch(() => old.remove());
        scr.animate(inn, { duration: d, easing: "cubic-bezier(.2,.8,.2,1)" });
      }
    };
    el.append(h("div", { class: "controls" }, seg([["instant", "Instant"], ["dissolve", "Dissolve"], ["slide", "Slide"], ["scale", "Scale (smart animate)"]], tr, (v) => (tr = v)), slider("duration (ms)", 100, 1200, dur, 20, (v) => (dur = v))), phone,
      h("div", { class: "caption" }, "Slide says \"moving forward\". Dissolve says \"same place, new content\". Try 1200ms to feel how slow motion gets in the way."));
    show(1);
  };

  /* ---------- Usability testing ---------- */
  D.usability = (el) => {
    let n = 5, Lr = 0.31;
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 420 200"); svg.style.cssText = "width:100%;max-width:520px;background:var(--card);border:2px solid var(--border);border-radius:12px";
    const big = h("b", { class: "tabnum", style: "font:800 1.6rem var(--f-display)" });
    const render = () => {
      const X = (u) => 40 + (u / 15) * 360, Y = (p) => 170 - p * 140;
      let d = ""; for (let u = 0; u <= 15; u++) d += (u ? "L" : "M") + X(u) + " " + Y(1 - Math.pow(1 - Lr, u));
      const pn = 1 - Math.pow(1 - Lr, n);
      svg.innerHTML = `<line x1="40" y1="170" x2="400" y2="170" stroke="var(--ink-3)"/><line x1="40" y1="30" x2="40" y2="170" stroke="var(--ink-3)"/>
        <text x="40" y="190" font-size="11" fill="var(--ink-2)">0</text><text x="392" y="190" font-size="11" fill="var(--ink-2)">15 users</text><text x="6" y="34" font-size="11" fill="var(--ink-2)">100%</text>
        <path d="${d}" fill="none" stroke="var(--c-indigo)" stroke-width="3"/><line x1="${X(n)}" y1="${Y(pn)}" x2="${X(n)}" y2="170" stroke="var(--brand-deep)" stroke-dasharray="4 4"/><circle cx="${X(n)}" cy="${Y(pn)}" r="6" fill="var(--brand)" stroke="var(--border)" stroke-width="2"/>`;
      big.textContent = `${n} users ≈ ${Math.round(pn * 100)}% of problems found`;
    };
    const rows = [["Couldn't find delivery cost before checkout", "4 / 5", "High"], ["Missed the \"Apply code\" link", "2 / 5", "Medium"], ["Hesitated at the reminder time picker", "2 / 5", "Medium"], ["Thought the leaf icon was decoration", "1 / 5", "Low"]];
    const sevCol = { High: "var(--bad)", Medium: "var(--warn)", Low: "var(--ink-3)" };
    el.append(h("div", { class: "controls" }, slider("users tested", 1, 15, n, 1, (v) => { n = v; render(); }), slider("problems each user finds", .1, .5, Lr, .01, (v) => { Lr = v; render(); }), big), svg,
      h("p", { class: "caption" }, "Formula from Nielsen & Landauer: found = 1 − (1 − L)ⁿ, where L is the share of problems one user reveals (about 31% in their studies)."),
      h("div", { class: "tagtable", style: "margin-top:12px" }, h("table", null, h("thead", null, h("tr", null, h("th", null, "Problem (example test of 5 users)"), h("th", null, "Users affected"), h("th", null, "Severity"))), h("tbody", null, ...rows.map(([p, u, s]) => h("tr", null, h("td", null, p), h("td", { class: "tabnum" }, u), h("td", null, h("b", { style: `color:${sevCol[s]}` }, s))))))));
    render();
  };

  /* ---------- Handoff & inspect ---------- */
  D.handoff = (el) => {
    const specs = {
      card: ["Card", [["Width", "320px (fills column on phone)"], ["Padding", "space-4 · 24px"], ["Radius", "radius-lg · 16px"], ["Border", "1px · color-border · #CFDCC6"], ["Gap", "space-3 · 16px"]]],
      title: ["Title", [["Font", "Display · 600 · 20/26"], ["Colour", "color-text · #23301F"], ["Max lines", "2, then ellipsis"]]],
      meta: ["Meta text", [["Font", "Body · 400 · 14/20"], ["Colour", "color-text-muted · #5B6A55"], ["Long text", "wraps; never truncate prices"]]],
      cta: ["Button", [["Component", "Button · variant=Primary · size=M"], ["Height", "44px minimum (touch target)"], ["States", "hover · focus · pressed · loading · disabled"], ["Width", "full width on phone, auto on desktop"]]]
    };
    let sel = "card";
    const panel = h("div", { style: card + ";display:grid;gap:6px;align-content:start" });
    const parts = {};
    const part = (k, style, ...kids) => { const e = h("button", { type: "button", "data-k": k, style: "cursor:pointer;font:inherit;color:inherit;text-align:left;outline-offset:3px;" + style }, ...kids); e.onclick = (ev) => { ev.stopPropagation(); sel = k; render(); }; parts[k] = e; return e; };
    const mock = part("card", "display:grid;gap:16px;padding:24px;border:1px solid #CFDCC6;border-radius:16px;background:#FFFFFF;color:#23301F;max-width:320px",
      part("title", "font:600 20px/26px var(--f-display);background:none;border:0;padding:0", "Monstera Deliciosa"),
      part("meta", "font:400 14px/20px var(--f-body);color:#5B6A55;background:none;border:0;padding:0", "Large pot · ships in 2 days · $34"),
      part("cta", "padding:12px 16px;border-radius:999px;background:#5F8C3E;color:#FFFFFF;font-weight:800;border:0;text-align:center", "Add to cart"));
    const render = () => {
      Object.entries(parts).forEach(([k, e]) => (e.style.boxShadow = k === sel ? "0 0 0 3px #3D8BFF" : "none"));
      const [name, rows] = specs[sel];
      panel.innerHTML = ""; panel.append(h("span", { class: "eyebrow" }, "Inspect"), h("b", { style: "font:700 1.1rem var(--f-display)" }, name));
      rows.forEach(([k, v]) => panel.append(h("div", { style: "display:grid;grid-template-columns:90px 1fr;gap:8px;font-size:.88rem;padding:6px 0;border-top:1px solid var(--shadow)" }, h("span", { class: "muted" }, k), h("code", { style: "white-space:normal" }, v))));
    };
    el.append(h("div", { class: "row2", style: "align-items:start" }, h("div", { style: "padding:20px;border:2px dashed var(--ink-3);border-radius:16px;background:#F1F5EE" }, mock), panel),
      h("div", { class: "caption" }, h("b", null, "Critique practice: "), "I like the clear price. I wish the button said what happens next. What if the delivery time was a badge, so it's easier to scan?"));
    render();
  };

  /* ---------- Contrast ---------- */
  D.uicontrast = (el) => {
    const toLin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const lumOf = (rgb) => 0.2126 * toLin(rgb[0]) + 0.7152 * toLin(rgb[1]) + 0.0722 * toLin(rgb[2]);
    const ratio = (a, b) => { const x = lumOf(a), y = lumOf(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const rgbHex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
    const oklch = (L, C, H) => {
      const hr = H * Math.PI / 180, a = C * Math.cos(hr), b = C * Math.sin(hr);
      const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3), s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
      const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
      return lin.map((v) => { v = Math.min(1, Math.max(0, v)); return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055); });
    };
    const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    const S = {
      help: { name: "Help text", rule: "Normal text needs 4.5:1", need: 4.5, L: 0.75, C: 0.02, H: 260, bg: "#FFFFFF", what: "help text colour" },
      button: { name: "Button text", rule: "Button text is normal text: 4.5:1", need: 4.5, L: 1, C: 0.02, H: 40, bg: "#FF8A5B", what: "text colour on the orange button" },
      border: { name: "Input border", rule: "Borders of controls need 3:1 (non-text contrast)", need: 3, L: 0.93, C: 0.01, H: 260, bg: "#FFFFFF", what: "border colour" },
      photo: { name: "Text on a photo", rule: "The caption is normal text: 4.5:1", need: 4.5, L: 0, C: 0, H: 0, bg: "#CFE8FF", what: "darkness of the overlay (scrim)", scrim: true },
      dark: { name: "Dark mode link", rule: "Links are normal text: 4.5:1", need: 4.5, L: 0.45, C: 0.17, H: 264, bg: "#0F172A", what: "link colour in dark mode" }
    };
    let key = "help", sun = false;
    const stage = h("div", { style: "border:2px solid var(--border);border-radius:16px;padding:16px;min-height:170px;display:grid;gap:8px;align-content:start;transition:filter .3s" });
    const big = h("b", { class: "tabnum", style: "font:800 2rem var(--f-display)" });
    const badge = h("span", { style: "align-self:start;padding:4px 12px;border-radius:99px;border:2px solid var(--border);font-weight:800" });
    const info = h("p", { class: "caption" });
    const slot = h("div");
    const paint = () => {
      const s = S[key];
      const bgRgb = hexRgb(s.bg);
      let fg, bg = bgRgb, fgHex, label;
      if (s.scrim) { bg = mix(bgRgb, [0, 0, 0], s.L); fg = [255, 255, 255]; fgHex = "#FFFFFF"; label = "overlay " + Math.round(s.L * 100) + "%"; }
      else { fg = oklch(s.L, s.C, s.H); fgHex = rgbHex(fg); label = fgHex; }
      const r = ratio(fg, bg), ok = r >= s.need;
      big.textContent = r.toFixed(2) + " : 1";
      badge.textContent = (ok ? "✓ Passes " : "✗ Fails ") + s.need + ":1";
      badge.style.background = ok ? "color-mix(in srgb, var(--good) 25%, var(--card))" : "color-mix(in srgb, var(--bad) 22%, var(--card))";
      info.textContent = s.rule + ". Current " + s.what + ": " + label + ".";
      stage.style.filter = sun ? "brightness(1.3) contrast(0.55) saturate(0.8)" : "none";
      const bgCss = s.scrim ? `linear-gradient(rgba(0,0,0,${s.L}),rgba(0,0,0,${s.L})), linear-gradient(160deg,#CFE8FF,#FFF6D8)` : s.bg;
      stage.style.background = bgCss;
      if (key === "help") stage.innerHTML = `<label style="font-weight:700;color:#22324A">Email</label><input style="padding:10px;border:2px solid #8A94A6;border-radius:10px;font:inherit" value="mai@studio.dev"><span style="font-size:.9rem;color:${fgHex}">We'll only use this to send your weekly review.</span>`;
      if (key === "button") stage.innerHTML = `<b style="color:#22324A">Ready to review?</b><span style="justify-self:start;padding:11px 22px;border-radius:99px;background:#FF8A5B;color:${fgHex};font-weight:800">Start today's session</span>`;
      if (key === "border") stage.innerHTML = `<label style="font-weight:700;color:#22324A">Phrase</label><span style="display:block;height:42px;border:2px solid ${fgHex};border-radius:10px"></span><label style="font-weight:700;color:#22324A">Meaning</label><span style="display:block;height:42px;border:2px solid ${fgHex};border-radius:10px"></span>`;
      if (key === "photo") stage.innerHTML = `<span style="font:800 1.6rem var(--f-display);color:#fff">Spring garden</span><span style="color:#fff">Grow 5 new words every day this week.</span>`;
      if (key === "dark") stage.innerHTML = `<b style="color:#F8FAFC">Your notes</b><span style="color:#E2E8F0">3 notes are ready to review.</span><span style="color:${fgHex};text-decoration:underline;font-weight:700">Open the review</span>`;
    };
    const build = () => {
      const s = S[key];
      slot.innerHTML = "";
      slot.append(slider(s.scrim ? "overlay darkness" : "lightness (OKLCH L)", 0, 1, s.L, 0.01, (v) => { s.L = v; paint(); }));
    };
    const fix = () => {
      const s = S[key], start = s.L;
      const test = (L) => { const bg = s.scrim ? mix(hexRgb(s.bg), [0, 0, 0], L) : hexRgb(s.bg); const fg = s.scrim ? [255, 255, 255] : oklch(L, s.C, s.H); return ratio(fg, bg) >= s.need; };
      let best = null;
      for (let d = 0; d <= 1; d += 0.01) { for (const L of [start - d, start + d]) { if (L >= 0 && L <= 1 && test(L)) { best = L; break; } } if (best !== null) break; }
      if (best !== null) { s.L = Math.round(best * 100) / 100; build(); paint(); }
    };
    el.append(h("div", { class: "controls" }, seg(Object.keys(S).map((k) => [k, S[k].name]), key, (v) => { key = v; build(); paint(); })),
      h("div", { class: "controls" }, slot, h("label", { class: "ctl", style: "flex-direction:row;align-items:center;gap:8px" }, h("input", { type: "checkbox", onchange: (e) => { sun = e.target.checked; paint(); } }), "Sunlight"), h("button", { class: "btn sm", type: "button", onclick: fix }, "Show the nearest passing value")),
      h("div", { class: "row2", style: "align-items:start" }, stage, h("div", { style: "display:grid;gap:8px" }, big, badge, info)));
    build(); paint();
  };
})();
