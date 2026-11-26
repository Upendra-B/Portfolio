/* Low back training page — rendering, timers, counters and progress.
   Exercise content lives in exercises.js; this file shouldn't need edits. */
(() => {
  "use strict";
  const D = window.LBA;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- saved progress (this device only) ---------------- */
  const KEY = "low-back-training-v1";
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { store = {}; }
  store.done ??= {};      // { dayId: { date, ids: [] } }   — resets each day
  store.history ??= {};   // { dayId: ["2026-11-26", ...] }  — days fully completed
  store.level ??= {};     // { exerciseId: levelIndex }
  store.hold ??= {};      // { exerciseId: seconds }         — Level 1 hold time
  store.tab ??= D.days[0].id;
  store.showVideo ??= true;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* private mode */ } };

  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const dayById = (id) => D.days.find((d) => d.id === id) || D.days[0];
  const exById = (day, id) => day.exercises.find((e) => e.id === id);
  const doneIds = (dayId) => { const r = store.done[dayId]; return r && r.date === today() ? r.ids : []; };
  function setDone(dayId, exId, on) {
    const ids = doneIds(dayId).filter((x) => x !== exId);
    if (on) ids.push(exId);
    store.done[dayId] = { date: today(), ids };
    if (on && ids.length === dayById(dayId).exercises.length) {
      const h = (store.history[dayId] ||= []);
      if (h[h.length - 1] !== today()) h.push(today());
    }
    save();
  }

  /* ---------------- prescriptions ---------------- */
  function rx(ex) {
    if (!ex.levels) return ex;
    const L = ex.levels[store.level[ex.id] ?? 0];
    return L.adjustable ? { ...L, seconds: store.hold[ex.id] ?? L.seconds } : L;
  }
  const clock = (s) => { s = Math.max(0, Math.ceil(s)); const m = Math.floor(s / 60); return m ? `${m}:${String(s % 60).padStart(2, "0")}` : String(s); };
  const dur = (s) => (s >= 60 ? (s % 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} min` : `${s / 60} min`) : `${s} s`);
  function summary(ex) {
    const r = rx(ex);
    let what;
    if (r.mode === "distance") what = `${r.distance} m`;
    else if (r.parts && r.parts[0].seconds) what = `${r.parts.length} × ${dur(r.parts[0].seconds)} back to back`;
    else if (r.parts) what = r.parts.map((p) => `${p.reps} ${p.label.toLowerCase()}`).join(" + ");
    else if (r.mode === "time") what = dur(r.seconds);
    else what = `${r.reps} reps`;
    let s = `${r.sets} × ${what}`;
    if (r.holdPerRep) s += ` · ${r.holdPerRep} s hold`;
    if (r.perSide) s += " · each side";
    if (ex.levels) s = `L${(store.level[ex.id] ?? 0) + 1} · ${s}`;
    return s;
  }
  const prettyDate = (iso) => new Date(iso + "T00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });

  /* ---------------- video ---------------- */
  function video(ex, autoplay) {
    const v = document.createElement("video");
    v.playsInline = true; v.setAttribute("playsinline", "");
    v.preload = "metadata"; v.loop = true; v.controls = true;
    if (autoplay) { v.muted = true; v.setAttribute("muted", ""); v.autoplay = true; }
    v.src = D.videoBase + encodeURIComponent(ex.video);
    v.addEventListener("error", () => {
      const d = document.createElement("div");
      d.className = "vid-missing";
      d.textContent = `Video not found: “${ex.video}”. Check the exact file name in R2 (capitals and spaces matter) and update it in exercises.js.`;
      v.replaceWith(d);
    });
    return v;
  }
  function clearVideo(slot) {
    slot.querySelectorAll("video").forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); });
    slot.replaceChildren();
  }

  /* ---------------- sound, vibration, screen-on ---------------- */
  let ac;
  function audio() {
    try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch { ac = null; }
    return ac;
  }
  function beep(freq = 880, len = 0.12, vol = 0.3) {
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + len);
    o.connect(g).connect(a.destination);
    o.start(); o.stop(a.currentTime + len + 0.02);
  }
  function alarm() {
    beep(660, 0.18); setTimeout(() => beep(990, 0.4), 210);
    try { navigator.vibrate?.([220, 100, 220]); } catch { /* unsupported */ }
  }
  let wake = null;
  async function keepAwake() { try { wake = await navigator.wakeLock?.request("screen"); } catch { wake = null; } }
  function letSleep() { try { wake?.release(); } catch { /* ignore */ } wake = null; }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && $("#player").open) keepAwake(); });

  /* ---------------- day view ---------------- */
  function renderTabs() {
    $("#tabs").innerHTML = D.days.map((d) =>
      `<button class="tab" role="tab" type="button" data-day="${esc(d.id)}" aria-selected="${d.id === store.tab}">${esc(d.name)}</button>`).join("");
  }
  function renderDay() {
    const day = dayById(store.tab);
    const done = doneIds(day.id);
    const hist = store.history[day.id] || [];
    $("#dayTitle").textContent = day.name;
    const bits = [`${day.exercises.length} exercises`, `${done.length}/${day.exercises.length} done today`];
    if (hist.length) bits.push(`last finished ${prettyDate(hist[hist.length - 1])}`, `${hist.length} session${hist.length > 1 ? "s" : ""}`);
    $("#dayMeta").textContent = bits.join(" · ");
    $("#startGuided").textContent = done.length === 0 ? "Start guided" : done.length === day.exercises.length ? "Start guided again" : "Continue guided";
    $("#list").innerHTML = day.exercises.map((ex, i) => {
      const isDone = done.includes(ex.id);
      return `<li><button class="card${isDone ? " done" : ""}" type="button" data-ex="${esc(ex.id)}">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <span><h3>${esc(ex.name)}</h3><span class="rx">${esc(summary(ex))}</span></span>
        <span class="check" aria-label="${isDone ? "done" : "not done"}">✓</span>
      </button></li>`;
    }).join("");
  }
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-day]"); if (!b) return;
    store.tab = b.dataset.day; save(); renderTabs(); renderDay();
    window.scrollTo({ top: 0 });
  });
  $("#list").addEventListener("click", (e) => { const b = e.target.closest("[data-ex]"); if (b) openDetail(b.dataset.ex); });
  $("#resetDay").addEventListener("click", () => { store.done[store.tab] = { date: today(), ids: [] }; save(); renderDay(); });
  $("#startGuided").addEventListener("click", () => {
    const day = dayById(store.tab);
    const done = doneIds(day.id);
    let queue = day.exercises.filter((x) => !done.includes(x.id));
    if (!queue.length) { store.done[day.id] = { date: today(), ids: [] }; save(); renderDay(); queue = day.exercises.slice(); }
    startPlayer(day.id, queue, true);
  });

  /* ---------------- exercise details ---------------- */
  const detail = $("#detail");
  let detailEx = null;
  function openDetail(exId) {
    const day = dayById(store.tab);
    detailEx = exById(day, exId);
    $("#dName").textContent = detailEx.name;
    clearVideo($("#dVideo"));
    $("#dVideo").append(video(detailEx, false));
    renderDetailBody();
    detail.showModal();
    detail.scrollTop = 0;
  }
  function renderDetailBody() {
    const ex = detailEx, r = rx(ex);
    let rxHtml = "";
    if (ex.levels) {
      const cur = store.level[ex.id] ?? 0;
      rxHtml += `<div class="levels">${ex.levels.map((L, i) =>
        `<button class="lvl" type="button" data-level="${i}" aria-pressed="${i === cur}">L${i + 1}</button>`).join("")}</div>
        <div class="big">${esc(ex.levels[cur].name)}</div>`;
    }
    rxHtml += `<div class="${ex.levels ? "sub" : "big"}">${esc(summary(ex))}</div>`;
    if (r.parts) rxHtml += `<div class="sub">${r.parts.map((p, i) => `${i + 1}. ${esc(p.label)}${p.seconds ? ` — ${dur(p.seconds)}` : ` — ${p.reps}`}`).join("<br>")}</div>`;
    if (r.note) rxHtml += `<p class="lvl-note">${esc(r.note)}</p>`;
    if (r.adjustable) rxHtml += `<div class="stepper"><button class="icon" type="button" data-hold="-15" aria-label="Shorter hold">−</button>
        <output>${clock(r.seconds)}</output><button class="icon" type="button" data-hold="15" aria-label="Longer hold">+</button>
        <span class="sub">your hold · goal ${dur(r.goalSeconds)}</span></div>`;
    rxHtml += `<div class="sub">Rest ${D.restSeconds} s between sets${r.perSide ? ` · ${D.switchSeconds} s to switch sides` : ""}</div>`;

    let html = `<div class="rxbox">${rxHtml}</div>`;
    if (ex.targets?.length) html += `<div class="section"><h3>Target areas</h3><div class="chips">${ex.targets.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>`;
    if (ex.instructions?.length) html += `<div class="section"><h3>How to do it</h3>${ex.instructions.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`;
    if (ex.purpose) html += `<div class="section"><h3>Purpose</h3><p>${esc(ex.purpose)}</p></div>`;
    if (ex.prerequisites || ex.goal) {
      html += `<div class="section"><dl class="facts">`;
      if (ex.prerequisites) html += `<dt>Prereq</dt><dd>${esc(ex.prerequisites)}</dd>`;
      if (ex.goal) html += `<dt>Goal</dt><dd>${esc(ex.goal)}</dd>`;
      html += `</dl></div>`;
    }
    $("#dBody").innerHTML = html;
    $("#dToggle").textContent = doneIds(store.tab).includes(ex.id) ? "Mark not done" : "Mark done";
  }
  $("#dBody").addEventListener("click", (e) => {
    const lv = e.target.closest("[data-level]");
    if (lv) { store.level[detailEx.id] = Number(lv.dataset.level); save(); renderDetailBody(); renderDay(); return; }
    const h = e.target.closest("[data-hold]");
    if (h) {
      const L = detailEx.levels[store.level[detailEx.id] ?? 0];
      const cur = store.hold[detailEx.id] ?? L.seconds;
      store.hold[detailEx.id] = Math.min(600, Math.max(10, cur + Number(h.dataset.hold)));
      save(); renderDetailBody(); renderDay();
    }
  });
  $("#dToggle").addEventListener("click", () => {
    setDone(store.tab, detailEx.id, !doneIds(store.tab).includes(detailEx.id));
    renderDetailBody(); renderDay();
  });
  $("#dStart").addEventListener("click", () => { const ex = detailEx; detail.close(); startPlayer(store.tab, [ex], false); });
  detail.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) detail.close(); });
  detail.addEventListener("close", () => clearVideo($("#dVideo")));

  /* ---------------- workout player ---------------- */
  const player = $("#player");
  const P = { dayId: null, queue: [], qi: 0, steps: [], si: 0, guided: false, t: null, count: 0, holding: false };

  function buildSteps(ex) {
    const r = rx(ex), steps = [];
    const sides = r.perSide ? ["Left side", "Right side"] : [null];
    const parts = r.parts || [{ label: null, reps: r.reps, seconds: r.seconds }];
    for (let s = 1; s <= r.sets; s++) {
      sides.forEach((side, sideI) => {
        parts.forEach((p, pi) => steps.push({
          kind: r.mode, set: s, sets: r.sets, side, label: p.label, part: pi, parts: parts.length,
          reps: p.reps, seconds: p.seconds, distance: r.distance, hold: r.holdPerRep
        }));
        if (side && sideI === 0) steps.push({ kind: "switch", seconds: D.switchSeconds, next: `Set ${s} of ${r.sets} · ${sides[1]}` });
      });
      if (s < r.sets) steps.push({ kind: "rest", seconds: D.restSeconds, next: `Set ${s + 1} of ${r.sets}${r.perSide ? ` · ${sides[0]}` : ""}` });
    }
    return steps;
  }

  function startPlayer(dayId, queue, guided) {
    audio(); // unlock sound on this tap
    Object.assign(P, { dayId, queue, guided, qi: 0 });
    if (!player.open) player.showModal();
    keepAwake();
    loadExercise(0);
  }
  function loadExercise(i) {
    P.qi = i;
    const ex = P.queue[i];
    P.steps = buildSteps(ex); P.si = 0;
    $("#pName").textContent = ex.name;
    $("#pCount").textContent = P.guided ? `Exercise ${i + 1} of ${P.queue.length}` : summary(ex);
    setVideo(ex);
    showStep();
  }
  function setVideo(ex) {
    const slot = $("#pVideo");
    clearVideo(slot);
    slot.hidden = !store.showVideo;
    $("#pVidToggle").textContent = store.showVideo ? "▾" : "▶︎";
    if (store.showVideo) slot.append(video(ex, true));
    slot.dataset.ex = ex.id;
  }
  $("#pVidToggle").addEventListener("click", () => {
    store.showVideo = !store.showVideo; save();
    const id = $("#pVideo").dataset.ex;
    const ex = P.queue.find((x) => x.id === id) || P.queue[P.qi];
    setVideo(ex);
  });

  /* countdown that survives the screen dimming: based on end time, not ticks */
  function stopTimer() { if (P.t) clearInterval(P.t.iv); P.t = null; }
  function countdown(seconds, onTick, onEnd, autostart = true) {
    stopTimer();
    const t = { total: seconds, left: seconds, end: 0, running: false, last: null, onTick, onEnd };
    t.iv = setInterval(() => {
      if (!t.running) return;
      t.left = (t.end - Date.now()) / 1000;
      const whole = Math.ceil(t.left);
      if (whole !== t.last && whole <= 3 && whole > 0) beep(880, 0.08, 0.2);
      t.last = whole;
      if (t.left <= 0) { t.left = 0; t.running = false; clearInterval(t.iv); onTick(t); alarm(); onEnd(); return; }
      onTick(t);
    }, 100);
    P.t = t;
    if (autostart) resume();
    onTick(t);
    return t;
  }
  function resume() { const t = P.t; if (!t || t.running) return; t.end = Date.now() + t.left * 1000; t.running = true; }
  function pause() { const t = P.t; if (!t || !t.running) return; t.left = (t.end - Date.now()) / 1000; t.running = false; }

  const ringHtml = (inner) => `<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true">
      <circle class="bg" cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45" pathLength="100" stroke-dasharray="100" stroke-dashoffset="0"/></svg>
      <div class="val">${inner}</div></div>`;
  function paintRing(t) {
    const fg = $("#stage .fg"), val = $("#stage .val span");
    if (fg) fg.setAttribute("stroke-dashoffset", String(100 - (t.left / t.total) * 100));
    if (val) val.textContent = clock(t.left);
  }
  const phaseText = (st) => {
    const bits = [`Set ${st.set} of ${st.sets}`];
    if (st.side) bits.push(st.side);
    return bits.join(" · ");
  };
  const controls = (html) => { $("#pControls").innerHTML = html; };

  function showStep() {
    stopTimer();
    P.holding = false;
    const st = P.steps[P.si];
    const stage = $("#stage");
    stage.className = "stage";
    if (!st) return finishExercise();
    const partLabel = st.label ? `<div class="label">${st.parts > 1 ? `${st.part + 1}/${st.parts} · ` : ""}${esc(st.label)}</div>` : "";

    if (st.kind === "rest" || st.kind === "switch") {
      stage.classList.add("is-rest");
      stage.innerHTML = `<div class="phase">${st.kind === "rest" ? "Rest" : "Switch sides"}</div>
        ${ringHtml(`<div><span>${clock(st.seconds)}</span></div>`)}
        <div class="upnext">Up next: <b>${esc(st.next)}</b></div>`;
      controls(`<button class="btn" type="button" data-act="add">+15 s</button><button class="btn btn-rest" type="button" data-act="next">Skip</button>`);
      countdown(st.seconds, paintRing, next);
      return;
    }

    if (st.kind === "time") {
      const auto = P.si > 0;
      stage.innerHTML = `<div class="phase">${phaseText(st)}</div>${partLabel}
        ${ringHtml(`<div><span>${clock(st.seconds)}</span><small>hold</small></div>`)}`;
      controls(`<button class="btn" type="button" data-act="back">Back</button>
        <button class="btn btn-primary" type="button" data-act="toggle">${auto ? "Pause" : "Start"}</button>
        <button class="btn" type="button" data-act="next">Skip</button>`);
      countdown(st.seconds, paintRing, next, auto);
      return;
    }

    if (st.kind === "distance") {
      stage.innerHTML = `<div class="phase">${phaseText(st)}</div><div class="dist">${st.distance} m</div>
        <div class="hint">Backwards sled or backwards walk. Tap Done when you’ve covered it.</div>`;
      controls(`<button class="btn" type="button" data-act="back">Back</button><button class="btn btn-primary" type="button" data-act="next">Done</button>`);
      return;
    }

    // reps
    P.count = 0;
    stage.innerHTML = `<div class="phase">${phaseText(st)}</div>${partLabel}
      <button class="tap" type="button" data-act="rep" aria-label="Count a rep">
        <div class="count">0</div><div class="of">of ${st.reps}${st.hold ? ` · tap to start ${st.hold} s hold` : " · tap each rep"}</div>
      </button>`;
    controls(`<button class="btn" type="button" data-act="back">Back</button>
      <button class="btn" type="button" data-act="minus">−1</button>
      <button class="btn btn-primary" type="button" data-act="next">Set done</button>`);
  }

  function paintCount(st) {
    const c = $("#stage .count"), tap = $("#stage .tap");
    if (c) c.textContent = P.count;
    if (tap) tap.classList.toggle("full", P.count >= st.reps);
  }
  function addRep() {
    const st = P.steps[P.si];
    if (P.count >= st.reps) return;
    P.count++; paintCount(st);
    if (P.count >= st.reps) { alarm(); setTimeout(() => { if (P.steps[P.si] === st) next(); }, 900); }
    else beep(1200, 0.05, 0.15);
  }
  function startHold() {
    const st = P.steps[P.si];
    if (P.holding || P.count >= st.reps) return;
    P.holding = true;
    const tap = $("#stage .tap"), of = $("#stage .of");
    const t = { left: st.hold, end: Date.now() + st.hold * 1000 };
    const iv = setInterval(() => {
      if (P.steps[P.si] !== st) return clearInterval(iv);
      t.left = (t.end - Date.now()) / 1000;
      if (of) of.textContent = `holding… ${Math.max(0, Math.ceil(t.left))} s`;
      if (t.left <= 0) {
        clearInterval(iv); P.holding = false;
        if (of) of.textContent = `of ${st.reps} · tap to start ${st.hold} s hold`;
        addRep();
      }
    }, 100);
    if (tap) tap.classList.add("full");
    beep(700, 0.08);
  }

  function next() { P.si++; showStep(); }
  function back() {
    let i = P.si - 1;
    while (i > 0 && (P.steps[i].kind === "rest" || P.steps[i].kind === "switch")) i--;
    P.si = Math.max(0, i); showStep();
  }

  function finishExercise() {
    const ex = P.queue[P.qi];
    setDone(P.dayId, ex.id, true);
    renderDay();
    const stage = $("#stage");
    const more = P.guided && P.qi < P.queue.length - 1;
    if (more) {
      const nextEx = P.queue[P.qi + 1];
      stage.className = "stage is-rest";
      stage.innerHTML = `<div class="phase">${esc(ex.name)} done · Rest</div>
        ${ringHtml(`<div><span>${clock(D.restSeconds)}</span></div>`)}
        <div class="upnext">Up next: <b>${esc(nextEx.name)}</b><br>${esc(summary(nextEx))}</div>`;
      $("#pName").textContent = nextEx.name;
      $("#pCount").textContent = `Next · exercise ${P.qi + 2} of ${P.queue.length}`;
      setVideo(nextEx);
      controls(`<button class="btn" type="button" data-act="add">+15 s</button><button class="btn btn-primary" type="button" data-act="nextEx">Start ${esc(nextEx.name)}</button>`);
      countdown(D.restSeconds, paintRing, () => {}); // rest ends with a beep; you tap Start when set up
      return;
    }
    stopTimer();
    stage.className = "stage";
    const day = dayById(P.dayId);
    const all = doneIds(day.id).length === day.exercises.length;
    stage.innerHTML = `<div class="donebig">✓</div><div class="label">${P.guided || all ? `${esc(day.name)} complete` : `${esc(ex.name)} done`}</div>
      <div class="hint">${all ? "Nice work. Notice how your back feels tomorrow — that’s what guides the next step up." : "Saved for today."}</div>`;
    controls(`<button class="btn btn-primary wide" type="button" data-act="close">Close</button>`);
    alarm();
  }

  $("#pControls").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    audio();
    const act = b.dataset.act;
    if (act === "next") next();
    else if (act === "back") back();
    else if (act === "minus") { if (P.count > 0) { P.count--; paintCount(P.steps[P.si]); } }
    else if (act === "add" && P.t) { if (P.t.running) P.t.end += 15000; else P.t.left += 15; P.t.total += 15; paintRing({ ...P.t, left: P.t.running ? (P.t.end - Date.now()) / 1000 : P.t.left }); }
    else if (act === "toggle" && P.t) { if (P.t.running) { pause(); b.textContent = "Resume"; } else { resume(); b.textContent = "Pause"; } }
    else if (act === "nextEx") loadExercise(P.qi + 1);
    else if (act === "close") player.close();
  });
  $("#stage").addEventListener("click", (e) => {
    if (!e.target.closest('[data-act="rep"]')) return;
    audio();
    const st = P.steps[P.si];
    if (st?.hold) startHold(); else addRep();
  });
  $("#pClose").addEventListener("click", () => player.close());
  player.addEventListener("close", () => { stopTimer(); clearVideo($("#pVideo")); letSleep(); renderDay(); });

  /* ---------------- go ---------------- */
  renderTabs();
  renderDay();
})();
