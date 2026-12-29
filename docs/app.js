/* Hybrid ML + GenAI 72-Week Career Portal (Salesforce Dev -> ₹42-70 LPA) */

const STORAGE_KEY = "salesforce_hybrid_aiml_v1";

const state = {
  db: null,
  activeView: "hub",
  snapWeek: null,
  roadmap: { phase: "", week: "1", cat: "ALL", status: "ALL", q: "" },
  dsaTab: "dsa",
  dsaFilter: { pattern: "ALL", diff: "ALL", status: "ALL", q: "" },
  sysFilter: "ALL",
  timerInterval: null,
};

const VIEW_META = {
  hub: ["Today & Hub", "Salesforce (3 yrs) -> Hybrid ML + GenAI Engineer (₹42-70 LPA Target)"],
  roadmap: ["72-Week Hybrid Roadmap", "Phases 1-6 (14-18 Months) · Rule of Proof: Learn -> Build -> Explain"],
  brand: ["Brand & Marketing Hub", "Build market visibility in parallel: LinkedIn copy-paste kit + weekly habits"],
  gates: ["Certifications & Phase Proof Gates", "Selective certifications + mandatory Exit Proof Tests per phase"],
  projects: ["4 Flagship Hybrid Projects", "CRM Lead Scoring, LoRA vs RAG, Permission-Aware SF RAG & Hybrid Capstone"],
  dsa: ["DSA & 18 System Designs", "150-200 LeetCode target (+7d revisions) + 9 LLM & 9 Hybrid ML SysDesign cases"],
  pipeline: ["₹42-70L Offer Pipeline & Backup", "Tier 1-4 company targeting, overlapping final rounds, negotiation & JSON/CSV export"],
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
  document.getElementById("sideTasks").textContent = `${st.done} / ${st.total.toLocaleString()} tasks`;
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
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === v));
  document.querySelectorAll(".view").forEach((sec) => sec.classList.toggle("active", sec.id === `view-${v}`));
  const [title, sub] = VIEW_META[v];
  document.getElementById("pageTitle").textContent = title;
  document.getElementById("pageSub").textContent = sub;
  document.getElementById("sidebar").classList.remove("open");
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

function taskCardHTML(t, startStr, todayStr) {
  const dt = addDays(startStr, t.day_offset);
  const isToday = dt === todayStr;
  const isRunning = state.db.active_timer && state.db.active_timer.task_id === t.id;
  const cls = ["task-card"];
  if (t.done) cls.push("is-done");
  else if (isRunning) cls.push("is-running");
  else if (isToday) cls.push("is-today");

  const actTxt = t.actual_hrs != null ? `${Number(t.actual_hrs).toFixed(2)}h actual` : "Not logged";
  const timeTxt = t.start_time ? `(${t.start_time}${t.end_time ? " - " + t.end_time : " running"})` : "";

  return `
    <div class="${cls.join(" ")}">
      <div class="task-main">
        <div class="task-badges">
          <span class="badge badge-teal">${esc(t.category)}</span>
          <span class="badge">${esc(t.day_name)} · ${dt}</span>
          ${isToday && !t.done ? '<span class="badge badge-cyan">TODAY</span>' : ""}
          ${t.done ? '<span class="badge badge-green">✓ Done</span>' : ""}
          ${isRunning ? '<span class="badge badge-amber">⏱ Running</span>' : ""}
        </div>
        <div class="task-topic">${esc(t.topic)}</div>
        <div class="task-desc">${esc(t.description)}</div>
        <div class="task-meta">
          <span>✅ <strong>Done when:</strong> ${esc(t.done_when)}</span>
          <span>⏱ <strong>Plan:</strong> ${Number(t.planned_hrs).toFixed(2)}h · <strong>Actual:</strong> ${actTxt} ${esc(timeTxt)}</span>
          ${t.notes ? `<span>📝 <em>${esc(t.notes)}</em></span>` : ""}
        </div>
      </div>
      <div class="task-btns">
        ${!t.done && !isRunning ? `<button class="btn btn-primary btn-sm" onclick="startTaskTimer(${t.id})">▶ Start Timer</button>` : ""}
        <button class="btn ${t.done ? "btn-outline" : "btn-success"} btn-sm" onclick="toggleTask(${t.id})">${t.done ? "↩ Undo" : "✓ Mark Done"}</button>
        <button class="btn btn-outline btn-sm" onclick="openTaskModal(${t.id})">✎ Log / Note</button>
      </div>
    </div>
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
  const w = 520, h = 205, pL = 34, pB = 30, pT = 14, pR = 10;
  const cW = w - pL - pR, cH = h - pB - pT, slot = cW / 7, bw = 18;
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
    svg += `<rect x="${cx - bw - 2}" y="${pT + cH - hp}" width="${bw}" height="${hp}" rx="3" fill="#0284c7"><title>Planned: ${d.p.toFixed(2)}h</title></rect>`;
    svg += `<rect x="${cx + 2}" y="${pT + cH - ha}" width="${bw}" height="${ha}" rx="3" fill="#0d9488"><title>Actual: ${d.a.toFixed(2)}h</title></rect>`;
    svg += `<text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="11" fill="var(--muted)">${d.label}</text>`;
  });
  svg += `</svg>`;
  return svg;
}

// --- VIEW 1: HUB ---
function renderHub() {
  const st = computeStats();
  const { settings, phases, tasks, weeks, pipeline } = state.db;
  const sw = state.snapWeek || st.currentWeek;
  const wm = weeks.find((w) => w.week === sw);

  const queue = [];
  const seen = new Set();
  tasks.filter((t) => addDays(st.startStr, t.day_offset) === st.todayStr).forEach((t) => { seen.add(t.id); queue.push(t); });
  tasks.filter((t) => t.week === st.currentWeek && !t.done).forEach((t) => {
    if (!seen.has(t.id) && queue.length < 6) { seen.add(t.id); queue.push(t); }
  });

  const bestOffer = pipeline.reduce((mx, p) => Math.max(mx, Number(p.offer_lpa || 0)), 0);

  document.getElementById("view-hub").innerHTML = `
    <div class="alert-banner alert-teal">
      <div>
        <strong>Core Positioning:</strong> <em>"ML + GenAI Engineer | PyTorch, RAG, LLM Evals | Salesforce Developer (3 yrs)"</em>
        <div class="small muted">Rule of Proof: Learn -> Build -> Explain publicly. Do not advance phases until you pass the Exit Proof Test.</div>
      </div>
      <button class="btn btn-primary btn-sm" onclick="switchView('brand')">Open LinkedIn Kit →</button>
    </div>

    <div class="grid-4">
      <div class="kpi-card">
        <div class="kpi-label">72-Week Progress</div>
        <div class="kpi-val">${st.pct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, st.pct)}%"></div></div>
        <div class="kpi-sub" style="margin-top:6px;">${st.done} / ${st.total.toLocaleString()} tasks · Best Streak: ${st.bestStreak}d</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Hours &amp; Weekly Pace</div>
        <div class="kpi-val">${st.aHrs.toFixed(1)}h <span class="muted small">/ ${st.pHrs}h</span></div>
        <div class="kpi-sub">Pace: <strong>${st.pace} hrs/wk</strong> (Target ${settings.weekly_hrs_target}h)</div>
        <div class="kpi-sub">Active study days: ${st.activeDays}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Projects, Certs &amp; DSA</div>
        <div class="kpi-val">${st.prjDone}/4 <span class="muted small">Projects ·</span> ${st.lcSolved} <span class="muted small">DSA</span></div>
        <div class="kpi-sub">${st.certsDone} Certs earned · ${st.sdDone}/18 SysDesigns</div>
        <div class="kpi-sub">${st.overdue > 0 ? `<span style="color:var(--red);font-weight:700;">${st.overdue} DSA revisions due!</span>` : "DSA revisions up to date ✓"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Package Target Bands</div>
        <div class="kpi-val">₹${settings.target_lpa}-${settings.stretch_lpa} <span class="muted small">LPA</span></div>
        <div class="kpi-sub">Step-1 Interim Target: ₹${settings.floor_lpa}-30 LPA</div>
        <div class="kpi-sub">Best Pipeline Offer: <strong>₹${bestOffer} LPA</strong></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">Today &amp; Next Up (Week ${String(st.currentWeek).padStart(2, "0")})</h3>
            <div class="muted small">Start timer before studying, or Mark Done when verified</div>
          </div>
          <button class="btn btn-outline btn-sm" onclick="state.roadmap.week='${st.currentWeek}';switchView('roadmap')">Full Week →</button>
        </div>
        <div class="task-list">${queue.map((t) => taskCardHTML(t, st.startStr, st.todayStr)).join("")}</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Week ${String(sw).padStart(2, "0")}: ${esc(wm ? wm.theme : "")}</h3>
              <div class="muted small">Planned (Blue) vs Actual (Teal) hours by day</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="icon-btn" onclick="state.snapWeek=Math.max(1,state.snapWeek-1);renderHub()">‹</button>
              <button class="icon-btn" onclick="state.snapWeek=Math.min(72,state.snapWeek+1);renderHub()">›</button>
            </div>
          </div>
          ${renderWeekBarSVG(sw)}
        </div>

        <div class="card">
          <div class="card-head">
            <h3 class="card-title">6 Phases &amp; Proof Gates (14-18 Months)</h3>
            <button class="btn btn-ghost btn-sm" onclick="switchView('gates')">View Proof Tests →</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${[1,2,3,4,5,6].map((p) => {
              const pt = tasks.filter((x) => x.phase === p);
              const pd = pt.filter((x) => x.done).length;
              const pct = pt.length ? Math.round((pd / pt.length) * 100) : 0;
              const info = phases[String(p)];
              return `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;">
                    <strong>${esc(info.name)} <span class="muted">(${esc(info.weeks)})</span></strong>
                    <span class="muted">${pd}/${pt.length} (${pct}%)</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- VIEW 2: 72-WEEK ROADMAP ---
function renderRoadmap() {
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

  document.getElementById("view-roadmap").innerHTML = `
    <div class="filter-bar">
      <select id="rmPhase">
        <option value="">All Phases (1-6)</option>
        ${[1,2,3,4,5,6].map((p) => `<option value="${p}" ${f.phase==p?"selected":""}>${esc(phases[String(p)].name)}</option>`).join("")}
      </select>
      <div style="display:flex;align-items:center;gap:4px;">
        <button class="icon-btn" id="rmPrev">‹</button>
        <select id="rmWeek">
          <option value="">All 72 Weeks</option>
          ${weeks.map((w) => `<option value="${w.week}" ${f.week==w.week?"selected":""}>${w.week_label} (P${w.phase})</option>`).join("")}
        </select>
        <button class="icon-btn" id="rmNext">›</button>
      </div>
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
      <input type="text" class="grow" id="rmQ" placeholder="Search RAG, Karpathy, Agentforce, SHAP, MCP..." value="${esc(f.q)}" />
      <button class="btn btn-outline btn-sm" id="rmReset">Reset</button>
    </div>

    ${wm ? `
      <div class="card" style="margin-bottom:16px;background:var(--primary-soft);border-color:transparent;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="small" style="font-weight:700;color:var(--primary);">${esc(wm.phase_name)}</div>
            <h2 style="margin:2px 0 4px;font-size:18px;">${esc(wm.week_label)}: ${esc(wm.theme)}</h2>
            <div class="small muted">🎯 <strong>Deliverable:</strong> ${esc(wm.deliverable)} · ⚡ <strong>DSA Target:</strong> ${wm.dsa_target} · 📣 <strong>Posts Target:</strong> ${wm.posts_target}</div>
          </div>
          <div style="text-align:right;">
            <strong>${filtered.filter((x)=>x.done).length} / ${filtered.length} done</strong>
            <div class="small muted">${filtered.reduce((a,b)=>a+(b.actual_hrs||0),0).toFixed(2)} / ${filtered.reduce((a,b)=>a+b.planned_hrs,0).toFixed(2)} hrs</div>
          </div>
        </div>
      </div>
    ` : `<div class="muted small" style="margin-bottom:10px;">Showing ${filtered.length} tasks</div>`}

    ${Array.from(byDay.entries()).map(([absD, dTasks]) => {
      const s = dTasks[0];
      const dt = addDays(st.startStr, s.day_offset);
      return `
        <div class="day-group">
          <div class="day-header">
            <div><strong>Day ${String(absD).padStart(3,"0")} · ${esc(s.day_name)}</strong> <span class="muted small">${dt} · Week ${String(s.week).padStart(2,"0")}</span></div>
            <div class="small"><strong>${dTasks.filter(x=>x.done).length}/${dTasks.length} done</strong> · ${dTasks.reduce((a,b)=>a+b.planned_hrs,0).toFixed(2)}h planned</div>
          </div>
          <div class="task-list">${dTasks.map((t) => taskCardHTML(t, st.startStr, st.todayStr)).join("")}</div>
        </div>
      `;
    }).join("")}
  `;

  document.getElementById("rmPhase").onchange = (e) => { state.roadmap.phase = e.target.value; state.roadmap.week = ""; renderRoadmap(); };
  document.getElementById("rmWeek").onchange = (e) => { state.roadmap.week = e.target.value; state.roadmap.phase = ""; renderRoadmap(); };
  document.getElementById("rmCat").onchange = (e) => { state.roadmap.cat = e.target.value; renderRoadmap(); };
  document.getElementById("rmStat").onchange = (e) => { state.roadmap.status = e.target.value; renderRoadmap(); };
  document.getElementById("rmQ").oninput = (e) => {
    state.roadmap.q = e.target.value;
    if (e.target.value.trim().length > 1) state.roadmap.week = "";
    clearTimeout(window._rQ); window._rQ = setTimeout(renderRoadmap, 200);
  };
  document.getElementById("rmPrev").onclick = () => { state.roadmap.week = String(Math.max(1, Number(state.roadmap.week || st.currentWeek) - 1)); state.roadmap.phase = ""; renderRoadmap(); };
  document.getElementById("rmNext").onclick = () => { state.roadmap.week = String(Math.min(72, Number(state.roadmap.week || st.currentWeek) + 1)); state.roadmap.phase = ""; renderRoadmap(); };
  document.getElementById("rmReset").onclick = () => { state.roadmap = { phase: "", week: String(st.currentWeek), cat: "ALL", status: "ALL", q: "" }; renderRoadmap(); };
}

// --- VIEW 3: BRAND & MARKETING HUB ---
function renderBrand() {
  const { brand_kit, marketing_weekly } = state.db;
  const doneChk = brand_kit.profile_checklist.filter((x) => x.done).length;
  const chkPct = Math.round((doneChk / brand_kit.profile_checklist.length) * 100);

  const counters = [
    ["posts", "LinkedIn Posts (Target 2-3/wk)"],
    ["comments", "Thoughtful Comments (5-10/wk)"],
    ["articles", "In-Depth Articles (1/mo)"],
    ["demos", "2-3m Demo Videos"],
    ["oss_prs", "Open-Source PRs"],
    ["meetups", "Meetups & Hackathons"],
  ];

  document.getElementById("view-brand").innerHTML = `
    <div class="grid-2">
      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">LinkedIn Profile Setup Checklist</h3>
            <div class="muted small">${doneChk} / ${brand_kit.profile_checklist.length} completed (${chkPct}%)</div>
          </div>
        </div>
        <div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill" style="width:${chkPct}%"></div></div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${brand_kit.profile_checklist.map((item) => `
            <label style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:6px 8px;border-radius:8px;background:var(--surface-2);">
              <input type="checkbox" style="width:auto;" ${item.done ? "checked" : ""} onchange="toggleProfileCheck('${esc(item.id)}')" />
              <span style="${item.done ? "text-decoration:line-through;color:var(--muted);" : ""}">${esc(item.item)}</span>
            </label>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">Cumulative Visibility &amp; Marketing Scoreboard</h3>
            <div class="muted small">Goal by Phase 4-6: 25+ posts, 3-4+ articles, demo clips, 1+ OSS PR</div>
          </div>
        </div>
        <div class="grid-2" style="gap:10px;margin-bottom:0;">
          ${counters.map(([k, lbl]) => `
            <div class="copy-box" style="margin-bottom:0;">
              <div class="small muted">${lbl}</div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
                <strong style="font-size:20px;">${marketing_weekly[k] || 0}</strong>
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

    <div class="grid-2">
      <div class="card">
        <h3 class="card-title" style="margin-bottom:12px;">1-Click Copy: LinkedIn Headlines by Phase</h3>
        ${brand_kit.headlines.map((h, i) => `
          <div class="copy-box">
            <div class="copy-box-head">
              <span class="badge badge-teal">${esc(h.stage)}</span>
              <button class="btn btn-outline btn-sm" onclick="copyText(${i}, 'headline')">📋 Copy</button>
            </div>
            <p class="copy-text"><strong>${esc(h.text)}</strong></p>
          </div>
        `).join("")}

        <div class="copy-box">
          <div class="copy-box-head">
            <span class="badge badge-teal">Top Skills Order</span>
            <button class="btn btn-outline btn-sm" onclick="copyText(0, 'skills')">📋 Copy</button>
          </div>
          <p class="copy-text">${esc(brand_kit.skills_order)}</p>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title" style="margin-bottom:12px;">1-Click Copy: About, Experience &amp; Outreach</h3>
        <div class="copy-box">
          <div class="copy-box-head">
            <span class="badge badge-teal">LinkedIn About Section</span>
            <button class="btn btn-outline btn-sm" onclick="copyText(0, 'about')">📋 Copy</button>
          </div>
          <p class="copy-text small">${esc(brand_kit.about_section)}</p>
        </div>

        <div class="copy-box">
          <div class="copy-box-head">
            <span class="badge badge-teal">Post 1 Starter (Week 1 Intro)</span>
            <button class="btn btn-outline btn-sm" onclick="copyText(0, 'post1')">📋 Copy</button>
          </div>
          <p class="copy-text small">${esc(brand_kit.post1_template)}</p>
        </div>

        <div class="copy-box">
          <div class="copy-box-head">
            <span class="badge badge-teal">Hiring Manager Cold Outreach Template</span>
            <button class="btn btn-outline btn-sm" onclick="copyText(0, 'outreach')">📋 Copy</button>
          </div>
          <p class="copy-text small">${esc(brand_kit.outreach_template)}</p>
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
          <h3 class="card-title">Selective Certifications (2-3 Certs Max — Projects &amp; Interviews Win Offers)</h3>
          <div class="muted small">Always verify current exam names &amp; retirement dates on official Salesforce / AWS / Microsoft pages before booking.</div>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:0;">
        ${certifications.map((c) => {
          const b = c.status === "Certified" ? "badge-green" : c.status === "Studying" || c.status === "Booked" ? "badge-amber" : "badge-teal";
          return `
            <div class="copy-box" style="margin-bottom:0;">
              <div class="copy-box-head">
                <span class="badge ${b}">${esc(c.priority)} · ${esc(c.target_phase)}</span>
                <select style="width:auto;" onchange="updateCertStatus('${esc(c.id)}', this.value)">
                  ${["Not started","Studying","Booked","Certified","Skipped"].map((s)=>`<option value="${s}" ${c.status===s?"selected":""}>${s}</option>`).join("")}
                </select>
              </div>
              <div style="font-weight:700;font-size:15px;margin-bottom:4px;">${esc(c.name)}</div>
              <div class="small muted">${esc(c.why)}</div>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-head">
        <div>
          <h3 class="card-title">Rule of Proof: 6 Mandatory Phase Exit Tests</h3>
          <div class="muted small">Do not advance to the next phase until you can check off every proof test item cleanly.</div>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:0;">
        ${[1,2,3,4,5,6].map((p) => {
          const ph = phases[String(p)];
          const checkedCount = ph.proof_test.filter((_, idx) => proof_passed[`p${p}_${idx}`]).length;
          const allPass = checkedCount === ph.proof_test.length;
          return `
            <div class="copy-box" style="margin-bottom:0;border-left:4px solid ${allPass ? "var(--green)" : "var(--primary)"};">
              <div class="copy-box-head">
                <strong>${esc(ph.name)} (${esc(ph.weeks)})</strong>
                <span class="badge ${allPass ? "badge-green" : "badge-amber"}">${checkedCount}/${ph.proof_test.length} Passed</span>
              </div>
              <div class="small muted" style="margin-bottom:8px;">${esc(ph.goal)}</div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${ph.proof_test.map((pt, idx) => {
                  const key = `p${p}_${idx}`;
                  const ok = !!proof_passed[key];
                  return `
                    <label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;font-size:12.5px;">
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

// --- VIEW 5: 4 HYBRID PROJECTS ---
function renderProjects() {
  const { projects } = state.db;
  document.getElementById("view-projects").innerHTML = `
    <div class="alert-banner alert-teal">
      <span><strong>What Commands ₹42-70 LPA:</strong> Put numbers in every project — e.g. <em>"Reduced hallucination rate from 18% to 6% using reranking &amp; citation checks"</em> or <em>"Cut cost per query 40% via model routing"</em>.</span>
    </div>
    <div class="grid-2">
      ${projects.map((p) => {
        const bCls = (p.status === "Shipped" || p.status === "Deployed") ? "badge-green" : p.status === "In progress" ? "badge-amber" : "badge-teal";
        return `
          <div class="card">
            <div class="card-head">
              <span class="badge badge-teal">${esc(p.id)} · ${esc(p.phase)}</span>
              <span class="badge ${bCls}">${esc(p.status)}</span>
            </div>
            <h3 style="margin:0 0 6px;font-size:16px;">${esc(p.name)}</h3>
            <div class="small muted" style="margin-bottom:6px;">🛠 <strong>Stack:</strong> ${esc(p.stack)}</div>
            <div class="small" style="margin-bottom:6px;">💡 <strong>Why It Wins:</strong> ${esc(p.proof_focus)}</div>
            <div class="small" style="margin-bottom:8px;">🎯 <strong>Target Metric:</strong> ${esc(p.target_metric)}</div>
            ${p.actual_metric ? `<div class="small" style="color:var(--green-text);font-weight:700;margin-bottom:8px;">📈 Actual: ${esc(p.actual_metric)}</div>` : ""}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px;">
              <div class="small">
                ${p.repo_url ? `<a href="${esc(p.repo_url)}" target="_blank">GitHub ↗</a>` : ""}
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
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px;">
              <span>${esc(x.p)}</span><span>${x.sol}/${x.tot}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${x.pct}%"></div></div>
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
                  <td>${r.time_min ? `${r.time_min}m` : "—"}</td>
                  <td>${r.revisit_date || "—"} ${isSolved(r) ? `<div><span class="badge ${rCls}">${rs}</span></div>` : ""}</td>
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
                <td><strong>${esc(s.id)}</strong></td>
                <td><span class="badge badge-teal">${esc(s.category)}</span></td>
                <td class="small">${esc(s.when)}</td>
                <td><strong>${esc(s.name)}</strong></td>
                <td class="small muted">${esc(s.tradeoffs)}</td>
                <td><span class="badge ${s.practiced==="Yes"?"badge-green":"badge"}">${esc(s.practiced)}</span></td>
                <td><span class="badge ${s.mocked==="Yes"?"badge-green":"badge"}">${esc(s.mocked)}</span></td>
                <td>${s.confidence ? `${s.confidence}/5` : "—"}</td>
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
      <div class="kpi-card"><div class="kpi-label">Target Companies</div><div class="kpi-val">${pipeline.length} <span class="muted small">/ 50</span></div><div class="kpi-sub">Tier 1-3 Focus (Tier 4 fallback)</div></div>
      <div class="kpi-card"><div class="kpi-label">Active Loops</div><div class="kpi-val">${activeCount}</div><div class="kpi-sub">Batch final rounds to overlap!</div></div>
      <div class="kpi-card"><div class="kpi-label">Offers in Hand</div><div class="kpi-val">${offerCount}</div><div class="kpi-sub">2-3 competing offers = +20-40%</div></div>
      <div class="kpi-card"><div class="kpi-label">Best Offer (LPA)</div><div class="kpi-val">₹${best} LPA</div><div class="kpi-sub">Target: ₹${settings.target_lpa}-${settings.stretch_lpa} LPA</div></div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="card-title" style="margin-bottom:10px;">Target Employer Tiers (Apply Tiers 1-3 First)</h3>
        <ul class="small" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          <li><strong>Tier 1 (Highest Pay + RSUs):</strong> Global Tech &amp; AI Labs (Google, Atlassian, Uber, Adobe, Salesforce, Databricks) — high bar, aim ₹42-70 LPA Hybrid.</li>
          <li><strong>Tier 2 (Fastest Growth + ESOPs):</strong> Funded AI Startups &amp; SaaS Unicorns — reward deployed evals &amp; end-to-end shipping.</li>
          <li><strong>Tier 3 (Best Pay/Attainability Balance):</strong> US/EU GCCs in Pune, Bangalore &amp; Hyderabad — value enterprise CRM/data depth (₹22-35L+ step-1).</li>
          <li><strong>Tier 4 (Fallback Only):</strong> Salesforce Partners (Accenture, Deloitte, Slalom) — Agentforce entry route, lower ceiling.</li>
        </ul>
      </div>
      <div class="card">
        <h3 class="card-title" style="margin-bottom:10px;">Negotiation Rules (+20-40% Leverage)</h3>
        <ul class="small" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          <li><strong>Start applying in Phase 4 (Month 4+ / W47)</strong> once Permission-Aware SF RAG (P3) is live—never wait to feel 100% ready.</li>
          <li><strong>Time applications in waves</strong> so 3-4 final rounds land in the same 2-week window.</li>
          <li><strong>Never share your current Salesforce CTC first:</strong> anchor on role scope &amp; market range (verify current bands on Levels.fyi / Glassdoor / Naukri).</li>
          <li><strong>Negotiate the full package:</strong> Base + Joining Bonus + ESOP/RSU + Level/Title.</li>
        </ul>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div class="card-head">
        <div>
          <h3 class="card-title">30-50 Company Outreach &amp; Interview Pipeline</h3>
          <div class="muted small">Track hiring managers, referrals, +7d follow-ups &amp; competing offers</div>
        </div>
        <button class="btn btn-primary" onclick="openPipelineModal(null)">+ Add Target Company</button>
      </div>
      ${pipeline.length === 0 ? `
        <div class="alert-banner alert-teal">
          <span>Build your 30-50 target list (GCCs, funded AI startups, Salesforce AI, global product firms) here.</span>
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
                    <td class="small">${p.date_sent ? addDays(p.date_sent, 7) : "—"}</td>
                    <td><strong>${p.offer_lpa ? `₹${p.offer_lpa}L` : "—"}</strong></td>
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
        <p class="small muted">All changes save automatically in your browser (<code>localStorage</code>). Export JSON to sync across phone and laptop, or export CSV for Excel.</p>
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
  document.querySelectorAll(".nav-item").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  document.getElementById("btnMenu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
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
