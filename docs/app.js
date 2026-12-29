/* CareerOS SINGULARITY — Holographic Spatial OS, 3D Fibonacci Core, Transformer/QLoRA Lab, Live RAG & Auto-Graded AI Mock */

const STORAGE_KEY = "salesforce_hybrid_aiml_v1";

const state = {
  db: null,
  activeView: "hub",
  snapWeek: 1,
  heatBlock: 0,
  simHrs: 20,
  showCompletedToday: false,
  copilotMode: "plan",
  copilotTraceOpen: false,
  copilotTimer: null,
  activeTrajIdx: null,
  sphereRaf: null,
  sphereRot: { x: 0.35, y: 0.4, drag: false, lx: 0, ly: 0 },
  waveRaf: null,
  micActive: false,
  recognition: null,
  rmPhase: 1,
  rmWeek: 1,
  rmDay: "ALL",
  rmMode: "list",
  rmCat: "ALL",
  rmStat: "ALL",
  rmQ: "",
  dragTaskId: null,
  proveTab: "projects",
  ragMode: "apex",
  ragQueryIdx: 0,
  ragStep: 4,
  ragRunning: false,
  ragTimer: null,
  ragBpeText: "Case #402 escalated: Apex BillingQueue hit UNABLE_TO_LOCK_ROW — summarize RBAC trace.",
  ragQpsK: 50,
  attnPromptIdx: 0,
  attnHeadIdx: 0,
  attnTemp: 0.9,
  attnHover: null,
  loraSizeB: 8,
  loraMode: "qlora",
  loraRank: 16,
  gdDeg: 6,
  gdLambda: 0.0,
  gdLr: 0.14,
  gdEpochs: 0,
  gdWeights: null,
  sqlPresetIdx: 0,
  sqlQuery: "SELECT source, COUNT(*) AS leads, SUM(amount) AS pipeline, AVG(amount) AS avg_deal FROM crm_leads GROUP BY source ORDER BY pipeline DESC",
  sysComposerOpen: true,
  sysActiveId: "SD-01",
  sysNodes: { gw: true, cache: true, acl: true, hybrid: true, rerank: true, router: true, guard: false, obs: true },
  devlogTab: "li",
  practiceTab: "dsa",
  cardCat: "ALL",
  cardIdx: 0,
  cardFlipped: false,
  mockCat: "ALL",
  mockIdx: 0,
  mockDraft: "",
  mockGrade: null,
  mockShowRubric: false,
  mockSecLeft: 900,
  mockRunning: false,
  mockInterval: null,
  careerTab: "brand",
  headlineIdx: 0,
  themeCat: "All",
  themeSearch: "",
  dsaFilter: { pattern: "ALL", diff: "ALL", status: "ALL", q: "" },
  sysFilter: "ALL",
  ctcCalc: { base: 24, bonus: 3, equity4y: 20 },
  timerInterval: null,
  zenOpen: false,
  audioMode: "off",
  audioCtx: null,
  audioNodes: [],
};

const th = (id, name, icon, cat, p, p2, pd, p2d, bgL, bgD, s1, s2, s3, rgbL, rgbD) => ({
  id, name, icon, cat, vibe: `${cat} Spectrum`, p, p2, pd, p2d, bgL, bgD,
  spot: `linear-gradient(135deg,${s1} 0%,${s2} 48%,${s3} 100%)`, rgbL, rgbD,
});

const THEMES = [
  // Neon Cyber (10)
  th("prism", "Prism Aurora", "💠", "Neon Cyber", "#4338ca", "#0284c7", "#38bdf8", "#818cf8", "#e3ebff", "#030610", "#0c1033", "#312e81", "#0284c7", "67, 56, 202", "56, 189, 248"),
  th("emerald", "Emerald Core", "🛸", "Neon Cyber", "#047857", "#0891b2", "#34d399", "#22d3ee", "#e2f7f2", "#020e0d", "#052e2b", "#065f46", "#0369a1", "5, 150, 105", "52, 211, 153"),
  th("crimson", "Nebula Pulse", "🔮", "Neon Cyber", "#7c3aed", "#db2777", "#f472b6", "#a78bfa", "#f3e8ff", "#0d0417", "#1f0a2b", "#5b21b6", "#be185d", "192, 38, 211", "244, 114, 182"),
  th("cybercyan", "Cyber Cyan", "⚡", "Neon Cyber", "#0369a1", "#2563eb", "#22d3ee", "#60a5fa", "#e0f2fe", "#020814", "#04132b", "#0c4a6e", "#1d4ed8", "2, 132, 199", "34, 211, 238"),
  th("matrix", "Synth Matrix", "🔋", "Neon Cyber", "#15803d", "#0d9488", "#4ade80", "#2dd4bf", "#dcfce7", "#010b04", "#03190a", "#14532d", "#0f766e", "21, 128, 61", "74, 222, 128"),
  th("tron", "Tron Grid", "🔵", "Neon Cyber", "#0284c7", "#06b6d4", "#38bdf8", "#67e8f9", "#e0f7ff", "#010812", "#031528", "#075985", "#0e7490", "2, 132, 199", "56, 189, 248"),
  th("hyperaqua", "Hyper Aqua", "🧪", "Neon Cyber", "#0f766e", "#0284c7", "#2dd4bf", "#38bdf8", "#dffaf6", "#020d10", "#042624", "#0f766e", "#0369a1", "15, 118, 110", "45, 212, 191"),
  th("laserblue", "Orbital Cobalt", "🛰", "Neon Cyber", "#1d4ed8", "#4f46e5", "#60a5fa", "#818cf8", "#e5edff", "#030716", "#09143c", "#1e3a8a", "#4338ca", "29, 78, 216", "96, 165, 250"),
  th("plasma", "Plasma Volt", "🌩", "Neon Cyber", "#4f46e5", "#0891b2", "#a5b4fc", "#22d3ee", "#eaecff", "#050718", "#101238", "#3730a3", "#0e7490", "79, 70, 229", "165, 180, 252"),
  th("holoteal", "Holo Teal", "🧊", "Neon Cyber", "#0e7490", "#059669", "#5eead4", "#34d399", "#e2f8f8", "#020b0e", "#062229", "#0e7490", "#047857", "14, 116, 144", "94, 234, 212"),
  // Precious & Gold (8)
  th("goldlux", "Obsidian Gold", "👑", "Precious & Gold", "#a16207", "#4338ca", "#facc15", "#fbbf24", "#fef3c7", "#090803", "#181205", "#422006", "#312e81", "161, 98, 7", "250, 204, 21"),
  th("copper", "Cyber Bronze", "🪙", "Precious & Gold", "#b45309", "#0f766e", "#fbbf24", "#2dd4bf", "#fef0db", "#100803", "#211104", "#78350f", "#0f766e", "180, 83, 9", "251, 191, 36"),
  th("champagne", "Champagne Luxe", "🥂", "Precious & Gold", "#92400e", "#b45309", "#fde68a", "#fbbf24", "#fef6e4", "#0d0904", "#241908", "#78350f", "#92400e", "146, 64, 14", "253, 230, 138"),
  th("rosegold", "Rose Gold", "🌹", "Precious & Gold", "#9d174d", "#b45309", "#fda4af", "#fbbf24", "#fceef2", "#12060a", "#2b0b18", "#831843", "#78350f", "157, 23, 77", "253, 164, 175"),
  th("platinum", "Platinum Mist", "💍", "Precious & Gold", "#475569", "#0284c7", "#e2e8f0", "#7dd3fc", "#eef2f7", "#06080d", "#121722", "#334155", "#0369a1", "71, 85, 105", "226, 232, 240"),
  th("ambercrown", "Amber Crown", "🔶", "Precious & Gold", "#b45309", "#9a3412", "#fcd34d", "#fb923c", "#ffedd5", "#110702", "#261204", "#9a3412", "#b45309", "180, 83, 9", "252, 211, 77"),
  th("brushedbrass", "Imperial Brass", "🏺", "Precious & Gold", "#854d0e", "#365314", "#eab308", "#a3e635", "#fef9c3", "#0a0802", "#1f1804", "#713f12", "#3f6212", "133, 77, 14", "234, 179, 8"),
  th("diamond", "Diamond Ice", "💎", "Precious & Gold", "#1e40af", "#0891b2", "#bae6fd", "#a5f3fc", "#edf7ff", "#040914", "#0a1733", "#1e3a8a", "#0e7490", "30, 64, 175", "186, 230, 253"),
  // Cosmic & Violet (9)
  th("royal", "Royal Amethyst", "💜", "Cosmic & Violet", "#6d28d9", "#4f46e5", "#c084fc", "#818cf8", "#ede9fe", "#080314", "#180838", "#4c1d95", "#3730a3", "109, 40, 217", "192, 132, 252"),
  th("ultraviolet", "Ultraviolet", "🎆", "Cosmic & Violet", "#a21caf", "#2563eb", "#e879f9", "#38bdf8", "#fae8ff", "#0e0314", "#240633", "#701a75", "#1d4ed8", "162, 28, 175", "232, 121, 249"),
  th("quantum", "Quantum Plum", "🌀", "Cosmic & Violet", "#7e22ce", "#be185d", "#d8b4fe", "#f472b6", "#f5ecff", "#0b0312", "#200733", "#581c87", "#9d174d", "126, 34, 206", "216, 180, 254"),
  th("singularity", "Void Violet", "🌌", "Cosmic & Violet", "#5b21b6", "#1d4ed8", "#a78bfa", "#60a5fa", "#ece8ff", "#040210", "#110829", "#4c1d95", "#1e3a8a", "91, 33, 182", "167, 139, 250"),
  th("astral", "Astral Lavender", "✨", "Cosmic & Violet", "#6d28d9", "#0891b2", "#c4b5fd", "#67e8f9", "#f0edff", "#060412", "#171138", "#5b21b6", "#0e7490", "109, 40, 217", "196, 181, 253"),
  th("midnight", "Starlight Indigo", "🌙", "Cosmic & Violet", "#3730a3", "#1e40af", "#818cf8", "#38bdf8", "#e6eaff", "#020412", "#090c2b", "#312e81", "#1e40af", "55, 48, 163", "129, 140, 248"),
  th("supernova", "Supernova Berry", "💫", "Cosmic & Violet", "#86198f", "#4338ca", "#f0abfc", "#818cf8", "#fdf0ff", "#100314", "#28072b", "#701a75", "#3730a3", "134, 25, 143", "240, 171, 252"),
  th("orchard", "Dark Mulberry", "🍇", "Cosmic & Violet", "#6b21a8", "#9d174d", "#d8b4fe", "#fb7185", "#f6ecfa", "#0d0311", "#23072b", "#581c87", "#831843", "107, 33, 168", "216, 180, 254"),
  th("iris", "Iris Core", "🧿", "Cosmic & Violet", "#4f46e5", "#7c3aed", "#818cf8", "#c084fc", "#e8e9ff", "#040414", "#100e36", "#4338ca", "#6d28d9", "79, 70, 229", "129, 140, 248"),
  // Fiery & Sunset (9)
  th("solarflare", "Solar Flare", "☀️", "Fiery & Sunset", "#c2410c", "#d97706", "#fbbf24", "#fb923c", "#fff1e0", "#120702", "#2a0f04", "#9a3412", "#b45309", "217, 119, 6", "251, 191, 36"),
  th("volcano", "Volcanic Lava", "🌋", "Fiery & Sunset", "#b91c1c", "#ea580c", "#f87171", "#fb923c", "#fee2e2", "#120303", "#290606", "#7f1d1d", "#c2410c", "220, 38, 38", "248, 113, 113"),
  th("sunset", "Synth Sunset", "🌅", "Fiery & Sunset", "#e11d48", "#d97706", "#fb7185", "#fcd34d", "#ffe4e6", "#13050d", "#2a0819", "#9f1239", "#b45309", "225, 29, 72", "251, 113, 133"),
  th("blossom", "Sakura Rose", "🌸", "Fiery & Sunset", "#be185d", "#9333ea", "#fb7185", "#e879f9", "#fce7f3", "#14040c", "#2e071d", "#9d174d", "#6b21a8", "219, 39, 119", "251, 113, 133"),
  th("magenta", "Electric Rose", "🎀", "Fiery & Sunset", "#db2777", "#e11d48", "#f472b6", "#fb7185", "#fce7f3", "#14030d", "#2e051d", "#be185d", "#9f1239", "219, 39, 119", "244, 114, 182"),
  th("crimsonfire", "Phoenix Red", "🔥", "Fiery & Sunset", "#dc2626", "#b91c1c", "#fca5a5", "#f87171", "#fee8e8", "#130304", "#2e0507", "#991b1b", "#c2410c", "220, 38, 38", "252, 165, 165"),
  th("tangerine", "Tangerine Pulse", "🍊", "Fiery & Sunset", "#ea580c", "#db2777", "#fdba74", "#f472b6", "#fff0e5", "#130702", "#2b1204", "#c2410c", "#be185d", "234, 88, 12", "253, 186, 116"),
  th("scarlet", "Crimson Lantern", "🏮", "Fiery & Sunset", "#991b1b", "#be185d", "#f87171", "#f472b6", "#fee9ea", "#110305", "#29050b", "#7f1d1d", "#9d174d", "153, 27, 27", "248, 113, 113"),
  th("peach", "Coral Peach", "🍑", "Fiery & Sunset", "#c2410c", "#e11d48", "#fda4af", "#fdba74", "#ffece6", "#140605", "#2b0d09", "#9a3412", "#be123c", "194, 65, 12", "253, 164, 175"),
  // Botanical & Oceanic (10)
  th("arctic", "Arctic Frost", "❄️", "Botanical & Ocean", "#1d4ed8", "#0891b2", "#7dd3fc", "#a5f3fc", "#e6f4fa", "#040b14", "#08192d", "#1e3a8a", "#0e7490", "29, 78, 216", "125, 211, 252"),
  th("mintnova", "Mint Nova", "🌿", "Botanical & Ocean", "#0d9488", "#16a34a", "#5eead4", "#4ade80", "#dcfce7", "#02100b", "#05261e", "#0f766e", "#15803d", "13, 148, 136", "94, 234, 212"),
  th("oceanic", "Deep Oceanic", "🌊", "Botanical & Ocean", "#0f766e", "#1d4ed8", "#2dd4bf", "#60a5fa", "#dff6f9", "#020b14", "#041c2c", "#0f766e", "#1e40af", "15, 118, 110", "45, 212, 191"),
  th("forest", "Alpine Pine", "🌲", "Botanical & Ocean", "#166534", "#0369a1", "#86efac", "#38bdf8", "#e3f5ea", "#030c06", "#041c0d", "#166534", "#0369a1", "22, 101, 52", "134, 239, 172"),
  th("glacial", "Glacial Bay", "🗻", "Botanical & Ocean", "#0369a1", "#0f766e", "#7dd3fc", "#5eead4", "#e3f6fb", "#030b12", "#061b29", "#0369a1", "#0f766e", "3, 105, 161", "125, 211, 252"),
  th("emeraldreef", "Turquoise Reef", "🪸", "Botanical & Ocean", "#0891b2", "#059669", "#67e8f9", "#6ee7b7", "#e0fbfc", "#020f12", "#042329", "#0e7490", "#047857", "8, 145, 178", "103, 232, 249"),
  th("sage", "Zen Sage", "🍃", "Botanical & Ocean", "#3f6212", "#0f766e", "#bef264", "#5eead4", "#ecf7df", "#060d03", "#101f07", "#365314", "#0f766e", "63, 98, 18", "190, 242, 100"),
  th("moss", "Neon Moss", "🌵", "Botanical & Ocean", "#4d7c0f", "#15803d", "#a3e635", "#4ade80", "#ecfccb", "#050d02", "#122405", "#3f6212", "#166534", "77, 124, 15", "163, 230, 53"),
  th("pacific", "Pacific Surge", "⚓", "Botanical & Ocean", "#1e40af", "#0f766e", "#93c5fd", "#2dd4bf", "#e4f0ff", "#030814", "#081430", "#1e3a8a", "#0f766e", "30, 64, 175", "147, 197, 253"),
  th("aurora", "Borealis Green", "☘️", "Botanical & Ocean", "#059669", "#4f46e5", "#6ee7b7", "#818cf8", "#e3fbf1", "#020e09", "#052619", "#047857", "#3730a3", "5, 150, 105", "110, 231, 183"),
  // Architectural & Monolith (8)
  th("titanium", "Titanium Steel", "🛡", "Architectural", "#334155", "#0284c7", "#cbd5e1", "#38bdf8", "#e2e8f0", "#070b12", "#0f172a", "#1e293b", "#0369a1", "51, 65, 85", "148, 163, 184"),
  th("obsidian", "Obsidian Carbon", "🖤", "Architectural", "#1e293b", "#475569", "#e2e8f0", "#94a3b8", "#e5e9f0", "#030407", "#090b10", "#1e293b", "#334155", "30, 41, 59", "203, 213, 225"),
  th("gunmetal", "Gunmetal Chrome", "⚙️", "Architectural", "#374151", "#6d28d9", "#d1d5db", "#a78bfa", "#eaecf0", "#06070a", "#111827", "#374151", "#4c1d95", "55, 65, 81", "209, 213, 219"),
  th("nordic", "Nordic Slate", "🏔", "Architectural", "#475569", "#0f766e", "#cbd5e1", "#2dd4bf", "#e7edf3", "#05090e", "#0f172a", "#334155", "#0f766e", "71, 85, 105", "203, 213, 225"),
  th("silver", "Mercury Silver", "🪙", "Architectural", "#4b5563", "#2563eb", "#e5e7eb", "#60a5fa", "#eceef2", "#07080d", "#111827", "#374151", "#1d4ed8", "75, 85, 99", "229, 231, 235"),
  th("cobaltsteel", "Cobalt Alloy", "🔩", "Architectural", "#1e3a8a", "#475569", "#93c5fd", "#cbd5e1", "#e5ecf7", "#040710", "#0b1426", "#1e3a8a", "#334155", "30, 58, 138", "147, 197, 253"),
  th("graphite", "Warm Graphite", "⬛", "Architectural", "#44403c", "#b45309", "#d6d3d1", "#fbbf24", "#edeae6", "#090807", "#1c1917", "#44403c", "#78350f", "68, 64, 60", "214, 211, 209"),
  th("pearl", "Astral Pearl", "🤍", "Architectural", "#4338ca", "#475569", "#e0e7ff", "#94a3b8", "#f1f5f9", "#060812", "#1e1b4b", "#334155", "#0e7490", "67, 56, 202", "224, 231, 255"),
];

const DAY_NAMES = [
  "Day 1 (Mon)",
  "Day 2 (Tue)",
  "Day 3 (Wed)",
  "Day 4 (Thu)",
  "Day 5 (Fri)",
  "Day 6 (Sat)",
  "Day 7 (Sun)",
];

const PROJECT_FLOWS = {
  "HP-1": ["CRM Lead CSV", "XGBoost + SHAP", "FastAPI + Docker"],
  "HP-2": ["LoRA / QLoRA", "vs Hybrid RAG", "Latency & Cost Matrix"],
  "HP-3": ["SF Cases + KB", "RBAC Rerank RAG", "Precision / Halluc. Evals"],
  "HP-4": ["Churn Predict", "Multi-Agent Loop", "Next.js Stream + CI"],
};

const TRAJECTORY_POINTS = [
  { p: 1, week: 6, label: "P1 Python API", lpa: 15, band: "₹14–18 LPA", skill: "FastAPI + Async SF REST + Docker + CI" },
  { p: 2, week: 20, label: "P2 Hybrid ML", lpa: 22, band: "₹20–26 LPA", skill: "XGBoost + SHAP + MLflow + Agentforce" },
  { p: 3, week: 34, label: "P3 Transformers", lpa: 30, band: "₹26–34 LPA", skill: "PyTorch mini-GPT + LoRA vs RAG Eval" },
  { p: 4, week: 50, label: "P4 RAG & Evals", lpa: 42, band: "₹36–48 LPA", skill: "Permission-Aware CRM RAG + MCP + Evals" },
  { p: 5, week: 62, label: "P5 MLOps Cap.", lpa: 56, band: "₹46–60 LPA", skill: "Next.js Stream + Drift + Multi-Agent" },
  { p: 6, week: 72, label: "P6 ₹42–70L Offer", lpa: 68, band: "₹52–70+ LPA", skill: "180+ DSA + 18 SysDesign + Competing Loops" },
];

const RAG_QUERIES = [
  {
    q: "Why did Enterprise Case #402 escalate despite Tier-1 SLA?",
    user: "Role: APAC_Support_Lead (Sharing: AccountShare + CaseTeam)",
    chunkHit: "KB-1094 · Apex Billing Queue Timeout Patch + Case #402 Escalation Log",
    naiveFail: "Pulled unrelated NorthAmerica Opportunity note (leaked restricted record #889) & missed exact Apex timeout error code.",
    apexTrace: "Pre-filtered 14,200 vectors to 612 CaseShare-authorized chunks -> RRF merged lexical code 'UNABLE_TO_LOCK_ROW' -> BGE Reranker promoted KB-1094 to #1 (0.94 conf).",
    aclFilter: '{ "and": [ { "OrgId": "00D5g00000APEX" }, { "OwnerOrShared": ["005_APAC_LEAD", "Grp_Tier2"] }, { "Object": "Case|Knowledge" } ] }',
  },
  {
    q: "Apex sharing rules on Account team vs public Knowledge articles",
    user: "Role: Partner_AE_EMEA (Sharing: Public KB + Owned Accounts only)",
    chunkHit: "SF-Security-04 · OWD Private Sharing Model & Apex Managed Sharing",
    naiveFail: "Hallucinated deprecated `without sharing` workaround because naive embedding matched generic Apex trigger blog posts.",
    apexTrace: "RBAC ACL stripped private competitor deals -> Hybrid BM25 matched exact `AccountShare.RowCause` token -> Citation verifier anchored all 3 claims to SF-Security-04.",
    aclFilter: '{ "and": [ { "OrgId": "00D5g00000APEX" }, { "Visibility": ["Public_KB", "Owner:005_EMEA"] }, { "IsArchived": false } ] }',
  },
  {
    q: "Compare Q3 SaaS churn risk drivers vs support SLA breaches",
    user: "Role: VP_Customer_Success (Sharing: Full Analytics + Churn Model)",
    chunkHit: "ML-SHAP-Q3 · Renewal Churn Drivers + SLA Breach Cohort SQL",
    naiveFail: "Synthesized average latency from Q1 PDF without flagging executive-sponsor churn SHAP interaction (+0.38 log-odds).",
    apexTrace: "Semantic cache warm hit skipped redundant triage -> Model Router dispatched dense analytics to Sonnet-class synthesizer with strict schema citation check.",
    aclFilter: '{ "and": [ { "RoleHierarchy": "VP_CS_ALL" }, { "FiscalQuarter": "FY26-Q3" }, { "PII_Mask": true } ] }',
  },
];

const RAG_MODES = {
  naive: {
    name: "Naive Top-K Vector",
    badge: "Baseline Tutorial",
    recall: "0.61",
    halluc: "18.0%",
    latency: "310 ms",
    cost: "$2.40",
    stages: [
      { title: "1. Query Ingest", sub: "Raw prompt -> single Dense Embedding (No ACL check)" },
      { title: "2. Vector Scan", sub: "Naive Cosine Top-K (misses exact IDs & Apex symbols)" },
      { title: "3. Prompt Stuffing", sub: "No reranking; noisy chunks compete in middle context" },
      { title: "4. Unverified Gen", sub: "No citation gate or abstention; 18% hallucination rate" },
    ],
  },
  hybrid: {
    name: "Hybrid BM25 + Dense + RRF",
    badge: "Mid-Tier Search",
    recall: "0.74",
    halluc: "11.2%",
    latency: "420 ms",
    cost: "$2.65",
    stages: [
      { title: "1. Query Rewrite", sub: "Multi-query expansion + lexical keyword extraction" },
      { title: "2. Hybrid RRF", sub: "BM25 + Dense Vector fused via Reciprocal Rank Fusion" },
      { title: "3. Top-15 Context", sub: "Ranked lexical + semantic hits; coarse truncation" },
      { title: "4. Soft Guardrail", sub: "Basic source links, no sharing-model enforcement" },
    ],
  },
  apex: {
    name: "Hybrid + RBAC Sharing + Cross-Encoder",
    badge: "₹42–70L Production",
    recall: "0.86",
    halluc: "5.1%",
    latency: "490 ms",
    cost: "$1.85",
    stages: [
      { title: "1. Cache + RBAC Scope", sub: "Redis semantic cache + mandatory SF ACL pre-filter" },
      { title: "2. Hybrid Candidate", sub: "Prefiltered BM25 + Dense RRF (Top-50 high recall)" },
      { title: "3. BGE Cross-Encoder", sub: "Reranks 50 -> Top-5; cascaded small->frontier route" },
      { title: "4. Grounded Eval", sub: "Strict citation verifier + abstention -> 5.1% halluc." },
    ],
  },
};

const ATTN_SCENARIOS = [
  {
    name: "CRM Root-Cause Prompt",
    tokens: ["Case", "#402", "failed", "due", "to", "Apex", "lock"],
    heads: [
      { name: "H1 · Causal Link", scores: [
        [2.6,1.1,0.4,0.2,0.1,0.3,0.4],
        [2.2,2.8,0.6,0.2,0.1,0.4,0.5],
        [1.4,0.8,2.1,1.6,0.4,1.9,2.7],
        [0.4,0.3,1.8,2.4,1.2,1.1,1.3],
        [0.3,0.2,0.9,1.7,2.1,1.5,1.2],
        [0.5,0.4,1.2,0.5,0.3,3.1,2.8],
        [0.8,0.6,2.4,0.9,0.4,2.6,3.2],
      ]},
      { name: "H2 · CRM Entity Link", scores: [
        [3.1,2.7,0.5,0.2,0.1,1.8,1.1],
        [2.9,3.2,0.4,0.2,0.1,1.4,0.9],
        [1.1,1.0,2.5,0.8,0.3,1.6,1.8],
        [0.5,0.4,1.4,2.2,0.9,0.7,0.8],
        [0.4,0.3,0.8,1.3,2.0,1.2,1.1],
        [1.9,1.3,0.9,0.3,0.2,3.0,1.7],
        [1.4,1.1,2.1,0.6,0.2,2.2,2.9],
      ]},
      { name: "H3 · Next-Token Decode", scores: [
        [2.9,0.0,0.0,0.0,0.0,0.0,0.0],
        [2.1,2.7,0.0,0.0,0.0,0.0,0.0],
        [1.5,1.9,2.4,0.0,0.0,0.0,0.0],
        [0.4,0.5,2.5,2.1,0.0,0.0,0.0],
        [0.2,0.3,1.2,2.4,2.0,0.0,0.0],
        [1.4,0.8,1.8,0.9,1.1,2.8,0.0],
        [1.1,0.7,2.6,1.1,0.6,2.9,3.0],
      ], causalMask: true },
    ],
  },
  {
    name: "LoRA Adapter Math",
    tokens: ["QLoRA", "freezes", "W0", "and", "trains", "B", "x A"],
    heads: [
      { name: "H1 · Structural Map", scores: [
        [2.9,1.8,2.1,0.4,1.6,2.2,2.1],
        [2.2,2.6,2.8,0.4,0.7,0.5,0.5],
        [2.1,2.6,3.1,0.5,0.9,1.8,1.7],
        [0.5,1.1,0.8,2.2,1.3,0.6,0.6],
        [1.5,0.9,0.8,0.6,2.5,2.7,2.6],
        [1.9,0.5,1.7,0.3,2.2,2.9,2.8],
        [1.8,0.5,1.6,0.3,2.1,2.8,3.0],
      ]},
      { name: "H2 · Parameter Freezing", scores: [
        [3.1,2.4,2.2,0.3,1.1,1.0,1.0],
        [2.5,2.8,3.0,0.3,0.5,0.4,0.4],
        [2.3,2.9,3.2,0.4,0.7,1.4,1.3],
        [0.4,1.2,1.1,2.0,1.5,0.5,0.5],
        [1.6,0.6,0.9,0.4,2.6,2.5,2.5],
        [1.4,0.4,2.1,0.2,1.9,3.1,2.4],
        [1.4,0.4,2.0,0.2,1.9,2.5,3.1],
      ]},
    ],
  },
];

const MOCK_QUESTIONS = [
  {
    id: "mq1",
    cat: "RAG & LLMs",
    level: "L5 GenAI · ₹42–60L",
    q: "Your Salesforce RAG assistant leaks confidential Opportunity discount notes to support reps who shouldn't see them. How do you redesign retrieval and evaluate zero leakage?",
    rubric: [
      "Enforce sharing metadata (`OwnerId`, `RoleHierarchy`, `AccountShare`/`ManualShare`) as a MANDATORY pre-filter inside pgvector/Qdrant BEFORE vector similarity — never post-filter top-K.",
      "Build a permission-sync CDC webhook/Batch Apex delta job so revoked Case/Account shares invalidate vector ACLs within seconds.",
      "Write an automated red-team adversarial eval set testing cross-role queries with expected metric: `0% Unauthorized Chunk Leakage`.",
    ],
    signals: [
      { label: "Pre-Filter Before Similarity", keys: ["pre-filter", "prefilter", "before vector", "before retrieval", "acl filter", "metadata filter"] },
      { label: "Salesforce Sharing ACLs", keys: ["ownerid", "accountshare", "sharing", "rolehierarchy", "role", "owd", "rbac"] },
      { label: "Vector DB (Qdrant/pgvector)", keys: ["qdrant", "pgvector", "pinecone", "vector"] },
      { label: "CDC / Permission Sync", keys: ["cdc", "sync", "webhook", "batch", "revoke", "invalidate"] },
      { label: "Red-Team Leakage Eval", keys: ["eval", "red-team", "red team", "0%", "leakage", "test"] },
    ],
  },
  {
    id: "mq2",
    cat: "RAG & LLMs",
    level: "L5 LLM Infra · ₹45–70L",
    q: "How did you bring RAG hallucination down from ~18% to ~5% while cutting inference cost per 1,000 queries by 30%+?",
    rubric: [
      "Retrieval: switch from dense-only to Hybrid BM25 + Dense RRF (catches exact Apex/error tokens) + Cross-Encoder reranker (Top-50 -> Top-5), lifting Recall@5.",
      "Grounding: enforce structured citation spans + explicit 'Insufficient Evidence' abstention when reranker score < threshold.",
      "Cost & Latency: Redis semantic cache for FAQ hits + cascaded model router (small classifier/fast model for triage -> frontier model only for multi-doc synthesis).",
    ],
    signals: [
      { label: "Hybrid Search (BM25 + RRF)", keys: ["bm25", "hybrid", "rrf", "lexical"] },
      { label: "Cross-Encoder Reranker", keys: ["rerank", "cross-encoder", "cross encoder", "bge", "recall@5", "recall"] },
      { label: "Citation & Abstention", keys: ["citation", "ground", "abstain", "abstention", "threshold", "faithfulness"] },
      { label: "Semantic Cache", keys: ["cache", "redis", "semantic cache"] },
      { label: "Model Routing / Cost", keys: ["router", "routing", "small model", "haiku", "flash", "cost", "latency"] },
    ],
  },
  {
    id: "mq3",
    cat: "ML Theory",
    level: "Hybrid ML · ₹42–65L",
    q: "You trained an XGBoost lead-scoring classifier on CRM data and got 0.96 ROC-AUC in dev, but 0.63 in production. What happened and how do you debug it?",
    rubric: [
      "Target / Temporal Data Leakage: post-conversion CRM fields (`CloseDate`, `ContractSignedAt`, `OnboardingOwner`) or global scaler/imputer fit BEFORE `train_test_split`.",
      "Class imbalance illusion: if lead conversion is 4%, ROC-AUC masks false positives; evaluate PR-AUC, Brier Score (probability calibration), and Lift@Top-Decile.",
      "Fix with strict time-based train/val/test split, Sklearn Pipeline inside CV folds, and PSI feature drift monitoring in production.",
    ],
    signals: [
      { label: "Data / Temporal Leakage", keys: ["leak", "leakage", "post-conversion", "future", "closedate", "target"] },
      { label: "Time-Based Split", keys: ["time", "temporal", "split", "cutoff", "pipeline", "cv"] },
      { label: "Imbalance & PR-AUC", keys: ["pr-auc", "precision", "recall", "imbalance", "brier", "calibrat"] },
      { label: "Production Drift (PSI)", keys: ["drift", "psi", "distribution", "shift", "monitor"] },
    ],
  },
  {
    id: "mq4",
    cat: "CRM Domain",
    level: "Unfair Edge · ₹35–55L",
    q: "When should an engineering team pick LoRA fine-tuning vs Hybrid RAG vs simple prompt engineering for a Salesforce workflow?",
    rubric: [
      "Prompt + Structured Outputs first: rapid baseline for general reasoning & formatting via Pydantic/JSON schema.",
      "RAG whenever knowledge changes hourly/daily (CRM Cases, Knowledge updates, auditability, row-level sharing permissions).",
      "LoRA / QLoRA when shifting strict domain style, proprietary JSON dialects, or distilling a frontier prompt into a cheap 8B classifier at high QPS.",
    ],
    signals: [
      { label: "Prompt / Structured Baseline", keys: ["prompt", "pydantic", "structured", "baseline"] },
      { label: "RAG for Fresh/RBAC Data", keys: ["rag", "fresh", "changing", "citation", "permission", "sharing", "kb"] },
      { label: "LoRA for Style/Distill/Cost", keys: ["lora", "qlora", "style", "format", "distill", "fine-tun", "8b"] },
      { label: "Latency / Cost Tradeoff", keys: ["latency", "cost", "qps", "trade"] },
    ],
  },
  {
    id: "mq5",
    cat: "SysDesign & Negotiation",
    level: "Offer Closing · +30% TC",
    q: "Hiring Manager asks at the end of a Final Loop: 'What is your current Salesforce CTC and what are your expectations?' How do you respond cleanly?",
    rubric: [
      "Never anchor first on historical IT/Salesforce pay: say you're evaluating Hybrid ML/GenAI roles based on production scope and researched market bands.",
      "Quote a researched Total Compensation range (`Base + Annual/Joining Bonus + 4-Yr RSU/ESOP`), referencing Levels.fyi / peer GCC benchmarks.",
      "Align 2–4 final interview loops into the same 10-day window so competing written offers do the heavy negotiation lifting.",
    ],
    signals: [
      { label: "Refuse Historical Anchoring", keys: ["never", "current ctc", "anchor", "don't share", "avoid", "first"] },
      { label: "Market Scope & Total Comp", keys: ["scope", "total comp", "tc", "rsu", "esop", "bonus", "base"] },
      { label: "Levels.fyi / Band Research", keys: ["levels", "market", "band", "range", "gcc"] },
      { label: "Batch Competing Offers", keys: ["competing", "multiple", "offer", "overlap", "window", "leverage"] },
    ],
  },
  {
    id: "mq6",
    cat: "ML Theory",
    level: "Deep Learning · ₹45–70L",
    q: "Explain how LoRA updates weights during fine-tuning, why KV-cache matters at serving time, and how both affect GPU VRAM.",
    rubric: [
      "LoRA freezes pretrained `W_0 (d × k)` and trains low-rank adapters `ΔW = B·A` where `r << min(d,k)`, cutting optimizer states & trainable params by >98%.",
      "KV-Cache stores prior Key/Value projection tensors during autoregressive decoding so generation drops from O(n^2) recomputation to O(n) per token step.",
      "VRAM trade-off: KV-cache scales linearly with `batch_size × seq_len × n_layers`; solve with GQA (Grouped-Query Attention) + PagedAttention (vLLM).",
    ],
    signals: [
      { label: "Low-Rank B*A + Frozen W0", keys: ["freeze", "frozen", "low-rank", "low rank", "b*a", "b·a", "adapter", "rank"] },
      { label: "Optimizer State VRAM Cut", keys: ["optimizer", "adam", "vram", "memory", "params"] },
      { label: "KV-Cache Avoids Recompute", keys: ["kv", "kv-cache", "key", "value", "decode", "o(n)"] },
      { label: "GQA / PagedAttention (vLLM)", keys: ["gqa", "pagedattention", "vllm", "batch", "seq"] },
    ],
  },
];

const FLASHCARDS = [
  { id: "fc1", cat: "Python/SQL", q: "Apex vs Python: Why does adding to a mutable list inside a default argument break in Python?", a: "Default args evaluate ONCE at function definition (`def f(x=[]):`), unlike Java/Apex initializers. Always use `x: list | None = None` then `if x is None: x = []`." },
  { id: "fc2", cat: "Python/SQL", q: "Explain `yield` (generators) vs returning a `list` when processing 1M Salesforce rows.", a: "A generator yields items lazily one at a time in O(1) memory instead of materializing all 1M dicts in RAM. Ideal for ETL streaming pipelines." },
  { id: "fc3", cat: "Python/SQL", q: "When would you use a SQL Window Function (`ROW_NUMBER() OVER`) vs `GROUP BY`?", a: "`GROUP BY` collapses rows to one per group. Window functions compute rankings, running totals, or cohort deltas while keeping every original row." },
  { id: "fc4", cat: "Python/SQL", q: "Why does FastAPI rely on `async def` + Pydantic v2 for AI services?", a: "LLM API calls are I/O-bound (waiting on network tokens). `async` handles thousands of concurrent streams per worker while Pydantic enforces strict JSON I/O schemas." },
  { id: "fc5", cat: "ML Theory", q: "How does Data Leakage happen in a CRM Lead-Scoring model, and how do you stop it?", a: "Fitting scalers/encoders BEFORE `train_test_split`, or including post-conversion columns (like `CloseReason`) as features. Always fit pipelines inside CV folds and use time-based splits." },
  { id: "fc6", cat: "ML Theory", q: "When is Precision–Recall AUC better than ROC-AUC on lead/churn data?", a: "When classes are heavily imbalanced (e.g., 5% conversion). ROC-AUC stays artificially high from massive true negatives; PR-AUC focuses directly on minority class quality." },
  { id: "fc7", cat: "ML Theory", q: "Explain L1 (Lasso) vs L2 (Ridge) regularization in one clear sentence.", a: "L1 penalizes |w| pushing weak weights to exact zero (sparse feature selection); L2 penalizes w^2 shrinking weights smoothly to reduce variance." },
  { id: "fc8", cat: "ML Theory", q: "How do Gradient Boosted Trees (XGBoost/LightGBM) differ from Random Forests?", a: "Random Forests train independent trees in parallel (reduces variance via bagging); XGBoost trains trees sequentially to fit prior residuals (reduces bias via boosting)." },
  { id: "fc9", cat: "GenAI/RAG", q: "Explain why Transformer attention scales O(n^2) with sequence length.", a: "Self-attention computes dot-product similarity `Q·K^T` between every pair of tokens across context length `n`, creating an `n × n` attention matrix." },
  { id: "fc10", cat: "GenAI/RAG", q: "Why choose RAG vs LoRA Fine-Tuning vs Prompt Engineering?", a: "Prompt first; use RAG for changing, private, or cited knowledge (CRM Cases/KB); use LoRA when you must shift style, strict syntax, or domain classification at lower token cost." },
  { id: "fc11", cat: "GenAI/RAG", q: "Why does Hybrid Search (BM25 + Dense Vectors) + Cross-Encoder Reranking crush naive vector RAG?", a: "Dense vectors miss exact part IDs/Apex names; BM25 catches lexical matches. Merging both via RRF then reranking top-50 -> top-5 with a cross-encoder sharply boosts Recall@5 & precision." },
  { id: "fc12", cat: "GenAI/RAG", q: "How do you build Permission-Aware RAG over Salesforce Cases (Sharing Model)?", a: "Index org/record ACL metadata (`OwnerId`, `RoleHierarchy`, `Profile/SharingGroup`) into Qdrant/pgvector and apply mandatory pre-filters BEFORE vector similarity retrieval." },
  { id: "fc13", cat: "Evals & Negotiation", q: "What metrics separate tutorial RAG projects from ₹42–70 LPA production RAG systems?", a: "Retrieval Recall@K & MRR paired with faithfulness/citation grounding, hallucination rate, P95 time-to-first-token latency, and $/1k queries cost." },
  { id: "fc14", cat: "Evals & Negotiation", q: "How do you defend against Prompt Injection in enterprise agent tool calls?", a: "Treat retrieved docs & user inputs as untrusted data, restrict tool schemas with Pydantic, validate read-only vs mutating tools via explicit auth/RBAC, and isolate system prompts." },
  { id: "fc15", cat: "Evals & Negotiation", q: "How do you anchor compensation negotiations (+20–40%) cleanly?", a: "Never disclose current Salesforce CTC first, anchor on scope & researched market bands (Levels.fyi), batch 3–4 final loops in one 2-week window, and negotiate total TC (Base + Joining + ESOP/RSU + Level)." },
  { id: "fc16", cat: "Evals & Negotiation", q: "What is Semantic Caching + Model Routing and how much cost does it save?", a: "Serve repeated/high-similarity queries from Redis/vector cache in <50ms, and route simple triage to small fast models (e.g. Haiku/Flash) while reserving frontier models for complex synthesis — typically cutting inference spend 40–70%." },
];

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
  if (!box) return;
  const el = document.createElement("div");
  el.className = "toast"; el.textContent = msg; box.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function burstConfetti(cx = window.innerWidth / 2, cy = 120) {
  const layer = document.getElementById("confettiLayer");
  if (!layer) return;
  const colors = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ec4899"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("div");
    p.className = "confetti-piece";
    p.style.left = `${cx + (Math.random() - 0.5) * 90}px`;
    p.style.top = `${cy + (Math.random() - 0.5) * 28}px`;
    p.style.background = colors[i % colors.length];
    p.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 180)}px`);
    layer.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.db)); }

async function boot() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) { try { const parsed = JSON.parse(raw); if (parsed && Array.isArray(parsed.tasks) && parsed.tasks.length > 0) state.db = parsed; } catch (_) {} }
  if (!state.db) {
    const res = await fetch("./seed_hybrid.json");
    if (!res.ok) throw new Error("Failed to load seed_hybrid.json");
    state.db = await res.json();
    state.db.active_timer = null;
    persist();
  }
  if (!state.db.flashcards_mastered) state.db.flashcards_mastered = {};
  if (!Array.isArray(state.db.mock_history)) state.db.mock_history = [];
  if (!state.db.settings.accent) state.db.settings.accent = "prism";
  const firstOpen = state.db.tasks.find((t) => !t.done) || state.db.tasks[0];
  state.snapWeek = firstOpen ? firstOpen.week : 1;
  state.rmWeek = state.snapWeek;
  state.rmPhase = firstOpen ? firstOpen.phase : 1;
  state.simHrs = Number(state.db.settings.weekly_hrs_target || 20);
  applyTheme(state.db.settings.theme || "light", false);
  applyAccent(state.db.settings.accent || "prism", false);
  initNeuralCanvas();
  refreshAll();
}

function applyTheme(t, save = false) {
  document.documentElement.setAttribute("data-theme", t);
  const b = document.getElementById("btnTheme");
  if (b) b.textContent = t === "dark" ? "☀️ Day" : "🌙 Night";
  if (save) { state.db.settings.theme = t; persist(); }
  applyAccent(state.db?.settings?.accent || document.documentElement.getAttribute("data-accent") || "prism", false);
}

function applyAccent(acc, save = false) {
  const th = THEMES.find((x) => x.id === acc) || THEMES[0];
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-accent", th.id);
  const root = document.documentElement.style;
  const p = isDark ? th.pd : th.p, p2 = isDark ? th.p2d : th.p2, rgb = isDark ? th.rgbD : th.rgbL;
  root.setProperty("--primary", p);
  root.setProperty("--primary-2", p2);
  root.setProperty("--primary-grad", `linear-gradient(135deg, ${p} 0%, ${p2} 100%)`);
  root.setProperty("--primary-soft", `rgba(${rgb}, ${isDark ? "0.16" : "0.12"})`);
  root.setProperty("--primary-border", `rgba(${rgb}, ${isDark ? "0.40" : "0.32"})`);
  root.setProperty("--primary-text", p);
  root.setProperty("--glint", `rgba(${rgb}, ${isDark ? "0.18" : "0.15"})`);
  root.setProperty("--dot-color", `rgba(${rgb}, 0.14)`);
  root.setProperty("--bg", isDark ? th.bgD : th.bgL);
  root.setProperty("--spotlight", th.spot);
  root.setProperty("--orb-1", `rgba(${rgb}, ${isDark ? "0.19" : "0.30"})`);
  root.setProperty("--orb-2", `rgba(${rgb}, ${isDark ? "0.14" : "0.22"})`);
  root.setProperty("--neural-color", rgb);
  const b = document.getElementById("btnAccent");
  if (b) b.textContent = `${th.icon} ${th.name.split(" ")[0]} ▾`;
  if (save) { state.db.settings.accent = th.id; persist(); }
}

function cycleNextTheme() {
  const cur = document.documentElement.getAttribute("data-accent") || "prism";
  const idx = THEMES.findIndex((x) => x.id === cur);
  const nxt = THEMES[(idx + 1) % THEMES.length];
  applyAccent(nxt.id, true);
  toast(`${nxt.icon} Switched to ${nxt.name}`);
}

function openThemePicker() {
  const activeEl = document.activeElement?.id;
  const selStart = activeEl === "themeSearchInp" ? document.activeElement.selectionStart : null;
  const cur = document.documentElement.getAttribute("data-accent") || "prism";
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const cats = ["All", "Neon Cyber", "Precious & Gold", "Cosmic & Violet", "Fiery & Sunset", "Botanical & Ocean", "Architectural"];
  const q = state.themeSearch.trim().toLowerCase();
  const visible = THEMES.filter((t) => (state.themeCat === "All" || t.cat === state.themeCat) && (!q || `${t.name} ${t.cat}`.toLowerCase().includes(q)));

  openModal(`🎨 Spatial Theme Studio (${THEMES.length} Themes)`, `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
      <input type="text" id="themeSearchInp" value="${esc(state.themeSearch)}" oninput="state.themeSearch=this.value;openThemePicker()" placeholder="Search ${THEMES.length} themes (gold, cyan, arctic, lava, obsidian)..." style="flex:1;min-width:210px;" />
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn btn-sm ${!isDark?"btn-primary":"btn-outline"}" onclick="applyTheme('light', true);openThemePicker()">☀️ Day</button>
        <button class="btn btn-sm ${isDark?"btn-primary":"btn-outline"}" onclick="applyTheme('dark', true);openThemePicker()">🌙 Night</button>
        <button class="btn btn-outline btn-sm" onclick="const r=THEMES[Math.floor(Math.random()*THEMES.length)];applyAccent(r.id, true);openThemePicker()">🎲 Random</button>
      </div>
    </div>
    <div class="seg-bar" style="margin-bottom:12px;">
      ${cats.map((c) => {
        const cnt = c === "All" ? THEMES.length : THEMES.filter((x) => x.cat === c).length;
        return `<button class="seg-btn ${state.themeCat===c?"active":""}" style="padding:5px 10px;font-size:11.5px;" onclick="state.themeCat='${c}';openThemePicker()">${c} (${cnt})</button>`;
      }).join("")}
    </div>
    <div class="theme-grid">
      ${visible.map((thObj) => {
        const act = thObj.id === cur;
        return `
          <button class="theme-card ${act?"is-active":""}" onclick="applyAccent('${thObj.id}', true);openThemePicker()">
            <div class="theme-swatch" style="background:linear-gradient(135deg, ${thObj.p} 0%, ${thObj.p2} 50%, ${thObj.pd} 100%);"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="font-size:12.5px;">${thObj.icon} ${esc(thObj.name)}</strong>
              ${act ? `<span class="badge badge-blue mono">Active</span>` : ""}
            </div>
            <div class="small muted">${esc(thObj.cat)}</div>
          </button>
        `;
      }).join("") || `<div class="small muted">No themes match "${esc(state.themeSearch)}".</div>`}
    </div>
    <div class="modal-actions"><span class="small muted" style="margin-right:auto;">${THEMES.length} themes × Day/Night = ${THEMES.length * 2} styles · Shortcut: T</span><button class="btn btn-primary" onclick="closeModal()">Done</button></div>
  `, true);

  if (activeEl === "themeSearchInp") {
    const inp = document.getElementById("themeSearchInp");
    if (inp) { inp.focus(); if (selStart != null) inp.setSelectionRange(selStart, selStart); }
  }
}

function initNeuralCanvas() {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0; const mouse = { x: -999, y: -999 };
  const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
  resize(); window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    const card = e.target.closest(".surface-card, .mission-node, .telemetry-chip");
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty("--mx", `${e.clientX - r.left}px`); card.style.setProperty("--my", `${e.clientY - r.top}px`); }
  });
  const nodes = Array.from({ length: 30 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.44, vy: (Math.random() - 0.5) * 0.44, r: 1.5 + Math.random() * 1.7 }));
  function frame() {
    if (!document.hidden) {
      ctx.clearRect(0, 0, w, h);
      const rgb = getComputedStyle(document.documentElement).getPropertyValue("--neural-color").trim() || "67, 56, 202";
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]; a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1;
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 155) { a.x += (mouse.x - a.x) * 0.009; a.y += (mouse.y - a.y) * 0.009; }
        ctx.fillStyle = `rgba(${rgb}, 0.46)`; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 145) { ctx.strokeStyle = `rgba(${rgb}, ${((1 - d / 145) * 0.25).toFixed(3)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Interactive 3D Fibonacci Point-Cloud Neural Core
function startHoloSphere() {
  if (state.sphereRaf) { cancelAnimationFrame(state.sphereRaf); state.sphereRaf = null; }
  const canvas = document.getElementById("holoSphere");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2, rad = 52;
  const N = 64, golden = Math.PI * (3 - Math.sqrt(5));
  const pts = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), theta = golden * i;
    return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, i };
  });

  canvas.onpointerdown = (e) => { state.sphereRot.drag = true; state.sphereRot.lx = e.clientX; state.sphereRot.ly = e.clientY; canvas.setPointerCapture?.(e.pointerId); };
  canvas.onpointerup = () => { state.sphereRot.drag = false; };
  canvas.onpointermove = (e) => {
    if (!state.sphereRot.drag) return;
    state.sphereRot.y += (e.clientX - state.sphereRot.lx) * 0.012;
    state.sphereRot.x += (e.clientY - state.sphereRot.ly) * 0.012;
    state.sphereRot.lx = e.clientX; state.sphereRot.ly = e.clientY;
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function draw() {
    if (!document.getElementById("holoSphere")) { state.sphereRaf = null; return; }
    if (!state.sphereRot.drag && !reduce) { state.sphereRot.y += 0.009; state.sphereRot.x += 0.003; }
    ctx.clearRect(0, 0, W, H);
    const sx = Math.sin(state.sphereRot.x), cxR = Math.cos(state.sphereRot.x);
    const sy = Math.sin(state.sphereRot.y), cyR = Math.cos(state.sphereRot.y);

    // Outer orbital ring
    ctx.strokeStyle = "rgba(125, 211, 252, 0.25)";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, rad + 12, 0, Math.PI * 2); ctx.stroke();

    const projected = pts.map((p) => {
      const x1 = p.x * cyR - p.z * sy;
      const z1 = p.x * sy + p.z * cyR;
      const y2 = p.y * cxR - z1 * sx;
      const z2 = p.y * sx + z1 * cxR;
      const scale = 2.4 / (2.4 - z2 * 0.65);
      return { px: cx + x1 * rad * scale, py: cy + y2 * rad * scale, z: z2, s: scale };
    }).sort((a, b) => a.z - b.z);

    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j], d = Math.hypot(a.px - b.px, a.py - b.py);
        if (d < 28 && a.z > -0.35 && b.z > -0.35) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(0.24 * (1 - d / 28)).toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py); ctx.stroke();
        }
      }
      const alpha = Math.max(0.2, Math.min(0.95, (a.z + 1.1) / 2.0));
      ctx.fillStyle = a.z > 0.35 ? `rgba(45, 212, 191, ${alpha.toFixed(2)})` : `rgba(192, 132, 252, ${alpha.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(a.px, a.py, 1.3 + (a.s - 0.85) * 1.4, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) state.sphereRaf = requestAnimationFrame(draw);
  }
  draw();
}

function stopAudioNodes() { state.audioNodes.forEach((n) => { try { n.stop ? n.stop() : n.disconnect(); } catch (_) {} }); state.audioNodes = []; }
function cycleAudioMode() { const order = ["off", "brown", "gamma"]; setAudioMode(order[(order.indexOf(state.audioMode) + 1) % order.length]); }
function setAudioMode(mode) {
  stopAudioNodes(); state.audioMode = mode;
  const labelMap = { off: "🎧 Sound: Off", brown: "🌧 Brown Noise", gamma: "🧠 40Hz Focus" };
  ["btnAudioCycle", "btnZenAudio"].forEach((id) => { const b = document.getElementById(id); if (b) b.textContent = labelMap[mode]; });
  if (mode === "off") return;
  try {
    if (!state.audioCtx) state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (state.audioCtx.state === "suspended") state.audioCtx.resume();
    const ctx = state.audioCtx, master = ctx.createGain();
    master.gain.value = mode === "brown" ? 0.14 : 0.03; master.connect(ctx.destination);
    if (mode === "brown") {
      const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), out = buf.getChannelData(0);
      let last = 0; for (let i = 0; i < len; i++) { out[i] = ((last + 0.02 * (Math.random() * 2 - 1)) / 1.02); last = out[i]; out[i] *= 3.2; }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filter = ctx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 340;
      src.connect(filter); filter.connect(master); src.start(); state.audioNodes.push(src);
    } else {
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
      o1.frequency.value = 200; o2.frequency.value = 240; o1.connect(master); o2.connect(master); o1.start(); o2.start();
      state.audioNodes.push(o1, o2);
    }
    toast(mode === "brown" ? "🌧 Soft Brown Noise active" : "🧠 40Hz Gamma focus tone active");
  } catch (_) { state.audioMode = "off"; toast("Audio muted by browser policy"); }
}

function computeStats() {
  const { tasks, settings, leetcode, projects, certifications, sysdesign, brand_kit, marketing_weekly, mock_history } = state.db;
  const startStr = settings.start_date || "2026-12-28", todayStr = isoToday();
  let done = 0, pHrs = 0, aHrs = 0;
  const byDay = new Map(), phaseStats = { 1: { t: 0, d: 0 }, 2: { t: 0, d: 0 }, 3: { t: 0, d: 0 }, 4: { t: 0, d: 0 }, 5: { t: 0, d: 0 }, 6: { t: 0, d: 0 } };
  for (const t of tasks) {
    if (t.done) { done += 1; phaseStats[t.phase].d += 1; }
    phaseStats[t.phase].t += 1; pHrs += Number(t.planned_hrs || 0); aHrs += Number(t.actual_hrs || 0);
    const d = byDay.get(t.abs_day) || { off: t.day_offset, dn: 0, tot: 0, hrs: 0, week: t.week, day: t.day_in_week };
    d.tot += 1; if (t.done) d.dn += 1; d.hrs += Number(t.actual_hrs || 0); byDay.set(t.abs_day, d);
  }
  let streakEnd = 0, bestStreak = 0, activeCarry = 0, activeDays = 0;
  for (const d of Array.from(byDay.values()).sort((a, b) => a.off - b.off)) {
    const dt = addDays(startStr, d.off);
    if (d.dn > 0) { activeDays += 1; streakEnd += 1; if (streakEnd > bestStreak) bestStreak = streakEnd; activeCarry = streakEnd; }
    else { streakEnd = 0; if (dt < todayStr) activeCarry = 0; }
  }
  const firstOpen = tasks.find((t) => !t.done), pace = activeDays > 0 ? Math.round((aHrs / (activeDays / 7)) * 100) / 100 : 0;
  const lcSolved = leetcode.filter((r) => r.solved_alone === "Yes" || r.solved_alone === "No (used hint)").length;
  const overdue = leetcode.filter((r) => (r.solved_alone === "Yes" || r.solved_alone === "No (used hint)") && r.revisited !== "Yes" && r.revisit_date && r.revisit_date <= todayStr).length;
  const prjDone = projects.filter((p) => p.status === "Shipped" || p.status === "Deployed").length;
  const certsDone = certifications.filter((c) => c.status === "Certified").length;
  const sdDone = sysdesign.filter((s) => s.practiced === "Yes").length;
  const chkDone = brand_kit.profile_checklist.filter((x) => x.done).length;
  const fcDone = Object.values(state.db.flashcards_mastered || {}).filter(Boolean).length;
  const mockXP = Array.isArray(mock_history) ? mock_history.reduce((s, r) => s + Number(r.xp || 0), 0) : 0;
  const xp = done * 25 + lcSolved * 40 + sdDone * 60 + prjDone * 250 + certsDone * 200 + fcDone * 10 + mockXP;
  const rank = xp >= 15000 ? "L6 Principal" : xp >= 8000 ? "L5 GenAI" : xp >= 4000 ? "L4 DeepLearn" : xp >= 1500 ? "L3 ML Eng" : xp >= 500 ? "L2 PyBuilder" : "L1 SF Dev";
  const curWk = firstOpen ? firstOpen.week : 1;
  const wkTasks = tasks.filter((t) => t.week === curWk);
  const wkDone = wkTasks.filter((t) => t.done).length;
  const wkPct = wkTasks.length ? Math.round((wkDone / wkTasks.length) * 100) : 0;

  return {
    total: tasks.length, done, byDay, phaseStats, xp, rank, fcDone, mockCount: Array.isArray(mock_history) ? mock_history.length : 0,
    pct: tasks.length ? Math.round((done / tasks.length) * 1000) / 10 : 0,
    wkPct, wkDone, wkTotal: wkTasks.length,
    pHrs: Math.round(pHrs * 100) / 100, aHrs: Math.round(aHrs * 100) / 100,
    streak: activeCarry, bestStreak, activeDays, pace, lcSolved, overdue, prjDone, certsDone, sdDone, chkDone,
    radarAxes: [
      { label: "Python & ML", short: "Python", pct: Math.round(((phaseStats[1].d + phaseStats[2].d) / Math.max(1, phaseStats[1].t + phaseStats[2].t)) * 100) },
      { label: "DL & GenAI", short: "GenAI", pct: Math.round(((phaseStats[3].d + phaseStats[4].d) / Math.max(1, phaseStats[3].t + phaseStats[4].t)) * 100) },
      { label: "4 Projects", short: "Projects", pct: Math.round((prjDone / 4) * 100) },
      { label: "DSA & Sys", short: "DSA", pct: Math.min(100, Math.round(((lcSolved / 150) * 50) + ((sdDone / 18) * 50))) },
      { label: "Brand", short: "Brand", pct: Math.min(100, Math.round((chkDone / brand_kit.profile_checklist.length) * 60 + Math.min(40, (marketing_weekly.posts || 0) * 2))) },
    ],
    currentWeek: curWk, currentPhase: firstOpen ? firstOpen.phase : 1, nextTask: firstOpen || tasks[0], startStr, todayStr,
  };
}

function updateDockHighlights() {
  let key = state.activeView;
  if (state.activeView === "prove") key = state.proveTab === "tensor" ? "tensor" : state.proveTab === "sql" ? "sql" : "rag";
  if (state.activeView === "practice") key = state.practiceTab === "cards" ? "cards" : "mock";
  document.querySelectorAll(".dock-btn").forEach((b) => b.classList.toggle("active", b.dataset.dock === key));
}

function refreshAll() {
  const st = computeStats();
  const sPct = document.getElementById("sidePct"); if (sPct) sPct.textContent = `${st.pct}%`;
  const sBar = document.getElementById("sideBar"); if (sBar) sBar.style.width = `${Math.min(100, st.pct)}%`;
  const sTasks = document.getElementById("sideTasks"); if (sTasks) sTasks.textContent = `${st.done} / ${st.total}`;
  const pXP = document.getElementById("pillXP"); if (pXP) pXP.textContent = `${st.rank} · ${st.xp} XP`;
  const pStr = document.getElementById("pillStreak"); if (pStr) pStr.textContent = `🔥 ${st.streak}d`;
  const pPace = document.getElementById("pillPace"); if (pPace) pPace.textContent = `${st.pace} hrs/wk`;
  const pWk = document.getElementById("pillWeek"); if (pWk) pWk.textContent = `W${String(st.currentWeek).padStart(2, "0")}`;
  const nWk = document.getElementById("navWeekChip"); if (nWk) nWk.textContent = `W${String(st.currentWeek).padStart(2, "0")}`;
  const ov = document.getElementById("badgeOverdue");
  if (ov) { if (st.overdue > 0) { ov.textContent = st.overdue; ov.classList.remove("hidden"); } else ov.classList.add("hidden"); }
  updateDockHighlights();
  renderTimerBanner();
  renderActiveView();
}

function renderTimerBanner() {
  const banner = document.getElementById("timerBanner");
  if (!banner) return;
  if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
  const at = state.db.active_timer;
  if (!at) { banner.classList.add("hidden"); document.title = "CareerOS SINGULARITY — AI Engineering Spatial OS"; if (state.zenOpen) closeZenOverlay(); return; }
  const task = state.db.tasks.find((t) => t.id === at.task_id);
  if (!task) { banner.classList.add("hidden"); return; }
  banner.classList.remove("hidden");
  document.getElementById("timerModeLabel").textContent = at.target_mins ? `🍅 ${at.target_mins}M FOCUS SPRINT` : "LIVE FOCUS SESSION";
  document.getElementById("timerTaskTitle").textContent = `Week ${String(task.week).padStart(2, "0")} · ${task.topic}`;
  const startMs = new Date(at.started_at).getTime(), targetSec = at.target_mins ? at.target_mins * 60 : 0;
  const tick = () => {
    const elapsed = Math.max(0, Math.floor((Date.now() - startMs) / 1000));
    const display = targetSec > 0 ? Math.max(0, targetSec - elapsed) : elapsed;
    const h = String(Math.floor(display / 3600)).padStart(2, "0"), m = String(Math.floor((display % 3600) / 60)).padStart(2, "0"), s = String(display % 60).padStart(2, "0");
    const str = `${h}:${m}:${s}`;
    document.getElementById("timerClock").textContent = str; document.title = `[⏱ ${m}:${s}] CareerOS`;
    const zc = document.getElementById("zenClock"); if (zc) zc.textContent = str;
    const zarc = document.getElementById("zenRingArc");
    if (zarc) { const circ = 2 * Math.PI * 56, frac = targetSec > 0 ? Math.min(1, elapsed / targetSec) : ((elapsed % 3600) / 3600); zarc.setAttribute("stroke-dashoffset", String((circ * (1 - frac)).toFixed(2))); }
  };
  tick(); state.timerInterval = setInterval(tick, 1000);
}

function openZenOverlay(taskId) {
  let at = state.db.active_timer;
  if (!at && taskId) { startTaskTimer(taskId, 25); at = state.db.active_timer; }
  else if (!at) { const n = computeStats().nextTask; if (n) startTaskTimer(n.id, 25); at = state.db.active_timer; }
  const task = at ? state.db.tasks.find((t) => t.id === at.task_id) : null;
  if (!task) return;
  state.zenOpen = true;
  const circ = (2 * Math.PI * 56).toFixed(2), labelMap = { off: "🎧 Sound: Off", brown: "🌧 Brown Noise", gamma: "🧠 40Hz Focus" };
  document.getElementById("zenCard").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
      <span class="badge badge-blue">DEEP WORK ZEN MODE · W${String(task.week).padStart(2,"0")}</span>
      <div style="display:flex;gap:8px;align-items:center;"><button class="btn btn-glass btn-sm" id="btnZenAudio" onclick="cycleAudioMode()">${labelMap[state.audioMode]}</button><button class="btn btn-glass btn-sm" onclick="closeZenOverlay()">Exit Zen (Esc)</button></div>
    </div>
    <div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin-bottom:20px;">
      <div style="position:relative;width:136px;height:136px;flex-shrink:0;">
        <svg width="136" height="136" viewBox="0 0 136 136"><circle cx="68" cy="68" r="56" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="8"/><circle id="zenRingArc" cx="68" cy="68" r="56" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ}" transform="rotate(-90 68 68)" /></svg>
        <div id="zenClock" class="mono" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;">00:25:00</div>
      </div>
      <div style="flex:1;min-width:220px;">
        <div class="small" style="color:#7dd3fc;font-weight:700;margin-bottom:4px;">${esc(task.category)} · ${esc(task.day_name)}</div>
        <h2 style="margin:0 0 8px;font-size:21px;line-height:1.25;">${esc(task.topic)}</h2>
        <p class="small" style="color:#cbd5e1;margin:0 0 10px;">${esc(task.description)}</p>
        <div class="small" style="background:rgba(15,23,42,0.5);padding:8px 11px;border-radius:9px;border:1px solid rgba(255,255,255,0.14);">✅ <strong>Done when:</strong> ${esc(task.done_when)}</div>
      </div>
    </div>
    <div class="form-field"><label style="color:#94a3b8;">Live Session Scratchpad</label><textarea id="zenNotes" rows="3" style="background:#0f172a;color:#f8fafc;border-color:rgba(148,163,184,0.28);" placeholder="Jot formulas or insights...">${esc(task.notes)}</textarea></div>
    <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:12px;">
      <button class="btn btn-glass" onclick="saveZenNotes(${task.id});document.getElementById('btnTimerCancel').click();">Cancel Timer</button>
      <button class="btn btn-amber" onclick="saveZenNotes(${task.id});document.getElementById('btnTimerPause').click();">⏸ Pause &amp; Save</button>
      <button class="btn btn-emerald" onclick="saveZenNotes(${task.id});document.getElementById('btnTimerDone').click();">✓ Complete (+25 XP)</button>
    </div>
  `;
  document.getElementById("zenBackdrop").classList.remove("hidden"); renderTimerBanner();
}
function saveZenNotes(id) { const t = state.db.tasks.find((x) => x.id === id), el = document.getElementById("zenNotes"); if (t && el) { t.notes = el.value; persist(); } }
function closeZenOverlay() { state.zenOpen = false; document.getElementById("zenBackdrop").classList.add("hidden"); }

function switchView(v) {
  if (state.copilotTimer) { clearInterval(state.copilotTimer); state.copilotTimer = null; }
  if (state.ragTimer) { clearInterval(state.ragTimer); state.ragTimer = null; state.ragRunning = false; }
  if (state.sphereRaf) { cancelAnimationFrame(state.sphereRaf); state.sphereRaf = null; }
  if (state.waveRaf) { cancelAnimationFrame(state.waveRaf); state.waveRaf = null; }
  if (v !== "practice" && state.mockInterval) { clearInterval(state.mockInterval); state.mockInterval = null; state.mockRunning = false; }
  state.activeView = v;
  document.querySelectorAll(".nav-pill").forEach((b) => b.classList.toggle("active", b.dataset.view === v));
  document.querySelectorAll(".view").forEach((sec) => sec.classList.toggle("active", sec.id === `view-${v}`));
  updateDockHighlights();
  renderActiveView();
}

function renderActiveView() {
  if (!state.db) return;
  const v = state.activeView;
  if (v === "hub") renderHub();
  else if (v === "roadmap") renderRoadmap();
  else if (v === "prove") renderProve();
  else if (v === "practice") renderPractice();
  else if (v === "career") renderCareer();
}

// =========================================================================
// CO-PILOT TERMINAL + SINGLE-PASS PYTHON SYNTAX HIGHLIGHTER + DRY RUN TRACE
// =========================================================================
function getCopilotRawText(mode) {
  const st = computeStats(), t = st.nextTask;
  const map = {
    plan: `> Analyzing Week ${String(st.currentWeek).padStart(2,"0")} telemetry... [${st.done}/${st.total} done · Pace ${st.pace}h/wk]\n• Priority Block: ${t ? t.topic : "Phase Exit Test"} (${Number(t?.planned_hrs || 1).toFixed(2)}h)\n• Proof Gate Rule: Do not skim—verify "${t ? t.done_when : "Exit criteria"}" in code.\n• Market Edge: Push weekly learnings to GitHub + 1 short LinkedIn insight.`,
    apex: `from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass LeadDto:\n    id: str\n    amount: float\n\ndef high_value_leads(rows: list[LeadDto], min_amt: float = 50000.0):\n    # O(n) dict comprehension replaces SOQL + Apex loops cleanly\n    return {r.id: r for r in rows if r.amount >= min_amt}`,
    mock: `> Hiring Bar Check (Phase ${st.currentPhase} / Target ₹42–70 LPA):\nQ: "Why would a company hire a 3-YOE Salesforce Dev as an AI Engineer?"\n→ Answer: Most AI candidates fail on CRM permissions, sharing rules & dirty enterprise schemas. Pair that domain instinct with eval-backed Hybrid RAG + latency numbers.`,
    audit: `> ₹42–70L Readiness Diagnostic:\n• Projects Shipped: ${st.prjDone}/4 (Need measured numbers: Recall@5 / Hallucination %)\n• DSA Target: ${st.lcSolved}/150–200 (${st.overdue > 0 ? st.overdue + " overdue!" : "0 overdue ✓"})\n• SysDesign Mocked: ${st.sdDone}/18 | AI Mocks: ${st.mockCount} | Posts: ${state.db.marketing_weekly.posts || 0}`,
  };
  return map[mode] || map.plan;
}

function highlightPythonHTML(code) {
  const rx = /(#[^\n]*)|(@\w+)|\b(from|import|class|def|return|for|in|if|and|or|not|None|True|False)\b|\b(str|float|int|list|dict|bool)\b|("[^"\n]*"|'[^'\n]*')/g;
  let out = "", last = 0, m;
  while ((m = rx.exec(code)) !== null) {
    out += esc(code.slice(last, m.index));
    const tok = esc(m[0]);
    if (m[1]) out += `<span style="color:#94a3b8;font-style:italic;">${tok}</span>`;
    else if (m[2]) out += `<span style="color:#38bdf8;font-weight:700;">${tok}</span>`;
    else if (m[3]) out += `<span style="color:#c084fc;font-weight:700;">${tok}</span>`;
    else if (m[4]) out += `<span style="color:#34d399;">${tok}</span>`;
    else if (m[5]) out += `<span style="color:#fde047;">${tok}</span>`;
    last = rx.lastIndex;
  }
  out += esc(code.slice(last));
  return out;
}

function copyCopilotSnippet() {
  navigator.clipboard.writeText(getCopilotRawText(state.copilotMode)).then(() => toast("📋 Copied Co-Pilot output!"));
}

function toggleCopilotTrace() {
  state.copilotTraceOpen = !state.copilotTraceOpen;
  const box = document.getElementById("copilotTraceOut");
  if (!box) return;
  if (!state.copilotTraceOpen) { box.classList.add("hidden"); return; }
  const st = computeStats();
  const traceMap = {
    plan: `[DRY-RUN TELEMETRY]\n> Remaining W${st.currentWeek}: ${st.wkTotal - st.wkDone} blocks (~${Math.max(0, state.db.tasks.filter(t=>t.week===st.currentWeek&&!t.done).reduce((a,b)=>a+b.planned_hrs,0)).toFixed(2)}h)\n> Predicted Daily Streak Gain: ${st.streak}d -> ${st.streak+1}d (+75 XP today)`,
    apex: `[SANDBOX TRACE · high_value_leads(rows=10,000, min_amt=50000)]\n  step 1: LeadDto(id='00Q_A9', amount=85000.0) -> KEEP\n  step 2: LeadDto(id='00Q_B2', amount=12000.0) -> SKIP\n  step 3: Returned dict[3,412 leads] in 0.84 ms | RAM: O(k) frozen slots ✓`,
    mock: `[SIGNAL BENCHMARK]\n> Core Pillars: [RBAC Sharing ACL ✓] + [BM25/Cross-Encoder ✓] + [P95 + $/1k ✓]\n> Launch full interactive AI Grader in Practice -> AI Mock!`,
    audit: `[GAP DETECTOR · Phase ${st.currentPhase}]\n> Top Leverage Action: ${st.prjDone === 0 ? "Ship HP-1 Lead Scoring with SHAP + leakage check" : "Push PR & SysDesign Mocks"}`,
  };
  box.textContent = traceMap[state.copilotMode] || traceMap.plan;
  box.classList.remove("hidden");
}

function streamCopilot(mode, instant = false) {
  state.copilotMode = mode;
  if (state.copilotTimer) { clearInterval(state.copilotTimer); state.copilotTimer = null; }
  const msg = getCopilotRawText(mode);
  const el = document.getElementById("copilotOut");
  if (!el) return;
  document.querySelectorAll(".term-chip").forEach((b) => b.classList.toggle("active", b.dataset.cmode === mode));
  const formatBody = (txt) => mode === "apex" ? highlightPythonHTML(txt) : esc(txt);
  if (state.copilotTraceOpen) { state.copilotTraceOpen = false; toggleCopilotTrace(); }
  if (instant) { el.innerHTML = `${formatBody(msg)}<span class="term-cursor"></span>`; return; }
  let idx = 0;
  el.innerHTML = `<span class="term-cursor"></span>`;
  state.copilotTimer = setInterval(() => {
    const cur = document.getElementById("copilotOut");
    if (!cur) { clearInterval(state.copilotTimer); state.copilotTimer = null; return; }
    idx = Math.min(msg.length, idx + 8);
    cur.innerHTML = `${formatBody(msg.slice(0, idx))}<span class="term-cursor"></span>`;
    if (idx >= msg.length) { clearInterval(state.copilotTimer); state.copilotTimer = null; }
  }, 15);
}

// =========================================================================
// SVG TRAJECTORY SPLINE & MICRO VISUALS
// =========================================================================
function selectTrajectoryPoint(idx) {
  state.activeTrajIdx = idx;
  const pt = TRAJECTORY_POINTS[idx];
  const tip = document.getElementById("trajTooltip");
  if (tip && pt) {
    tip.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><strong style="font-size:12.5px;">W${pt.week} · ${esc(pt.label)}</strong><span class="badge badge-green mono">${esc(pt.band)}</span></div><div class="small muted" style="margin-top:3px;">${esc(pt.skill)}</div>`;
  }
  document.querySelectorAll(".traj-dot").forEach((el, i) => el.setAttribute("r", i === idx ? "6.5" : "4.5"));
}

function renderTrajectorySVG(st, settings) {
  const pts = TRAJECTORY_POINTS;
  const w = 420, h = 148, pL = 34, pR = 16, pT = 16, pB = 26;
  const cW = w - pL - pR, cH = h - pT - pB;
  const coords = pts.map((pt, i) => {
    const x = pL + (i / (pts.length - 1)) * cW;
    const y = pT + cH - ((pt.lpa - 10) / 62) * cH;
    return { x, y, pt, i };
  });
  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i], b = coords[i + 1], mx = ((a.x + b.x) / 2).toFixed(1);
    d += ` C ${mx} ${a.y.toFixed(1)}, ${mx} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  const area = `${d} L ${coords[coords.length - 1].x.toFixed(1)} ${(pT + cH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(pT + cH).toFixed(1)} Z`;
  const curIdx = state.activeTrajIdx != null ? state.activeTrajIdx : Math.max(0, Math.min(5, st.currentPhase - 1));
  const cur = pts[curIdx];

  return `
    <div class="surface-card stagger" style="--i:2;">
      <div class="section-bar" style="margin-bottom:8px;">
        <div><h3 class="section-title">Compensation &amp; Mastery Trajectory</h3><div class="small muted">Hover or tap any milestone node · Target: ₹${settings.target_lpa}–${settings.stretch_lpa} LPA</div></div>
        <span class="badge badge-blue mono">P${st.currentPhase} Active</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;overflow:visible;">
        <defs><linearGradient id="trajGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--primary)" stop-opacity="0.34"/><stop offset="100%" stop-color="var(--accent-cyan)" stop-opacity="0.02"/></linearGradient></defs>
        ${[20, 42, 65].map((lpa) => {
          const y = pT + cH - ((lpa - 10) / 62) * cH;
          return `<line x1="${pL}" y1="${y.toFixed(1)}" x2="${w - pR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3,3" /><text x="${pL - 5}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="var(--muted)">₹${lpa}L</text>`;
        }).join("")}
        <path d="${area}" fill="url(#trajGrad)" />
        <path d="${d}" fill="none" stroke="var(--primary)" stroke-width="2.6" stroke-linecap="round" />
        ${coords.map(({ x, y, pt, i }) => {
          const activePhase = i + 1 === st.currentPhase;
          return `
            <g style="cursor:pointer;" onmouseenter="selectTrajectoryPoint(${i})" onclick="selectTrajectoryPoint(${i})">
              <circle class="traj-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === curIdx ? "6.5" : "4.5"}" fill="${activePhase ? "var(--emerald)" : "var(--surface-solid)"}" stroke="${activePhase ? "#fff" : "var(--primary)"}" stroke-width="2.4" />
              <text x="${x.toFixed(1)}" y="${h - 7}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="${activePhase ? "800" : "600"}" fill="${activePhase ? "var(--primary)" : "var(--muted)"}">W${pt.week}</text>
            </g>
          `;
        }).join("")}
      </svg>
      <div class="copy-box" id="trajTooltip" style="margin:8px 0 0;padding:8px 11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><strong style="font-size:12.5px;">W${cur.week} · ${esc(cur.label)}</strong><span class="badge badge-green mono">${esc(cur.band)}</span></div>
        <div class="small muted" style="margin-top:3px;">${esc(cur.skill)}</div>
      </div>
    </div>
  `;
}

function renderMiniRingSVG(pct, size = 38, strokeCol = "var(--primary)") {
  const c = size / 2, r = (size / 2) - 4, circ = 2 * Math.PI * r, offset = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="flex-shrink:0;"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="3.5" /><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${strokeCol}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 ${c} ${c})" /><text x="${c}" y="${c + 3}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="${size>=44?10:8.5}" font-weight="700" fill="var(--text)">${pct}%</text></svg>`;
}

function renderArchFlowSVG(nodes) {
  return `
    <div class="arch-strip"><svg viewBox="0 0 420 44" style="width:100%;height:auto;display:block;">
      <defs><linearGradient id="archG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="var(--primary)"/><stop offset="100%" stop-color="var(--emerald)"/></linearGradient></defs>
      <line x1="65" y1="22" x2="355" y2="22" stroke="url(#archG)" stroke-width="2" stroke-dasharray="5,4" class="flow-line" />
      ${nodes.map((n, idx) => { const x = idx === 0 ? 4 : idx === 1 ? 148 : 292; return `<rect x="${x}" y="6" width="124" height="32" rx="8" fill="var(--surface-solid)" stroke="var(--border-strong)" stroke-width="1.2" /><text x="${x+62}" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">${esc(n)}</text>`; }).join("")}
    </svg></div>
  `;
}

function renderSkillGraphSVG(st) {
  const nodes = [
    { p: 1, x: 58, y: 52, title: "P1 Python/API" },
    { p: 2, x: 185, y: 26, title: "P2 Classical ML" },
    { p: 3, x: 320, y: 52, title: "P3 DL / LoRA" },
    { p: 4, x: 458, y: 26, title: "P4 RAG / Evals" },
    { p: 5, x: 595, y: 52, title: "P5 MLOps" },
    { p: 6, x: 725, y: 26, title: "P6 ₹42-70L" },
  ];
  return `
    <div class="constellation-box stagger" style="--i:1;">
      <div class="section-bar" style="margin-bottom:6px;"><strong style="font-size:13px;">Interactive Dependency Skill Graph (Click any node to open Phase)</strong><span class="badge badge-blue mono">Signal Path: P1 → P6</span></div>
      <svg viewBox="0 0 790 88" style="width:100%;min-width:600px;height:auto;display:block;">
        <defs><linearGradient id="sgGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="var(--primary)"/><stop offset="100%" stop-color="var(--emerald)"/></linearGradient></defs>
        ${nodes.slice(0, -1).map((n, i) => {
          const nxt = nodes[i + 1], mx = (n.x + nxt.x) / 2;
          return `<path d="M ${n.x} ${n.y} C ${mx} ${n.y}, ${mx} ${nxt.y}, ${nxt.x} ${nxt.y}" fill="none" stroke="url(#sgGrad)" stroke-width="2.2" stroke-dasharray="6,5" class="flow-line" />`;
        }).join("")}
        ${nodes.map((n) => {
          const ps = st.phaseStats[n.p], pct = ps.t ? Math.round((ps.d / ps.t) * 100) : 0, act = Number(state.rmPhase) === n.p;
          return `
            <g style="cursor:pointer;" onclick="state.rmPhase=${n.p};state.rmQ='';state.rmCat='ALL';state.rmStat='ALL';state.rmDay='ALL';state.rmWeek=state.db.weeks.find(w=>w.phase===${n.p}).week;renderRoadmap()">
              <rect x="${n.x - 52}" y="${n.y - 20}" width="104" height="40" rx="11" fill="${act ? "var(--primary)" : "var(--surface-solid)"}" stroke="${act ? "var(--primary)" : "var(--border-strong)"}" stroke-width="${act ? 2 : 1.3}" />
              <text x="${n.x}" y="${n.y - 2}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${act ? "#fff" : "var(--text)"}">${n.title}</text>
              <text x="${n.x}" y="${n.y + 12}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${act ? "#e0e7ff" : "var(--muted)"}">${ps.d}/${ps.t} (${pct}%)</text>
            </g>
          `;
        }).join("")}
      </svg>
    </div>
  `;
}

function cleanRowHTML(t, startStr, idx = 0) {
  const dt = addDays(startStr, t.day_offset), isRunning = state.db.active_timer && state.db.active_timer.task_id === t.id;
  const cls = ["clean-row", "stagger"]; if (t.done) cls.push("is-done"); else if (isRunning) cls.push("is-running");
  const hrsMeta = t.actual_hrs != null ? `${Number(t.actual_hrs).toFixed(2)}h logged` : `${Number(t.planned_hrs).toFixed(2)}h plan`;
  return `
    <div class="${cls.join(" ")}" style="--i:${Math.min(idx, 10)};">
      <div class="row-left" onclick="openTaskDrawer(${t.id})">
        <button class="circle-check" title="${t.done ? "Mark pending" : "Mark done"}" onclick="event.stopPropagation();toggleTask(${t.id}, event)">${t.done ? "✓" : ""}</button>
        <div class="row-text"><div class="row-title">${esc(t.topic)}</div><div class="row-meta"><span class="badge">${esc(t.category)}</span><span class="mono">${esc(t.day_name)} · ${dt}</span><span class="mono">${hrsMeta}</span>${t.notes ? `<span>📝 Note</span>` : ""}</div></div>
      </div>
      <div class="row-actions">${!t.done && !isRunning ? `<button class="btn btn-primary btn-sm" onclick="startTaskTimer(${t.id})">▶ Start</button>` : ""}<button class="btn btn-outline btn-sm" onclick="openTaskDrawer(${t.id})">Details</button></div>
    </div>
  `;
}

function renderRadarSVG(axes) {
  const cx = 96, cy = 92, maxR = 62, n = axes.length;
  const pt = (idx, frac) => { const ang = -Math.PI / 2 + (idx * 2 * Math.PI) / n; return [cx + Math.cos(ang) * maxR * frac, cy + Math.sin(ang) * maxR * frac]; };
  let svg = `<svg viewBox="0 0 192 184" style="width:100%;max-width:196px;height:auto;display:block;margin:0 auto;">`;
  [0.33, 0.66, 1].forEach((r) => { svg += `<polygon points="${axes.map((_, i) => pt(i, r).map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="${r<1?"2,2":"none"}" />`; });
  axes.forEach((ax, i) => { const [ex, ey] = pt(i, 1), [lx, ly] = pt(i, 1.24); svg += `<line x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="var(--border)" stroke-width="1" /><text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--muted)">${esc(ax.short)}</text>`; });
  svg += `<polygon points="${axes.map((ax, i) => pt(i, Math.max(0.14, ax.pct / 100)).map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2" />`;
  axes.forEach((ax, i) => { const [dx, dy] = pt(i, Math.max(0.14, ax.pct / 100)); svg += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.5" fill="var(--primary)" />`; });
  return svg + `</svg>`;
}

function renderWeekBarSVG(wkNum) {
  const days = [];
  for (let d = 1; d <= 7; d++) { const dt = state.db.tasks.filter((t) => t.week === wkNum && t.day_in_week === d); days.push({ label: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][d - 1], p: dt.reduce((a, b) => a + b.planned_hrs, 0), a: dt.reduce((a, b) => a + (b.actual_hrs || 0), 0) }); }
  const maxV = Math.max(4, ...days.map((x) => Math.max(x.p, x.a))), w = 440, h = 156, pL = 30, pB = 24, pT = 10, pR = 8, cW = w - pL - pR, cH = h - pB - pT, slot = cW / 7, bw = 13;
  let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;"><defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--primary)"/><stop offset="100%" stop-color="var(--primary-2)"/></linearGradient></defs>`;
  for (let i = 0; i <= 4; i++) { const val = (maxV / 4) * i, y = pT + cH - (val / maxV) * cH; svg += `<line x1="${pL}" y1="${y}" x2="${w - pR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3" /><text x="${pL - 5}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${val.toFixed(1)}</text>`; }
  days.forEach((d, i) => {
    const cx = pL + i * slot + slot / 2, hp = (d.p / maxV) * cH, ha = (d.a / maxV) * cH;
    svg += `<rect x="${cx - bw - 1.5}" y="${pT + cH - hp}" width="${bw}" height="${hp}" rx="4" fill="var(--chart-plan)" class="bar-rise"><title>Planned: ${d.p.toFixed(2)}h</title></rect>`;
    svg += `<rect x="${cx + 1.5}" y="${pT + cH - ha}" width="${bw}" height="${ha}" rx="4" fill="url(#barGrad)" class="bar-rise"><title>Actual: ${d.a.toFixed(2)}h</title></rect>`;
    svg += `<text x="${cx}" y="${h - 6}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${d.label}</text>`;
  });
  return svg + `</svg>`;
}

function updatePaceForecast(val) {
  const hrs = Number(val || 20); state.simHrs = hrs;
  const st = computeStats(), remHrs = Math.max(0, st.pHrs - st.aHrs), remWeeks = Math.max(1, Math.ceil(remHrs / hrs));
  const applyHrsRem = Math.max(0, state.db.tasks.filter((t) => t.week <= 47 && !t.done).reduce((a, b) => a + b.planned_hrs, 0));
  const applyWks = Math.max(1, Math.ceil(applyHrsRem / hrs));
  const targetDate = addDays(st.todayStr, remWeeks * 7);
  const l = document.getElementById("simHrsVal"), f1 = document.getElementById("simApplyDate"), f2 = document.getElementById("simEndDate"), td = document.getElementById("ribReadyDate");
  if (l) l.textContent = `${hrs} hrs/wk`;
  if (f1) f1.textContent = `${addDays(st.todayStr, applyWks * 7)} (${applyWks}w)`;
  if (f2) f2.textContent = `${targetDate} (${remWeeks}w)`;
  if (td) td.textContent = targetDate;
}

function renderHeatmapHTML(st) {
  const startWk = state.heatBlock * 18 + 1, endWk = Math.min(72, startWk + 17);
  let cols = "";
  for (let w = startWk; w <= endWk; w++) {
    let cells = "";
    for (let d = 1; d <= 7; d++) {
      const absD = (w - 1) * 7 + d, info = st.byDay.get(absD), dt = info ? addDays(st.startStr, info.off) : "", hrs = info ? info.hrs : 0;
      const lvl = hrs >= 2.5 ? "l3" : hrs >= 1.2 ? "l2" : (info && info.dn > 0) ? "l1" : "";
      const tip = info ? `Day ${absD} (${dt}) · ${info.dn}/${info.tot} done · ${hrs.toFixed(2)}h` : `Day ${absD}`;
      cells += `<button class="heat-cell ${lvl}" title="${esc(tip)}" onclick="state.rmWeek=${w};state.rmPhase=${w<=6?1:w<=20?2:w<=34?3:w<=50?4:w<=62?5:6};state.rmDay='${d}';switchView('roadmap')"></button>`;
    }
    cols += `<div class="heat-col">${cells}</div>`;
  }
  return `
    <div class="surface-card stagger" style="margin-top:16px;--i:4;">
      <div class="section-bar" style="margin-bottom:10px;"><div><h3 class="section-title">Study Consistency Matrix (Weeks ${String(startWk).padStart(2,"0")}–${String(endWk).padStart(2,"0")})</h3><div class="small muted">Click any square to inspect tasks · Best streak: ${st.bestStreak}d</div></div><div style="display:flex;gap:4px;flex-wrap:wrap;">${[0,1,2,3].map((b) => `<button class="btn btn-sm ${state.heatBlock===b?"btn-primary":"btn-outline"}" onclick="state.heatBlock=${b};renderHub()">W${b*18+1}–${Math.min(72,(b+1)*18)}</button>`).join("")}</div></div>
      <div class="heatmap-grid">${cols}</div>
    </div>
  `;
}

function renderTrophiesHTML(st) {
  const trophies = [
    { icon: "⚡", title: "Ignition", sub: "5+ blocks done", ok: st.done >= 5 },
    { icon: "🐍", title: "Python Core", sub: "Week 1 complete", ok: state.db.tasks.filter(t => t.week === 1).every(t => t.done) },
    { icon: "🔥", title: "3d+ Streak", sub: "Consistency active", ok: st.bestStreak >= 3 },
    { icon: "⚔", title: "25 DSA Cracked", sub: `${st.lcSolved}/25 LeetCode`, ok: st.lcSolved >= 25 },
    { icon: "📐", title: "5 SysDesigns", sub: `${st.sdDone}/5 blueprints`, ok: st.sdDone >= 5 },
    { icon: "🎙", title: "AI Mock Pro", sub: "Mock round logged", ok: st.mockCount >= 1 },
    { icon: "🚀", title: "Project Ship", sub: `${st.prjDone}/4 builds`, ok: st.prjDone >= 1 },
    { icon: "💎", title: "L4+ Ready", sub: "4,000+ XP earned", ok: st.xp >= 4000 },
  ];
  const unlocked = trophies.filter((x) => x.ok).length;
  return `
    <div class="surface-card stagger" style="--i:3;margin-bottom:16px;">
      <div class="section-bar" style="margin-bottom:10px;"><div><h3 class="section-title">Engineering Milestone Seals</h3><div class="small muted">Automatically unlock as you ship code, mocks &amp; projects</div></div><span class="badge badge-blue mono">${unlocked}/${trophies.length} Unlocked</span></div>
      <div class="trophy-grid">
        ${trophies.map((tr) => `<div class="trophy-pill ${tr.ok?"is-unlocked":""}" title="${esc(tr.sub)}"><span style="font-size:18px;">${tr.icon}</span><div style="min-width:0;"><div style="font-size:12px;font-weight:700;line-height:1.2;">${esc(tr.title)}</div><div class="muted" style="font-size:10.5px;">${tr.ok?"Unlocked ✓":esc(tr.sub)}</div></div></div>`).join("")}
      </div>
    </div>
  `;
}

// =========================================================================
// VIEW 1: TODAY (TELEMETRY RIBBON + 3D FIBONACCI CORE + MISSION TIMELINE)
// =========================================================================
function renderHub() {
  const st = computeStats();
  const { settings, phases, tasks, weeks } = state.db;
  const sw = state.snapWeek || st.currentWeek, wm = weeks.find((w) => w.week === sw), currPhaseInfo = phases[String(st.currentPhase)];
  const weekTasks = tasks.filter((t) => t.week === st.currentWeek), openTasks = weekTasks.filter((t) => !t.done), doneTasks = weekTasks.filter((t) => t.done);
  const spot = openTasks[0] || st.nextTask, remainingOpen = openTasks.filter((t) => !spot || t.id !== spot.id);
  const activeDayNum = spot ? spot.day_in_week : 1;
  const dayBlocks = weekTasks.filter((t) => t.day_in_week === activeDayNum);
  const dayOpenHrs = dayBlocks.filter((t) => !t.done).reduce((a, b) => a + b.planned_hrs, 0);
  const finishClock = new Date(Date.now() + dayOpenHrs * 3600000).toTimeString().slice(0, 5);

  document.getElementById("view-hub").innerHTML = `
    <div class="page-head stagger" style="--i:0;">
      <div>
        <h1 class="page-h1">Week ${String(st.currentWeek).padStart(2,"0")}: ${esc(weeks.find(w=>w.week===st.currentWeek)?.theme || "")}</h1>
        <p class="page-lead">${esc(currPhaseInfo.name)} · Deliverable: ${esc(weeks.find(w=>w.week===st.currentWeek)?.deliverable || "")}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-outline btn-sm" onclick="state.proveTab='tensor';switchView('prove')">🧠 Attention &amp; LoRA Lab →</button>
        <button class="btn btn-outline btn-sm" onclick="state.practiceTab='mock';switchView('practice')">🎙 AI Grader Mock →</button>
      </div>
    </div>

    <div class="telemetry-ribbon stagger" style="--i:0;">
      <div class="telemetry-chip"><div><div class="mini-label">₹42–70L Horizon</div><div class="mini-val mono" id="ribReadyDate" style="font-size:16px;">...</div></div><span class="badge badge-blue mono">${state.simHrs}h/wk</span></div>
      <div class="telemetry-chip"><div><div class="mini-label">Today's Blocks ETA</div><div class="mini-val mono" style="font-size:16px;">${dayOpenHrs > 0 ? finishClock : "Done ✓"}</div></div><span class="badge badge-green mono">${dayOpenHrs.toFixed(1)}h left</span></div>
      <div class="telemetry-chip"><div><div class="mini-label">Proof &amp; Eval Depth</div><div class="mini-val mono" style="font-size:16px;">${st.prjDone}/4 · ${st.mockCount} Mocks</div></div><span class="badge badge-amber mono">${st.lcSolved} DSA</span></div>
      <div class="telemetry-chip"><div><div class="mini-label">Active Streak</div><div class="mini-val mono" style="font-size:16px;">🔥 ${st.streak}d (Best ${st.bestStreak}d)</div></div><span class="badge badge-blue mono">${st.pace}h pace</span></div>
    </div>

    <div class="split-today">
      <div>
        ${spot ? `
          <div class="border-beam stagger" style="--i:1;">
            <div class="spotlight-card">
              <div class="hud-scanline" aria-hidden="true"></div>
              <div class="spot-head-grid">
                <div style="min-width:0;">
                  <div class="spot-top"><span class="spot-eyebrow">▶ Up Next Right Now · ${esc(spot.day_name)}</span><span class="badge" style="background:rgba(255,255,255,0.18);border-color:rgba(255,255,255,0.26);color:#fff;">${esc(spot.category)} · ${Number(spot.planned_hrs).toFixed(2)}h</span></div>
                  <h2 class="spot-title">${esc(spot.topic)}</h2>
                  <p class="spot-desc">${esc(spot.description)}</p>
                </div>
                <div class="holo-core-box" title="Interactive 3D Fibonacci Core — drag to rotate">
                  <div class="holo-sphere-wrap">
                    <canvas id="holoSphere" width="148" height="148"></canvas>
                    <div class="holo-core-hud">
                      <span class="mono" style="font-size:19px;font-weight:800;color:#fff;">${st.wkPct}%</span>
                      <span class="mono" style="font-size:9px;font-weight:700;color:#7dd3fc;">W${String(st.currentWeek).padStart(2,"0")} · ALL ${st.pct}%</span>
                    </div>
                  </div>
                  <div class="mono" style="font-size:10px;font-weight:700;color:#e0f2fe;">${esc(st.rank)} · Drag 3D Core</div>
                </div>
              </div>
              <div class="spot-verify"><strong>Done when:</strong> ${esc(spot.done_when)}</div>
              <div class="spot-actions">
                <button class="btn btn-white" onclick="startTaskTimer(${spot.id})">▶ Start Timer</button>
                <button class="btn btn-glass" onclick="startTaskTimer(${spot.id}, 25)">🍅 25m Sprint</button>
                <button class="btn btn-glass" onclick="openZenOverlay(${spot.id})">⛶ Zen Mode</button>
                <button class="btn btn-emerald" onclick="toggleTask(${spot.id}, event)">✓ Mark Done</button>
                <button class="btn btn-glass" onclick="openTaskDrawer(${spot.id})">Notes</button>
              </div>
            </div>
          </div>
        ` : ""}

        <div class="section-bar" style="margin-bottom:8px;"><h3 class="section-title">${esc(DAY_NAMES[activeDayNum - 1])} Execution Pipeline</h3><span class="small muted mono">${dayBlocks.filter(x=>x.done).length}/${dayBlocks.length} blocks complete</span></div>
        <div class="mission-strip stagger" style="--i:1;">
          ${dayBlocks.map((b, i) => {
            const isNext = spot && b.id === spot.id;
            return `
              <div class="mission-node ${b.done?"is-done":isNext?"is-active":""}" onclick="openTaskDrawer(${b.id})">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="mono small" style="font-weight:800;color:${b.done?"var(--emerald)":isNext?"var(--primary)":"var(--muted)"};">${b.done?"✓ DONE":isNext?"▶ ACTIVE":"⏳ BLOCK 0"+(i+1)}</span>
                  <span class="badge mono">${Number(b.planned_hrs).toFixed(1)}h</span>
                </div>
                <div style="font-size:13px;font-weight:700;line-height:1.3;">${esc(b.topic)}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;"><span class="badge">${esc(b.category)}</span>${!b.done?`<button class="btn btn-primary btn-sm" style="padding:3px 8px;font-size:11px;" onclick="event.stopPropagation();startTaskTimer(${b.id})">▶ Go</button>`:""}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="copilot-terminal stagger" style="--i:2;">
          <div class="term-head">
            <div class="term-dots"><span class="tdot" style="background:#ef4444;"></span><span class="tdot" style="background:#f59e0b;"></span><span class="tdot" style="background:#10b981;"></span><span>&gt;_ CareerCopilot Code &amp; Trace Workbench</span></div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button class="btn btn-glass btn-sm" onclick="toggleCopilotTrace()">⚡ Run Trace</button>
              <button class="btn btn-glass btn-sm" onclick="copyCopilotSnippet()">📋 Copy</button>
            </div>
          </div>
          <div class="term-output" id="copilotOut"></div>
          <div class="term-output hidden" id="copilotTraceOut" style="margin-top:8px;border-color:rgba(45,212,191,0.35);color:#6ee7b7;min-height:46px;"></div>
          <div class="term-prompts">
            <button class="term-chip" data-cmode="plan" onclick="streamCopilot('plan')">⚡ Daily Battle Plan</button>
            <button class="term-chip" data-cmode="apex" onclick="streamCopilot('apex')">🔁 Apex → Python Diff</button>
            <button class="term-chip" data-cmode="mock" onclick="streamCopilot('mock')">🎤 Mock Pitch Q</button>
            <button class="term-chip" data-cmode="audit" onclick="streamCopilot('audit')">💰 ₹42–70L Audit</button>
          </div>
        </div>

        ${renderTrophiesHTML(st)}

        <div class="section-bar"><h3 class="section-title">Remaining in Week ${String(st.currentWeek).padStart(2,"0")} (${remainingOpen.length})</h3><span class="small muted">Click any row for Inspector Drawer</span></div>
        <div class="clean-list" style="margin-bottom:16px;">
          ${remainingOpen.length > 0 ? remainingOpen.map((t, idx) => cleanRowHTML(t, st.startStr, idx)).join("") : `<div class="surface-card small muted">Week ${st.currentWeek} complete! Verify Phase ${st.currentPhase} Exit Test before advancing.</div>`}
        </div>

        ${doneTasks.length > 0 ? `
          <div class="section-bar" style="margin-bottom:8px;"><button class="btn btn-outline btn-sm" onclick="state.showCompletedToday=!state.showCompletedToday;renderHub()">${state.showCompletedToday ? "▾ Hide" : "▸ Show"} Completed this Week (${doneTasks.length})</button></div>
          ${state.showCompletedToday ? `<div class="clean-list" style="margin-bottom:16px;">${doneTasks.map((t, idx) => cleanRowHTML(t, st.startStr, idx)).join("")}</div>` : ""}
        ` : ""}
        ${renderHeatmapHTML(st)}
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface-card stagger" style="--i:2;">
          <div class="section-bar" style="margin-bottom:12px;"><h3 class="section-title">5-Axis Hiring Readiness</h3><span class="badge badge-blue mono">${st.pct}% Total</span></div>
          <div class="stat-strip">
            <div class="mini-stat"><div class="mini-label">Tasks</div><div class="mini-val mono">${st.done}<span class="muted small">/${st.total}</span></div></div>
            <div class="mini-stat"><div class="mini-label">Logged</div><div class="mini-val mono">${st.aHrs.toFixed(1)}h</div></div>
            <div class="mini-stat"><div class="mini-label">Pace</div><div class="mini-val mono">${st.pace}h</div></div>
          </div>
          <div class="radar-wrap">${renderRadarSVG(st.radarAxes)}<div class="radar-legend">${st.radarAxes.map((ax) => `<div class="radar-leg-row"><span class="muted">${esc(ax.label)}</span><strong class="mono">${ax.pct}%</strong></div>`).join("")}</div></div>
          <div class="forecast-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12.5px;"><strong>Velocity Forecaster</strong><span class="badge badge-blue mono" id="simHrsVal">${state.simHrs} hrs/wk</span></div>
            <input type="range" min="10" max="40" step="2" value="${state.simHrs}" oninput="updatePaceForecast(this.value)" aria-label="Simulate weekly study hours" />
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:6px;gap:6px;flex-wrap:wrap;" class="muted"><span>Apply (W47): <strong class="mono" id="simApplyDate" style="color:var(--text);">...</strong></span><span>₹42–70L Ready: <strong class="mono" id="simEndDate" style="color:var(--primary);">...</strong></span></div>
          </div>
        </div>

        ${renderTrajectorySVG(st, settings)}

        <div class="surface-card stagger" style="--i:3;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div class="small"><strong>Week ${String(sw).padStart(2,"0")}:</strong> ${esc(wm ? wm.theme : "")}</div><div style="display:flex;gap:4px;"><button class="icon-pill" style="width:28px;height:28px;" onclick="state.snapWeek=Math.max(1,state.snapWeek-1);renderHub()">‹</button><button class="icon-pill" style="width:28px;height:28px;" onclick="state.snapWeek=Math.min(72,state.snapWeek+1);renderHub()">›</button></div></div>
          ${renderWeekBarSVG(sw)}
        </div>

        <div class="surface-card stagger" style="--i:4;">
          <h3 class="section-title" style="margin-bottom:8px;">AI Workbench Quick Launch</h3>
          <div class="pulse-item"><span>Attention &amp; QLoRA Lab</span><button class="btn btn-outline btn-sm" onclick="state.proveTab='tensor';switchView('prove')">Explore →</button></div>
          <div class="pulse-item"><span>Live RAG &amp; Eval Lab</span><button class="btn btn-outline btn-sm" onclick="state.proveTab='rag';switchView('prove')">Simulate →</button></div>
          <div class="pulse-item"><span>Auto-Graded AI Mock</span><button class="btn btn-outline btn-sm" onclick="state.practiceTab='mock';switchView('practice')">${st.mockCount} Logged →</button></div>
          <div class="pulse-item"><span>Compensation Ladder</span><span class="mono"><strong>₹${settings.floor_lpa}–30L</strong> → <strong>₹${settings.target_lpa}–${settings.stretch_lpa}L</strong></span></div>
        </div>
      </div>
    </div>
  `;
  updatePaceForecast(state.simHrs);
  streamCopilot(state.copilotMode, true);
  startHoloSphere();
}

// =========================================================================
// VIEW 2: ROADMAP (72-WEEK GALAXY MATRIX + SKILL GRAPH + KANBAN)
// =========================================================================
function previewWeekMatrix(wNum) {
  const wm = state.db.weeks.find((w) => w.week === wNum);
  const wt = state.db.tasks.filter((t) => t.week === wNum), dn = wt.filter((t) => t.done).length;
  const el = document.getElementById("wkPreviewLine");
  if (el && wm) el.innerHTML = `<strong class="mono">W${String(wNum).padStart(2,"0")} (P${wm.phase})</strong> · ${esc(wm.theme)} · <span class="badge badge-blue mono">${dn}/${wt.length}</span>`;
}

function onKanbanDragStart(ev, id) { state.dragTaskId = id; ev.dataTransfer.effectAllowed = "move"; }
function onKanbanDrop(ev, targetDayNum) {
  ev.preventDefault(); ev.currentTarget.classList.remove("drag-over");
  const t = state.db.tasks.find((x) => x.id === state.dragTaskId);
  if (!t || t.day_in_week === targetDayNum) return;
  t.day_in_week = targetDayNum; t.day_name = DAY_NAMES[targetDayNum - 1];
  t.abs_day = (t.week - 1) * 7 + targetDayNum; t.day_offset = t.abs_day - 1;
  state.dragTaskId = null; persist(); toast(`Moved to ${t.day_name}`); refreshAll();
}

function renderRoadmap() {
  const activeId = document.activeElement?.id, selStart = activeId === "rmQ" ? document.activeElement.selectionStart : null;
  const st = computeStats(), { tasks, weeks, phases } = state.db;
  const cats = Array.from(new Set(tasks.map((t) => t.category))).sort();
  const isSearching = state.rmQ.trim().length > 0 || state.rmCat !== "ALL" || state.rmStat !== "ALL";
  const phaseWeeks = weeks.filter((w) => w.phase === Number(state.rmPhase));
  if (!phaseWeeks.some((w) => w.week === Number(state.rmWeek))) state.rmWeek = phaseWeeks[0]?.week || 1;
  const pObj = phases[String(state.rmPhase)], pStat = st.phaseStats[state.rmPhase], pPct = pStat.t ? Math.round((pStat.d / pStat.t) * 100) : 0;

  const filtered = tasks.filter((t) => {
    if (isSearching) {
      if (state.rmCat !== "ALL" && t.category !== state.rmCat) return false;
      if (state.rmStat === "Done" && !t.done) return false;
      if (state.rmStat === "Pending" && t.done) return false;
      if (state.rmStat === "Today" && addDays(st.startStr, t.day_offset) !== st.todayStr) return false;
      if (state.rmQ && !`${t.topic} ${t.description} ${t.done_when}`.toLowerCase().includes(state.rmQ.toLowerCase())) return false;
      return true;
    } else {
      if (t.week !== Number(state.rmWeek)) return false;
      if (state.rmMode === "list" && state.rmDay !== "ALL" && t.day_in_week !== Number(state.rmDay)) return false;
      return true;
    }
  }).slice(0, 200);
  const wm = weeks.find((w) => w.week === Number(state.rmWeek));

  document.getElementById("view-roadmap").innerHTML = `
    <div class="cockpit-banner stagger" style="--i:0;">
      <div class="hud-scanline" aria-hidden="true"></div>
      <div style="min-width:0;flex:1;">
        <span class="spot-eyebrow">ROADMAP ARCHITECTURE · ${st.done} / ${st.total} COMPLETE</span>
        <h1 style="margin:4px 0;font-size:22px;color:#fff;">${esc(pObj.name)} (${esc(pObj.weeks)})</h1>
        <p style="margin:0;font-size:13px;color:#e2e8f0;">${esc(pObj.goal)}</p>
      </div>
      <div style="text-align:right;"><div class="small" style="color:#a5f3fc;">Phase Completion</div><strong class="mono" style="font-size:20px;">${pStat.d}/${pStat.t} (${pPct}%)</strong></div>
    </div>

    <div class="surface-card stagger" style="--i:0;margin-bottom:16px;">
      <div class="section-bar" style="margin-bottom:10px;">
        <div><h3 class="section-title">72-Week Holographic Mission Matrix</h3><div class="small muted" id="wkPreviewLine"><strong class="mono">W${String(state.rmWeek).padStart(2,"0")} (P${state.rmPhase})</strong> · ${esc(wm?.theme || "")}</div></div>
        <span class="badge badge-blue mono">Hover or click any Week 01–72</span>
      </div>
      <div class="galaxy-matrix">
        ${weeks.map((w) => {
          const wt = tasks.filter((x) => x.week === w.week), wd = wt.filter((x) => x.done).length;
          const cls = Number(state.rmWeek) === w.week ? "is-current" : wd === wt.length && wt.length > 0 ? "is-done" : wd > 0 ? "is-partial" : "";
          return `<button class="wk-orb-cell ${cls}" onmouseenter="previewWeekMatrix(${w.week})" onclick="state.rmPhase=${w.phase};state.rmWeek=${w.week};state.rmQ='';state.rmCat='ALL';state.rmStat='ALL';state.rmDay='ALL';renderRoadmap()">${String(w.week).padStart(2,"0")}</button>`;
        }).join("")}
      </div>
    </div>

    ${renderSkillGraphSVG(st)}

    <div class="metro-rail stagger" style="--i:2;">
      ${[1,2,3,4,5,6].map((p) => {
        const ps = st.phaseStats[p], pct = ps.t ? Math.round((ps.d / ps.t) * 100) : 0, info = phases[String(p)], act = !isSearching && Number(state.rmPhase) === p;
        return `
          <button class="metro-node ${act?"active":""}" onclick="state.rmPhase=${p};state.rmQ='';state.rmCat='ALL';state.rmStat='ALL';state.rmDay='ALL';state.rmWeek=state.db.weeks.find(w=>w.phase===${p}).week;renderRoadmap()">
            <div class="metro-top"><span class="badge ${act?"badge-blue":""} mono">P${p}</span>${renderMiniRingSVG(pct, 36, pct===100?"var(--emerald)":"var(--primary)")}</div>
            <div class="metro-title">${esc(info.name.replace(/^Phase \d+:\s*/, ""))}</div>
            <div class="small muted mono">${esc(info.weeks)} · ${ps.d}/${ps.t}</div>
          </button>
        `;
      }).join("")}
    </div>

    <div class="toolbar stagger" style="--i:3;">
      <input type="text" class="grow" id="rmQ" placeholder="Search across all 72 weeks (Agentforce, RAG, Karpathy, SHAP)..." value="${esc(state.rmQ)}" />
      <select id="rmCat"><option value="ALL">All Categories</option>${cats.map((c) => `<option value="${esc(c)}" ${state.rmCat===c?"selected":""}>${esc(c)}</option>`).join("")}</select>
      <select id="rmStat"><option value="ALL" ${state.rmStat==="ALL"?"selected":""}>All Status</option><option value="Today" ${state.rmStat==="Today"?"selected":""}>Today</option><option value="Pending" ${state.rmStat==="Pending"?"selected":""}>Pending</option><option value="Done" ${state.rmStat==="Done"?"selected":""}>Done</option></select>
      ${!isSearching ? `
        <div class="seg-bar" style="margin-bottom:0;">
          <button class="seg-btn ${state.rmMode==="list"?"active":""}" style="padding:5px 10px;font-size:12px;" onclick="state.rmMode='list';renderRoadmap()">☰ Day List</button>
          <button class="seg-btn ${state.rmMode==="kanban"?"active":""}" style="padding:5px 10px;font-size:12px;" onclick="state.rmMode='kanban';renderRoadmap()">▦ 7-Day Kanban</button>
        </div>
      ` : ""}
      <button class="btn btn-outline btn-sm" id="rmReset">Reset</button>
    </div>

    ${!isSearching ? `
      <div class="week-pills-wrap">
        ${phaseWeeks.map((w) => {
          const wt = tasks.filter((x) => x.week === w.week), wd = wt.filter((x) => x.done).length, allDone = wt.length > 0 && wd === wt.length;
          return `<button class="week-pill ${Number(state.rmWeek)===w.week?"active":""} ${allDone?"is-complete":""}" onclick="state.rmWeek=${w.week};state.rmDay='ALL';renderRoadmap()">W${String(w.week).padStart(2,"0")} (${wd}/${wt.length})</button>`;
        }).join("")}
      </div>

      ${wm ? `
        <div class="surface-card" style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
            <div>
              <span class="badge badge-blue" style="margin-bottom:6px;">${esc(wm.phase_name)}</span>
              <h2 style="margin:0 0 4px;font-size:19px;">${esc(wm.week_label)}: ${esc(wm.theme)}</h2>
              <div class="small muted">🎯 <strong>Deliverable:</strong> ${esc(wm.deliverable)} · ⚡ <strong>DSA:</strong> ${wm.dsa_target} · 📣 <strong>Posts:</strong> ${wm.posts_target}</div>
            </div>
            <div style="display:flex;gap:6px;"><button class="icon-pill" onclick="state.rmWeek=Math.max(1,${wm.week}-1);state.rmPhase=state.db.weeks.find(w=>w.week===state.rmWeek).phase;state.rmDay='ALL';renderRoadmap()">‹</button><button class="icon-pill" onclick="state.rmWeek=Math.min(72,${wm.week}+1);state.rmPhase=state.db.weeks.find(w=>w.week===state.rmWeek).phase;state.rmDay='ALL';renderRoadmap()">›</button></div>
          </div>
        </div>
      ` : ""}

      ${state.rmMode === "kanban" ? `
        <div class="small muted" style="margin-bottom:8px;">Drag &amp; drop cards across Mon–Sun columns to reschedule within the week, or tick ○ to complete.</div>
        <div class="kanban-board">
          ${[1,2,3,4,5,6,7].map((dNum) => {
            const dTasks = filtered.filter((x) => x.day_in_week === dNum), lbl = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][dNum - 1], dn = dTasks.filter((x) => x.done).length;
            return `
              <div class="kanban-col" ondragover="event.preventDefault();this.classList.add('drag-over')" ondragleave="this.classList.remove('drag-over')" ondrop="onKanbanDrop(event, ${dNum})">
                <div class="kanban-col-head"><span>Day ${dNum} · ${lbl}</span><span class="mono muted">${dn}/${dTasks.length}</span></div>
                ${dTasks.map((t) => `
                  <div class="kanban-card ${t.done?"is-done":""}" draggable="true" ondragstart="onKanbanDragStart(event, ${t.id})" onclick="openTaskDrawer(${t.id})">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;"><span class="badge">${esc(t.category)}</span><button class="circle-check" style="width:18px;height:18px;font-size:10px;${t.done?"background:var(--emerald);border-color:transparent;color:#fff;":""}" onclick="event.stopPropagation();toggleTask(${t.id}, event)">${t.done?"✓":""}</button></div>
                    <div style="font-size:12.5px;font-weight:700;line-height:1.3;">${esc(t.topic)}</div><div class="small mono muted">${Number(t.planned_hrs).toFixed(1)}h</div>
                  </div>
                `).join("")}
              </div>
            `;
          }).join("")}
        </div>
      ` : `
        <div class="day-tabs-wrap"><button class="day-tab ${state.rmDay==="ALL"?"active":""}" onclick="state.rmDay='ALL';renderRoadmap()">All 7 Days</button>${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((lbl, idx) => `<button class="day-tab ${Number(state.rmDay)===idx+1?"active":""}" onclick="state.rmDay='${idx+1}';renderRoadmap()">Day ${idx+1} · ${lbl}</button>`).join("")}</div>
        <div class="clean-list">${filtered.map((t, idx) => cleanRowHTML(t, st.startStr, idx)).join("")}</div>
      `}
    ` : `
      <div class="alert-pill alert-blue"><span>Found <strong>${filtered.length} matching tasks</strong> across all 72 weeks.</span><button class="btn btn-primary btn-sm" onclick="state.rmQ='';state.rmCat='ALL';state.rmStat='ALL';renderRoadmap()">Back to Week View</button></div>
      <div class="clean-list">${filtered.length > 0 ? filtered.map((t, idx) => cleanRowHTML(t, st.startStr, idx)).join("") : `<div class="surface-card small muted">No tasks match your search.</div>`}</div>
    `}
  `;

  document.getElementById("rmCat").onchange = (e) => { state.rmCat = e.target.value; renderRoadmap(); };
  document.getElementById("rmStat").onchange = (e) => { state.rmStat = e.target.value; renderRoadmap(); };
  const qEl = document.getElementById("rmQ"); qEl.oninput = (e) => { state.rmQ = e.target.value; clearTimeout(window._rQ); window._rQ = setTimeout(renderRoadmap, 200); };
  if (activeId === "rmQ" && selStart != null) { qEl.focus(); qEl.setSelectionRange(selStart, selStart); }
  document.getElementById("rmReset").onclick = () => { state.rmQ = ""; state.rmCat = "ALL"; state.rmStat = "ALL"; state.rmDay = "ALL"; state.rmWeek = st.currentWeek; state.rmPhase = st.currentPhase; renderRoadmap(); };
}

// =========================================================================
// VIEW 3: AI LABS (PROJECTS + LIVE RAG LAB + TRANSFORMER/QLORA LAB + GATES)
// =========================================================================
function runRagTrace() {
  if (state.ragTimer) { clearInterval(state.ragTimer); state.ragTimer = null; }
  state.ragStep = 0; state.ragRunning = true;
  renderProve();
  state.ragTimer = setInterval(() => {
    state.ragStep += 1;
    if (state.ragStep >= 4) {
      state.ragStep = 4; state.ragRunning = false; clearInterval(state.ragTimer); state.ragTimer = null;
      toast("✓ Pipeline trace & eval telemetry verified!");
    }
    if (state.activeView === "prove" && state.proveTab === "rag") renderProve();
  }, 420);
}

function renderRagSimulatorHTML() {
  const qObj = RAG_QUERIES[state.ragQueryIdx] || RAG_QUERIES[0];
  const mObj = RAG_MODES[state.ragMode] || RAG_MODES.apex;
  const stp = state.ragStep;
  return `
    <div class="surface-card stagger" style="--i:1;margin-bottom:16px;">
      <div class="section-bar" style="margin-bottom:12px;">
        <div><span class="badge badge-blue mono">INTERACTIVE CRM RAG &amp; EVAL LAB</span><h2 style="margin:6px 0 4px;font-size:18px;">Permission-Aware Retrieval &amp; Cost/Quality Simulator</h2><div class="small muted">Compare baseline vector RAG vs Hybrid + Salesforce ACL Sharing Filter + Cross-Encoder Reranking.</div></div>
        <button class="btn btn-primary" onclick="runRagTrace()" ${state.ragRunning ? "disabled" : ""}>${state.ragRunning ? "⏳ Tracing Stages..." : "▶ Run Pipeline Trace"}</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">${RAG_QUERIES.map((rq, idx) => `<button class="btn btn-sm ${state.ragQueryIdx===idx?"btn-primary":"btn-outline"}" onclick="state.ragQueryIdx=${idx};runRagTrace()">Q${idx+1}: ${esc(rq.q.slice(0,38))}…</button>`).join("")}</div>
      <div class="seg-bar" style="margin-bottom:14px;">${["naive", "hybrid", "apex"].map((k) => `<button class="seg-btn ${state.ragMode===k?"active":""}" onclick="state.ragMode='${k}';runRagTrace()">${k==="naive"?"1. Naive Vector (Baseline)":k==="hybrid"?"2. Hybrid BM25 + RRF":"3. Hybrid + RBAC + Rerank (APEX)"}</button>`).join("")}</div>
      <div class="copy-box" style="margin-bottom:14px;"><div class="small"><strong>Incoming CRM Query:</strong> "${esc(qObj.q)}"</div><div class="small muted mono" style="margin-top:3px;"><strong>Caller Identity:</strong> ${esc(qObj.user)}</div></div>
      <div class="rag-sim-grid">
        ${mObj.stages.map((sg, i) => {
          const active = state.ragRunning && stp === i + 1, verified = stp > i + 1 || (!state.ragRunning && stp >= i + 1);
          return `<div class="rag-stage ${active?"is-active":verified?"is-verified":""}"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="mono" style="font-size:11px;font-weight:800;color:${verified?"var(--emerald)":"var(--primary)"};">${verified?"✓ VERIFIED":active?"⚡ ACTIVE":"PENDING"}</span><span class="mono small muted">0${i+1}</span></div><div style="font-size:13.5px;font-weight:700;margin-bottom:4px;">${esc(sg.title)}</div><div class="small muted" style="line-height:1.4;">${esc(sg.sub)}</div></div>`;
        }).join("")}
      </div>
      <div class="grid-4" style="margin-top:14px;margin-bottom:14px;">
        <div class="mini-stat"><div class="mini-label">Recall@5</div><div class="mini-val mono" style="color:${state.ragMode==='apex'?'var(--emerald)':state.ragMode==='hybrid'?'var(--amber)':'var(--red)'};">${mObj.recall}</div></div>
        <div class="mini-stat"><div class="mini-label">Hallucination Rate</div><div class="mini-val mono" style="color:${state.ragMode==='apex'?'var(--emerald)':state.ragMode==='hybrid'?'var(--amber)':'var(--red)'};">${mObj.halluc}</div></div>
        <div class="mini-stat"><div class="mini-label">P95 TTFT Latency</div><div class="mini-val mono">${mObj.latency}</div></div>
        <div class="mini-stat"><div class="mini-label">Sim. LLM Cost / 1k</div><div class="mini-val mono">${mObj.cost}</div></div>
      </div>
      <div class="rag-packet">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;"><strong style="color:#7dd3fc;">[TRACE PACKET · ${esc(mObj.name)}]</strong><span style="color:#34d399;">Top Match: ${esc(qObj.chunkHit)}</span></div>
        <div style="color:${state.ragMode==="apex"?"#a7f3d0":"#fca5a5"};margin-bottom:6px;">${state.ragMode==="apex" ? `✓ ${esc(qObj.apexTrace)}` : `⚠ Risk (${esc(mObj.badge)}): ${esc(qObj.naiveFail)}`}</div>
        <div style="color:#94a3b8;">Mandatory Qdrant/pgvector Pre-Filter: ${state.ragMode==="apex" ? esc(qObj.aclFilter) : '{ "warning": "ACL_FILTER_OMITTED — Cross-tenant leakage risk!" }'}</div>
      </div>
    </div>
    ${renderBpeRouterHTML()}
  `;
}

function tokenizeSubwords(txt) {
  const parts = String(txt || "").match(/\s+|[A-Z][a-z]{0,4}|[a-z]{1,5}|\d+|[^\s\w]/g) || [];
  return parts.filter((p) => !/^\s+$/.test(p)).slice(0, 44);
}

function onBpeInput(val) {
  state.ragBpeText = val;
  const palette = ["rgba(56,189,248,0.20)", "rgba(192,132,252,0.20)", "rgba(45,212,191,0.20)", "rgba(251,191,36,0.20)"];
  const toks = tokenizeSubwords(val);
  const out = document.getElementById("bpeTokensOut");
  if (out) out.innerHTML = toks.map((tk, i) => `<span class="token-chip" style="background:${palette[i % 4]};">${esc(tk)}</span>`).join("");
  const b1 = document.getElementById("bpeTokBadge"), b2 = document.getElementById("bpeTokHeadBadge");
  if (b1) b1.textContent = `${toks.length} tokens`;
  if (b2) b2.textContent = `${toks.length} subword tokens`;
}

function renderBpeRouterHTML() {
  const toks = tokenizeSubwords(state.ragBpeText);
  const qpsDay = state.ragQpsK * 1000;
  const tokPerReq = toks.length * 18 + 650;
  const monoMonthly = Math.round((qpsDay * 30 * (tokPerReq / 1000000)) * 4.2);
  const apexMonthly = Math.round(monoMonthly * 0.24);
  const palette = ["rgba(56,189,248,0.20)", "rgba(192,132,252,0.20)", "rgba(45,212,191,0.20)", "rgba(251,191,36,0.20)"];
  return `
    <div class="surface-card stagger" style="--i:2;">
      <div class="section-bar" style="margin-bottom:10px;">
        <div><span class="badge badge-green mono">PHASE 3–4 TOKEN ECONOMICS · FREE SIMULATION (₹0)</span><h3 style="margin:6px 0 2px;font-size:17px;">Live BPE Subword Tokenizer &amp; Inference Cost Cut</h3></div>
        <span class="badge badge-blue mono" id="bpeTokHeadBadge">${toks.length} subword tokens</span>
      </div>
      <div class="form-field" style="margin-bottom:10px;">
        <input type="text" id="bpeInput" value="${esc(state.ragBpeText)}" oninput="onBpeInput(this.value)" placeholder="Type any Salesforce / Apex prompt to inspect tokenization..." />
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px;" class="muted"><span>Subword Token Boundary Split (Apex/snake_case inflates token count):</span><strong class="mono" id="bpeTokBadge">${toks.length} tokens</strong></div>
      <div class="token-stream" id="bpeTokensOut" style="margin-bottom:12px;">
        ${toks.map((tk, i) => `<span class="token-chip" style="background:${palette[i % 4]};">${esc(tk)}</span>`).join("")}
      </div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap;">
        <span class="small muted">Scale Volume: <strong class="mono">${state.ragQpsK}k queries/day</strong></span>
        <input type="range" min="10" max="500" step="10" value="${state.ragQpsK}" oninput="state.ragQpsK=Number(this.value);renderProve()" style="flex:1;min-width:140px;" />
      </div>
      <div class="stat-strip" style="margin-bottom:0;">
        <div class="mini-stat"><div class="mini-label">Sim. Monolithic Bill</div><div class="mini-val mono" style="color:var(--red);">$${monoMonthly.toLocaleString()}/mo</div></div>
        <div class="mini-stat"><div class="mini-label">Sim. Cached + Routed</div><div class="mini-val mono" style="color:var(--emerald);">$${apexMonthly.toLocaleString()}/mo</div></div>
        <div class="mini-stat"><div class="mini-label">Cost Reduction</div><div class="mini-val mono">76% Saved ✓</div></div>
      </div>
    </div>
  `;
}

// Interactive Transformer Multi-Head Attention + QLoRA VRAM Lab
function softmaxRow(logits, temp, maskIdx = -1) {
  const valid = logits.map((v, j) => (maskIdx >= 0 && j > maskIdx) ? -1e9 : v / temp);
  const mx = Math.max(...valid);
  const exps = valid.map((v) => v < -1e6 ? 0 : Math.exp(v - mx));
  const sum = Math.max(1e-9, exps.reduce((a, b) => a + b, 0));
  return exps.map((e) => e / sum);
}

function renderTensorLabHTML() {
  const scen = ATTN_SCENARIOS[state.attnPromptIdx] || ATTN_SCENARIOS[0];
  const head = scen.heads[state.attnHeadIdx] || scen.heads[0];
  const toks = scen.tokens, n = toks.length;
  const probs = head.scores.map((row, i) => softmaxRow(row, state.attnTemp, head.causalMask ? i : -1));
  const hv = state.attnHover || { r: 2, c: 6 };
  const hvVal = probs[hv.r]?.[hv.c] ?? 0;

  // LoRA / QLoRA VRAM Calculator (in GB)
  const b = state.loraSizeB;
  const rankFrac = state.loraRank / 16;
  let wGb = b * 2, optGb = b * 12, actGb = b * 1.4;
  if (state.loraMode === "lora") { wGb = b * 2; optGb = +(0.35 * b * rankFrac).toFixed(2); actGb = +(0.45 * b).toFixed(2); }
  else if (state.loraMode === "qlora") { wGb = +(b * 0.55).toFixed(2); optGb = +(0.28 * b * rankFrac).toFixed(2); actGb = +(0.35 * b).toFixed(2); }
  const totalGb = +(wGb + optGb + actGb).toFixed(1);
  const gpuFit = totalGb <= 24 ? "Fits 1× RTX 3090 / A10G (24 GB) ✓" : totalGb <= 48 ? "Fits 1× L40S / A6000 (48 GB)" : totalGb <= 80 ? "Needs 1× A100 80GB" : "Needs 2–4× A100/H100 Cluster";

  return `
    <div class="grid-2" style="align-items:start;">
      <div class="surface-card stagger" style="--i:1;">
        <div class="section-bar" style="margin-bottom:10px;">
          <div><span class="badge badge-blue mono">SELF-ATTENTION MECHANICS · Softmax(Q·Kᵀ / √dₖ)</span><h3 style="margin:6px 0 2px;font-size:17px;">Interactive Attention Head Matrix</h3></div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          ${ATTN_SCENARIOS.map((s, idx) => `<button class="btn btn-sm ${state.attnPromptIdx===idx?"btn-primary":"btn-outline"}" onclick="state.attnPromptIdx=${idx};state.attnHeadIdx=0;state.attnHover=null;renderProve()">${esc(s.name)}</button>`).join("")}
        </div>
        <div class="seg-bar" style="margin-bottom:10px;">
          ${scen.heads.map((h, i) => `<button class="seg-btn ${state.attnHeadIdx===i?"active":""}" style="padding:5px 10px;font-size:12px;" onclick="state.attnHeadIdx=${i};renderProve()">${esc(h.name)}</button>`).join("")}
        </div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <span class="small muted">Temp τ:</span>
          <input type="range" min="0.4" max="1.6" step="0.1" value="${state.attnTemp}" oninput="state.attnTemp=Number(this.value);renderProve()" style="flex:1;" />
          <span class="badge badge-blue mono" style="min-width:52px;justify-content:center;">${state.attnTemp.toFixed(1)}</span>
        </div>
        <div class="attn-grid" style="grid-template-columns:64px repeat(${n}, minmax(0, 1fr));overflow-x:auto;">
          <div></div>
          ${toks.map((tk) => `<div class="mono small muted" style="text-align:center;font-weight:700;padding-bottom:4px;">${esc(tk)}</div>`).join("")}
          ${probs.map((row, r) => `
            <div class="mono small" style="font-weight:700;padding-right:6px;text-align:right;">${esc(toks[r])}</div>
            ${row.map((val, c) => {
              const masked = head.causalMask && c > r;
              const bg = masked ? "rgba(148,163,184,0.12)" : `rgba(56, 189, 248, ${(0.12 + val * 0.86).toFixed(2)})`;
              const fg = val > 0.36 ? "#030610" : "var(--text)";
              return `<div class="attn-cell" style="background:${bg};color:${fg};" onmouseenter="state.attnHover={r:${r},c:${c}};document.getElementById('attnReadout').textContent='Attention(${esc(toks[r])} → ${esc(toks[c])}) = ${val.toFixed(2)}'" onclick="state.attnHover={r:${r},c:${c}};renderProve()">${masked ? "·" : val.toFixed(2)}</div>`;
            }).join("")}
          `).join("")}
        </div>
        <div class="copy-box" style="margin-top:12px;margin-bottom:0;padding:9px 12px;">
          <strong class="mono small" id="attnReadout">Attention(${esc(toks[hv.r] || toks[0])} → ${esc(toks[hv.c] || toks[0])}) = ${hvVal.toFixed(2)}</strong>
          <div class="small muted" style="margin-top:2px;">${head.causalMask ? "Causal Decoder Mask active: upper triangle masked (-∞ -> 0.00) so future tokens cannot leak." : "Lower temp τ sharpens peak focus; higher τ smooths context diffusion."}</div>
        </div>
      </div>

      <div class="surface-card stagger" style="--i:2;">
        <div class="section-bar" style="margin-bottom:10px;">
          <div><span class="badge badge-green mono">PHASE 3 FINE-TUNING · ΔW = B · A</span><h3 style="margin:6px 0 2px;font-size:17px;">LoRA / QLoRA VRAM &amp; Cost Simulator</h3></div>
          <span class="badge badge-blue mono">${b}B Model</span>
        </div>
        <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
          ${[8, 14, 32, 70].map((sz) => `<button class="btn btn-sm ${state.loraSizeB===sz?"btn-primary":"btn-outline"}" onclick="state.loraSizeB=${sz};renderProve()">Llama ${sz}B</button>`).join("")}
        </div>
        <div class="seg-bar" style="margin-bottom:12px;">
          <button class="seg-btn ${state.loraMode==="full"?"active":""}" onclick="state.loraMode='full';renderProve()">Full FP16</button>
          <button class="seg-btn ${state.loraMode==="lora"?"active":""}" onclick="state.loraMode='lora';renderProve()">LoRA (BF16)</button>
          <button class="seg-btn ${state.loraMode==="qlora"?"active":""}" onclick="state.loraMode='qlora';renderProve()">QLoRA (4-bit NF4)</button>
        </div>
        ${state.loraMode !== "full" ? `
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            <span class="small muted">LoRA Rank r:</span>
            <input type="range" min="4" max="64" step="4" value="${state.loraRank}" oninput="state.loraRank=Number(this.value);renderProve()" style="flex:1;" />
            <span class="badge badge-blue mono">r = ${state.loraRank}</span>
          </div>
        ` : ""}
        <div class="stat-strip">
          <div class="mini-stat"><div class="mini-label">Weights</div><div class="mini-val mono">${wGb} GB</div></div>
          <div class="mini-stat"><div class="mini-label">Optim/Grads</div><div class="mini-val mono">${optGb} GB</div></div>
          <div class="mini-stat"><div class="mini-label">Total VRAM</div><div class="mini-val mono" style="color:${totalGb<=24?"var(--emerald)":totalGb<=80?"var(--amber)":"var(--red)"};">${totalGb} GB</div></div>
        </div>
        <div class="ctc-bar" style="height:18px;margin-top:8px;">
          <div class="ctc-seg-base" style="width:${(wGb/totalGb)*100}%;" title="Weights ${wGb} GB"></div>
          <div class="ctc-seg-bonus" style="width:${(optGb/totalGb)*100}%;" title="Optimizer+Gradients ${optGb} GB"></div>
          <div class="ctc-seg-eq" style="width:${(actGb/totalGb)*100}%;" title="Activations+KV ${actGb} GB"></div>
        </div>
        <div class="small muted mono" style="margin-bottom:12px;">Blue: Weights · Emerald: Optimizer/Grads · Amber: Activations (${actGb} GB)</div>
        <div class="copy-box" style="margin-bottom:0;border-left:4px solid ${totalGb<=24?"var(--emerald)":"var(--amber)"};">
          <strong style="font-size:13px;">${gpuFit}</strong>
          <p class="small muted" style="margin:4px 0 0;">Training only low-rank adapters cuts optimizer states by ~${Math.round((1 - (totalGb / Math.max(1, b * 15.4))) * 100)}%, keeping loss within ~1% of full fine-tuning.</p>
        </div>
      </div>
    </div>
    ${renderGdLabHTML()}
  `;
}

// Live Polynomial Gradient Descent & Bias-Variance Overfitting Lab
const GD_TRAIN = [[-0.92,-0.52],[-0.72,-0.25],[-0.55,-0.55],[-0.34,-0.08],[-0.15,-0.28],[0.08,0.06],[0.28,-0.08],[0.48,0.52],[0.70,0.42],[0.90,0.92]];
const GD_VAL = [[-0.82,-0.45],[-0.45,-0.24],[0.02,-0.05],[0.38,0.22],[0.80,0.68]];

function polyEval(w, x, deg) {
  let y = 0, xp = 1;
  for (let k = 0; k <= deg; k++) { y += (w[k] || 0) * xp; xp *= x; }
  return y;
}

function ensureGdWeights() {
  if (!Array.isArray(state.gdWeights) || state.gdWeights.length !== 7) {
    state.gdWeights = [0, 0.2, 0, 0, 0, 0, 0];
    stepGdEpochs(120, false);
  }
}

function stepGdEpochs(steps = 40, redraw = true) {
  if (!Array.isArray(state.gdWeights)) state.gdWeights = [0, 0.2, 0, 0, 0, 0, 0];
  const d = state.gdDeg, lam = state.gdLambda, lr = state.gdLr, n = GD_TRAIN.length;
  for (let s = 0; s < steps; s++) {
    const grad = new Array(7).fill(0);
    for (const [x, y] of GD_TRAIN) {
      const err = polyEval(state.gdWeights, x, d) - y;
      let xp = 1;
      for (let k = 0; k <= d; k++) { grad[k] += (2 / n) * err * xp; xp *= x; }
    }
    for (let k = 0; k <= d; k++) {
      const reg = k > 0 ? 2 * lam * state.gdWeights[k] : 0;
      state.gdWeights[k] -= lr * (grad[k] + reg);
    }
    state.gdEpochs += 1;
  }
  if (redraw && state.activeView === "prove" && state.proveTab === "tensor") renderProve();
}

function presetGd(kind) {
  state.gdWeights = [0, 0.1, 0, 0, 0, 0, 0]; state.gdEpochs = 0;
  if (kind === "underfit") { state.gdDeg = 1; state.gdLambda = 0; stepGdEpochs(140, false); }
  else if (kind === "overfit") { state.gdDeg = 6; state.gdLambda = 0; stepGdEpochs(900, false); }
  else { state.gdDeg = 6; state.gdLambda = 0.22; stepGdEpochs(260, false); }
  renderProve();
}

function calcMse(pts, w, deg) {
  return pts.reduce((a, [x, y]) => { const e = polyEval(w, x, deg) - y; return a + e * e; }, 0) / pts.length;
}

function drawGdCanvas() {
  const cvs = document.getElementById("gdCanvas");
  if (!cvs) return;
  ensureGdWeights();
  const ctx = cvs.getContext("2d"), W = cvs.width, H = cvs.height;
  ctx.clearRect(0, 0, W, H);
  const toX = (x) => ((x + 1.08) / 2.16) * W;
  const toY = (y) => H - ((y + 0.9) / 2.05) * H;

  // Grid axes
  ctx.strokeStyle = "rgba(148,163,184,0.16)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, toY(0)); ctx.lineTo(W, toY(0)); ctx.moveTo(toX(0), 0); ctx.lineTo(toX(0), H); ctx.stroke();

  // Fitted Curve
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const x = -1.04 + (i / 120) * 2.08, py = toY(polyEval(state.gdWeights, x, state.gdDeg));
    if (i === 0) ctx.moveTo(toX(x), py); else ctx.lineTo(toX(x), py);
  }
  ctx.stroke();

  // Train points (Emerald/Cyan) & Held-out Val points (Amber)
  GD_TRAIN.forEach(([x, y]) => { ctx.fillStyle = "#2dd4bf"; ctx.beginPath(); ctx.arc(toX(x), toY(y), 5.5, 0, Math.PI * 2); ctx.fill(); });
  GD_VAL.forEach(([x, y]) => { ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(toX(x), toY(y), 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
}

function renderGdLabHTML() {
  ensureGdWeights();
  const trMse = calcMse(GD_TRAIN, state.gdWeights, state.gdDeg);
  const vaMse = calcMse(GD_VAL, state.gdWeights, state.gdDeg);
  const status = state.gdDeg === 1 && trMse > 0.04 ? ["HIGH BIAS (UNDERFITTING)", "badge-amber"] : vaMse > trMse * 1.9 ? ["HIGH VARIANCE (OVERFITTING)", "badge-red"] : ["BALANCED GENERALIZATION ✓", "badge-green"];
  return `
    <div class="surface-card stagger" style="--i:3;margin-top:16px;">
      <div class="section-bar" style="margin-bottom:10px;">
        <div><span class="badge badge-blue mono">PHASE 2 PROOF SIMULATOR · LIVE GRADIENT DESCENT &amp; REGULARIZATION</span><h3 style="margin:6px 0 2px;font-size:17px;">Interactive Bias–Variance &amp; L2 Overfit Lab</h3><div class="small muted">Teal = Train Points · Amber = Held-Out Val · Fit MSE = L + λ∑w² via NumPy-style SGD steps</div></div>
        <span class="badge ${status[1]}">${status[0]}</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <button class="btn btn-primary btn-sm" onclick="stepGdEpochs(80, true)">▶ Train +80 Epochs</button>
        <button class="btn btn-outline btn-sm" onclick="presetGd('underfit')">1. Demo Underfit (d=1)</button>
        <button class="btn btn-amber btn-sm" onclick="presetGd('overfit')">2. Demo Overfit (d=6, λ=0)</button>
        <button class="btn btn-emerald btn-sm" onclick="presetGd('ridge')">3. Apply L2 Ridge Fix</button>
      </div>
      <div class="grid-2" style="align-items:center;">
        <canvas id="gdCanvas" class="gd-canvas" width="520" height="220"></canvas>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div class="stat-strip" style="margin-bottom:0;">
            <div class="mini-stat"><div class="mini-label">Epochs</div><div class="mini-val mono">${state.gdEpochs}</div></div>
            <div class="mini-stat"><div class="mini-label">Train MSE</div><div class="mini-val mono" style="color:var(--emerald);">${trMse.toFixed(4)}</div></div>
            <div class="mini-stat"><div class="mini-label">Val MSE</div><div class="mini-val mono" style="color:${vaMse>trMse*1.9?"var(--red)":"var(--amber)"};">${vaMse.toFixed(4)}</div></div>
          </div>
          <div class="copy-box" style="margin-bottom:0;">
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span>Polynomial Capacity Degree</span><strong class="mono">d = ${state.gdDeg}</strong></div>
            <input type="range" min="1" max="6" step="1" value="${state.gdDeg}" oninput="state.gdDeg=Number(this.value);renderProve()" />
            <div style="display:flex;justify-content:space-between;font-size:12px;margin:8px 0 4px;"><span>L2 Regularization (Weight Decay λ)</span><strong class="mono">λ = ${state.gdLambda.toFixed(2)}</strong></div>
            <input type="range" min="0" max="0.4" step="0.02" value="${state.gdLambda}" oninput="state.gdLambda=Number(this.value);stepGdEpochs(60, true)" />
          </div>
        </div>
      </div>
    </div>
  `;
}

const CRM_LEADS_SAMPLE = [
  { id: "L-101", account: "VertexCloud", source: "Partner", status: "Won", amount: 88000, region: "APAC" },
  { id: "L-102", account: "NexaFin", source: "Inbound", status: "Won", amount: 64000, region: "EMEA" },
  { id: "L-103", account: "OrbitalAI", source: "Outbound", status: "Open", amount: 112000, region: "US" },
  { id: "L-104", account: "Kinetix", source: "Partner", status: "Open", amount: 75000, region: "APAC" },
  { id: "L-105", account: "PulseHealth", source: "Inbound", status: "Lost", amount: 41000, region: "US" },
  { id: "L-106", account: "StratosOps", source: "Referral", status: "Won", amount: 135000, region: "APAC" },
  { id: "L-107", account: "DataMesh", source: "Referral", status: "Won", amount: 96000, region: "EMEA" },
  { id: "L-108", account: "VeloceCRM", source: "Outbound", status: "Lost", amount: 29000, region: "US" },
  { id: "L-109", account: "CortexGrid", source: "Partner", status: "Won", amount: 118000, region: "US" },
  { id: "L-110", account: "AetherPay", source: "Inbound", status: "Open", amount: 52000, region: "APAC" },
  { id: "L-111", account: "HeliosLabs", source: "Referral", status: "Open", amount: 148000, region: "US" },
  { id: "L-112", account: "LumenSoft", source: "Outbound", status: "Won", amount: 58000, region: "EMEA" },
];

const SQL_PRESETS = [
  {
    name: "Pipeline by Lead Source",
    sql: "SELECT source, COUNT(*) AS leads, SUM(amount) AS pipeline, AVG(amount) AS avg_deal FROM crm_leads GROUP BY source ORDER BY pipeline DESC",
    pandas: `df.groupby("source", as_index=False).agg(leads=("id","count"), pipeline=("amount","sum"), avg_deal=("amount","mean")).sort_values("pipeline", ascending=False)`,
  },
  {
    name: "Won Deals >= ₹50k",
    sql: "SELECT id, account, source, status, amount, region FROM crm_leads WHERE status = 'Won' AND amount >= 50000 ORDER BY amount DESC LIMIT 6",
    pandas: `df.query("status == 'Won' and amount >= 50000").sort_values("amount", ascending=False).head(6)`,
  },
  {
    name: "Status Conversion Summary",
    sql: "SELECT status, COUNT(*) AS deals, SUM(amount) AS total_val, MAX(amount) AS top_deal FROM crm_leads GROUP BY status ORDER BY total_val DESC",
    pandas: `df.groupby("status", as_index=False).agg(deals=("id","count"), total_val=("amount","sum"), top_deal=("amount","max"))`,
  },
  {
    name: "Regional Open Pipeline",
    sql: "SELECT region, COUNT(*) AS open_deals, SUM(amount) AS pipeline FROM crm_leads WHERE status = 'Open' GROUP BY region ORDER BY pipeline DESC",
    pandas: `df[df["status"] == "Open"].groupby("region", as_index=False).agg(open_deals=("id","count"), pipeline=("amount","sum"))`,
  },
];

function execCrmSql(rawSql) {
  try {
    const clean = String(rawSql || "").trim().replace(/;+$/, "");
    const m = clean.match(/^SELECT\s+(.+?)\s+FROM\s+crm_leads(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(\w+))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i);
    if (!m) return { err: "Syntax hint: SELECT cols FROM crm_leads [WHERE ...] [GROUP BY col] [ORDER BY col DESC] [LIMIT N]" };
    let rows = CRM_LEADS_SAMPLE.slice();
    if (m[2]) {
      const conds = m[2].split(/\s+AND\s+/i);
      for (const c of conds) {
        const cm = c.trim().match(/^(\w+)\s*(=|>=|<=|>|<|!=)\s*'?([^']+)'?$/);
        if (!cm) return { err: `Unsupported WHERE clause: ${c}` };
        const [, col, op, rawVal] = cm;
        const num = Number(rawVal), isNum = !Number.isNaN(num) && /^\d+(\.\d+)?$/.test(rawVal.trim());
        rows = rows.filter((r) => {
          const v = r[col]; if (v === undefined) return false;
          if (op === "=") return String(v).toLowerCase() === rawVal.trim().toLowerCase();
          if (op === "!=") return String(v).toLowerCase() !== rawVal.trim().toLowerCase();
          if (!isNum) return false;
          return op === ">" ? v > num : op === ">=" ? v >= num : op === "<" ? v < num : v <= num;
        });
      }
    }
    const selList = m[1].split(",").map((s) => s.trim());
    let out = [];
    if (m[3]) {
      const gCol = m[3].trim();
      const map = new Map();
      rows.forEach((r) => { const k = r[gCol] ?? "NULL"; if (!map.has(k)) map.set(k, []); map.get(k).push(r); });
      for (const [k, grp] of map.entries()) {
        const obj = {};
        selList.forEach((expr) => {
          const am = expr.match(/^(\w+)\(([^)]+)\)(?:\s+AS\s+(\w+))?$/i);
          if (am) {
            const fn = am[1].toUpperCase(), col = am[2].trim(), alias = am[3] || `${fn.toLowerCase()}_${col === "*" ? "all" : col}`;
            if (fn === "COUNT") obj[alias] = grp.length;
            else if (fn === "SUM") obj[alias] = grp.reduce((s, r) => s + Number(r[col] || 0), 0);
            else if (fn === "AVG") obj[alias] = Math.round(grp.reduce((s, r) => s + Number(r[col] || 0), 0) / grp.length);
            else if (fn === "MAX") obj[alias] = Math.max(...grp.map((r) => Number(r[col] || 0)));
          } else {
            const pm = expr.match(/^(\w+)(?:\s+AS\s+(\w+))?$/i);
            const alias = pm?.[2] || expr;
            obj[alias] = k;
          }
        });
        out.push(obj);
      }
    } else {
      const cols = selList[0] === "*" ? Object.keys(CRM_LEADS_SAMPLE[0]) : selList;
      out = rows.map((r) => { const o = {}; cols.forEach((c) => { const pm = c.match(/^(\w+)(?:\s+AS\s+(\w+))?$/i); const k = pm?.[1] || c, a = pm?.[2] || k; o[a] = r[k]; }); return o; });
    }
    if (m[4]) {
      const oCol = m[4], desc = (m[5] || "ASC").toUpperCase() === "DESC";
      out.sort((a, b) => (a[oCol] > b[oCol] ? (desc ? -1 : 1) : a[oCol] < b[oCol] ? (desc ? 1 : -1) : 0));
    }
    if (m[6]) out = out.slice(0, Number(m[6]));
    const cols = out.length > 0 ? Object.keys(out[0]) : [];
    return { rows: out, cols, err: null };
  } catch (e) {
    return { err: e.message };
  }
}

function renderSqlLabHTML() {
  const res = execCrmSql(state.sqlQuery);
  const preset = SQL_PRESETS[state.sqlPresetIdx] || SQL_PRESETS[0];
  return `
    <div class="surface-card stagger" style="--i:1;">
      <div class="section-bar" style="margin-bottom:10px;">
        <div><span class="badge badge-blue mono">IN-BROWSER CLIENT ENGINE · PHASE 1 WEEK 4 LAB</span><h2 style="margin:6px 0 2px;font-size:18px;">Live Salesforce CRM SQL &amp; Pandas Sandbox</h2><div class="small muted">Execute real SELECT / WHERE / GROUP BY / ORDER BY queries over 12 CRM leads in 0.2ms.</div></div>
        <button class="btn btn-primary btn-sm" onclick="state.sqlQuery=document.getElementById('sqlBox').value;renderProve()">▶ Run Query</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        ${SQL_PRESETS.map((p, idx) => `<button class="btn btn-sm ${state.sqlPresetIdx===idx?"btn-primary":"btn-outline"}" onclick="state.sqlPresetIdx=${idx};state.sqlQuery=SQL_PRESETS[${idx}].sql;renderProve()">${esc(p.name)}</button>`).join("")}
      </div>
      <div class="form-field" style="margin-bottom:10px;">
        <textarea id="sqlBox" class="sql-editor" rows="2">${esc(state.sqlQuery)}</textarea>
      </div>
      <div class="copy-box" style="margin-bottom:12px;">
        <div class="small muted" style="margin-bottom:3px;"><strong>Equivalent Python / Pandas Idiom:</strong></div>
        <code class="mono small" style="color:var(--primary-text);word-break:break-word;">${esc(preset.pandas)}</code>
      </div>
      ${res.err ? `<div class="alert-pill alert-red">${esc(res.err)}</div>` : res.rows.length === 0 ? `<div class="small muted">0 rows matched query.</div>` : `
        <div class="sql-table-wrap">
          <table class="sql-table">
            <thead><tr>${res.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
            <tbody>${res.rows.map((r) => `<tr>${res.cols.map((c) => `<td class="mono">${typeof r[c]==="number"?r[c].toLocaleString():esc(r[c])}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
        <div class="small muted mono" style="margin-top:8px;">Returned ${res.rows.length} rows in 0.2 ms · Dataset: crm_leads(12)</div>
      `}
    </div>
  `;
}

function renderProve() {
  const { projects, certifications, phases, proof_passed } = state.db;
  const st = computeStats(), gatesPassed = [1,2,3,4,5,6].filter((p) => phases[String(p)].proof_test.every((_, idx) => proof_passed[`p${p}_${idx}`])).length;

  document.getElementById("view-prove").innerHTML = `
    <div class="cockpit-banner stagger" style="--i:0;">
      <div class="hud-scanline" aria-hidden="true"></div>
      <div><span class="spot-eyebrow">AI WORKBENCH &amp; PORTFOLIO LAB</span><h1 style="margin:4px 0;font-size:22px;color:#fff;">AI Labs, RAG Simulator &amp; Proof Vault</h1><p style="margin:0;font-size:13px;color:#e2e8f0;">Interactive attention/QLoRA simulators + measured eval systems.</p></div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;">
        <div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">Projects</div><div class="mini-val mono" style="color:#fff;">${st.prjDone}/4</div></div>
        <div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">Certs</div><div class="mini-val mono" style="color:#fff;">${st.certsDone}/4</div></div>
        <div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">Gates</div><div class="mini-val mono" style="color:#fff;">${gatesPassed}/6</div></div>
      </div>
    </div>

    <div class="seg-bar">
      <button class="seg-btn ${state.proveTab==="projects"?"active":""}" onclick="state.proveTab='projects';renderProve()">🚀 4 Hybrid Builds</button>
      <button class="seg-btn ${state.proveTab==="rag"?"active":""}" onclick="state.proveTab='rag';renderProve()">🔬 Live RAG Lab</button>
      <button class="seg-btn ${state.proveTab==="tensor"?"active":""}" onclick="state.proveTab='tensor';renderProve()">🧠 DL, Grad &amp; QLoRA Lab</button>
      <button class="seg-btn ${state.proveTab==="sql"?"active":""}" onclick="state.proveTab='sql';renderProve()">💻 CRM SQL Lab</button>
      <button class="seg-btn ${state.proveTab==="certs"?"active":""}" onclick="state.proveTab='certs';renderProve()">🎓 Certs (${st.certsDone}/4)</button>
      <button class="seg-btn ${state.proveTab==="gates"?"active":""}" onclick="state.proveTab='gates';renderProve()">🔐 Gates (${gatesPassed}/6)</button>
    </div>

    ${state.proveTab === "rag" ? renderRagSimulatorHTML() : state.proveTab === "tensor" ? renderTensorLabHTML() : state.proveTab === "sql" ? renderSqlLabHTML() : state.proveTab === "projects" ? `
      <div class="grid-2">
        ${projects.map((p, idx) => {
          const bCls = (p.status === "Shipped" || p.status === "Deployed") ? "badge-green" : p.status === "In progress" ? "badge-amber" : "badge-blue";
          const checks = [["Repo", !!p.repo_url], ["Demo", !!p.demo_url], ["Benchmark", !!p.actual_metric], ["Article", !!p.article_url]];
          const flow = PROJECT_FLOWS[p.id] || ["Input", "Pipeline", "Output"];
          return `
            <div class="surface-card stagger" style="--i:${idx+1};display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;"><span class="badge badge-blue mono">ARCHITECTURE 0${idx+1} · ${esc(p.phase)}</span><span class="badge ${bCls}">${esc(p.status)}</span></div>
                <h3 style="margin:0 0 8px;font-size:17px;">${esc(p.name)}</h3>
                ${renderArchFlowSVG(flow)}
                <div class="small muted" style="margin-bottom:8px;"><strong>Stack:</strong> ${esc(p.stack)}</div>
                <div class="small" style="margin-bottom:10px;">${esc(p.proof_focus)}</div>
                <div class="copy-box" style="margin-bottom:10px;"><div class="small"><strong>🎯 Target Eval:</strong> ${esc(p.target_metric)}</div>${p.actual_metric ? `<div class="small" style="margin-top:4px;color:var(--emerald-text);"><strong>📈 Measured Actual:</strong> ${esc(p.actual_metric)}</div>` : ""}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">${checks.map(([lbl, ok]) => `<span class="badge ${ok?"badge-green":""}">${ok?"●":"○"} ${lbl}</span>`).join("")}</div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);"><div class="small">${p.repo_url ? `<a href="${esc(p.repo_url)}" target="_blank">GitHub ↗</a>` : '<span class="muted">Repo pending</span>'}${p.demo_url ? ` · <a href="${esc(p.demo_url)}" target="_blank">Demo ↗</a>` : ""}${p.article_url ? ` · <a href="${esc(p.article_url)}" target="_blank">Article ↗</a>` : ""}</div><button class="btn btn-primary btn-sm" onclick="openProjectModal('${esc(p.id)}')">Update Metrics</button></div>
            </div>
          `;
        }).join("")}
      </div>
    ` : state.proveTab === "certs" ? `
      <div class="grid-2">
        ${certifications.map((c, idx) => {
          const b = c.status === "Certified" ? "badge-green" : c.status === "Studying" || c.status === "Booked" ? "badge-amber" : "badge-blue";
          const pct = c.status === "Certified" ? 100 : c.status === "Booked" ? 75 : c.status === "Studying" ? 40 : 0;
          return `
            <div class="surface-card stagger" style="--i:${idx+1};display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
              <div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;"><span class="badge ${b}">${esc(c.priority)}</span><div style="display:flex;align-items:center;gap:8px;"><span class="small muted mono">${esc(c.target_phase)}</span>${renderMiniRingSVG(pct, 36, pct===100?"var(--emerald)":"var(--primary)")}</div></div><h3 style="margin:0 0 6px;font-size:16px;">${esc(c.name)}</h3><p class="small muted" style="margin:0;">${esc(c.why)}</p></div>
              <select onchange="updateCertStatus('${esc(c.id)}', this.value)">${["Not started","Studying","Booked","Certified","Skipped"].map((s)=>`<option value="${s}" ${c.status===s?"selected":""}>${s}</option>`).join("")}</select>
            </div>
          `;
        }).join("")}
      </div>
    ` : `
      <div class="grid-2">
        ${[1,2,3,4,5,6].map((p) => {
          const ph = phases[String(p)], checkedCount = ph.proof_test.filter((_, idx) => proof_passed[`p${p}_${idx}`]).length, pct = Math.round((checkedCount / ph.proof_test.length) * 100), allPass = checkedCount === ph.proof_test.length;
          return `
            <div class="surface-card stagger" style="--i:${p};">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;"><div><h3 style="margin:0;font-size:15.5px;">${allPass ? "🔓" : "🔒"} ${esc(ph.name)}</h3><div class="small muted">${esc(ph.weeks)} · ${esc(ph.goal)}</div></div>${renderMiniRingSVG(pct, 44, allPass ? "var(--emerald)" : "var(--primary)")}</div>
              <div style="display:flex;flex-direction:column;gap:8px;">${ph.proof_test.map((pt, idx) => { const key = `p${p}_${idx}`, ok = !!proof_passed[key]; return `<label style="display:flex;align-items:flex-start;gap:9px;cursor:pointer;font-size:13px;padding:7px 9px;border-radius:9px;background:var(--surface-2);border:1px solid var(--border);"><input type="checkbox" style="width:auto;margin-top:3px;" ${ok?"checked":""} onchange="toggleProof('${key}', event)" /><span style="${ok?"text-decoration:line-through;color:var(--muted);":""}">${esc(pt)}</span></label>`; }).join("")}</div>
            </div>
          `;
        }).join("")}
      </div>
    `}
  `;
  if (state.proveTab === "tensor") drawGdCanvas();
}

function updateCertStatus(id, val) { const c = state.db.certifications.find((x) => x.id === id); if (c) { c.status = val; if (val === "Certified") burstConfetti(); persist(); toast("🎓 Certification updated!"); refreshAll(); } }
function toggleProof(key, ev) { state.db.proof_passed[key] = !state.db.proof_passed[key]; if (state.db.proof_passed[key] && ev) burstConfetti(ev.clientX, ev.clientY); persist(); renderProve(); }

// =========================================================================
// VIEW 4: PRACTICE & AUTO-GRADED AI MOCK ARENA (+ HARMONIC WAVEFORM)
// =========================================================================
function renderDifficultyDonutSVG(leetcode) {
  const isSol = (r) => r.solved_alone === "Yes" || r.solved_alone === "No (used hint)";
  const e = leetcode.filter((r) => isSol(r) && r.difficulty === "Easy").length, m = leetcode.filter((r) => isSol(r) && r.difficulty === "Medium").length, h = leetcode.filter((r) => isSol(r) && r.difficulty === "Hard").length;
  const tot = Math.max(1, e + m + h), r = 34, c = 2 * Math.PI * r, eLen = (e / tot) * c, mLen = (m / tot) * c, hLen = (h / tot) * c;
  return `<div style="display:flex;align-items:center;gap:14px;"><svg width="86" height="86" viewBox="0 0 86 86" style="flex-shrink:0;"><circle cx="43" cy="43" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="9"/>${e>0?`<circle cx="43" cy="43" r="${r}" fill="none" stroke="var(--emerald)" stroke-width="9" stroke-dasharray="${eLen.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 43 43)"/>`:""}${m>0?`<circle cx="43" cy="43" r="${r}" fill="none" stroke="var(--amber)" stroke-width="9" stroke-dasharray="${mLen.toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-eLen).toFixed(1)}" transform="rotate(-90 43 43)"/>`:""}${h>0?`<circle cx="43" cy="43" r="${r}" fill="none" stroke="var(--red)" stroke-width="9" stroke-dasharray="${hLen.toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-(eLen+mLen)).toFixed(1)}" transform="rotate(-90 43 43)"/>`:""}<text x="43" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800" fill="var(--text)">${e+m+h}</text></svg><div style="display:flex;flex-direction:column;gap:4px;font-size:12px;"><span>🟢 Easy: <strong class="mono">${e}</strong></span><span>🟠 Medium: <strong class="mono">${m}</strong></span><span>🔴 Hard: <strong class="mono">${h}</strong></span></div></div>`;
}

function toggleFlashcardMastered(id, ev) {
  const m = state.db.flashcards_mastered || {}; m[id] = !m[id]; state.db.flashcards_mastered = m;
  if (m[id]) { if (ev && ev.clientX) burstConfetti(ev.clientX, ev.clientY); toast("✓ Card mastered! +10 XP"); }
  persist(); refreshAll();
}

function startMockWave() {
  if (state.waveRaf) { cancelAnimationFrame(state.waveRaf); state.waveRaf = null; }
  const cvs = document.getElementById("mockWave");
  if (!cvs) return;
  const ctx = cvs.getContext("2d"), W = cvs.width, H = cvs.height;
  let phase = 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function frame() {
    if (!document.getElementById("mockWave")) { state.waveRaf = null; return; }
    ctx.clearRect(0, 0, W, H);
    const active = state.mockRunning || state.micActive;
    const amp = state.micActive ? 18 : state.mockRunning ? 10 : 4;
    phase += active ? 0.14 : 0.04;
    [ ["#38bdf8", 1.0, 0], ["#c084fc", 0.65, 1.3], ["#2dd4bf", 0.45, 2.4] ].forEach(([col, scale, off]) => {
      ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const env = Math.sin((x / W) * Math.PI);
        const y = H / 2 + Math.sin(x * 0.025 + phase + off) * amp * scale * env;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    if (!reduce) state.waveRaf = requestAnimationFrame(frame);
  }
  frame();
}

function toggleMockMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast("Voice dictation unsupported in this browser — type answer below!"); return; }
  if (state.micActive && state.recognition) { state.recognition.stop(); state.micActive = false; renderPractice(); return; }
  try {
    const rec = new SR(); rec.continuous = true; rec.interimResults = false; rec.lang = "en-US";
    rec.onresult = (ev) => {
      const txt = Array.from(ev.results).map((r) => r[0].transcript).join(" ");
      state.mockDraft = (state.mockDraft + " " + txt).trim();
      const ta = document.getElementById("mockDraft"); if (ta) ta.value = state.mockDraft;
    };
    rec.onerror = () => { state.micActive = false; toast("Mic unavailable — type or dictate locally."); renderPractice(); };
    rec.onend = () => { state.micActive = false; };
    state.recognition = rec; state.micActive = true; rec.start(); toast("🎙 Listening..."); renderPractice();
  } catch (_) { state.micActive = false; toast("Type answer in box & click AI Grader!"); }
}

function gradeMockAnswer(qId) {
  const q = MOCK_QUESTIONS.find((x) => x.id === qId);
  if (!q) return;
  const txt = (state.mockDraft || "").trim().toLowerCase();
  if (txt.length < 12) { toast("Type at least a short architectural summary first!"); return; }
  const hit = [], miss = [];
  q.signals.forEach((sig) => {
    if (sig.keys.some((k) => txt.includes(k))) hit.push(sig.label);
    else miss.push(sig.label);
  });
  const pct = Math.round((hit.length / Math.max(1, q.signals.length)) * 100);
  const verdict = pct >= 75 ? "Strong Hire" : pct >= 45 ? "Good" : "Needs Depth";
  const xp = pct >= 75 ? 40 : pct >= 45 ? 20 : 5;
  state.mockGrade = { pct, hit, miss, verdict, xp };
  if (pct >= 75) burstConfetti();
  renderPractice();
}

function formatMockSec(sec) { return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`; }

function toggleMockTimer() {
  if (state.mockRunning) { clearInterval(state.mockInterval); state.mockInterval = null; state.mockRunning = false; renderPractice(); return; }
  if (state.mockSecLeft <= 0) state.mockSecLeft = 900;
  state.mockRunning = true; renderPractice();
  state.mockInterval = setInterval(() => {
    state.mockSecLeft = Math.max(0, state.mockSecLeft - 1);
    const el = document.getElementById("mockClock"); if (el) el.textContent = formatMockSec(state.mockSecLeft);
    if (state.mockSecLeft <= 0) { clearInterval(state.mockInterval); state.mockInterval = null; state.mockRunning = false; toast("⏰ 15-Min Window Complete!"); if (state.activeView === "practice" && state.practiceTab === "mock") renderPractice(); }
  }, 1000);
}

function resetMockTimer() {
  if (state.mockInterval) { clearInterval(state.mockInterval); state.mockInterval = null; }
  state.mockRunning = false; state.mockSecLeft = 900; state.mockGrade = null; renderPractice();
}

function scoreMockAttempt(qId, qLabel, tier, xpGain, ev) {
  if (!Array.isArray(state.db.mock_history)) state.db.mock_history = [];
  state.db.mock_history.unshift({ id: Date.now(), qid: qId, label: qLabel, tier, xp: xpGain, date: isoToday() });
  if (state.mockInterval) { clearInterval(state.mockInterval); state.mockInterval = null; }
  state.mockRunning = false; state.mockSecLeft = 900; state.mockShowRubric = false; state.mockDraft = ""; state.mockGrade = null;
  state.mockIdx = (state.mockIdx + 1) % MOCK_QUESTIONS.filter((q) => state.mockCat === "ALL" || q.cat === state.mockCat).length;
  if (xpGain >= 20 && ev && ev.clientX) burstConfetti(ev.clientX, ev.clientY);
  persist(); toast(`🎙 Logged "${tier}" (+${xpGain} XP)`); refreshAll();
}

function renderMockSimulatorHTML() {
  const pool = MOCK_QUESTIONS.filter((q) => state.mockCat === "ALL" || q.cat === state.mockCat);
  const safeIdx = ((state.mockIdx % pool.length) + pool.length) % pool.length;
  const cur = pool[safeIdx];
  const hist = state.db.mock_history || [];
  return `
    <div class="mock-arena stagger" style="--i:1;margin-bottom:16px;">
      <div class="section-bar" style="margin-bottom:10px;">
        <div><span class="badge badge-blue mono">${esc(cur.level)} · Q${safeIdx+1}/${pool.length}</span><h3 style="margin:6px 0 0;font-size:17px;">Auto-Graded AI Mock Interview Arena</h3></div>
        <div class="mock-clock-pill" id="mockClock">${formatMockSec(state.mockSecLeft)}</div>
      </div>

      <canvas id="mockWave" class="wave-canvas" width="760" height="54" style="margin-bottom:12px;"></canvas>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${["ALL", "ML Theory", "RAG & LLMs", "CRM Domain", "SysDesign & Negotiation"].map((c) => `<button class="btn btn-sm ${state.mockCat===c?"btn-primary":"btn-outline"}" onclick="state.mockCat='${esc(c)}';state.mockIdx=0;state.mockShowRubric=false;state.mockGrade=null;renderPractice()">${esc(c)}</button>`).join("")}
      </div>

      <div class="copy-box" style="padding:16px;margin-bottom:12px;">
        <div class="small muted" style="margin-bottom:5px;">Explain architecture, data safeguards &amp; latency/cost numbers below (type or dictate):</div>
        <h2 style="margin:0;font-size:18.5px;line-height:1.38;">"${esc(cur.q)}"</h2>
      </div>

      <div class="form-field" style="margin-bottom:10px;">
        <textarea id="mockDraft" rows="3" oninput="state.mockDraft=this.value" placeholder="Type key points (e.g., Qdrant pre-filter on OwnerId + AccountShare, CDC sync, BM25 + Cross-Encoder, P95 latency & red-team eval)...">${esc(state.mockDraft)}</textarea>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <button class="btn btn-primary" onclick="gradeMockAnswer('${cur.id}')">⚡ Grade My Answer</button>
        <button class="btn ${state.mockRunning?"btn-amber":"btn-outline"}" onclick="toggleMockTimer()">${state.mockRunning ? "⏸ Pause Clock" : "▶ Start 15m Clock"}</button>
        <button class="btn btn-outline" onclick="toggleMockMic()">${state.micActive ? "⏹ Stop Mic" : "🎙 Dictate"}</button>
        <button class="btn btn-outline" onclick="resetMockTimer()">↺ Reset</button>
        <button class="btn btn-outline" onclick="state.mockShowRubric=!state.mockShowRubric;renderPractice()">${state.mockShowRubric ? "🙈 Hide Rubric" : "👁 Reveal Hiring Signals"}</button>
        <button class="btn btn-ghost" onclick="state.mockIdx=${safeIdx+1};state.mockShowRubric=false;state.mockDraft='';state.mockGrade=null;resetMockTimer()">Next ›</button>
      </div>

      ${state.mockGrade ? `
        <div class="copy-box" style="border-left:4px solid ${state.mockGrade.pct>=75?"var(--emerald)":state.mockGrade.pct>=45?"var(--amber)":"var(--red)"};margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <strong>AI Rubric Evaluation: <span class="mono">${state.mockGrade.pct}% Signal Coverage</span></strong>
            <span class="badge ${state.mockGrade.pct>=75?"badge-green":state.mockGrade.pct>=45?"badge-amber":"badge-red"}">${esc(state.mockGrade.verdict)} (+${state.mockGrade.xp} XP)</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${state.mockGrade.hit.map((h) => `<span class="badge badge-green">✓ ${esc(h)}</span>`).join("")}
            ${state.mockGrade.miss.map((m) => `<span class="badge badge-red">✗ Missing: ${esc(m)}</span>`).join("")}
          </div>
        </div>
      ` : ""}

      ${state.mockShowRubric ? `
        <div class="copy-box" style="border-left:4px solid var(--emerald);margin-bottom:12px;">
          <strong style="font-size:12.5px;color:var(--emerald-text);display:block;margin-bottom:6px;">KEY HIRING SIGNALS (₹42–70 LPA BAR)</strong>
          <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.55;">${cur.rubric.map((r) => `<li style="margin-bottom:4px;">${esc(r)}</li>`).join("")}</ul>
        </div>
      ` : ""}

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border);">
        <span class="small muted">Log Round &amp; Advance:</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-danger btn-sm" onclick="scoreMockAttempt('${cur.id}','${esc(cur.cat)}','Missed',5,event)">Missed (+5 XP)</button>
          <button class="btn btn-amber btn-sm" onclick="scoreMockAttempt('${cur.id}','${esc(cur.cat)}','Good',20,event)">Good (+20 XP)</button>
          <button class="btn btn-emerald btn-sm" onclick="scoreMockAttempt('${cur.id}','${esc(cur.cat)}','Strong Hire',40,event)">Strong Hire (+40 XP)</button>
        </div>
      </div>
    </div>

    ${hist.length > 0 ? `
      <div class="surface-card stagger" style="--i:2;">
        <div class="section-bar" style="margin-bottom:10px;"><h3 class="section-title">Logged Mock Rounds (${hist.length})</h3><button class="btn btn-ghost btn-sm" onclick="state.db.mock_history=[];persist();refreshAll()">Clear History</button></div>
        <div class="clean-list">
          ${hist.slice(0, 8).map((h) => `<div class="clean-row"><div class="row-text"><div class="row-title">${esc(h.label)}</div><div class="row-meta"><span class="mono">${esc(h.date)}</span><span class="badge ${h.tier==="Strong Hire"?"badge-green":h.tier==="Good"?"badge-amber":"badge-red"}">${esc(h.tier)}</span><span class="mono">+${h.xp} XP</span></div></div></div>`).join("")}
        </div>
      </div>
    ` : ""}
  `;
}

const SYS_TOPOLOGY_NODES = [
  { key: "gw", label: "API Gateway + Rate Limit", lat: 14, cost: 0.05, sec: 12 },
  { key: "cache", label: "Redis Semantic Cache", lat: -110, cost: -0.42, sec: 0 },
  { key: "acl", label: "SF RBAC ACL Pre-Filter", lat: 18, cost: 0.02, sec: 35 },
  { key: "hybrid", label: "Hybrid BM25 + Vector", lat: 68, cost: 0.30, sec: 0 },
  { key: "rerank", label: "BGE Cross-Encoder", lat: 95, cost: 0.22, sec: 8 },
  { key: "router", label: "Cascaded Model Router", lat: -45, cost: -0.58, sec: 0 },
  { key: "guard", label: "PII & Prompt Guardrail", lat: 24, cost: 0.10, sec: 28 },
  { key: "obs", label: "Langfuse + Drift Alerts", lat: 8, cost: 0.04, sec: 17 },
];

function toggleSysNode(k) {
  state.sysNodes[k] = !state.sysNodes[k];
  renderPractice();
}

function renderSysComposerHTML(sysList) {
  const act = sysList.find((s) => s.id === state.sysActiveId) || sysList[0];
  let lat = 320, cost = 1.95, sec = 0;
  SYS_TOPOLOGY_NODES.forEach((n) => {
    if (state.sysNodes[n.key]) { lat += n.lat; cost += n.cost; sec += n.sec; }
  });
  lat = Math.max(95, Math.round(lat));
  cost = Math.max(0.45, Math.round(cost * 100) / 100);
  sec = Math.min(100, sec);
  const warnings = [];
  if (!state.sysNodes.acl) warnings.push("Missing SF RBAC ACL Pre-Filter -> Confidential CRM sharing leakage risk!");
  if (!state.sysNodes.cache) warnings.push("Semantic Cache disabled -> ~45% higher repeat inference spend.");
  if (!state.sysNodes.guard) warnings.push("Guardrails off -> Prompt injection & PII exposure in tool calls.");

  return `
    <div class="surface-card stagger" style="--i:0;margin-bottom:16px;">
      <div class="section-bar" style="margin-bottom:10px;">
        <div><span class="badge badge-blue mono">INTERACTIVE SYSTEM DESIGN COMPOSER · ${esc(act.id)} (SIMULATOR — ₹0 REAL COST)</span><h3 style="margin:6px 0 2px;font-size:17px;">${esc(act.name)} — Component Topology Sandbox</h3><div class="small muted">Practice sandbox only (no fees to pay): toggle architecture blocks to test estimated company cloud/API latency, cost &amp; security.</div></div>
        <span class="badge ${sec>=80?"badge-green":sec>=50?"badge-amber":"badge-red"} mono">Security ${sec}%</span>
      </div>
      <div class="topo-grid">
        ${SYS_TOPOLOGY_NODES.map((n) => {
          const on = !!state.sysNodes[n.key];
          const cStr = n.cost < 0 ? `-$${Math.abs(n.cost).toFixed(2)}` : `+$${n.cost.toFixed(2)}`;
          return `<button class="topo-node ${on?"is-on":""}" onclick="toggleSysNode('${n.key}')"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:12px;">${esc(n.label)}</strong><span class="mono small">${on?"ON":"OFF"}</span></div><div class="small muted mono">${n.lat>=0?"+":""}${n.lat}ms · ${cStr}/1k</div></button>`;
        }).join("")}
      </div>
      <div class="stat-strip" style="margin-bottom:${warnings.length?"10px":"0"};">
        <div class="mini-stat"><div class="mini-label">Est. P95 Latency</div><div class="mini-val mono" style="color:${lat<=320?"var(--emerald)":"var(--amber)"};">${lat} ms</div></div>
        <div class="mini-stat"><div class="mini-label">Simulated App Cost / 1k</div><div class="mini-val mono" style="color:${cost<=1.6?"var(--emerald)":"var(--amber)"};">$${cost.toFixed(2)}</div></div>
        <div class="mini-stat"><div class="mini-label">Production Readiness</div><div class="mini-val mono" style="color:${sec>=80?"var(--emerald)":"var(--red)"};">${sec}%</div></div>
      </div>
      ${warnings.length ? `<div class="alert-pill alert-red" style="margin-bottom:0;font-size:12.5px;"><span>⚠ ${esc(warnings[0])}</span></div>` : `<div class="alert-pill alert-blue" style="margin-bottom:0;font-size:12.5px;"><span>✓ Enterprise ₹42–70L Spec Satisfied: Guardrails, Cache, Hybrid+Rerank &amp; RBAC Active.</span></div>`}
    </div>
  `;
}

function renderPractice() {
  const { leetcode, dsa_patterns, sysdesign, flashcards_mastered, mock_history } = state.db;
  const todayStr = isoToday(), isSolved = (r) => r.solved_alone === "Yes" || r.solved_alone === "No (used hint)";
  const revStat = (r) => !isSolved(r) ? "Pending" : r.revisited === "Yes" ? "Revised" : !r.date ? "Add Date" : r.revisit_date < todayStr ? "OVERDUE" : r.revisit_date === todayStr ? "DUE TODAY" : "Scheduled";
  const solvedRows = leetcode.filter(isSolved), overdueList = leetcode.filter((r) => ["OVERDUE", "DUE TODAY"].includes(revStat(r)));
  const avgMins = solvedRows.filter((r) => r.time_min).length ? Math.round(solvedRows.reduce((a, b) => a + (b.time_min || 0), 0) / solvedRows.filter((r) => r.time_min).length) : 0;
  const f = state.dsaFilter, patCards = dsa_patterns.map((p) => { const rows = leetcode.filter((r) => r.pattern === p), sol = rows.filter(isSolved).length; return { p, tot: rows.length, sol, pct: rows.length ? Math.round((sol / rows.length) * 100) : 0 }; });
  const filteredLC = leetcode.filter((r) => (f.pattern === "ALL" || r.pattern === f.pattern) && (f.diff === "ALL" || r.difficulty === f.diff) && (f.status === "ALL" || (f.status === "Solved" ? isSolved(r) : f.status === "Pending" ? !isSolved(r) : ["OVERDUE", "DUE TODAY"].includes(revStat(r)))) && (!f.q || r.problem.toLowerCase().includes(f.q.toLowerCase())));

  const deck = FLASHCARDS.filter((c) => state.cardCat === "ALL" || c.cat === state.cardCat);
  const safeIdx = ((state.cardIdx % deck.length) + deck.length) % deck.length;
  const curCard = deck[safeIdx];
  const cardMastered = !!(flashcards_mastered && flashcards_mastered[curCard.id]);
  const totalMastered = Object.values(flashcards_mastered || {}).filter(Boolean).length;

  document.getElementById("view-practice").innerHTML = `
    <div class="cockpit-banner stagger" style="--i:0;">
      <div class="hud-scanline" aria-hidden="true"></div>
      <div><span class="spot-eyebrow">INTERVIEW WAR ROOM · DSA + 18 SYS DESIGNS + AUTO-GRADED AI MOCK + 3D RECALL</span><h1 style="margin:4px 0;font-size:22px;color:#fff;">Coding &amp; Active Interview Arena</h1><p style="margin:0;font-size:13px;color:#e2e8f0;">Pattern speed, 6-pillar LLM drills, voice/text rubric grader &amp; 3D flashcards.</p></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">Solved</div><div class="mini-val mono" style="color:#fff;">${solvedRows.length}/200</div></div>
        <div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">AI Mocks</div><div class="mini-val mono" style="color:#fff;">${(mock_history||[]).length}</div></div>
        <div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">Recall</div><div class="mini-val mono" style="color:#fff;">${totalMastered}/${FLASHCARDS.length}</div></div>
      </div>
    </div>

    <div class="seg-bar">
      <button class="seg-btn ${state.practiceTab==="dsa"?"active":""}" onclick="state.practiceTab='dsa';renderPractice()">⚡ LeetCode (${solvedRows.length}/200)</button>
      <button class="seg-btn ${state.practiceTab==="sys"?"active":""}" onclick="state.practiceTab='sys';renderPractice()">📐 18 SysDesigns (${sysdesign.filter(x=>x.practiced==='Yes').length}/18)</button>
      <button class="seg-btn ${state.practiceTab==="mock"?"active":""}" onclick="state.practiceTab='mock';renderPractice()">🎙 AI Mock Grader (${(mock_history||[]).length})</button>
      <button class="seg-btn ${state.practiceTab==="cards"?"active":""}" onclick="state.practiceTab='cards';renderPractice()">🃏 3D Flashcards (${totalMastered}/${FLASHCARDS.length})</button>
    </div>

    ${state.practiceTab === "dsa" ? `
      <div class="grid-3 stagger" style="--i:1;margin-bottom:16px;">
        <div class="surface-card">${renderDifficultyDonutSVG(leetcode)}</div>
        <div class="surface-card" style="display:flex;flex-direction:column;justify-content:center;"><div class="mini-label">Spaced Repetition Health (+7d)</div><div class="mini-val mono" style="margin:6px 0;color:${overdueList.length>0?"var(--red)":"var(--emerald)"};">${overdueList.length > 0 ? `${overdueList.length} Due Now` : "100% Caught Up ✓"}</div>${overdueList.length > 0 ? `<button class="btn btn-danger btn-sm" onclick="state.dsaFilter.status='Overdue';renderPractice()">Filter Overdue</button>` : `<span class="small muted">Revisit every solved problem after 7 days.</span>`}</div>
        <div class="surface-card" style="display:flex;flex-direction:column;justify-content:center;"><div class="mini-label">Average Solve Time</div><div class="mini-val mono" style="margin:6px 0;">${avgMins ? `${avgMins} mins` : "—"}</div><span class="small muted">Goal: Easy ≤15m · Medium ≤30m</span></div>
      </div>
      <div class="pattern-grid stagger" style="--i:2;">${patCards.map((x) => `<div class="pattern-tile ${f.pattern===x.p?"active":""}" onclick="state.dsaFilter.pattern=(state.dsaFilter.pattern==='${esc(x.p)}'?'ALL':'${esc(x.p)}');renderPractice();"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:5px;"><span>${esc(x.p)}</span><span class="mono">${x.sol}/${x.tot}</span></div><div class="progress-track"><div class="progress-fill ${x.pct===100?"is-done":""}" style="width:${x.pct}%"></div></div></div>`).join("")}</div>
      <div class="toolbar"><select id="dfPat"><option value="ALL">All 16 Patterns</option>${dsa_patterns.map(p=>`<option value="${esc(p)}" ${f.pattern===p?"selected":""}>${esc(p)}</option>`).join("")}</select><select id="dfDiff"><option value="ALL">All Diff</option>${["Easy","Medium","Hard"].map(d=>`<option value="${d}" ${f.diff===d?"selected":""}>${d}</option>`).join("")}</select><select id="dfStat"><option value="ALL" ${f.status==="ALL"?"selected":""}>All (${leetcode.length})</option><option value="Pending" ${f.status==="Pending"?"selected":""}>Pending</option><option value="Solved" ${f.status==="Solved"?"selected":""}>Solved</option><option value="Overdue" ${f.status==="Overdue"?"selected":""}>Due/Overdue</option></select><input type="text" class="grow" id="dfQ" placeholder="Search problem..." value="${esc(f.q)}" /><button class="btn btn-primary btn-sm" onclick="openLCModal(null)">+ Add Problem</button></div>
      <div class="clean-list">
        ${filteredLC.map((r, idx) => {
          const rs = revStat(r), dCls = r.difficulty==="Easy"?"badge-green":r.difficulty==="Medium"?"badge-amber":"badge-red", rCls = rs==="OVERDUE"?"badge-red":rs==="DUE TODAY"?"badge-amber":rs==="Revised"?"badge-green":"badge";
          return `<div class="clean-row ${isSolved(r)?"is-done":""}" style="--i:${Math.min(idx,10)};"><div class="row-left" onclick="openLCModal(${r.id})"><div class="row-text"><div class="row-title">${esc(r.problem)}</div><div class="row-meta"><span class="badge">${esc(r.pattern)}</span><span class="badge ${dCls}">${esc(r.difficulty)}</span>${isSolved(r) ? `<span class="badge badge-green">${esc(r.solved_alone)}</span>` : `<span class="muted">Pending</span>`}${r.time_min ? `<span class="mono">${r.time_min}m</span>` : ""}${r.revisit_date ? `<span class="badge ${rCls}">Rev: ${esc(r.revisit_date)} (${rs})</span>` : ""}${r.key_idea ? `<span>💡 ${esc(r.key_idea)}</span>` : ""}</div></div></div><div class="row-actions"><button class="btn btn-outline btn-sm" onclick="openLCModal(${r.id})">${isSolved(r)?"Edit":"Log"}</button>${["OVERDUE","DUE TODAY","Scheduled"].includes(rs)?`<button class="btn btn-emerald btn-sm" onclick="markLCRevised(${r.id})">✓ Revised</button>`:""}</div></div>`;
        }).join("")}
      </div>
    ` : state.practiceTab === "sys" ? `
      ${renderSysComposerHTML(sysdesign)}
      <div class="toolbar"><button class="btn btn-sm ${state.sysFilter==="ALL"?"btn-primary":"btn-outline"}" onclick="state.sysFilter='ALL';renderPractice()">All (18)</button><button class="btn btn-sm ${state.sysFilter==="LLM SysDesign"?"btn-primary":"btn-outline"}" onclick="state.sysFilter='LLM SysDesign';renderPractice()">9 LLM SysDesign</button><button class="btn btn-sm ${state.sysFilter==="Hybrid ML Sys"?"btn-primary":"btn-outline"}" onclick="state.sysFilter='Hybrid ML Sys';renderPractice()">9 Hybrid ML SysDesign</button></div>
      <div class="grid-3">${sysdesign.filter(x => state.sysFilter==="ALL" || x.category===state.sysFilter).map((s, idx) => { const stars = "★".repeat(s.confidence||0) + "☆".repeat(5-(s.confidence||0)); return `<div class="surface-card sd-card stagger" style="--i:${Math.min(idx,10)};"><div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;"><span class="badge badge-blue mono">${esc(s.id)} · ${esc(s.when)}</span><span class="badge ${s.practiced==="Yes"?"badge-green":""}">${s.practiced==="Yes"?"✓ Practiced":"Pending"}</span></div><h4 style="margin:0 0 6px;font-size:15px;">${esc(s.name)}</h4><div class="small muted" style="margin-bottom:8px;">${esc(s.tradeoffs)}</div></div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-top:8px;border-top:1px solid var(--border);"><span class="star-meter" title="Confidence ${s.confidence||0}/5">${stars}</span><div style="display:flex;gap:4px;"><button class="btn btn-outline btn-sm" onclick="state.sysActiveId='${esc(s.id)}';renderPractice()">🧩 Composer</button><button class="btn btn-primary btn-sm" onclick="openSDModal('${esc(s.id)}')">6-Pillar</button></div></div></div>`; }).join("")}</div>
    ` : state.practiceTab === "mock" ? renderMockSimulatorHTML() : `
      <div class="toolbar" style="justify-content:center;">
        ${["ALL", "Python/SQL", "ML Theory", "GenAI/RAG", "Evals & Negotiation"].map((c) => `<button class="btn btn-sm ${state.cardCat===c?"btn-primary":"btn-outline"}" onclick="state.cardCat='${esc(c)}';state.cardIdx=0;state.cardFlipped=false;renderPractice()">${esc(c)}</button>`).join("")}
      </div>
      <div class="flash-stage stagger" style="--i:1;">
        <div class="flash-card ${state.cardFlipped ? "is-flipped" : ""}" id="flashCard" onclick="state.cardFlipped=!state.cardFlipped;renderPractice()">
          <div class="flash-face">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-blue">${esc(curCard.cat)} · Card ${safeIdx + 1}/${deck.length}</span>
              <span class="badge ${cardMastered?"badge-green":""}">${cardMastered ? "✓ Mastered" : "Click / Space to Flip ↻"}</span>
            </div>
            <h2 style="margin:14px 0;font-size:20px;line-height:1.35;">${esc(curCard.q)}</h2>
            <div class="small muted">Explain out loud in 30 seconds before flipping to verify.</div>
          </div>
          <div class="flash-face flash-back">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-green">MODEL INTERVIEW ANSWER</span>
              <span class="small muted">Click / Space to flip back ↻</span>
            </div>
            <p style="font-size:15px;line-height:1.55;margin:12px 0;font-weight:500;">${esc(curCard.a)}</p>
            <div class="small muted">If you missed key reasoning, click Next; otherwise mark Mastered (+10 XP).</div>
          </div>
        </div>
      </div>
      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-outline" onclick="state.cardIdx=${safeIdx - 1};state.cardFlipped=false;renderPractice()">‹ Prev</button>
        <button class="btn btn-primary" onclick="state.cardFlipped=!state.cardFlipped;renderPractice()">↻ Flip Card</button>
        <button class="btn ${cardMastered?"btn-outline":"btn-emerald"}" onclick="toggleFlashcardMastered('${curCard.id}', event)">${cardMastered ? "↩ Unmark" : "✓ Mastered (+10 XP)"}</button>
        <button class="btn btn-outline" onclick="state.cardIdx=${safeIdx + 1};state.cardFlipped=false;renderPractice()">Next ›</button>
      </div>
    `}
  `;

  if (state.practiceTab === "dsa") {
    document.getElementById("dfPat").onchange = (e) => { state.dsaFilter.pattern = e.target.value; renderPractice(); };
    document.getElementById("dfDiff").onchange = (e) => { state.dsaFilter.diff = e.target.value; renderPractice(); };
    document.getElementById("dfStat").onchange = (e) => { state.dsaFilter.status = e.target.value; renderPractice(); };
    document.getElementById("dfQ").oninput = (e) => { state.dsaFilter.q = e.target.value; clearTimeout(window._dQ); window._dQ = setTimeout(renderPractice, 200); };
  }
  if (state.practiceTab === "mock") startMockWave();
}

// =========================================================================
// VIEW 5: CAREER & BRAND + LIVE 1584x396 LINKEDIN BANNER GENERATOR CANVAS
// =========================================================================
function drawLinkedInBanner() {
  const cvs = document.getElementById("liBannerCanvas");
  if (!cvs) return;
  const ctx = cvs.getContext("2d"), W = cvs.width, H = cvs.height;
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#090d28"); g.addColorStop(0.5, "#312e81"); g.addColorStop(1, "#0284c7");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // Decorative nodes
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = "rgba(125, 211, 252, 0.25)";
    ctx.beginPath(); ctx.arc(140 + (i * 58) % (W - 200), 60 + ((i * 97) % (H - 120)), 4 + (i % 4), 0, Math.PI * 2); ctx.fill();
  }
  const hl = state.db.brand_kit.headlines[state.headlineIdx] || state.db.brand_kit.headlines[0];
  ctx.textAlign = "right";
  ctx.fillStyle = "#7dd3fc"; ctx.font = "700 28px 'JetBrains Mono', monospace";
  ctx.fillText("SALESFORCE 3 YOE  ->  HYBRID ML + GENAI ENGINEER", W - 72, 130);
  ctx.fillStyle = "#ffffff"; ctx.font = "800 44px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText((hl.text || "").slice(0, 56), W - 72, 210);
  ctx.fillStyle = "#a7f3d0"; ctx.font = "600 26px 'Inter', sans-serif";
  ctx.fillText("Python · PyTorch · Hybrid RAG · LLM Evals · FastAPI · Docker", W - 72, 285);
}

function downloadBannerPNG() {
  const cvs = document.getElementById("liBannerCanvas");
  if (!cvs) return;
  const a = document.createElement("a");
  a.href = cvs.toDataURL("image/png");
  a.download = "linkedin_banner_1584x396.png";
  a.click();
  toast("⬇ Downloaded 1584×396 LinkedIn Banner PNG!");
}

function updateCtcOutput() {
  const b = Number(document.getElementById("calcBase")?.value || 0), v = Number(document.getElementById("calcBonus")?.value || 0), eq = Number(document.getElementById("calcEq")?.value || 0);
  state.ctcCalc = { base: b, bonus: v, equity4y: eq };
  const eqAnnual = Math.round((eq / 4) * 10) / 10, total = Math.max(0.1, Math.round((b + v + eqAnnual) * 10) / 10);
  const out = document.getElementById("calcTotal"), tag = document.getElementById("calcVerdict");
  if (out) out.textContent = `₹${total} LPA`;
  if (tag) {
    if (total >= state.db.settings.target_lpa) { tag.textContent = "Hybrid Target Band (₹42-70L)"; tag.className = "badge badge-green"; }
    else if (total >= state.db.settings.floor_lpa) { tag.textContent = "Strong Step-1 Offer"; tag.className = "badge badge-blue"; }
    else { tag.textContent = "Below Step-1 Floor — Negotiate Up"; tag.className = "badge badge-amber"; }
  }
  const sB = document.getElementById("segBase"), sV = document.getElementById("segBonus"), sE = document.getElementById("segEq");
  if (sB && sV && sE) { sB.style.width = `${(b/total)*100}%`; sV.style.width = `${(v/total)*100}%`; sE.style.width = `${(eqAnnual/total)*100}%`; }
}

function getAutoDevlogText() {
  const st = computeStats();
  const wkTasks = state.db.tasks.filter((t) => t.week === st.currentWeek);
  const doneWk = wkTasks.filter((t) => t.done);
  const wkHrs = doneWk.reduce((a, b) => a + Number(b.actual_hrs || b.planned_hrs || 0), 0);
  const highlights = doneWk.slice(0, 3).map((t) => t.topic.split("->")[0].trim()).join(", ") || "Python & Engineering foundations";
  if (state.devlogTab === "md") {
    return `# Week ${String(st.currentWeek).padStart(2,"0")} Devlog (${st.todayStr})\n- Progress: ${doneWk.length}/${wkTasks.length} blocks (${wkHrs.toFixed(1)}h logged)\n- Streak: ${st.streak} days · Rank: ${st.rank} (${st.xp} XP)\n\n## Shipped / Studied\n${doneWk.map((t) => `- [x] **${t.topic}** (${Number(t.actual_hrs || t.planned_hrs).toFixed(1)}h)`).join("\n") || "- [ ] Starting Week 01"}`;
  }
  return `Week ${st.currentWeek} of shifting from 3 YOE Salesforce Developer -> Hybrid ML + GenAI Engineer:\n\n• Completed ${doneWk.length} focused blocks (${wkHrs.toFixed(1)}h logged) covering ${highlights}\n• ${st.lcSolved} DSA problems solved (${st.streak}-day active streak)\n• Focus: pairing CRM data/permissions intuition with production Python & evals.\n\nIf you moved from enterprise CRM/backend into AI — what project taught you the most? #AIEngineering #Salesforce #MachineLearning`;
}

function copyAutoDevlog() {
  navigator.clipboard.writeText(getAutoDevlogText()).then(() => toast("📋 Copied auto-generated draft!"));
}

function renderCareer() {
  const { brand_kit, marketing_weekly, pipeline, settings } = state.db;
  const doneChk = brand_kit.profile_checklist.filter((x) => x.done).length, chkPct = Math.round((doneChk / brand_kit.profile_checklist.length) * 100);
  const hl = brand_kit.headlines[state.headlineIdx] || brand_kit.headlines[0];
  const expText = Array.isArray(brand_kit.experience_bullets) ? brand_kit.experience_bullets.map((b) => `• ${b}`).join("\n") : String(brand_kit.experience_bullets || "");
  const best = pipeline.reduce((mx, p) => Math.max(mx, Number(p.offer_lpa || 0)), 0), appliedCount = pipeline.filter((p) => p.stage !== "Target").length, activeCount = pipeline.filter((p) => ["Screen","Tech/Coding","SysDesign","Final Loop"].includes(p.stage)).length, offerCount = pipeline.filter((p) => p.stage === "Offer" || p.stage === "Signed").length;
  const counters = [["posts","LinkedIn Posts",30],["comments","Comments",60],["articles","Articles",5],["demos","Demo Clips",4],["oss_prs","OSS PRs",2],["meetups","Meetups",4]];
  const kbUsed = Math.round((new Blob([JSON.stringify(state.db)]).size / 1024) * 10) / 10;

  document.getElementById("view-career").innerHTML = `
    <div class="cockpit-banner stagger" style="--i:0;">
      <div class="hud-scanline" aria-hidden="true"></div>
      <div><span class="spot-eyebrow">BRAND LAB &amp; COMPENSATION WAR ROOM</span><h1 style="margin:4px 0;font-size:22px;color:#fff;">Personal Visibility &amp; ₹42–70L Pipeline</h1><p style="margin:0;font-size:13px;color:#e2e8f0;">Recruiters find candidates who publish benchmarks, real numbers &amp; live CRM+AI builds.</p></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;"><div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">Profile</div><div class="mini-val mono" style="color:#fff;">${doneChk}/8</div></div><div class="mini-stat" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.2);color:#fff;"><div class="mini-label" style="color:#a5f3fc;">Best Offer</div><div class="mini-val mono" style="color:#fff;">₹${best}L</div></div></div>
    </div>

    <div class="seg-bar"><button class="seg-btn ${state.careerTab==="brand"?"active":""}" onclick="state.careerTab='brand';renderCareer()">📣 LinkedIn &amp; Banner Studio</button><button class="seg-btn ${state.careerTab==="pipeline"?"active":""}" onclick="state.careerTab='pipeline';renderCareer()">💼 ₹42–70L Pipeline</button><button class="seg-btn ${state.careerTab==="backup"?"active":""}" onclick="state.careerTab='backup';renderCareer()">⚙ Data Vault &amp; Export</button></div>

    ${state.careerTab === "brand" ? `
      <div class="grid-2" style="align-items:start;">
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="li-preview stagger" style="--i:1;"><div class="li-banner">Python · PyTorch · RAG · LLM Evals · FastAPI</div><div class="li-body"><div class="li-avatar">YN</div><strong style="font-size:15.5px;">Your Name</strong> <span class="badge badge-blue">Open to Work (Recruiters Only)</span><div style="font-size:13px;font-weight:600;margin-top:4px;">${esc(hl.text)}</div><div class="small muted" style="margin-top:3px;">Pune / Bangalore / Remote · Live Stage: ${esc(hl.stage)}</div></div></div>
          <div class="surface-card stagger" style="--i:1;">
            <div class="section-bar" style="margin-bottom:8px;"><div><h3 class="section-title">Live LinkedIn Banner PNG Engine</h3><div class="small muted">1584 × 396px · Text positioned right so avatar never hides it</div></div><button class="btn btn-primary btn-sm" onclick="downloadBannerPNG()">⬇ Download PNG</button></div>
            <canvas id="liBannerCanvas" width="1584" height="396" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--border);display:block;"></canvas>
          </div>
          <div class="surface-card stagger" style="--i:2;"><div class="section-bar"><h3 class="section-title">Visibility Habit Rings</h3><span class="small muted">Target by Month 6+</span></div><div class="grid-3" style="gap:10px;margin-bottom:0;">${counters.map(([k, lbl, goal]) => { const v = marketing_weekly[k] || 0, pct = Math.min(100, Math.round((v / goal) * 100)); return `<div class="copy-box" style="margin-bottom:0;text-align:center;"><div style="display:flex;justify-content:center;margin-bottom:6px;">${renderMiniRingSVG(pct, 46, pct>=100?"var(--emerald)":"var(--primary)")}</div><div style="font-size:11.5px;font-weight:700;">${lbl}</div><div class="small muted mono" style="margin-bottom:6px;">${v}/${goal}</div><div style="display:flex;justify-content:center;gap:4px;"><button class="icon-pill" style="width:26px;height:26px;" onclick="bumpMarketing('${k}', -1)">-</button><button class="btn btn-primary btn-sm" style="padding:3px 9px;" onclick="bumpMarketing('${k}', 1)">+1</button></div></div>`; }).join("")}</div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="surface-card stagger" style="--i:1;"><div class="section-bar"><h3 class="section-title">1-Click Headline Switcher</h3><button class="btn btn-primary btn-sm" onclick="copyText(${state.headlineIdx}, 'headline')">📋 Copy Headline</button></div><div class="seg-bar" style="margin-bottom:10px;">${brand_kit.headlines.map((h, i) => { const labels = ["P1-2 · Default","P1-2 · 3 Yrs","P3+ · Hybrid","P4+ · AI-First"]; return `<button class="seg-btn ${i===state.headlineIdx?"active":""}" style="padding:5px 10px;font-size:12px;" onclick="state.headlineIdx=${i};renderCareer()">${esc(labels[i] || h.stage)}</button>`; }).join("")}</div><div class="copy-box"><div class="small muted" style="margin-bottom:4px;">${esc(hl.stage)} (${hl.text.length}/220 chars)</div><p class="copy-pre" style="font-size:15px;"><strong>${esc(hl.text)}</strong></p></div><div class="copy-box" style="margin-bottom:0;"><div class="copy-head"><span class="badge badge-blue">Top LinkedIn Skills Order</span><button class="btn btn-outline btn-sm" onclick="copyText(0, 'skills')">📋 Copy</button></div><p class="copy-pre mono small">${esc(brand_kit.skills_order)}</p></div></div>
          <div class="surface-card stagger" style="--i:2;"><div class="section-bar"><div><h3 class="section-title">LinkedIn Setup Checklist</h3><div class="small muted">${doneChk} / ${brand_kit.profile_checklist.length} done (${chkPct}%)</div></div></div><div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill is-done" style="width:${chkPct}%"></div></div><div style="display:flex;flex-direction:column;gap:7px;">${brand_kit.profile_checklist.map((item) => `<label style="display:flex;align-items:flex-start;gap:9px;cursor:pointer;padding:7px 9px;border-radius:9px;background:var(--surface-2);border:1px solid var(--border);"><input type="checkbox" style="width:auto;margin-top:3px;" ${item.done?"checked":""} onchange="toggleProfileCheck('${esc(item.id)}')" /><span class="small" style="${item.done?"text-decoration:line-through;color:var(--muted);":""}">${esc(item.item)}</span></label>`).join("")}</div></div>
          <div class="surface-card stagger" style="--i:3;">
            <div class="section-bar" style="margin-bottom:8px;"><div><h3 class="section-title">Auto-Drafted Build-in-Public Synthesizer</h3><div class="small muted">Generated live from your completed Week blocks &amp; logged hours</div></div><button class="btn btn-primary btn-sm" onclick="copyAutoDevlog()">📋 Copy Draft</button></div>
            <div class="seg-bar" style="margin-bottom:10px;"><button class="seg-btn ${state.devlogTab==="li"?"active":""}" style="padding:5px 10px;font-size:12px;" onclick="state.devlogTab='li';renderCareer()">📣 LinkedIn Post</button><button class="seg-btn ${state.devlogTab==="md"?"active":""}" style="padding:5px 10px;font-size:12px;" onclick="state.devlogTab='md';renderCareer()">📝 GitHub Devlog (.md)</button></div>
            <div class="copy-box" style="margin-bottom:14px;"><p class="copy-pre small mono">${esc(getAutoDevlogText())}</p></div>
            <h3 class="section-title" style="margin-bottom:10px;">About, Experience &amp; Outreach Copy</h3><div class="copy-box"><div class="copy-head"><span class="badge badge-blue">About Section</span><button class="btn btn-outline btn-sm" onclick="copyText(0, 'about')">📋 Copy</button></div><p class="copy-pre small">${esc(brand_kit.about_section)}</p></div><div class="copy-box"><div class="copy-head"><span class="badge badge-amber">Salesforce Experience Bullets</span><button class="btn btn-outline btn-sm" onclick="copyText(0, 'exp')">📋 Copy</button></div><p class="copy-pre small">${esc(expText)}</p></div><div class="copy-box"><div class="copy-head"><span class="badge badge-blue">Week 1 Post Starter</span><button class="btn btn-outline btn-sm" onclick="copyText(0, 'post1')">📋 Copy</button></div><p class="copy-pre small">${esc(brand_kit.post1_template)}</p></div><div class="copy-box" style="margin-bottom:0;"><div class="copy-head"><span class="badge badge-green">Cold Outreach Template</span><button class="btn btn-outline btn-sm" onclick="copyText(0, 'outreach')">📋 Copy</button></div><p class="copy-pre small">${esc(brand_kit.outreach_template)}</p></div>
          </div>
        </div>
      </div>
    ` : state.careerTab === "pipeline" ? `
      <div class="grid-4 stagger" style="--i:1;margin-bottom:18px;">
        <div class="surface-card"><div class="mini-label">Targets (Goal 50)</div><div class="mini-val mono" style="font-size:22px;">${pipeline.length}<span class="muted small">/50</span></div><div class="small muted">Tier 1-3 Priority</div></div>
        <div class="surface-card"><div class="mini-label">Applied / Outreach</div><div class="mini-val mono" style="font-size:22px;">${appliedCount}</div><div class="small muted">Start Wave in W47</div></div>
        <div class="surface-card"><div class="mini-label">Active Interview Loops</div><div class="mini-val mono" style="font-size:22px;">${activeCount}</div><div class="small muted">Overlap final rounds</div></div>
        <div class="surface-card"><div class="mini-label">Offers · Best TC</div><div class="mini-val mono" style="font-size:22px;">${offerCount} · ₹${best}L</div><div class="small muted">Goal ₹${settings.target_lpa}–${settings.stretch_lpa}L</div></div>
      </div>
      <div class="surface-card stagger" style="--i:2;margin-bottom:18px;">
        <div class="section-bar"><div><h3 class="section-title">Total Compensation (CTC) Visualizer</h3><div class="small muted">Blue = Base · Emerald = Bonus · Amber = Annualized 4-Yr RSU/ESOP</div></div><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;"><strong class="mono" id="calcTotal" style="font-size:20px;">₹32 LPA</strong><span class="badge badge-blue" id="calcVerdict">Strong Step-1 Offer</span></div></div>
        <div class="ctc-bar"><div class="ctc-seg-base" id="segBase" style="width:75%"></div><div class="ctc-seg-bonus" id="segBonus" style="width:9%"></div><div class="ctc-seg-eq" id="segEq" style="width:16%"></div></div>
        <div class="grid-3" style="margin-bottom:0;margin-top:12px;"><div class="form-field" style="margin-bottom:0;"><label>Base Salary (LPA)</label><input type="number" id="calcBase" value="${state.ctcCalc.base}" oninput="updateCtcOutput()" /></div><div class="form-field" style="margin-bottom:0;"><label>Joining / Annual Bonus (LPA)</label><input type="number" id="calcBonus" value="${state.ctcCalc.bonus}" oninput="updateCtcOutput()" /></div><div class="form-field" style="margin-bottom:0;"><label>Total 4-Yr RSU / ESOP Grant (LPA)</label><input type="number" id="calcEq" value="${state.ctcCalc.equity4y}" oninput="updateCtcOutput()" /></div></div>
      </div>
      <div class="grid-4 stagger" style="--i:3;margin-bottom:18px;">
        <div class="surface-card"><span class="badge badge-blue">TIER 1 · HIGHEST PAY</span><h4 style="margin:8px 0 4px;">Global Tech &amp; AI Labs</h4><p class="small muted" style="margin:0;">Google, Atlassian, Uber, Adobe, Salesforce, Databricks — ₹42–70 LPA.</p></div>
        <div class="surface-card"><span class="badge badge-amber">TIER 2 · ESOP UPSIDE</span><h4 style="margin:8px 0 4px;">Funded AI Startups</h4><p class="small muted" style="margin:0;">Value shipped RAG/agent evals &amp; end-to-end ownership.</p></div>
        <div class="surface-card"><span class="badge badge-green">TIER 3 · BEST BALANCE</span><h4 style="margin:8px 0 4px;">US/EU GCCs (Pune/BLR)</h4><p class="small muted" style="margin:0;">Enterprise CRM/data depth converts fast (₹22–35L+ step-1).</p></div>
        <div class="surface-card"><span class="badge">TIER 4 · FALLBACK</span><h4 style="margin:8px 0 4px;">SF Consultancies</h4><p class="small muted" style="margin:0;">Accenture, Deloitte, Slalom — lower ceiling, safety net.</p></div>
      </div>
      <div class="surface-card stagger" style="--i:4;">
        <div class="section-bar"><div><h3 class="section-title">30–50 Company Outreach &amp; Interview Pipeline</h3><div class="small muted">Never share current CTC first; anchor on role scope &amp; market band.</div></div><button class="btn btn-primary btn-sm" onclick="openPipelineModal(null)">+ Add Target Company</button></div>
        ${pipeline.length === 0 ? `<div class="alert-pill alert-blue" style="margin-bottom:0;"><span>Add your 30–50 target companies starting Phase 4.</span><button class="btn btn-primary btn-sm" onclick="openPipelineModal(null)">Add First Company</button></div>` : `<div class="clean-list">${pipeline.map((p) => `<div class="clean-row"><div class="row-text"><div class="row-title">${esc(p.company)} · <span class="muted">${esc(p.role)}</span></div><div class="row-meta"><span class="badge">${esc(p.tier)}</span><span class="badge badge-blue">${esc(p.stage)}</span>${p.contact?`<span>👤 ${esc(p.contact)}</span>`:""}${p.date_sent?`<span class="mono">Follow-up: ${addDays(p.date_sent, 7)}</span>`:""}${p.offer_lpa?`<strong class="mono" style="color:var(--emerald-text);">₹${p.offer_lpa}L</strong>`:""}${p.next_action?`<span>→ ${esc(p.next_action)}</span>`:""}</div></div><div class="row-actions"><button class="btn btn-outline btn-sm" onclick="openPipelineModal(${p.id})">Edit</button><button class="btn btn-ghost btn-sm" onclick="delPipe(${p.id})">🗑</button></div></div>`).join("")}</div>`}
      </div>
    ` : `
      <div class="grid-2">
        <div class="surface-card stagger" style="--i:1;"><h3 class="section-title" style="margin-bottom:12px;">Portal Settings</h3><div class="form-grid"><div class="form-field"><label>Start Date (Day 1 = Mon)</label><input type="date" id="setStart" value="${esc(settings.start_date)}" /></div><div class="form-field"><label>Weekly Hours Target</label><input type="number" step="1" id="setHrs" value="${settings.weekly_hrs_target}" /></div><div class="form-field"><label>Step-1 Floor (LPA)</label><input type="number" id="setFloor" value="${settings.floor_lpa}" /></div><div class="form-field"><label>Hybrid Target (LPA)</label><input type="number" id="setTarget" value="${settings.target_lpa}" /></div></div><button class="btn btn-primary" onclick="saveSettings()">Save Settings</button></div>
        <div class="surface-card stagger" style="--i:2;"><div class="section-bar"><h3 class="section-title">Data Vault &amp; Export</h3><span class="badge badge-blue mono">${kbUsed} KB Local</span></div><p class="small muted">All 1,512 tasks, LeetCode rows, 18 SysDesigns, mock rounds &amp; flashcards auto-save locally. Export JSON before switching devices.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;"><button class="btn btn-emerald" onclick="exportCSV()">⬇ Export CSV (Excel)</button><button class="btn btn-outline" onclick="exportJSON()">⬇ Download JSON Backup</button><label class="btn btn-outline" style="cursor:pointer;">⬆ Restore JSON<input type="file" accept=".json" style="display:none;" onchange="importJSON(event)" /></label></div></div>
      </div>
    `}
  `;
  if (state.careerTab === "brand") drawLinkedInBanner();
  if (state.careerTab === "pipeline") updateCtcOutput();
}

// =========================================================================
// INSPECTOR DRAWER, COMMAND PALETTE & ACTIONS
// =========================================================================
function openTaskDrawer(id) {
  const t = state.db.tasks.find((x) => x.id === id); if (!t) return;
  const dt = addDays(state.db.settings.start_date || "2026-12-28", t.day_offset), isRunning = state.db.active_timer && state.db.active_timer.task_id === t.id;
  document.getElementById("drawerTitle").textContent = `Week ${String(t.week).padStart(2,"0")} · ${t.day_name}`;
  document.getElementById("drawerBody").innerHTML = `
    <div style="margin-bottom:14px;"><span class="badge badge-blue">${esc(t.category)}</span> <span class="badge mono">${dt}</span><h2 style="margin:8px 0 6px;font-size:18px;">${esc(t.topic)}</h2><p class="small muted" style="margin:0;">${esc(t.description)}</p></div>
    <div class="copy-box" style="margin-bottom:16px;"><div class="small"><strong>✅ Done when:</strong> ${esc(t.done_when)}</div><div class="small muted mono" style="margin-top:4px;">Planned: ${Number(t.planned_hrs).toFixed(2)} hrs</div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">${!t.done && !isRunning ? `<button class="btn btn-primary btn-sm" onclick="closeDrawer();startTaskTimer(${t.id})">▶ Timer</button><button class="btn btn-outline btn-sm" onclick="closeDrawer();openZenOverlay(${t.id})">⛶ Zen 25m</button>` : ""}<button class="btn ${t.done?"btn-outline":"btn-emerald"} btn-sm" onclick="toggleTask(${t.id}, event);openTaskDrawer(${t.id})">${t.done?"↩ Mark Pending":"✓ Mark Done"}</button></div>
    <div class="form-grid"><div class="form-field"><label>Start Time</label><input type="time" id="mSt" value="${esc(t.start_time)}" /></div><div class="form-field"><label>End Time</label><input type="time" id="mEn" value="${esc(t.end_time)}" /></div><div class="form-field"><label>Actual Hours</label><input type="number" step="0.05" id="mAct" value="${t.actual_hrs ?? ""}" /></div><div class="form-field"><label>Status</label><select id="mDone"><option value="0" ${!t.done?"selected":""}>Pending</option><option value="1" ${t.done?"selected":""}>Done</option></select></div></div>
    <div class="form-field"><label>Learning Notes &amp; Blockers</label><textarea id="mNotes" rows="4" placeholder="Explain in your own words...">${esc(t.notes)}</textarea></div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px;"><button class="btn btn-outline" onclick="closeDrawer()">Close</button><button class="btn btn-primary" onclick="saveTaskDrawer(${id})">Save Log</button></div>
  `;
  document.getElementById("drawerBackdrop").classList.remove("hidden");
}
function closeDrawer() { document.getElementById("drawerBackdrop").classList.add("hidden"); }

function saveTaskDrawer(id) {
  const t = state.db.tasks.find((x) => x.id === id); if (!t) return;
  const wasDone = !!t.done; t.start_time = document.getElementById("mSt").value; t.end_time = document.getElementById("mEn").value;
  t.done = Number(document.getElementById("mDone").value); t.notes = document.getElementById("mNotes").value;
  const rawAct = document.getElementById("mAct").value;
  if (rawAct !== "") t.actual_hrs = Math.round(Number(rawAct) * 100) / 100;
  else if (t.start_time && t.end_time) { const [h1,m1] = t.start_time.split(":").map(Number), [h2,m2] = t.end_time.split(":").map(Number); let m = (h2 * 60 + m2) - (h1 * 60 + m1); if (m < 0) m += 1440; t.actual_hrs = Math.round((m / 60) * 100) / 100; }
  if (!wasDone && t.done) burstConfetti();
  persist(); closeDrawer(); toast(t.done && !wasDone ? "✓ Completed! +25 XP" : "✓ Log saved!"); refreshAll();
}

function openCmdPalette() { document.getElementById("cmdBackdrop").classList.remove("hidden"); const inp = document.getElementById("cmdInput"); inp.value = ""; renderCmdResults(""); setTimeout(() => inp.focus(), 30); }
function closeCmdPalette() { document.getElementById("cmdBackdrop").classList.add("hidden"); }

function renderCmdResults(q) {
  const term = q.trim().toLowerCase(), items = [];
  [
    { label: "Today Spatial HUD, 3D Sphere, Mission Rail & Co-Pilot", meta: "Key 1", act: "closeCmdPalette();switchView('hub')" },
    { label: "Open Deep Work Zen Mode (25m + Sound)", meta: "Focus", act: "closeCmdPalette();openZenOverlay()" },
    { label: "72-Week Holographic Matrix & Skill Graph", meta: "Key 2", act: "closeCmdPalette();switchView('roadmap')" },
    { label: "Live CRM SQL & Pandas Sandbox", meta: "AI Labs", act: "closeCmdPalette();state.proveTab='sql';switchView('prove')" },
    { label: "Transformer Attention, Grad Overfit & QLoRA Lab", meta: "AI Labs", act: "closeCmdPalette();state.proveTab='tensor';switchView('prove')" },
    { label: "Live RAG & Eval Pipeline Simulator (CRM RBAC)", meta: "AI Labs", act: "closeCmdPalette();state.proveTab='rag';switchView('prove')" },
    { label: "4 Hybrid Architecture Builds", meta: "Key 3", act: "closeCmdPalette();state.proveTab='projects';switchView('prove')" },
    { label: "6 Rule-of-Proof Exit Gate Vault", meta: "AI Labs", act: "closeCmdPalette();state.proveTab='gates';switchView('prove')" },
    { label: "Auto-Graded AI Mock Interview Arena (Voice/Text)", meta: "Practice", act: "closeCmdPalette();state.practiceTab='mock';switchView('practice')" },
    { label: "3D Interview Flashcard Arena (Spacebar Flip)", meta: "Practice", act: "closeCmdPalette();state.practiceTab='cards';switchView('practice')" },
    { label: "LeetCode Cards (159) & 18 Architecture Blueprints", meta: "Key 4", act: "closeCmdPalette();state.practiceTab='dsa';switchView('practice')" },
    { label: "LinkedIn Banner PNG Generator & Habit Rings", meta: "Key 5", act: "closeCmdPalette();state.careerTab='brand';switchView('career')" },
    { label: "₹42–70L Offer Pipeline & CTC Visualizer", meta: "Career", act: "closeCmdPalette();state.careerTab='pipeline';switchView('career')" },
    { label: `Open Spatial Theme Studio (${THEMES.length} Themes)`, meta: "Key T", act: "closeCmdPalette();openThemePicker()" },
    { label: "Toggle Night Vision / Day Prism Theme", meta: "Key D", act: "closeCmdPalette();document.getElementById('btnTheme').click()" },
    ...THEMES.map((thObj) => ({ label: `Theme: ${thObj.icon} ${thObj.name} (${thObj.cat})`, meta: `${THEMES.length} Themes`, act: `closeCmdPalette();applyAccent('${thObj.id}', true)` })),
  ].filter((x) => !term || x.label.toLowerCase().includes(term) || x.meta.toLowerCase().includes(term)).forEach((x) => items.push(x));
  if (term.length >= 2) {
    state.db.tasks.filter((t) => `${t.topic} ${t.description}`.toLowerCase().includes(term)).slice(0, 8).forEach((t) => items.push({ label: `W${String(t.week).padStart(2,"0")} · ${t.topic}`, meta: t.category, act: `closeCmdPalette();state.rmPhase=${t.phase};state.rmWeek=${t.week};state.rmQ='';switchView('roadmap');openTaskDrawer(${t.id})` }));
    state.db.leetcode.filter((l) => l.problem.toLowerCase().includes(term)).slice(0, 5).forEach((l) => items.push({ label: `LeetCode: ${l.problem}`, meta: l.pattern, act: `closeCmdPalette();state.practiceTab='dsa';switchView('practice');openLCModal(${l.id})` }));
  }
  document.getElementById("cmdResults").innerHTML = items.length > 0 ? items.map((x) => `<button class="cmd-item" onclick="${x.act}"><span>${esc(x.label)}</span><span class="badge">${esc(x.meta)}</span></button>`).join("") : `<div class="small muted" style="padding:12px;">No matches found for "${esc(q)}".</div>`;
}

function copyText(idx, kind) {
  const bk = state.db.brand_kit; let txt = "";
  if (kind === "headline") txt = bk.headlines[idx].text; else if (kind === "about") txt = bk.about_section; else if (kind === "skills") txt = bk.skills_order; else if (kind === "post1") txt = bk.post1_template; else if (kind === "outreach") txt = bk.outreach_template; else if (kind === "exp") txt = Array.isArray(bk.experience_bullets) ? bk.experience_bullets.map((b) => `• ${b}`).join("\n") : String(bk.experience_bullets || "");
  navigator.clipboard.writeText(txt).then(() => toast("📋 Copied to clipboard!"));
}

function toggleProfileCheck(id) { const item = state.db.brand_kit.profile_checklist.find((x) => x.id === id); if (item) { item.done = item.done ? 0 : 1; persist(); renderCareer(); } }
function bumpMarketing(key, delta) { state.db.marketing_weekly[key] = Math.max(0, (state.db.marketing_weekly[key] || 0) + delta); persist(); renderCareer(); }

function startTaskTimer(id, pomodoroMins = 0) {
  const t = state.db.tasks.find((x) => x.id === id); if (!t) return;
  const now = new Date(); if (!t.start_time) t.start_time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  state.db.active_timer = { task_id: id, started_at: now.toISOString(), target_mins: pomodoroMins || 0 };
  persist(); toast(pomodoroMins ? `🍅 ${pomodoroMins}m Sprint started!` : "⏱ Focus session started!"); refreshAll();
}

function toggleTask(id, ev) {
  const t = state.db.tasks.find((x) => x.id === id); if (!t) return;
  t.done = t.done ? 0 : 1;
  if (t.done && t.actual_hrs == null) t.actual_hrs = t.planned_hrs; else if (!t.done && !t.start_time) t.actual_hrs = null;
  if (t.done) { if (ev && ev.clientX) burstConfetti(ev.clientX, ev.clientY); else burstConfetti(); toast("✓ Completed! +25 XP"); } else toast("Marked pending.");
  persist(); refreshAll();
}

function openModal(title, html, wide = false) {
  document.querySelector(".modal-card")?.classList.toggle("is-wide", !!wide);
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}
function closeModal() { document.querySelector(".modal-card")?.classList.remove("is-wide"); document.getElementById("modalBackdrop").classList.add("hidden"); }

function openProjectModal(id) {
  const p = state.db.projects.find((x) => x.id === id); if (!p) return;
  openModal(`${p.id}: ${p.name}`, `<div class="form-field"><label>Status</label><select id="pjSt">${["Not started","In progress","Shipped","Deployed"].map(s=>`<option value="${s}" ${p.status===s?"selected":""}>${s}</option>`).join("")}</select></div><div class="form-field"><label>Actual Eval / Benchmark Numbers</label><input type="text" id="pjAct" placeholder="e.g. Recall@5: 0.62 -> 0.81" value="${esc(p.actual_metric)}" /></div><div class="form-field"><label>GitHub Repo URL</label><input type="text" id="pjRepo" value="${esc(p.repo_url)}" /></div><div class="form-field"><label>Live Demo / Video URL</label><input type="text" id="pjDemo" value="${esc(p.demo_url)}" /></div><div class="form-field"><label>Published Article URL</label><input type="text" id="pjArt" value="${esc(p.article_url)}" /></div><div class="modal-actions"><button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveProjectModal('${esc(p.id)}')">Save</button></div>`);
}
function saveProjectModal(id) {
  const p = state.db.projects.find((x) => x.id === id); if (!p) return;
  p.status = document.getElementById("pjSt").value; p.actual_metric = document.getElementById("pjAct").value; p.repo_url = document.getElementById("pjRepo").value; p.demo_url = document.getElementById("pjDemo").value; p.article_url = document.getElementById("pjArt").value;
  if (p.status === "Shipped" || p.status === "Deployed") burstConfetti();
  persist(); closeModal(); toast("🚀 Project updated!"); refreshAll();
}

function openLCModal(id) {
  const r = id ? state.db.leetcode.find((x) => x.id === id) : { problem: "", pattern: state.db.dsa_patterns[0], difficulty: "Medium", date: isoToday(), solved_alone: "Yes", time_min: "", revisited: "", key_idea: "" };
  openModal(id ? `Log: ${r.problem}` : "Add DSA Problem", `<div class="form-field"><label>Problem Name</label><input type="text" id="lcN" value="${esc(r.problem)}" /></div><div class="form-grid"><div class="form-field"><label>Pattern</label><select id="lcP">${state.db.dsa_patterns.map(p=>`<option value="${esc(p)}" ${r.pattern===p?"selected":""}>${esc(p)}</option>`).join("")}</select></div><div class="form-field"><label>Difficulty</label><select id="lcD">${["Easy","Medium","Hard"].map(d=>`<option value="${d}" ${r.difficulty===d?"selected":""}>${d}</option>`).join("")}</select></div><div class="form-field"><label>Date</label><input type="date" id="lcDt" value="${esc(r.date || isoToday())}" /></div><div class="form-field"><label>Solved Alone?</label><select id="lcA"><option value="" ${!r.solved_alone?"selected":""}>Not yet</option><option value="Yes" ${r.solved_alone==="Yes"?"selected":""}>Yes</option><option value="No (used hint)" ${r.solved_alone==="No (used hint)"?"selected":""}>No (used hint)</option></select></div><div class="form-field"><label>Time (mins)</label><input type="number" id="lcT" value="${r.time_min ?? ""}" /></div><div class="form-field"><label>Revisited (+7d)?</label><select id="lcR"><option value="" ${!r.revisited?"selected":""}>Pending</option><option value="Yes" ${r.revisited==="Yes"?"selected":""}>Yes</option><option value="No" ${r.revisited==="No"?"selected":""}>No</option></select></div></div><div class="form-field"><label>Key Idea / Complexity</label><textarea id="lcK" rows="2">${esc(r.key_idea)}</textarea></div><div class="modal-actions"><button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveLC(${id ?? "null"})">Save</button></div>`);
}
function saveLC(id) {
  const dt = document.getElementById("lcDt").value;
  const obj = { problem: document.getElementById("lcN").value, pattern: document.getElementById("lcP").value, difficulty: document.getElementById("lcD").value, date: dt, solved_alone: document.getElementById("lcA").value, time_min: document.getElementById("lcT").value ? Number(document.getElementById("lcT").value) : null, revisited: document.getElementById("lcR").value, revisit_date: dt ? addDays(dt, 7) : "", key_idea: document.getElementById("lcK").value };
  if (id) Object.assign(state.db.leetcode.find((x) => x.id === id), obj); else { const nid = state.db.leetcode.reduce((m, x) => Math.max(m, x.id), 0) + 1; state.db.leetcode.unshift({ id: nid, topic_detail: obj.pattern, ...obj }); }
  if (obj.solved_alone) burstConfetti();
  persist(); closeModal(); toast("⚡ Saved!"); refreshAll();
}
function markLCRevised(id) { const r = state.db.leetcode.find((x) => x.id === id); if (r) { r.revisited = "Yes"; burstConfetti(); persist(); toast("✓ Marked revised!"); refreshAll(); } }

function openSDModal(id) {
  const s = state.db.sysdesign.find((x) => x.id === id); if (!s) return;
  openModal(`Architecture Drill — ${s.id}: ${s.name}`, `<div class="copy-box" style="margin-bottom:12px;"><div class="small" style="margin-bottom:6px;"><strong>6-Pillar Mock Checklist (Verify Out Loud Before Saving):</strong></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:12px;" class="muted"><span>• P95 Latency &amp; Caching</span><span>• Cost Routing &amp; Batching</span><span>• Eval Metrics &amp; Guardrails</span><span>• RBAC / Prompt Security</span><span>• Tracing &amp; Telemetry</span><span>• Fallbacks &amp; Scale Bottlenecks</span></div></div><div class="form-grid"><div class="form-field"><label>Practiced?</label><select id="sdP"><option value="No" ${s.practiced==="No"?"selected":""}>No</option><option value="Yes" ${s.practiced==="Yes"?"selected":""}>Yes</option></select></div><div class="form-field"><label>Mocked Aloud?</label><select id="sdM"><option value="No" ${s.mocked==="No"?"selected":""}>No</option><option value="Yes" ${s.mocked==="Yes"?"selected":""}>Yes</option></select></div></div><div class="form-field"><label>Confidence (1-5)</label><select id="sdC"><option value="">--</option>${[1,2,3,4,5].map(n=>`<option value="${n}" ${s.confidence===n?"selected":""}>${n}/5</option>`).join("")}</select></div><div class="form-field"><label>Trade-Off Notes</label><textarea id="sdN" rows="3">${esc(s.notes)}</textarea></div><div class="modal-actions"><button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="saveSD('${esc(s.id)}')">Save</button></div>`);
}
function saveSD(id) {
  const s = state.db.sysdesign.find((x) => x.id === id);
  if (s) { s.practiced = document.getElementById("sdP").value; s.mocked = document.getElementById("sdM").value; s.confidence = document.getElementById("sdC").value ? Number(document.getElementById("sdC").value) : null; s.notes = document.getElementById("sdN").value; if (s.practiced === "Yes") burstConfetti(); persist(); closeModal(); toast("✓ Saved!"); refreshAll(); }
}

function openPipelineModal(id) {
  const p = id ? state.db.pipeline.find((x) => x.id === id) : { company: "", tier: "Tier 3: GCC (Pune/BLR/HYD)", role: "GenAI / AI Application Engineer", contact: "", date_sent: isoToday(), stage: "Target", offer_lpa: "", next_action: "" };
  openModal(id ? `Edit: ${p.company}` : "Add Target Company", `<div class="form-grid"><div class="form-field"><label>Company</label><input type="text" id="ppCo" value="${esc(p.company)}" /></div><div class="form-field"><label>Employer Tier</label><select id="ppTr">${["Tier 1: Global Tech / AI Lab","Tier 2: Funded AI Startup","Tier 3: GCC (Pune/BLR/HYD)","Tier 4: SF Partner (Fallback)"].map(t=>`<option value="${t}" ${p.tier===t?"selected":""}>${t}</option>`).join("")}</select></div><div class="form-field"><label>Target Role</label><select id="ppRl">${["GenAI / LLM Engineer","AI Application Engineer","Full Stack AI Engineer","ML + GenAI Engineer","Agentforce / AI Dev (Entry)"].map(r=>`<option value="${r}" ${p.role===r?"selected":""}>${r}</option>`).join("")}</select></div><div class="form-field"><label>Contact / Referral</label><input type="text" id="ppCt" value="${esc(p.contact)}" /></div><div class="form-field"><label>Date Sent</label><input type="date" id="ppDt" value="${esc(p.date_sent)}" /></div><div class="form-field"><label>Stage</label><select id="ppSt">${["Target","Applied","Referral Asked","Screen","Tech/Coding","SysDesign","Final Loop","Offer","Signed","Rejected"].map(s=>`<option value="${s}" ${p.stage===s?"selected":""}>${s}</option>`).join("")}</select></div><div class="form-field"><label>Offer (LPA)</label><input type="number" step="0.5" id="ppLpa" value="${p.offer_lpa}" /></div><div class="form-field"><label>Next Step</label><input type="text" id="ppNx" value="${esc(p.next_action)}" /></div></div><div class="modal-actions"><button class="btn btn-outline" onclick="closeModal()">Cancel</button><button class="btn btn-primary" onclick="savePipe(${id ?? "null"})">Save</button></div>`);
}
function savePipe(id) {
  const co = document.getElementById("ppCo").value.trim(); if (!co) { toast("Enter company name"); return; }
  const obj = { company: co, tier: document.getElementById("ppTr").value, role: document.getElementById("ppRl").value, contact: document.getElementById("ppCt").value, date_sent: document.getElementById("ppDt").value, stage: document.getElementById("ppSt").value, offer_lpa: document.getElementById("ppLpa").value ? Number(document.getElementById("ppLpa").value) : 0, next_action: document.getElementById("ppNx").value };
  if (id) Object.assign(state.db.pipeline.find((x) => x.id === id), obj); else { const nid = state.db.pipeline.reduce((m, x) => Math.max(m, x.id), 0) + 1; state.db.pipeline.unshift({ id: nid, ...obj }); }
  if (obj.stage === "Offer" || obj.stage === "Signed") burstConfetti();
  persist(); closeModal(); toast("💼 Pipeline saved!"); refreshAll();
}
function delPipe(id) { state.db.pipeline = state.db.pipeline.filter((x) => x.id !== id); persist(); toast("Removed."); refreshAll(); }

function saveSettings() { state.db.settings.start_date = document.getElementById("setStart").value; state.db.settings.weekly_hrs_target = Number(document.getElementById("setHrs").value || 20); state.db.settings.floor_lpa = Number(document.getElementById("setFloor").value || 22); state.db.settings.target_lpa = Number(document.getElementById("setTarget").value || 42); persist(); toast("⚙ Settings saved!"); refreshAll(); }

function dlBlob(txt, mime, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: mime })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
function exportJSON() { dlBlob(JSON.stringify(state.db, null, 2), "application/json", "hybrid_aiml_72w_backup.json"); toast("⬇ Backup downloaded!"); }
function exportCSV() { const s = state.db.settings.start_date || "2026-12-28", q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`, rows = [["#","Phase","Week","Day","Date","Category","Topic","Task","PlannedHrs","Done","ActualHrs","Notes"].join(",")]; for (const t of state.db.tasks) rows.push([t.id, t.phase, t.week, t.day_name, addDays(s, t.day_offset), t.category, t.topic, t.description, t.planned_hrs, t.done ? "Yes" : "No", t.actual_hrs ?? "", t.notes].map(q).join(",")); dlBlob(rows.join("\n"), "text/csv", "Hybrid_ML_GenAI_72Week_Roadmap.csv"); toast("⬇ CSV exported!"); }
function importJSON(ev) { const f = ev.target.files && ev.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const p = JSON.parse(String(r.result)); if (!p || !Array.isArray(p.tasks)) throw new Error("Invalid backup"); state.db = p; persist(); toast("✓ Backup restored!"); refreshAll(); } catch (e) { toast("Invalid JSON: " + e.message); } }; r.readAsText(f); }

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".nav-pill").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  document.getElementById("btnTheme").addEventListener("click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true));
  document.getElementById("btnAccent").addEventListener("click", openThemePicker);
  document.getElementById("btnDrawerClose").addEventListener("click", closeDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", (e) => { if (e.target.id === "drawerBackdrop") closeDrawer(); });
  document.getElementById("btnModalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => { if (e.target.id === "modalBackdrop") closeModal(); });
  document.getElementById("btnCmdOpen").addEventListener("click", openCmdPalette);
  document.getElementById("btnCmdClose").addEventListener("click", closeCmdPalette);
  document.getElementById("cmdBackdrop").addEventListener("click", (e) => { if (e.target.id === "cmdBackdrop") closeCmdPalette(); });
  document.getElementById("cmdInput").addEventListener("input", (e) => renderCmdResults(e.target.value));

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmdPalette(); return; }
    if (e.key === "Escape") { closeZenOverlay(); closeCmdPalette(); closeDrawer(); closeModal(); return; }
    const tag = (document.activeElement?.tagName || "").toLowerCase(); if (["input", "textarea", "select"].includes(tag)) return;
    if (e.key === " " && state.activeView === "practice" && state.practiceTab === "cards") { e.preventDefault(); state.cardFlipped = !state.cardFlipped; renderPractice(); return; }
    if (e.key === "ArrowRight" && state.activeView === "practice" && state.practiceTab === "cards") { state.cardIdx += 1; state.cardFlipped = false; renderPractice(); return; }
    if (e.key === "ArrowLeft" && state.activeView === "practice" && state.practiceTab === "cards") { state.cardIdx -= 1; state.cardFlipped = false; renderPractice(); return; }
    if (e.key.toLowerCase() === "d") document.getElementById("btnTheme").click();
    if (e.key.toLowerCase() === "t") cycleNextTheme();
    const map = { "1": "hub", "2": "roadmap", "3": "prove", "4": "practice", "5": "career" }; if (map[e.key]) switchView(map[e.key]);
  });

  document.getElementById("btnTimerDone").addEventListener("click", () => {
    const at = state.db.active_timer; if (!at) return; const t = state.db.tasks.find((x) => x.id === at.task_id);
    if (t) { const now = new Date(), el = Math.max(0.02, Math.round(((now.getTime() - new Date(at.started_at).getTime()) / 3600000) * 100) / 100); t.actual_hrs = Math.round(((t.actual_hrs || 0) + el) * 100) / 100; t.end_time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`; t.done = 1; }
    setAudioMode("off"); state.db.active_timer = null; closeZenOverlay(); burstConfetti(); persist(); toast("🎉 Completed! +25 XP"); refreshAll();
  });
  document.getElementById("btnTimerPause").addEventListener("click", () => {
    const at = state.db.active_timer; if (!at) return; const t = state.db.tasks.find((x) => x.id === at.task_id);
    if (t) { const now = new Date(), el = Math.max(0.02, Math.round(((now.getTime() - new Date(at.started_at).getTime()) / 3600000) * 100) / 100); t.actual_hrs = Math.round(((t.actual_hrs || 0) + el) * 100) / 100; t.end_time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`; }
    setAudioMode("off"); state.db.active_timer = null; closeZenOverlay(); persist(); toast("⏸ Session hours saved!"); refreshAll();
  });
  document.getElementById("btnTimerCancel").addEventListener("click", () => {
    const at = state.db.active_timer; if (at) { const t = state.db.tasks.find((x) => x.id === at.task_id); if (t && !t.end_time && t.actual_hrs == null) t.start_time = ""; state.db.active_timer = null; persist(); }
    setAudioMode("off"); closeZenOverlay(); toast("Timer cancelled."); refreshAll();
  });

  boot().catch((e) => { console.error(e); toast("Error loading portal: " + e.message); });
});
