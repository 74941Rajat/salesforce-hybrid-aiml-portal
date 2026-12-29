/* Hybrid AI/ML Studio — Top-Nav Bento & Master-Detail Workspace (Salesforce Dev -> ₹42-70 LPA) */

const STORAGE_KEY = "salesforce_hybrid_aiml_v1";

const state = {
  db: null,
  activeView: "hub",
  snapWeek: null,
  hubQueueMode: "focus",
  headlineIdx: 0,
  roadmap: { phase: "", week: "1", cat: "ALL", status: "ALL", q: "" },
  dsaTab: "dsa",
  dsaFilter: { pattern: "ALL", diff: "ALL", status: "ALL", q: "" },
  sysFilter: "ALL",
  timerInterval: null,
};

const VIEW_SUBS = {
  hub: "72-Week Deep Learning, ML + GenAI Mastery Workspace · Rule of Proof",
  roadmap: "Phases 1-6 Master-Detail Planner · Switch any week from the Phase Rail",
  brand: "Creator Studio: LinkedIn Headlines, Experience Bullets, About, Post 1 & Cold Outreach",
  gates: "Selective 4-Cert Strategy + 6 Mandatory Exit Proof Tests",
  projects: "4 Flagship Hybrid Showcase Builds — Quantitative Eval Benchmarks",
  dsa: "150-200 LeetCode (+7d Spaced Repetition) + 18 LLM & Hybrid ML System Designs",
  pipeline: "₹42-70 LPA Employer Tiers, Negotiation Rules, Interview Pipeline & Export",
};

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function isoToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDays(iso, offset) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + offset)).toISOString().slice(0, 10);
}

function toast(msg) {
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.db));
}

async function boot() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.tasks) && parsed.tasks.length > 0) {
        state.db = parsed;
      }
    } catch (_) {}
  }
  if (!state.db) {
    const res = await fetch("./seed_hybrid.json");
    if (!res.ok) throw new Error("Failed to load seed_hybrid.json");
    state.db = await res.json();
    state.db.active_timer = null;
    persist();
  }
  const cw = getCurrentWeek();
  state.snapWeek = cw;
  state.roadmap.week = String(cw);
  applyTheme(state.db.settings.theme || "light", false);
  refreshAll();
}

function applyTheme(t, save = false) {
  document.documentElement.setAttribute("data-theme", t);
  const b = document.getElementById("btnTheme");
  if (b) b.textContent = t === "dark" ? "☀️ Light" : "🌙 Dark";
  if (save) { state.db.settings.theme = t; persist(); }
}

function getCurrentWeek() {
  const firstOpen = state.db.tasks.find((t) => !t.done);
  return firstOpen ? firstOpen.week : 1;
}

function computeStats() {
  const { tasks, settings, leetcode, projects, certifications, sysdesign } = state.db;
  const startStr = settings.start_date || "2026-12-28";
  const todayStr = isoToday();
  let done = 0, pHrs = 0, aHrs = 0;

  const byDay = new Map();
  for (const t of tasks) {
    if (t.done) done += 1;
    pHrs += Number(t.planned_hrs || 0);
    aHrs += Number(t.actual_hrs || 0);
    const d = byDay.get(t.abs_day) || { off: t.day_offset, dn: 0 };
    if (t.done) d.dn += 1;
    byDay.set(t.abs_day, d);
  }
  let streakEnd = 0, bestStreak = 0, activeCarry = 0, activeDays = 0;
  for (const d of Array.from(byDay.values()).sort((a, b) => a.off - b.off)) {
    const dt = addDays(startStr, d.off);
    if (d.dn > 0) {
      activeDays += 1; streakEnd += 1;
      if (streakEnd > bestStreak) bestStreak = streakEnd;
      activeCarry = streakEnd;
    } else {
      streakEnd = 0;
      if (dt < todayStr) activeCarry = 0;
    }
  }
  const pace = activeDays > 0 ? Math.round((aHrs / (activeDays / 7)) * 100) / 100 : 0;
  const lcSolved = leetcode.filter((r) => r.solved_alone === "Yes" || r.solved_alone === "No (used hint)").length;
  const overdue = leetcode.filter((r) => (r.solved_alone === "Yes" || r.solved_alone === "No (used hint)") && r.revisited !== "Yes" && r.revisit_date && r.revisit_date <= todayStr).length;
  const prjDone = projects.filter((p) => p.status === "Shipped" || p.status === "Deployed").length;
  const certsDone = certifications.filter((c) => c.status === "Certified").length;
  const sdDone = sysdesign.filter((s) => s.practiced === "Yes").length;

  return {
    total: tasks.length, done,
    pct: tasks.length ? Math.round((done / tasks.length) * 1000) / 10 : 0,
    pHrs: Math.round(pHrs * 100) / 100,
    aHrs: Math.round(aHrs * 100) / 100,
    streak: activeCarry, bestStreak, activeDays, pace,
    lcSolved, overdue, prjDone, certsDone, sdDone,
    currentWeek: getCurrentWeek(),
    startStr, todayStr,
  };
}

function refreshAll() {
  const st = computeStats();
  document.getElementById("sidePct").textContent = `${st.pct}%`;
  document.getElementById("sideBar").style.width = `${Math.min(100, st.pct)}%`;
  document.getElementById("sideTasks").textContent = `${st.done} / ${st.total.toLocaleString()}`;
  document.getElementById("pillStreak").textContent = `🔥 ${st.streak}d Streak`;
  document.getElementById("pillPace").textContent = `⏱ ${st.pace} hrs/wk`;
  document.getElementById("pillWeek").textContent = `Week ${String(st.currentWeek).padStart(2, "0")}`;

  const ov = document.getElementById("badgeOverdue");
  if (st.overdue > 0) { ov.textContent = st.overdue; ov.classList.remove("hidden"); }
  else ov.classList.add("hidden");

  renderTimerBanner();
  renderActiveView();
}

function renderTimerBanner() {
  const banner = document.getElementById("timerBanner");
  if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
  const at = state.db.active_timer;
  if (!at) { banner.classList.add("hidden"); return; }
  const task = state.db.tasks.find((t) => t.id === at.task_id);
  if (!task) { banner.classList.add("hidden"); return; }
  banner.classList.remove("hidden");
  document.getElementById("timerTaskTitle").textContent = `Week ${String(task.week).padStart(2, "0")} · ${task.topic}`;
  const startMs = new Date(at.started_at).getTime();
  const tick = () => {
    const sec = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    document.getElementById("timerClock").textContent = `${h}:${m}:${s}`;
  };
  tick();
  state.timerInterval = setInterval(tick, 1000);
}

function switchView(v) {
  state.activeView = v;
  document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.view === v));
  document.querySelectorAll(".view").forEach((sec) => sec.classList.toggle("active", sec.id === `view-${v}`));
  document.getElementById("pageSub").textContent = VIEW_SUBS[v] || "";
  renderActiveView();
}

function renderActiveView() {
  if (!state.db) return;
  const v = state.activeView;
  if (v === "hub") renderHub();
  else if (v === "roadmap") renderRoadmap();
  else if (v === "brand") renderBrand();
  else if (v === "gates") renderGates();
  else if (v === "projects") renderProjects();
  else if (v === "dsa") renderDSA();
  else if (v === "pipeline") renderPipeline();
}

function taskRowHTML(t, startStr, todayStr) {
  const dt = addDays(startStr, t.day_offset);
  const isToday = dt === todayStr;
  const isRunning = state.db.active_timer && state.db.active_timer.task_id === t.id;
  const cls = ["task-row"];
  if (t.done) cls.push("is-done");
  else if (isRunning) cls.push("is-running");
  else if (isToday) cls.push("is-today");

  const actTxt = t.actual_hrs != null ? `${Number(t.actual_hrs).toFixed(2)}h` : "—";
  const timeTxt = t.start_time ? `(${t.start_time}${t.end_time ? "–" + t.end_time : " live"})` : "";

  return `
    <div class="${cls.join(" ")}">
      <div class="task-check-wrap">
        <button class="check-circle" title="${t.done ? "Mark pending" : "Mark done"}" onclick="toggleTask(${t.id})">${t.done ? "✓" : ""}</button>
        <div class="task-main">
          <div class="task-badges">
            <span class="badge badge-indigo">${esc(t.category)}</span>
            <span class="badge mono">${esc(t.day_name)} · ${dt}</span>
            ${isToday && !t.done ? '<span class="badge badge-accent">TODAY</span>' : ""}
            ${isRunning ? '<span class="badge badge-amber">⏱ RUNNING</span>' : ""}
          </div>
          <div class="task-topic">${esc(t.topic)}</div>
          <div class="task-desc">${esc(t.description)}</div>
          <div class="task-meta">
            <span>✅ ${esc(t.done_when)}</span>
            <span class="mono">⏱ Plan ${Number(t.planned_hrs).toFixed(2)}h · Act ${actTxt} ${esc(timeTxt)}</span>
            ${t.notes ? `<span>📝 <em>${esc(t.notes)}</em></span>` : ""}
          </div>
        </div>
      </div>
      <div class="task-btns">
        ${!t.done && !isRunning ? `<button class="btn btn-primary btn-sm" onclick="startTaskTimer(${t.id})">▶ Start</button>` : ""}
        <button class="btn ${t.done ? "btn-outline" : "btn-success"} btn-sm" onclick="toggleTask(${t.id})">${t.done ? "↩ Undo" : "✓ Done"}</button>
        <button class="btn btn-outline btn-sm" onclick="openTaskModal(${t.id})">✎ Log</button>
      </div>
    </div>
  `;
}

function renderDonutSVG(pct, label) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const dashOffset = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return `
    <svg width="108" height="108" viewBox="0 0 108 108" style="flex-shrink:0;">
      <circle cx="54" cy="54" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="10" />
      <circle cx="54" cy="54" r="${r}" fill="none" stroke="var(--primary)" stroke-width="10"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"
        transform="rotate(-90 54 54)" />
      <text x="54" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800" fill="var(--text)">${pct}%</text>
      <text x="54" y="69" text-anchor="middle" font-size="10" font-weight="600" fill="var(--muted)">${esc(label)}</text>
    </svg>
  `;
}

function renderWeekBarSVG(wkNum) {
  const days = [];
  for (let d = 1; d <= 7; d++) {
    const dt = state.db.tasks.filter((t) => t.week === wkNum && t.day_in_week === d);
    days.push({
      label: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][d - 1],
      p: dt.reduce((a, b) => a + b.planned_hrs, 0),
      a: dt.reduce((a, b) => a + (b.actual_hrs || 0), 0),
    });
  }
  const maxV = Math.max(4, ...days.map((x) => Math.max(x.p, x.a)));
  const w = 500, h = 196, pL = 34, pB = 28, pT = 12, pR = 10;
  const cW = w - pL - pR, cH = h - pB - pT, slot = cW / 7, bw = 16;
  let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;">`;
  for (let i = 0; i <= 4; i++) {
    const val = (maxV / 4) * i;
    const y = pT + cH - (val / maxV) * cH;
    svg += `<line x1="${pL}" y1="${y}" x2="${w - pR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3" />`;
    svg += `<text x="${pL - 5}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${val.toFixed(1)}</text>`;
  }
  days.forEach((d, i) => {
    const cx = pL + i * slot + slot / 2;
    const hp = (d.p / maxV) * cH, ha = (d.a / maxV) * cH;
    svg += `<rect x="${cx - bw - 2}" y="${pT + cH - hp}" width="${bw}" height="${hp}" rx="4" fill="#4338ca"><title>Planned: ${d.p.toFixed(2)}h</title></rect>`;
    svg += `<rect x="${cx + 2}" y="${pT + cH - ha}" width="${bw}" height="${ha}" rx="4" fill="#059669"><title>Actual: ${d.a.toFixed(2)}h</title></rect>`;
    svg += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11" fill="var(--muted)">${d.label}</text>`;
  });
  svg += `</svg>`;
  return svg;
}

// --- VIEW 1: TODAY & HUB (EDITORIAL BENTO + 6-PHASE STEPPER) ---
function renderHub() {
  const st = computeStats();
  const { settings, phases, tasks, weeks, pipeline, marketing_weekly } = state.db;
  const sw = state.snapWeek || st.currentWeek;
  const wm = weeks.find((w) => w.week === sw);

  const todayQueue = tasks.filter((t) => addDays(st.startStr, t.day_offset) === st.todayStr);
  const weekOpenQueue = tasks.filter((t) => t.week === st.currentWeek && !t.done).slice(0, 6);
  const queue = state.hubQueueMode === "week"
    ? tasks.filter((t) => t.week === st.currentWeek)
    : (() => {
        const res = [];
        const seen = new Set();
        todayQueue.forEach((t) => { seen.add(t.id); res.push(t); });
        weekOpenQueue.forEach((t) => { if (!seen.has(t.id) && res.length < 6) { seen.add(t.id); res.push(t); } });
        return res;
      })();

  const bestOffer = pipeline.reduce((mx, p) => Math.max(mx, Number(p.offer_lpa || 0)), 0);

  document.getElementById("view-hub").innerHTML = `
    <div class="bento-hero">
      <div class="card hero-ink-card">
        <div>
          <span class="hero-kicker">Positioning Anchor · Hybrid Profile</span>
          <h2 class="hero-quote">"ML + GenAI Engineer | PyTorch, RAG, LLM Evals | Salesforce Developer (3 yrs)"</h2>
          <p class="hero-sub">Rule of Proof: <strong>Learn -> Build -> Explain publicly.</strong> Never move to the next phase until its Exit Proof Test passes.</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-hero btn-sm" onclick="state.roadmap.week='${st.currentWeek}';switchView('roadmap')">Open Week ${String(st.currentWeek).padStart(2,"0")} Plan →</button>
          <button class="btn btn-hero-ghost btn-sm" onclick="switchView('brand')">Copy LinkedIn Kit</button>
        </div>
      </div>

      <div class="card">
        <div class="card-head" style="margin-bottom:10px;">
          <h3 class="card-title">72-Week Telemetry</h3>
          <span class="badge badge-indigo mono">Best Streak: ${st.bestStreak}d</span>
        </div>
        <div class="donut-row">
          ${renderDonutSVG(st.pct, "OVERALL")}
          <div class="donut-metrics">
            <div class="metric-line"><span class="muted">Tasks Done</span><strong class="mono">${st.done} / ${st.total.toLocaleString()}</strong></div>
            <div class="metric-line"><span class="muted">Hours Logged</span><strong class="mono">${st.aHrs.toFixed(1)}h / ${st.pHrs}h</strong></div>
            <div class="metric-line"><span class="muted">Weekly Pace</span><strong class="mono">${st.pace}h / ${settings.weekly_hrs_target}h wk</strong></div>
            <div class="metric-line"><span class="muted">Study Days</span><strong class="mono">${st.activeDays} active days</strong></div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head" style="margin-bottom:6px;">
          <h3 class="card-title">Package Ladder</h3>
          <span class="badge badge-accent mono">Best: ₹${bestOffer}L</span>
        </div>
        <div class="ladder-list">
          <div class="ladder-step is-peak">
            <div><strong style="font-size:12.5px;">Hybrid ML + GenAI Peak</strong><div class="small" style="opacity:0.85;">Target at 3–6 YOE</div></div>
            <strong class="mono">₹${settings.target_lpa}–${settings.stretch_lpa}L</strong>
          </div>
          <div class="ladder-step is-step1">
            <div><strong style="font-size:12.5px;">Step-1 Interim Role</strong><div class="small" style="opacity:0.85;">GCC / Funded AI Startup</div></div>
            <strong class="mono">₹${settings.floor_lpa}–30L</strong>
          </div>
          <div class="ladder-step">
            <span class="small muted">Pipeline Target List</span>
            <strong class="mono small">${pipeline.length} / 50 co.</strong>
          </div>
        </div>
      </div>
    </div>

    <div class="phase-stepper">
      ${[1,2,3,4,5,6].map((p) => {
        const pt = tasks.filter((x) => x.phase === p);
        const pd = pt.filter((x) => x.done).length;
        const pct = pt.length ? Math.round((pd / pt.length) * 100) : 0;
        const info = phases[String(p)];
        const isCurr = tasks.find((t) => !t.done)?.phase === p;
        const shortName = info.name.replace(/^Phase \d+:\s*/, "");
        return `
          <button class="phase-tile ${isCurr ? "is-current" : ""}" onclick="state.roadmap.phase='${p}';state.roadmap.week='';switchView('roadmap')">
            <div class="phase-tile-top"><span>PHASE 0${p}</span><span class="mono">${pd}/${pt.length}</span></div>
            <div class="phase-tile-name">${esc(shortName)}</div>
            <div class="progress-track"><div class="progress-fill ${pct===100?"is-green":""}" style="width:${pct}%"></div></div>
            <div class="small muted mono" style="margin-top:5px;">${esc(info.weeks)} · ${pct}%</div>
          </button>
        `;
      }).join("")}
    </div>

    <div class="bento-workbench">
      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">Study Workbench · Week ${String(st.currentWeek).padStart(2, "0")}</h3>
            <div class="muted small">Check circles mark complete, or launch Live Timer while studying</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm ${state.hubQueueMode==="focus"?"btn-primary":"btn-outline"}" onclick="state.hubQueueMode='focus';renderHub()">Today + Next Up</button>
            <button class="btn btn-sm ${state.hubQueueMode==="week"?"btn-primary":"btn-outline"}" onclick="state.hubQueueMode='week';renderHub()">All Week ${String(st.currentWeek).padStart(2,"0")}</button>
          </div>
        </div>
        <div class="queue-list">${queue.map((t) => taskRowHTML(t, st.startStr, st.todayStr)).join("")}</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Week ${String(sw).padStart(2, "0")}: ${esc(wm ? wm.theme : "")}</h3>
              <div class="muted small">Planned (<span style="color:#4338ca;font-weight:700;">Indigo</span>) vs Actual (<span style="color:#059669;font-weight:700;">Emerald</span>) hrs</div>
            </div>
            <div style="display:flex;gap:5px;">
              <button class="icon-btn" onclick="state.snapWeek=Math.max(1,state.snapWeek-1);renderHub()">‹</button>
              <button class="icon-btn" onclick="state.snapWeek=Math.min(72,state.snapWeek+1);renderHub()">›</button>
            </div>
          </div>
          ${renderWeekBarSVG(sw)}
        </div>

        <div class="card">
          <div class="card-head">
            <h3 class="card-title">Skills &amp; Visibility Pulse</h3>
            <button class="btn btn-outline btn-sm" onclick="switchView('gates')">Proof Tests →</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="metric-line"><span>🚀 Hybrid Projects Shipped</span><strong class="mono">${st.prjDone} / 4</strong></div>
            <div class="metric-line"><span>⚡ LeetCode Solved (150–200 goal)</span><strong class="mono">${st.lcSolved} solved</strong></div>
            <div class="metric-line"><span>📐 LLM + ML SysDesigns</span><strong class="mono">${st.sdDone} / 18</strong></div>
            <div class="metric-line"><span>🎓 Selective Certifications</span><strong class="mono">${st.certsDone} certified</strong></div>
            <div class="metric-line"><span>📣 Public Posts / Articles</span><strong class="mono">${marketing_weekly.posts || 0} posts · ${marketing_weekly.articles || 0} art</strong></div>
            <div class="metric-line">
              <span>⏰ +7d DSA Revision Status</span>
              <strong>${st.overdue > 0 ? `<button class="btn btn-danger btn-sm" onclick="state.dsaTab='dsa';state.dsaFilter.status='Overdue';switchView('dsa')">${st.overdue} Due Now →</button>` : '<span style="color:var(--green);font-weight:700;">All Caught Up ✓</span>'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 2: 72-WEEK ROADMAP (MASTER-DETAIL RAIL + SCHEDULE) ---
function renderRoadmap() {
  const activeId = document.activeElement?.id;
  const selStart = activeId === "rmQ" ? document.activeElement.selectionStart : null;

  const f = state.roadmap;
  const st = computeStats();
  const { tasks, weeks, phases } = state.db;

  const filtered = tasks.filter((t) => {
    if (f.phase && t.phase !== Number(f.phase)) return false;
    if (f.week && t.week !== Number(f.week)) return false;
    if (f.cat !== "ALL" && t.category !== f.cat) return false;
    if (f.status === "Done" && !t.done) return false;
    if (f.status === "Pending" && t.done) return false;
    if (f.status === "Today" && addDays(st.startStr, t.day_offset) !== st.todayStr) return false;
    if (f.q) {
      const hay = `${t.topic} ${t.description} ${t.done_when}`.toLowerCase();
      if (!hay.includes(f.q.toLowerCase())) return false;
    }
    return true;
  }).slice(0, 250);

  const cats = Array.from(new Set(tasks.map((t) => t.category))).sort();
  const wm = f.week ? weeks.find((w) => w.week === Number(f.week)) : null;

  const byDay = new Map();
  filtered.forEach((t) => {
    if (!byDay.has(t.abs_day)) byDay.set(t.abs_day, []);
    byDay.get(t.abs_day).push(t);
  });

  const railWeeks = f.phase ? weeks.filter((w) => w.phase === Number(f.phase)) : weeks;

  document.getElementById("view-roadmap").innerHTML = `
    <div class="filter-bar">
      <input type="text" class="grow" id="rmQ" placeholder="Search RAG, Karpathy, Agentforce, SHAP, MCP..." value="${esc(f.q)}" />
      <select id="rmCat">
        <option value="ALL">All Categories</option>
        ${cats.map((c) => `<option value="${esc(c)}" ${f.cat===c?"selected":""}>${esc(c)}</option>`).join("")}
      </select>
      <select id="rmStat">
        <option value="ALL" ${f.status==="ALL"?"selected":""}>All Status</option>
        <option value="Today" ${f.status==="Today"?"selected":""}>Today</option>
        <option value="Pending" ${f.status==="Pending"?"selected":""}>Pending</option>
        <option value="Done" ${f.status==="Done"?"selected":""}>Done</option>
      </select>
      <button class="btn btn-outline btn-sm" id="rmReset">Reset</button>
    </div>

    <div class="split-layout">
      <aside class="week-rail">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:13px;">Phase &amp; 72-Week Rail</strong>
          <button class="btn btn-ghost btn-sm" id="rmAllWeeks">${!f.week ? "All Shown" : "Show All"}</button>
        </div>
        <div class="phase-pills">
          <button class="phase-chip ${!f.phase?"active":""}" data-rmphase="">All</button>
          ${[1,2,3,4,5,6].map((p) => `<button class="phase-chip ${f.phase==p?"active":""}" data-rmphase="${p}">P${p}</button>`).join("")}
        </div>
        <div class="week-rail-list">
          ${railWeeks.map((w) => {
            const wt = tasks.filter((x) => x.week === w.week);
            const wd = wt.filter((x) => x.done).length;
            const wp = wt.length ? Math.round((wd / wt.length) * 100) : 0;
            const activeW = String(f.week) === String(w.week);
            return `
              <button class="week-chip-btn ${activeW?"active":""}" data-rmweek="${w.week}">
                <div class="week-chip-top">
                  <span>${esc(w.week_label)} · P${w.phase}</span>
                  <span class="mono small muted">${wd}/${wt.length}</span>
                </div>
                <div class="week-chip-theme">${esc(w.theme)}</div>
                <div class="progress-track" style="height:4px;"><div class="progress-fill ${wp===100?"is-green":""}" style="width:${wp}%"></div></div>
              </button>
            `;
          }).join("")}
        </div>
      </aside>

      <div>
        ${wm ? `
          <div class="card" style="margin-bottom:14px;background:var(--primary-soft);border-color:transparent;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div>
                <div class="small" style="font-weight:700;color:var(--primary-text);">${esc(wm.phase_name)}</div>
                <h2 style="margin:2px 0 4px;font-size:18px;color:var(--primary-text);">${esc(wm.week_label)}: ${esc(wm.theme)}</h2>
                <div class="small muted">🎯 <strong>Deliverable:</strong> ${esc(wm.deliverable)} · ⚡ <strong>DSA Target:</strong> ${wm.dsa_target} · 📣 <strong>Posts:</strong> ${wm.posts_target}</div>
              </div>
              <div style="text-align:right;display:flex;align-items:center;gap:10px;">
                <button class="icon-btn" id="rmPrev">‹</button>
                <div>
                  <strong class="mono">${filtered.filter((x)=>x.done).length} / ${filtered.length} done</strong>
                  <div class="small muted mono">${filtered.reduce((a,b)=>a+(b.actual_hrs||0),0).toFixed(2)} / ${filtered.reduce((a,b)=>a+b.planned_hrs,0).toFixed(2)} hrs</div>
                </div>
                <button class="icon-btn" id="rmNext">›</button>
              </div>
            </div>
          </div>
        ` : `
          <div class="alert-banner alert-indigo" style="margin-bottom:14px;">
            <span>${f.phase ? `<strong>${esc(phases[String(f.phase)].name)}</strong> · ` : ""}Showing <strong>${filtered.length} tasks</strong>${f.q ? ` matching "${esc(f.q)}"` : ""}</span>
            <button class="btn btn-primary btn-sm" onclick="state.roadmap.week='${st.currentWeek}';state.roadmap.phase='';state.roadmap.q='';renderRoadmap()">Jump to Week ${String(st.currentWeek).padStart(2,"0")}</button>
          </div>
        `}

        ${Array.from(byDay.entries()).map(([absD, dTasks]) => {
          const s = dTasks[0];
          const dt = addDays(st.startStr, s.day_offset);
          return `
            <div class="day-section">
              <div class="day-section-head">
                <div><strong>Day ${String(absD).padStart(3,"0")} · ${esc(s.day_name)}</strong> <span class="muted small mono">${dt} · Week ${String(s.week).padStart(2,"0")}</span></div>
                <div class="small mono"><strong>${dTasks.filter(x=>x.done).length}/${dTasks.length} done</strong> · ${dTasks.reduce((a,b)=>a+b.planned_hrs,0).toFixed(2)}h planned</div>
              </div>
              <div class="day-section-body queue-list">${dTasks.map((t) => taskRowHTML(t, st.startStr, st.todayStr)).join("")}</div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;

  document.getElementById("rmCat").onchange = (e) => { state.roadmap.cat = e.target.value; renderRoadmap(); };
  document.getElementById("rmStat").onchange = (e) => { state.roadmap.status = e.target.value; renderRoadmap(); };
  const qEl = document.getElementById("rmQ");
  qEl.oninput = (e) => {
    state.roadmap.q = e.target.value;
    if (e.target.value.trim().length > 1) state.roadmap.week = "";
    clearTimeout(window._rQ); window._rQ = setTimeout(renderRoadmap, 200);
  };
  if (activeId === "rmQ" && selStart != null) {
    qEl.focus();
    qEl.setSelectionRange(selStart, selStart);
  }
  document.getElementById("rmAllWeeks").onclick = () => { state.roadmap.week = ""; renderRoadmap(); };
  document.getElementById("rmReset").onclick = () => { state.roadmap = { phase: "", week: String(st.currentWeek), cat: "ALL", status: "ALL", q: "" }; renderRoadmap(); };
  document.querySelectorAll("[data-rmphase]").forEach((b) => {
    b.onclick = () => { state.roadmap.phase = b.dataset.rmphase; state.roadmap.week = ""; renderRoadmap(); };
  });
  document.querySelectorAll("[data-rmweek]").forEach((b) => {
    b.onclick = () => { state.roadmap.week = b.dataset.rmweek; state.roadmap.q = ""; renderRoadmap(); };
  });
  const prev = document.getElementById("rmPrev"), next = document.getElementById("rmNext");
  if (prev) prev.onclick = () => { state.roadmap.week = String(Math.max(1, Number(state.roadmap.week || st.currentWeek) - 1)); renderRoadmap(); };
  if (next) next.onclick = () => { state.roadmap.week = String(Math.min(72, Number(state.roadmap.week || st.currentWeek) + 1)); renderRoadmap(); };
}

// --- VIEW 3: BRAND STUDIO (SIDE RAIL CHECKLIST + INTERACTIVE COPY DECK) ---
function renderBrand() {
  const { brand_kit, marketing_weekly } = state.db;
  const doneChk = brand_kit.profile_checklist.filter((x) => x.done).length;
  const chkPct = Math.round((doneChk / brand_kit.profile_checklist.length) * 100);
  const hl = brand_kit.headlines[state.headlineIdx] || brand_kit.headlines[0];
  const expText = Array.isArray(brand_kit.experience_bullets)
    ? brand_kit.experience_bullets.map((b) => `• ${b}`).join("\n")
    : String(brand_kit.experience_bullets || "");

  const counters = [
    ["posts", "LinkedIn Posts (2-3/wk)"],
    ["comments", "Comments (5-10/wk)"],
    ["articles", "Articles (1/month)"],
    ["demos", "Demo Clips (2-3m)"],
    ["oss_prs", "OSS PRs Merged"],
    ["meetups", "Meetups / Hackathons"],
  ];

  document.getElementById("view-brand").innerHTML = `
    <div class="studio-split">
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Profile Readiness</h3>
              <div class="muted small">${doneChk} / ${brand_kit.profile_checklist.length} completed</div>
            </div>
            <strong class="mono">${chkPct}%</strong>
          </div>
          <div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill is-green" style="width:${chkPct}%"></div></div>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${brand_kit.profile_checklist.map((item) => `
              <label style="display:flex;align-items:flex-start;gap:9px;cursor:pointer;padding:7px 9px;border-radius:9px;background:var(--surface-2);border:1px solid var(--border);">
                <input type="checkbox" style="width:auto;margin-top:3px;" ${item.done ? "checked" : ""} onchange="toggleProfileCheck('${esc(item.id)}')" />
                <span style="font-size:12.5px;${item.done ? "text-decoration:line-through;color:var(--muted);" : ""}">${esc(item.item)}</span>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Visibility Scoreboard</h3>
              <div class="muted small">Goal by Phase 4-6: 25+ posts, 3-4+ articles</div>
            </div>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:0;">
            ${counters.map(([k, lbl]) => `
              <div class="copy-box" style="margin-bottom:0;">
                <div class="small muted">${lbl}</div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
                  <strong class="mono" style="font-size:20px;">${marketing_weekly[k] || 0}</strong>
                  <div style="display:flex;gap:4px;">
                    <button class="icon-btn" onclick="bumpMarketing('${k}', -1)">-</button>
                    <button class="btn btn-primary btn-sm" onclick="bumpMarketing('${k}', 1)">+1</button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-head">
            <h3 class="card-title">LinkedIn Headline Switcher (By Phase)</h3>
            <button class="btn btn-primary btn-sm" onclick="copyText(${state.headlineIdx}, 'headline')">📋 Copy Headline</button>
          </div>
          <div class="subtabs" style="margin-bottom:10px;">
            ${brand_kit.headlines.map((h, i) => {
              const labels = ["P1-2 · Default", "P1-2 · 3 Yrs Scale", "P3+ · Hybrid ML+GenAI", "P4+ · AI-First"];
              return `<button class="subtab ${i === state.headlineIdx ? "active" : ""}" style="padding:5px 12px;font-size:12px;" onclick="state.headlineIdx=${i};renderBrand()">${esc(labels[i] || h.stage)}</button>`;
            }).join("")}
          </div>
          <div class="copy-box" style="margin-bottom:10px;">
            <div class="small muted" style="margin-bottom:4px;">${esc(hl.stage)}</div>
            <p class="copy-text" style="font-size:15px;"><strong>${esc(hl.text)}</strong></p>
          </div>
          <div class="copy-box">
            <div class="copy-box-head">
              <span class="badge badge-indigo">Top 8–10 LinkedIn Skills Order</span>
              <button class="btn btn-outline btn-sm" onclick="copyText(0, 'skills')">📋 Copy Skills</button>
            </div>
            <p class="copy-text mono small">${esc(brand_kit.skills_order)}</p>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">Copy-Paste Copy Deck</h3>
          <div class="copy-box">
            <div class="copy-box-head">
              <span class="badge badge-indigo">LinkedIn About Section</span>
              <button class="btn btn-outline btn-sm" onclick="copyText(0, 'about')">📋 Copy</button>
            </div>
            <p class="copy-text small">${esc(brand_kit.about_section)}</p>
          </div>

          <div class="copy-box">
            <div class="copy-box-head">
              <span class="badge badge-accent">Salesforce Experience Bullets (Metrics Pattern)</span>
              <button class="btn btn-outline btn-sm" onclick="copyText(0, 'exp')">📋 Copy</button>
            </div>
            <p class="copy-text small">${esc(expText)}</p>
          </div>

          <div class="grid-2" style="margin-bottom:0;">
            <div class="copy-box" style="margin-bottom:0;">
              <div class="copy-box-head">
                <span class="badge badge-indigo">Week 1 Post Starter</span>
                <button class="btn btn-outline btn-sm" onclick="copyText(0, 'post1')">📋 Copy</button>
              </div>
              <p class="copy-text small">${esc(brand_kit.post1_template)}</p>
            </div>

            <div class="copy-box" style="margin-bottom:0;">
              <div class="copy-box-head">
                <span class="badge badge-green">Hiring Manager Cold Outreach</span>
                <button class="btn btn-outline btn-sm" onclick="copyText(0, 'outreach')">📋 Copy</button>
              </div>
              <p class="copy-text small">${esc(brand_kit.outreach_template)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function copyText(idx, kind) {
  const bk = state.db.brand_kit;
  let txt = "";
  if (kind === "headline") txt = bk.headlines[idx].text;
  else if (kind === "about") txt = bk.about_section;
  else if (kind === "skills") txt = bk.skills_order;
  else if (kind === "post1") txt = bk.post1_template;
  else if (kind === "outreach") txt = bk.outreach_template;
  else if (kind === "exp") txt = Array.isArray(bk.experience_bullets) ? bk.experience_bullets.map((b) => `• ${b}`).join("\n") : String(bk.experience_bullets || "");
  navigator.clipboard.writeText(txt).then(() => toast("📋 Copied to clipboard!"));
}

function toggleProfileCheck(id) {
  const item = state.db.brand_kit.profile_checklist.find((x) => x.id === id);
  if (item) { item.done = item.done ? 0 : 1; persist(); renderBrand(); }
}

function bumpMarketing(key, delta) {
  state.db.marketing_weekly[key] = Math.max(0, (state.db.marketing_weekly[key] || 0) + delta);
  persist();
  renderBrand();
}

// --- VIEW 4: CERTIFICATIONS & PROOF GATES ---
function renderGates() {
  const { certifications, phases, proof_passed } = state.db;

  document.getElementById("view-gates").innerHTML = `
    <div class="card" style="margin-bottom:18px;">
      <div class="card-head">
        <div>
          <h3 class="card-title">Selective Certifications Ribbon (2–3 Max — Projects &amp; Interviews Win Offers)</h3>
          <div class="muted small">Always verify current exam names &amp; retirement dates on official Salesforce / AWS / Microsoft sites before booking.</div>
        </div>
      </div>
      <div class="grid-4" style="margin-bottom:0;">
        ${certifications.map((c) => {
          const b = c.status === "Certified" ? "badge-green" : c.status === "Studying" || c.status === "Booked" ? "badge-amber" : "badge-indigo";
          return `
            <div class="copy-box" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
              <div>
                <div class="copy-box-head">
                  <span class="badge ${b}">${esc(c.priority)}</span>
                  <span class="small muted mono">${esc(c.target_phase)}</span>
                </div>
                <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${esc(c.name)}</div>
                <div class="small muted">${esc(c.why)}</div>
              </div>
              <select onchange="updateCertStatus('${esc(c.id)}', this.value)">
                ${["Not started","Studying","Booked","Certified","Skipped"].map((s)=>`<option value="${s}" ${c.status===s?"selected":""}>${s}</option>`).join("")}
              </select>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">Rule of Proof: 6 Mandatory Phase Exit Gates</h3>
          <div class="muted small">Pass every verification bullet before advancing to the next phase.</div>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:0;">
        ${[1,2,3,4,5,6].map((p) => {
          const ph = phases[String(p)];
          const checkedCount = ph.proof_test.filter((_, idx) => proof_passed[`p${p}_${idx}`]).length;
          const allPass = checkedCount === ph.proof_test.length;
          return `
            <div class="copy-box" style="margin-bottom:0;border-top:3px solid ${allPass ? "var(--green)" : "var(--primary)"};">
              <div class="copy-box-head">
                <strong style="font-size:13.5px;">${esc(ph.name)}</strong>
                <span class="badge ${allPass ? "badge-green" : "badge-amber"} mono">${checkedCount}/${ph.proof_test.length}</span>
              </div>
              <div class="small muted" style="margin-bottom:8px;">${esc(ph.weeks)} · ${esc(ph.goal)}</div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${ph.proof_test.map((pt, idx) => {
                  const key = `p${p}_${idx}`;
                  const ok = !!proof_passed[key];
                  return `
                    <label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:12px;">
                      <input type="checkbox" style="width:auto;margin-top:3px;" ${ok ? "checked" : ""} onchange="toggleProof('${key}')" />
                      <span style="${ok ? "text-decoration:line-through;color:var(--muted);" : ""}">${esc(pt)}</span>
                    </label>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function updateCertStatus(id, val) {
  const c = state.db.certifications.find((x) => x.id === id);
  if (c) { c.status = val; persist(); toast("🎓 Certification updated!"); refreshAll(); }
}

function toggleProof(key) {
  state.db.proof_passed[key] = !state.db.proof_passed[key];
  persist();
  renderGates();
}

// --- VIEW 5: 4 HYBRID PROJECTS SHOWCASE ---
function renderProjects() {
  const { projects } = state.db;
  document.getElementById("view-projects").innerHTML = `
    <div class="alert-banner alert-indigo">
      <span><strong>What Commands ₹42–70 LPA:</strong> Lead every project with measured numbers — e.g. <em>"Reduced hallucination rate from 18% to 6% with reranking &amp; citations"</em> or <em>"Cut query cost 40% via model routing"</em>.</span>
    </div>
    <div class="grid-2">
      ${projects.map((p, idx) => {
        const bCls = (p.status === "Shipped" || p.status === "Deployed") ? "badge-green" : p.status === "In progress" ? "badge-amber" : "badge-indigo";
        return `
          <div class="card project-card">
            <div class="project-num">0${idx + 1}</div>
            <div>
              <div class="card-head">
                <span class="badge badge-indigo">${esc(p.id)} · ${esc(p.phase)}</span>
                <span class="badge ${bCls}">${esc(p.status)}</span>
              </div>
              <h3 style="margin:0 0 8px;font-size:17px;">${esc(p.name)}</h3>
              <div class="small muted" style="margin-bottom:8px;">🛠 <strong>Stack:</strong> ${esc(p.stack)}</div>
              <div class="small" style="margin-bottom:10px;">💡 <strong>Hiring Proof:</strong> ${esc(p.proof_focus)}</div>
              <div class="metric-highlight">
                <div><strong>🎯 Target Eval:</strong> ${esc(p.target_metric)}</div>
                ${p.actual_metric ? `<div style="margin-top:4px;color:var(--green-text);"><strong>📈 Measured Actual:</strong> ${esc(p.actual_metric)}</div>` : ""}
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:1px solid var(--border);">
              <div class="small">
                ${p.repo_url ? `<a href="${esc(p.repo_url)}" target="_blank">GitHub ↗</a>` : '<span class="muted">No repo link yet</span>'}
                ${p.demo_url ? ` · <a href="${esc(p.demo_url)}" target="_blank">Live Demo ↗</a>` : ""}
                ${p.article_url ? ` · <a href="${esc(p.article_url)}" target="_blank">Article ↗</a>` : ""}
              </div>
              <button class="btn btn-primary btn-sm" onclick="openProjectModal('${esc(p.id)}')">Update Metrics &amp; Links</button>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// --- VIEW 6: DSA & 18 SYSDESIGN ---
function renderDSA() {
  const { leetcode, dsa_patterns, sysdesign } = state.db;
  const todayStr = isoToday();
  const isSolved = (r) => r.solved_alone === "Yes" || r.solved_alone === "No (used hint)";
  const revStat = (r) => {
    if (!isSolved(r)) return "Pending";
    if (r.revisited === "Yes") return "Revised";
    if (!r.date) return "Add Date";
    if (r.revisit_date < todayStr) return "OVERDUE";
    if (r.revisit_date === todayStr) return "DUE TODAY";
    return "Scheduled";
  };

  const overdueList = leetcode.filter((r) => ["OVERDUE", "DUE TODAY"].includes(revStat(r)));
  const f = state.dsaFilter;

  const patCards = dsa_patterns.map((p) => {
    const rows = leetcode.filter((r) => r.pattern === p);
    const sol = rows.filter(isSolved).length;
    return { p, tot: rows.length, sol, pct: rows.length ? Math.round((sol / rows.length) * 100) : 0 };
  });

  const filteredLC = leetcode.filter((r) => {
    if (f.pattern !== "ALL" && r.pattern !== f.pattern) return false;
    if (f.diff !== "ALL" && r.difficulty !== f.diff) return false;
    const rs = revStat(r);
    if (f.status === "Solved" && !isSolved(r)) return false;
    if (f.status === "Pending" && isSolved(r)) return false;
    if (f.status === "Overdue" && !["OVERDUE", "DUE TODAY"].includes(rs)) return false;
    if (f.q && !r.problem.toLowerCase().includes(f.q.toLowerCase())) return false;
    return true;
  });

  document.getElementById("view-dsa").innerHTML = `
    <div class="subtabs">
      <button class="subtab ${state.dsaTab === "dsa" ? "active" : ""}" onclick="state.dsaTab='dsa';renderDSA()">LeetCode (${leetcode.filter(isSolved).length} / 150-200 Target)</button>
      <button class="subtab ${state.dsaTab === "sys" ? "active" : ""}" onclick="state.dsaTab='sys';renderDSA()">18 LLM &amp; Hybrid ML System Designs (${sysdesign.filter(x=>x.practiced==='Yes').length}/18)</button>
    </div>

    ${state.dsaTab === "dsa" ? `
      ${overdueList.length > 0 ? `
        <div class="alert-banner alert-red">
          <span>⏰ <strong>${overdueList.length} DSA problem(s) due for +7d spaced revision!</strong></span>
          <button class="btn btn-danger btn-sm" onclick="state.dsaFilter.status='Overdue';renderDSA()">Show Overdue</button>
        </div>
      ` : ""}
      <div class="pattern-grid">
        ${patCards.map((x) => `
          <div class="pattern-card ${f.pattern === x.p ? "active" : ""}" onclick="state.dsaFilter.pattern=(state.dsaFilter.pattern==='${esc(x.p)}'?'ALL':'${esc(x.p)}');renderDSA();">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:5px;">
              <span>${esc(x.p)}</span><span class="mono">${x.sol}/${x.tot}</span>
            </div>
            <div class="progress-track"><div class="progress-fill ${x.pct===100?"is-green":""}" style="width:${x.pct}%"></div></div>
          </div>
        `).join("")}
      </div>
      <div class="filter-bar">
        <select id="dfPat"><option value="ALL">All 16 Patterns</option>${dsa_patterns.map(p=>`<option value="${esc(p)}" ${f.pattern===p?"selected":""}>${esc(p)}</option>`).join("")}</select>
        <select id="dfDiff"><option value="ALL">All Diff</option>${["Easy","Medium","Hard"].map(d=>`<option value="${d}" ${f.diff===d?"selected":""}>${d}</option>`).join("")}</select>
        <select id="dfStat">
          <option value="ALL" ${f.status==="ALL"?"selected":""}>All (${leetcode.length})</option>
          <option value="Pending" ${f.status==="Pending"?"selected":""}>Pending</option>
          <option value="Solved" ${f.status==="Solved"?"selected":""}>Solved</option>
          <option value="Overdue" ${f.status==="Overdue"?"selected":""}>Due/Overdue</option>
        </select>
        <input type="text" class="grow" id="dfQ" placeholder="Search problem..." value="${esc(f.q)}" />
        <button class="btn btn-primary btn-sm" onclick="openLCModal(null)">+ Add Problem</button>
      </div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>Problem</th><th>Pattern</th><th>Diff</th><th>Solved</th><th>Time</th><th>Revisit (+7d)</th><th>Key Idea</th><th>Action</th></tr></thead>
          <tbody>
            ${filteredLC.map((r) => {
              const rs = revStat(r);
              const dCls = r.difficulty === "Easy" ? "badge-green" : r.difficulty === "Medium" ? "badge-amber" : "badge-red";
              const rCls = rs === "OVERDUE" ? "badge-red" : rs === "DUE TODAY" ? "badge-amber" : rs === "Revised" ? "badge-green" : "badge";
              return `
                <tr>
                  <td><strong>${esc(r.problem)}</strong></td>
                  <td><span class="badge">${esc(r.pattern)}</span></td>
                  <td><span class="badge ${dCls}">${esc(r.difficulty)}</span></td>
                  <td>${isSolved(r) ? `<span class="badge badge-green">${esc(r.solved_alone)}</span>` : '<span class="muted small">Pending</span>'}</td>
                  <td class="mono">${r.time_min ? `${r.time_min}m` : "—"}</td>
                  <td class="mono">${r.revisit_date || "—"} ${isSolved(r) ? `<div><span class="badge ${rCls}">${rs}</span></div>` : ""}</td>
                  <td class="small">${esc(r.key_idea || "—")}</td>
                  <td style="white-space:nowrap;">
                    <button class="btn btn-outline btn-sm" onclick="openLCModal(${r.id})">${isSolved(r) ? "Edit" : "Log"}</button>
                    ${["OVERDUE","DUE TODAY","Scheduled"].includes(rs) ? `<button class="btn btn-success btn-sm" onclick="markLCRevised(${r.id})">✓ Revised</button>` : ""}
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    ` : `
      <div class="filter-bar">
        <button class="btn btn-sm ${state.sysFilter==="ALL"?"btn-primary":"btn-outline"}" onclick="state.sysFilter='ALL';renderDSA()">All (18)</button>
        <button class="btn btn-sm ${state.sysFilter==="LLM SysDesign"?"btn-primary":"btn-outline"}" onclick="state.sysFilter='LLM SysDesign';renderDSA()">9 LLM SysDesign</button>
        <button class="btn btn-sm ${state.sysFilter==="Hybrid ML Sys"?"btn-primary":"btn-outline"}" onclick="state.sysFilter='Hybrid ML Sys';renderDSA()">9 Hybrid ML SysDesign</button>
      </div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>ID</th><th>Category</th><th>When</th><th>System Design Case</th><th>Trade-Offs &amp; Metrics</th><th>Practiced</th><th>Mocked</th><th>Conf</th><th>Log</th></tr></thead>
          <tbody>
            ${sysdesign.filter(x => state.sysFilter === "ALL" || x.category === state.sysFilter).map((s) => `
              <tr>
                <td class="mono"><strong>${esc(s.id)}</strong></td>
                <td><span class="badge badge-indigo">${esc(s.category)}</span></td>
                <td class="small mono">${esc(s.when)}</td>
                <td><strong>${esc(s.name)}</strong></td>
                <td class="small muted">${esc(s.tradeoffs)}</td>
                <td><span class="badge ${s.practiced==="Yes"?"badge-green":"badge"}">${esc(s.practiced)}</span></td>
                <td><span class="badge ${s.mocked==="Yes"?"badge-green":"badge"}">${esc(s.mocked)}</span></td>
                <td class="mono">${s.confidence ? `${s.confidence}/5` : "—"}</td>
                <td><button class="btn btn-outline btn-sm" onclick="openSDModal('${esc(s.id)}')">Edit</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `}
  `;

  if (state.dsaTab === "dsa") {
    document.getElementById("dfPat").onchange = (e) => { state.dsaFilter.pattern = e.target.value; renderDSA(); };
    document.getElementById("dfDiff").onchange = (e) => { state.dsaFilter.diff = e.target.value; renderDSA(); };
    document.getElementById("dfStat").onchange = (e) => { state.dsaFilter.status = e.target.value; renderDSA(); };
    document.getElementById("dfQ").oninput = (e) => { state.dsaFilter.q = e.target.value; clearTimeout(window._dQ); window._dQ = setTimeout(renderDSA, 200); };
  }
}

// --- VIEW 7: ₹42-70L PIPELINE, NEGOTIATION & BACKUP ---
function renderPipeline() {
  const { pipeline, settings } = state.db;
  const best = pipeline.reduce((mx, p) => Math.max(mx, Number(p.offer_lpa || 0)), 0);
  const activeCount = pipeline.filter((p) => ["Screen","Tech/Coding","SysDesign","Final Loop"].includes(p.stage)).length;
  const offerCount = pipeline.filter((p) => p.stage === "Offer" || p.stage === "Signed").length;

  document.getElementById("view-pipeline").innerHTML = `
    <div class="grid-4">
      <div class="kpi-card"><div class="kpi-label">Target Companies</div><div class="kpi-val">${pipeline.length}<span class="muted small">/50</span></div><div class="kpi-sub">Tier 1-3 Priority</div></div>
      <div class="kpi-card"><div class="kpi-label">Active Loops</div><div class="kpi-val">${activeCount}</div><div class="kpi-sub">Time final rounds together</div></div>
      <div class="kpi-card"><div class="kpi-label">Offers in Hand</div><div class="kpi-val">${offerCount}</div><div class="kpi-sub">Multiple offers = +20–40%</div></div>
      <div class="kpi-card"><div class="kpi-label">Best Offer (LPA)</div><div class="kpi-val">₹${best}L</div><div class="kpi-sub">Goal: ₹${settings.target_lpa}–${settings.stretch_lpa} LPA</div></div>
    </div>

    <div class="grid-4">
      <div class="card" style="border-top:3px solid var(--primary);">
        <span class="badge badge-indigo">TIER 1 · HIGHEST PAY + RSUs</span>
        <h4 style="margin:8px 0 6px;">Global Tech &amp; AI Labs</h4>
        <p class="small muted" style="margin:0;">Google, Atlassian, Uber, Adobe, Salesforce, Databricks — high interview bar, ₹42–70 LPA hybrid ceiling.</p>
      </div>
      <div class="card" style="border-top:3px solid var(--accent);">
        <span class="badge badge-accent">TIER 2 · ESOP UPSIDE</span>
        <h4 style="margin:8px 0 6px;">Funded AI Startups &amp; SaaS</h4>
        <p class="small muted" style="margin:0;">Value shipped end-to-end RAG/agents, latency/cost eval numbers &amp; product ownership.</p>
      </div>
      <div class="card" style="border-top:3px solid var(--green);">
        <span class="badge badge-green">TIER 3 · BEST BALANCE</span>
        <h4 style="margin:8px 0 6px;">US/EU GCCs (Pune / BLR / HYD)</h4>
        <p class="small muted" style="margin:0;">Strong base + balance; enterprise CRM &amp; permissions expertise converts well (₹22–35L+ step-1).</p>
      </div>
      <div class="card" style="border-top:3px solid var(--border-strong);">
        <span class="badge">TIER 4 · FALLBACK ROUTE</span>
        <h4 style="margin:8px 0 6px;">Salesforce Consultancies</h4>
        <p class="small muted" style="margin:0;">Accenture, Deloitte, Slalom — fastest Agentforce entry, lowest compensation ceiling.</p>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div class="card-head">
        <div>
          <h3 class="card-title">30–50 Company Outreach &amp; Interview Pipeline</h3>
          <div class="muted small">Apply in waves starting Phase 4 (Week 47+) · Anchor on scope/market band, never share current CTC first</div>
        </div>
        <button class="btn btn-primary" onclick="openPipelineModal(null)">+ Add Target Company</button>
      </div>
      ${pipeline.length === 0 ? `
        <div class="alert-indigo alert-banner" style="margin-bottom:0;">
          <span>Build your 30–50 company target pipeline here so final rounds overlap in a 2-week negotiation window.</span>
          <button class="btn btn-primary btn-sm" onclick="openPipelineModal(null)">Add First Company</button>
        </div>
      ` : `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Company</th><th>Tier</th><th>Target Role</th><th>Contact / Referral</th><th>Stage</th><th>Follow-Up (+7d)</th><th>Offer (LPA)</th><th>Next Step</th><th>Edit</th></tr></thead>
            <tbody>
              ${pipeline.map((p) => {
                const sCls = ["Offer","Signed"].includes(p.stage) ? "badge-green" : ["Screen","Tech/Coding","SysDesign","Final Loop"].includes(p.stage) ? "badge-amber" : "badge";
                return `
                  <tr>
                    <td><strong>${esc(p.company)}</strong></td>
                    <td class="small">${esc(p.tier)}</td>
                    <td class="small">${esc(p.role)}</td>
                    <td class="small muted">${esc(p.contact)}</td>
                    <td><span class="badge ${sCls}">${esc(p.stage)}</span></td>
                    <td class="small mono">${p.date_sent ? addDays(p.date_sent, 7) : "—"}</td>
                    <td class="mono"><strong>${p.offer_lpa ? `₹${p.offer_lpa}L` : "—"}</strong></td>
                    <td class="small">${esc(p.next_action || "—")}</td>
                    <td style="white-space:nowrap;">
                      <button class="btn btn-outline btn-sm" onclick="openPipelineModal(${p.id})">Edit</button>
                      <button class="btn btn-ghost btn-sm" onclick="delPipe(${p.id})">🗑</button>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      `}
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="card-title" style="margin-bottom:10px;">Portal Settings</h3>
        <div class="form-grid">
          <div class="form-field"><label>Start Date (Day 1 = Mon)</label><input type="date" id="setStart" value="${esc(settings.start_date)}" /></div>
          <div class="form-field"><label>Weekly Hours Target</label><input type="number" step="1" id="setHrs" value="${settings.weekly_hrs_target}" /></div>
          <div class="form-field"><label>Step-1 Floor (LPA)</label><input type="number" id="setFloor" value="${settings.floor_lpa}" /></div>
          <div class="form-field"><label>Hybrid Target (LPA)</label><input type="number" id="setTarget" value="${settings.target_lpa}" /></div>
        </div>
        <button class="btn btn-primary" onclick="saveSettings()">Save Settings</button>
      </div>
      <div class="card">
        <h3 class="card-title" style="margin-bottom:10px;">Backup, Restore &amp; CSV Export</h3>
        <p class="small muted">All changes auto-save locally in your browser (<code>localStorage</code>). Export JSON to move across devices, or export CSV for Excel.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
          <button class="btn btn-success" onclick="exportCSV()">⬇ Export CSV (Excel)</button>
          <button class="btn btn-outline" onclick="exportJSON()">⬇ Download JSON Backup</button>
          <label class="btn btn-outline" style="cursor:pointer;">⬆ Restore JSON<input type="file" accept=".json" style="display:none;" onchange="importJSON(event)" /></label>
        </div>
      </div>
    </div>
  `;
}

// --- Actions & Modals ---
function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}
function closeModal() { document.getElementById("modalBackdrop").classList.add("hidden"); }

function startTaskTimer(id) {
  const t = state.db.tasks.find((x) => x.id === id);
  if (!t) return;
  const now = new Date();
  if (!t.start_time) t.start_time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  state.db.active_timer = { task_id: id, started_at: now.toISOString() };
  persist(); toast("⏱ Focus timer started!"); refreshAll();
}

function toggleTask(id) {
  const t = state.db.tasks.find((x) => x.id === id);
  if (!t) return;
  t.done = t.done ? 0 : 1;
  if (t.done && t.actual_hrs == null) t.actual_hrs = t.planned_hrs;
  else if (!t.done && !t.start_time) t.actual_hrs = null;
  persist(); toast(t.done ? "✓ Task completed!" : "Marked pending."); refreshAll();
}

function openTaskModal(id) {
  const t = state.db.tasks.find((x) => x.id === id);
  if (!t) return;
  openModal(`Log Time & Notes — Week ${t.week}`, `
    <p class="small muted">${esc(t.topic)}</p>
    <div class="form-grid">
      <div class="form-field"><label>Start Time</label><input type="time" id="mSt" value="${esc(t.start_time)}" /></div>
      <div class="form-field"><label>End Time</label><input type="time" id="mEn" value="${esc(t.end_time)}" /></div>
      <div class="form-field"><label>Actual Hours</label><input type="number" step="0.05" id="mAct" value="${t.actual_hrs ?? ""}" /></div>
      <div class="form-field"><label>Status</label>
        <select id="mDone"><option value="0" ${!t.done?"selected":""}>Pending</option><option value="1" ${t.done?"selected":""}>Done</option></select>
      </div>
    </div>
    <div class="form-field"><label>Notes / Learnings</label><textarea id="mNotes" rows="3">${esc(t.notes)}</textarea></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveTaskModal(${id})">Save</button>
    </div>
  `);
}

function saveTaskModal(id) {
  const t = state.db.tasks.find((x) => x.id === id);
  if (!t) return;
  t.start_time = document.getElementById("mSt").value;
  t.end_time = document.getElementById("mEn").value;
  t.done = Number(document.getElementById("mDone").value);
  t.notes = document.getElementById("mNotes").value;
  const rawAct = document.getElementById("mAct").value;
  if (rawAct !== "") t.actual_hrs = Math.round(Number(rawAct) * 100) / 100;
  else if (t.start_time && t.end_time) {
    const [h1,m1] = t.start_time.split(":").map(Number), [h2,m2] = t.end_time.split(":").map(Number);
    let m = (h2 * 60 + m2) - (h1 * 60 + m1); if (m < 0) m += 1440;
    t.actual_hrs = Math.round((m / 60) * 100) / 100;
  }
  persist(); closeModal(); toast("✓ Saved!"); refreshAll();
}

function openProjectModal(id) {
  const p = state.db.projects.find((x) => x.id === id);
  if (!p) return;
  openModal(`${p.id}: ${p.name}`, `
    <div class="form-field"><label>Status</label>
      <select id="pjSt">${["Not started","In progress","Shipped","Deployed"].map(s=>`<option value="${s}" ${p.status===s?"selected":""}>${s}</option>`).join("")}</select>
    </div>
    <div class="form-field"><label>Actual Eval / Benchmark Numbers</label><input type="text" id="pjAct" placeholder="e.g. Recall@5: 0.62 -> 0.81, Hallucination: 18% -> 6%" value="${esc(p.actual_metric)}" /></div>
    <div class="form-field"><label>GitHub Repo URL</label><input type="text" id="pjRepo" value="${esc(p.repo_url)}" /></div>
    <div class="form-field"><label>Live Demo / Video URL</label><input type="text" id="pjDemo" value="${esc(p.demo_url)}" /></div>
    <div class="form-field"><label>Published Article URL</label><input type="text" id="pjArt" value="${esc(p.article_url)}" /></div>
    <div class="modal-actions">
      <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      <button class="btn btn-primary" onclick="saveProjectModal('${esc(p.id)}')">Save</button>
    </div>
  `);
}

function saveProjectModal(id) {
  const p = state.db.projects.find((x) => x.id === id);
  if (!p) return;
  p.status = document.getElementById("pjSt").value;
  p.actual_metric = document.getElementById("pjAct").value;
  p.repo_url = document.getElementById("pjRepo").value;
  p.demo_url = document.getElementById("pjDemo").value;
  p.article_url = document.getElementById("pjArt").value;
  persist(); closeModal(); toast("🚀 Project updated!"); refreshAll();
}

function openLCModal(id) {
  const r = id ? state.db.leetcode.find((x) => x.id === id) : {
    problem: "", pattern: state.db.dsa_patterns[0], difficulty: "Medium",
    date: isoToday(), solved_alone: "Yes", time_min: "", revisited: "", key_idea: "",
  };
  openModal(id ? `Log: ${r.problem}` : "Add DSA / ML Coding Problem", `
    <div class="form-field"><label>Problem Name</label><input type="text" id="lcN" value="${esc(r.problem)}" /></div>
    <div class="form-grid">
      <div class="form-field"><label>Pattern</label><select id="lcP">${state.db.dsa_patterns.map(p=>`<option value="${esc(p)}" ${r.pattern===p?"selected":""}>${esc(p)}</option>`).join("")}</select></div>
      <div class="form-field"><label>Difficulty</label><select id="lcD">${["Easy","Medium","Hard"].map(d=>`<option value="${d}" ${r.difficulty===d?"selected":""}>${d}</option>`).join("")}</select></div>
      <div class="form-field"><label>Date</label><input type="date" id="lcDt" value="${esc(r.date || isoToday())}" /></div>
      <div class="form-field"><label>Solved Alone?</label><select id="lcA"><option value="" ${!r.solved_alone?"selected":""}>Not yet</option><option value="Yes" ${r.solved_alone==="Yes"?"selected":""}>Yes</option><option value="No (used hint)" ${r.solved_alone==="No (used hint)"?"selected":""}>No (used hint)</option></select></div>
      <div class="form-field"><label>Time (mins)</label><input type="number" id="lcT" value="${r.time_min ?? ""}" /></div>
      <div class="form-field"><label>Revisited (+7d)?</label><select id="lcR"><option value="" ${!r.revisited?"selected":""}>Pending</option><option value="Yes" ${r.revisited==="Yes"?"selected":""}>Yes</option><option value="No" ${r.revisited==="No"?"selected":""}>No</option></select></div>
    </div>
    <div class="form-field"><label>Key Idea / Complexity</label><textarea id="lcK" rows="2">${esc(r.key_idea)}</textarea></div>
    <div class="modal-actions"><button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveLC(${id ?? "null"})">Save</button></div>
  `);
}

function saveLC(id) {
  const dt = document.getElementById("lcDt").value;
  const obj = {
    problem: document.getElementById("lcN").value,
    pattern: document.getElementById("lcP").value,
    difficulty: document.getElementById("lcD").value,
    date: dt,
    solved_alone: document.getElementById("lcA").value,
    time_min: document.getElementById("lcT").value ? Number(document.getElementById("lcT").value) : null,
    revisited: document.getElementById("lcR").value,
    revisit_date: dt ? addDays(dt, 7) : "",
    key_idea: document.getElementById("lcK").value,
  };
  if (id) Object.assign(state.db.leetcode.find((x) => x.id === id), obj);
  else {
    const nid = state.db.leetcode.reduce((m, x) => Math.max(m, x.id), 0) + 1;
    state.db.leetcode.unshift({ id: nid, topic_detail: obj.pattern, ...obj });
  }
  persist(); closeModal(); toast("⚡ Saved!"); refreshAll();
}

function markLCRevised(id) {
  const r = state.db.leetcode.find((x) => x.id === id);
  if (r) { r.revisited = "Yes"; persist(); toast("✓ Marked revised!"); refreshAll(); }
}

function openSDModal(id) {
  const s = state.db.sysdesign.find((x) => x.id === id);
  if (!s) return;
  openModal(`${s.id}: ${s.name}`, `
    <div class="form-grid">
      <div class="form-field"><label>Practiced?</label><select id="sdP"><option value="No" ${s.practiced==="No"?"selected":""}>No</option><option value="Yes" ${s.practiced==="Yes"?"selected":""}>Yes</option></select></div>
      <div class="form-field"><label>Mocked Aloud?</label><select id="sdM"><option value="No" ${s.mocked==="No"?"selected":""}>No</option><option value="Yes" ${s.mocked==="Yes"?"selected":""}>Yes</option></select></div>
    </div>
    <div class="form-field"><label>Confidence (1-5)</label><select id="sdC"><option value="">--</option>${[1,2,3,4,5].map(n=>`<option value="${n}" ${s.confidence===n?"selected":""}>${n}/5</option>`).join("")}</select></div>
    <div class="form-field"><label>Trade-Off Notes</label><textarea id="sdN" rows="3">${esc(s.notes)}</textarea></div>
    <div class="modal-actions"><button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveSD('${esc(s.id)}')">Save</button></div>
  `);
}

function saveSD(id) {
  const s = state.db.sysdesign.find((x) => x.id === id);
  if (s) {
    s.practiced = document.getElementById("sdP").value;
    s.mocked = document.getElementById("sdM").value;
    s.confidence = document.getElementById("sdC").value ? Number(document.getElementById("sdC").value) : null;
    s.notes = document.getElementById("sdN").value;
    persist(); closeModal(); toast("✓ Saved!"); refreshAll();
  }
}

function openPipelineModal(id) {
  const p = id ? state.db.pipeline.find((x) => x.id === id) : {
    company: "", tier: "Tier 3: GCC (Pune/BLR/HYD)", role: "GenAI / AI Application Engineer",
    contact: "", date_sent: isoToday(), stage: "Target", offer_lpa: "", next_action: "",
  };
  openModal(id ? `Edit: ${p.company}` : "Add Target Company", `
    <div class="form-grid">
      <div class="form-field"><label>Company</label><input type="text" id="ppCo" value="${esc(p.company)}" /></div>
      <div class="form-field"><label>Employer Tier</label>
        <select id="ppTr">${["Tier 1: Global Tech / AI Lab","Tier 2: Funded AI Startup","Tier 3: GCC (Pune/BLR/HYD)","Tier 4: SF Partner (Fallback)"].map(t=>`<option value="${t}" ${p.tier===t?"selected":""}>${t}</option>`).join("")}</select>
      </div>
      <div class="form-field"><label>Target Role</label>
        <select id="ppRl">${["GenAI / LLM Engineer","AI Application Engineer","Full Stack AI Engineer","ML + GenAI Engineer","Agentforce / AI Dev (Entry)"].map(r=>`<option value="${r}" ${p.role===r?"selected":""}>${r}</option>`).join("")}</select>
      </div>
      <div class="form-field"><label>Contact / Referral</label><input type="text" id="ppCt" placeholder="Hiring Mgr / Referral / Recruiter" value="${esc(p.contact)}" /></div>
      <div class="form-field"><label>Date Sent</label><input type="date" id="ppDt" value="${esc(p.date_sent)}" /></div>
      <div class="form-field"><label>Stage</label>
        <select id="ppSt">${["Target","Applied","Referral Asked","Screen","Tech/Coding","SysDesign","Final Loop","Offer","Signed","Rejected"].map(s=>`<option value="${s}" ${p.stage===s?"selected":""}>${s}</option>`).join("")}</select>
      </div>
      <div class="form-field"><label>Offer (LPA, INR)</label><input type="number" step="0.5" id="ppLpa" value="${p.offer_lpa}" /></div>
      <div class="form-field"><label>Next Step</label><input type="text" id="ppNx" value="${esc(p.next_action)}" /></div>
    </div>
    <div class="modal-actions"><button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="savePipe(${id ?? "null"})">Save</button></div>
  `);
}

function savePipe(id) {
  const co = document.getElementById("ppCo").value.trim();
  if (!co) { toast("Enter company name"); return; }
  const obj = {
    company: co, tier: document.getElementById("ppTr").value,
    role: document.getElementById("ppRl").value, contact: document.getElementById("ppCt").value,
    date_sent: document.getElementById("ppDt").value, stage: document.getElementById("ppSt").value,
    offer_lpa: document.getElementById("ppLpa").value ? Number(document.getElementById("ppLpa").value) : 0,
    next_action: document.getElementById("ppNx").value,
  };
  if (id) Object.assign(state.db.pipeline.find((x) => x.id === id), obj);
  else {
    const nid = state.db.pipeline.reduce((m, x) => Math.max(m, x.id), 0) + 1;
    state.db.pipeline.unshift({ id: nid, ...obj });
  }
  persist(); closeModal(); toast("💼 Pipeline saved!"); refreshAll();
}

function delPipe(id) {
  state.db.pipeline = state.db.pipeline.filter((x) => x.id !== id);
  persist(); toast("Removed."); refreshAll();
}

function saveSettings() {
  state.db.settings.start_date = document.getElementById("setStart").value;
  state.db.settings.weekly_hrs_target = Number(document.getElementById("setHrs").value || 20);
  state.db.settings.floor_lpa = Number(document.getElementById("setFloor").value || 22);
  state.db.settings.target_lpa = Number(document.getElementById("setTarget").value || 42);
  persist(); toast("⚙ Settings saved!"); refreshAll();
}

function dlBlob(txt, mime, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: mime }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function exportJSON() { dlBlob(JSON.stringify(state.db, null, 2), "application/json", "hybrid_aiml_72w_backup.json"); toast("⬇ Backup downloaded!"); }
function exportCSV() {
  const s = state.db.settings.start_date || "2026-12-28";
  const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const rows = [["#","Phase","Week","Day","Date","Category","Topic","Task","PlannedHrs","Done","ActualHrs","Notes"].join(",")];
  for (const t of state.db.tasks) {
    rows.push([t.id, t.phase, t.week, t.day_name, addDays(s, t.day_offset), t.category, t.topic, t.description, t.planned_hrs, t.done ? "Yes" : "No", t.actual_hrs ?? "", t.notes].map(q).join(","));
  }
  dlBlob(rows.join("\n"), "text/csv", "Hybrid_ML_GenAI_72Week_Roadmap.csv");
  toast("⬇ CSV exported!");
}
function importJSON(ev) {
  const f = ev.target.files && ev.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const p = JSON.parse(String(r.result));
      if (!p || !Array.isArray(p.tasks)) throw new Error("Invalid backup");
      state.db = p; persist(); toast("✓ Backup restored!"); refreshAll();
    } catch (e) { toast("Invalid JSON: " + e.message); }
  };
  r.readAsText(f);
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-tab").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  document.getElementById("btnTheme").addEventListener("click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true));
  document.getElementById("btnQuickBackup").addEventListener("click", exportJSON);
  document.getElementById("btnModalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => { if (e.target.id === "modalBackdrop") closeModal(); });

  document.getElementById("btnTimerDone").addEventListener("click", () => {
    const at = state.db.active_timer; if (!at) return;
    const t = state.db.tasks.find((x) => x.id === at.task_id);
    if (t) {
      const now = new Date();
      const el = Math.max(0.02, Math.round(((now.getTime() - new Date(at.started_at).getTime()) / 3600000) * 100) / 100);
      t.actual_hrs = Math.round(((t.actual_hrs || 0) + el) * 100) / 100;
      t.end_time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
      t.done = 1;
    }
    state.db.active_timer = null; persist(); toast("🎉 Completed & logged!"); refreshAll();
  });
  document.getElementById("btnTimerPause").addEventListener("click", () => {
    const at = state.db.active_timer; if (!at) return;
    const t = state.db.tasks.find((x) => x.id === at.task_id);
    if (t) {
      const now = new Date();
      const el = Math.max(0.02, Math.round(((now.getTime() - new Date(at.started_at).getTime()) / 3600000) * 100) / 100);
      t.actual_hrs = Math.round(((t.actual_hrs || 0) + el) * 100) / 100;
      t.end_time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    }
    state.db.active_timer = null; persist(); toast("⏸ Session hours saved!"); refreshAll();
  });
  document.getElementById("btnTimerCancel").addEventListener("click", () => {
    const at = state.db.active_timer;
    if (at) {
      const t = state.db.tasks.find((x) => x.id === at.task_id);
      if (t && !t.end_time && t.actual_hrs == null) t.start_time = "";
      state.db.active_timer = null; persist();
    }
    toast("Timer cancelled."); refreshAll();
  });

  boot().catch((e) => {
    console.error(e);
    toast("Error loading portal: " + e.message);
  });
});
