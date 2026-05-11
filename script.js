const PARTS = {
  water_tank: {
    name: "Water Reservoir", num: "01", role: "Cold water supply",
    icon: "💧", color: "#6ecff6", colorDark: "#2a8fc4",
    shape: { type: "rect", x: 120, y: 90, w: 110, h: 200, rx: 8 },
    label: { x: 175, y: 80 },
    stats: [{ label: "Capacity", value: "2.2 L typical" }, { label: "Material", value: "BPA-free plastic" }, { label: "Temp in", value: "15–25°C" }, { label: "Refill", value: "Daily" }],
    related: ["pump", "boiler"],
    tips: ["Use filtered water to reduce scale", "Empty if not used for days"],
    specs: { pressure: "Atmospheric", temp: "Ambient", material: "Plastic / SS" },
  },
  pump: {
    name: "Vibratory Pump", num: "02", role: "Pressurizes water to 9 bar",
    icon: "⚡", color: "#9ca3af", colorDark: "#4b5563",
    shape: { type: "rect", x: 130, y: 420, w: 90, h: 70, rx: 6 },
    label: { x: 175, y: 410 },
    stats: [{ label: "Pressure", value: "9 bar (130 psi)" }, { label: "Type", value: "Vibratory / rotary" }, { label: "Flow rate", value: "~8 ml/s" }, { label: "Noise", value: "Moderate" }],
    related: ["water_tank", "boiler", "solenoid"],
    tips: ["Replace every 2–3 years on heavy use", "Silent rotary pumps exist on prosumer machines"],
    specs: { pressure: "9 bar", power: "52W typical", lifespan: "2–5 years" },
  },
  boiler: {
    name: "Thermoblock / Boiler", num: "03", role: "Heats water to brew & steam temp",
    icon: "🔥", color: "#ef4444", colorDark: "#991b1b",
    shape: { type: "rect", x: 320, y: 220, w: 280, h: 180, rx: 12 },
    label: { x: 460, y: 205 },
    stats: [{ label: "Brew temp", value: "90–96°C" }, { label: "Steam temp", value: "120–130°C" }, { label: "Volume", value: "Single / dual boiler" }, { label: "Heat-up", value: "30s–8 min" }],
    related: ["heating_element", "pid_controller", "group_head"],
    tips: ["Descale regularly based on water hardness", "Dual boilers allow simultaneous brew + steam"],
    specs: { brewTemp: "93°C target", steamTemp: "125°C", material: "Brass / SS / Al" },
  },
  heating_element: {
    name: "Heating Element", num: "04", role: "Converts electricity to heat",
    icon: "🌡", color: "#f97316", colorDark: "#c2410c",
    shape: { type: "rect", x: 360, y: 300, w: 200, h: 24, rx: 4 },
    label: { x: 460, y: 290 },
    stats: [{ label: "Power", value: "1200–1900W" }, { label: "Type", value: "Immersion coil" }, { label: "Material", value: "Incoloy / copper" }, { label: "Safety", value: "Thermal fuse" }],
    related: ["boiler", "pid_controller"],
    tips: ["Never run dry — damages element", "Scale buildup reduces efficiency"],
    specs: { wattage: "1400W avg", voltage: "120V / 230V" },
  },
  pid_controller: {
    name: "PID / Thermostat", num: "05", role: "Maintains precise temperature",
    icon: "🎛", color: "#a78bfa", colorDark: "#6d28d9",
    shape: { type: "rect", x: 380, y: 195, w: 80, h: 40, rx: 6 },
    label: { x: 420, y: 185 },
    stats: [{ label: "Accuracy", value: "±0.5°C (PID)" }, { label: "Response", value: "Proportional control" }, { label: "Display", value: "LED / digital" }, { label: "Preset", value: "Single / multi" }],
    related: ["boiler", "heating_element"],
    tips: ["PID reduces temperature surfing vs. thermostats", "Pre-infuse settings on advanced PIDs"],
    specs: { type: "PID / bimetallic", accuracy: "±0.5–2°C" },
  },
  steam_wand: {
    name: "Steam Wand", num: "06", role: "Steams milk via dry steam",
    icon: "☁", color: "#e5e7eb", colorDark: "#9ca3af",
    shape: { type: "path", d: "M 280 340 L 200 340 L 180 400 L 190 410 L 210 350 L 280 350 Z" },
    label: { x: 175, y: 325 },
    stats: [{ label: "Steam temp", value: "120–130°C" }, { label: "Pressure", value: "1–1.5 bar" }, { label: "Tip holes", value: "1–4 hole" }, { label: "Material", value: "Stainless steel" }],
    related: ["steam_valve", "boiler"],
    tips: ["Purge before and after steaming", "Wipe immediately to prevent milk buildup"],
    specs: { steamPressure: "1.2 bar", tip: "2-hole standard" },
  },
  steam_valve: {
    name: "Steam Valve", num: "07", role: "Routes steam to wand",
    icon: "🔀", color: "#78716c", colorDark: "#44403c",
    shape: { type: "circle", cx: 290, cy: 335, r: 18 },
    label: { x: 290, y: 310 },
    stats: [{ label: "Type", value: "Manual knob / solenoid" }, { label: "Seal", value: "PTFE gasket" }, { label: "Maintenance", value: "Rebuild annually" }, { label: "Leak test", value: "When cool" }],
    related: ["steam_wand", "boiler"],
    tips: ["Replace gaskets if leaking at rest", "Don't force knob when pressurized"],
    specs: { type: "Manual / auto", material: "Brass body" },
  },
  group_head: {
    name: "Group Head", num: "08", role: "Interfaces boiler with portafilter",
    icon: "⭕", color: "#b87333", colorDark: "#7c4a1e",
    shape: { type: "rect", x: 480, y: 380, w: 160, h: 90, rx: 10 },
    label: { x: 560, y: 370 },
    stats: [{ label: "Type", value: "E61 / saturated / semi" }, { label: "Temp stability", value: "High on saturated" }, { label: "Diameter", value: "58mm standard" }, { label: "Pre-infusion", value: "Optional" }],
    related: ["portafilter", "gasket", "shower_screen", "solenoid"],
    tips: ["Backflush weekly with cafiza", "E61 groups need 20+ min warm-up"],
    specs: { diameter: "58mm", type: "Semi-saturated", material: "Brass / chrome" },
  },
  portafilter: {
    name: "Portafilter", num: "09", role: "Holds basket; locks into group",
    icon: "🔧", color: "#92400e", colorDark: "#451a03",
    shape: { type: "path", d: "M 500 470 L 620 470 L 640 520 L 620 560 L 500 560 L 480 520 Z" },
    label: { x: 560, y: 580 },
    stats: [{ label: "Size", value: "58mm standard" }, { label: "Spouts", value: "Single / double" }, { label: "Weight", value: "300–600g (pro)" }, { label: "Handle", value: "Wood / resin" }],
    related: ["basket", "group_head"],
    tips: ["Warm portafilter before locking in", "Bottomless reveals channeling"],
    specs: { diameter: "58mm", spouts: "Double", material: "Chrome brass" },
  },
  basket: {
    name: "Filter Basket", num: "10", role: "Holds coffee grounds",
    icon: "🫘", color: "#d97706", colorDark: "#92400e",
    shape: { type: "rect", x: 520, y: 485, w: 80, h: 35, rx: 4 },
    label: { x: 560, y: 478 },
    stats: [{ label: "Dose", value: "16–20g double" }, { label: "Holes", value: "300+ micro-perforations" }, { label: "Types", value: "Pressurized / non-press" }, { label: "Precision", value: "VST / IMS options" }],
    related: ["portafilter", "shower_screen"],
    tips: ["Match basket to dose (18g, 20g)", "Non-pressurized for real espresso"],
    specs: { dose: "18g", holes: "715 (VST 18g)", material: "SS" },
  },
  shower_screen: {
    name: "Shower Screen", num: "11", role: "Distributes water evenly over puck",
    icon: "🚿", color: "#cbd5e1", colorDark: "#64748b",
    shape: { type: "rect", x: 510, y: 395, w: 100, h: 12, rx: 2 },
    label: { x: 560, y: 388 },
    stats: [{ label: "Pattern", value: "Hex / circular holes" }, { label: "Thickness", value: "1–1.5mm" }, { label: "Clogging", value: "Clean weekly" }, { label: "Upgrade", value: "Nanotech coated" }],
    related: ["group_head", "basket"],
    tips: ["Remove and soak in cafiza monthly", "Uneven holes cause channeling"],
    specs: { diameter: "57mm", material: "SS", holeCount: "~100" },
  },
  gasket: {
    name: "Group Gasket", num: "12", role: "Seals portafilter to group head",
    icon: "⬤", color: "#374151", colorDark: "#111827",
    shape: { type: "rect", x: 505, y: 418, w: 110, h: 10, rx: 2 },
    label: { x: 680, y: 420 },
    stats: [{ label: "Material", value: "Silicone / rubber" }, { label: "Lifespan", value: "6–12 months" }, { label: "Size", value: "58mm OD" }, { label: "Signs", value: "Leaking, hard lock" }],
    related: ["group_head", "portafilter"],
    tips: ["Replace when portafilter locks too far", "Use food-safe silicone only"],
    specs: { material: "Silicone", diameter: "58mm", hardness: "70 shore" },
  },
  solenoid: {
    name: "Brew Solenoid", num: "13", role: "Opens/closes brew water path",
    icon: "🔌", color: "#6366f1", colorDark: "#3730a3",
    shape: { type: "rect", x: 400, y: 400, w: 50, h: 45, rx: 4 },
    label: { x: 425, y: 390 },
    stats: [{ label: "Voltage", value: "12V / 230V AC" }, { label: "Response", value: "<50 ms" }, { label: "Function", value: "Auto stop shot" }, { label: "Click", value: "Audible at end" }],
    related: ["pump", "group_head", "boiler"],
    tips: ["Clean valve seat during descale", "Stuck open = continuous flow"],
    specs: { voltage: "230V AC", type: "3-way", response: "40ms" },
  },
  pressure_gauge: {
    name: "Brew Pressure Gauge", num: "14", role: "Displays pump pressure at group",
    icon: "📊", color: "#fbbf24", colorDark: "#b45309",
    shape: { type: "circle", cx: 620, cy: 260, r: 35 },
    label: { x: 620, y: 220 },
    stats: [{ label: "Range", value: "0–16 bar" }, { label: "Target", value: "9 bar at group" }, { label: "Type", value: "Vibration dampened" }, { label: "OPV", value: "Over-pressure valve" }],
    related: ["pump", "group_head"],
    tips: ["9 bar at gauge ≠ 9 at puck (pressure drop)", "OPV adjusts max pressure"],
    specs: { range: "0–16 bar", accuracy: "±5%", dial: "52mm" },
  },
  drip_tray: {
    name: "Drip Tray", num: "15", role: "Catches spillage & rinse water",
    icon: "📥", color: "#57534e", colorDark: "#292524",
    shape: { type: "rect", x: 380, y: 580, w: 380, h: 50, rx: 8 },
    label: { x: 570, y: 650 },
    stats: [{ label: "Capacity", value: "200–400 ml" }, { label: "Material", value: "SS / plastic" }, { label: "Grate", value: "Removable" }, { label: "Clean", value: "Daily rinse" }],
    related: ["group_head", "portafilter"],
    tips: ["Empty before overflow", "Some trays have float indicator"],
    specs: { capacity: "300ml", material: "Stainless steel" },
  },
};

const BREW_PHASES = [
  { id: "idle", name: "Idle", pressure: 0, temp: 25, pct: 0 },
  { id: "heat", name: "Heating", pressure: 0, temp: 93, pct: 15 },
  { id: "preinfuse", name: "Pre-infusion", pressure: 3, temp: 93, pct: 30 },
  { id: "extract", name: "Extraction", pressure: 9, temp: 93, pct: 70 },
  { id: "finish", name: "Finish", pressure: 0, temp: 93, pct: 100 },
];

const HERO_METRICS = [
  { value: "9 bar", label: "Brew pressure" },
  { value: "93°C", label: "Brew temp" },
  { value: "25–30s", label: "Shot time" },
  { value: "1:2", label: "Brew ratio" },
  { value: "15", label: "Components" },
  { value: "1400W", label: "Power" },
];

const SCIENCE = [
  { title: "Solubility", text: "Hot pressurized water dissolves acids, sugars, and oils from coffee — roughly 18–22% extraction yield is ideal." },
  { title: "Pressure", text: "9 bar emulsifies oils into crema. Too high → over-extraction bitterness; too low → sour under-extraction." },
  { title: "Temperature", text: "93°C balances sweetness and acidity. Light roasts often prefer 94–96°C; dark roasts 88–92°C." },
  { title: "Grind size", text: "Fine grind increases surface area. Espresso grind is ~300–400 microns — adjust for 25–30s shots." },
];

const MAINTENANCE = [
  { freq: "Daily", task: "Empty drip tray, wipe steam wand, flush group" },
  { freq: "Weekly", task: "Backflush with detergent, clean shower screen" },
  { freq: "Monthly", task: "Descale if needed, inspect gasket" },
  { freq: "Quarterly", task: "Replace water filter, deep clean burrs (grinder)" },
  { freq: "Yearly", task: "Replace gasket, inspect pump, full descale" },
];

const DEBUG = [
  { symptom: "No crema", fix: "Check freshness, grind fineness, pressure, and temperature." },
  { symptom: "Bitter / burnt taste", fix: "Grind coarser, lower temp, or shorten shot time." },
  { symptom: "Sour / weak shot", fix: "Grind finer, increase dose, or raise temperature." },
  { symptom: "Leaking at group", fix: "Replace gasket; check portafilter lock position." },
  { symptom: "Pump very loud", fix: "Check water level, air lock, or failing pump." },
  { symptom: "No steam pressure", fix: "Verify boiler temp, steam valve, and tip clogging." },
];

const HISTORY = [
  { year: "1884", title: "Angelo Moriondo", text: "Patents the first bulk espresso machine in Turin, Italy." },
  { year: "1901", title: "Bezzera", text: "Luigi Bezzera patents a single-shot machine with portafilter." },
  { year: "1948", title: "Gaggia lever", text: "Achille Gaggia introduces lever machine — birth of modern crema." },
  { year: "1961", title: "Faema E61", text: "First pump-driven semi-automatic with heat-exchange group." },
  { year: "2000s", title: "PID revolution", text: "Affordable PID kits bring temperature stability to home baristas." },
  { year: "Today", title: "Prosumer boom", text: "Dual boilers, flow profiling, and smart scales enter home kitchens." },
];

const MACHINE_TYPES = [
  { name: "Manual Lever", pressure: "Human (6–9 bar)", temp: "Variable", skill: "Expert", price: "$$$" },
  { name: "Semi-Auto", pressure: "Pump 9 bar", temp: "Thermostat/PID", skill: "Intermediate", price: "$$" },
  { name: "Heat Exchange", pressure: "Pump 9 bar", temp: "HX brew/steam", skill: "Intermediate", price: "$$$" },
  { name: "Dual Boiler", pressure: "Pump 9 bar", temp: "Independent PID", skill: "Advanced", price: "$$$$" },
];

const JOURNEY = [
  { title: "Reservoir", text: "Cold water enters from tank" },
  { title: "Pump", text: "Pressurized to 9 bar" },
  { title: "Boiler", text: "Heated to 93°C" },
  { title: "Solenoid", text: "Valve opens brew path" },
  { title: "Group + Screen", text: "Water distributed evenly" },
  { title: "Basket + Puck", text: "Extraction into cup" },
];

const TOUR = Object.keys(PARTS).slice(0, 10).map((k) => ({
  part: k,
  msg: `${PARTS[k].name} — ${PARTS[k].role}`,
}));

const FLOW_PATHS = [
  { id: "main", points: "M 175 290 L 175 420 L 220 455 L 400 455 L 425 420 L 560 420 L 560 470", color: "#6ecff6" },
  { id: "steam", points: "M 460 320 L 290 320 L 190 400", color: "#e5e7eb" },
];

let activePart = null;
let brewPhase = 0;
let tourStep = 0;
let tourTimer = null;
let brewAnim = null;
let steamAnim = null;

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function initSteamBg() {
  const c = $("#steamCanvas");
  const ctx = c.getContext("2d");
  const puffs = Array.from({ length: 25 }, () => ({
    x: Math.random(), y: 1 + Math.random() * 0.2,
    r: Math.random() * 30 + 10, vy: Math.random() * 0.0004 + 0.0002,
    vx: (Math.random() - 0.5) * 0.0001, life: Math.random(),
  }));

  function resize() { c.width = innerWidth; c.height = innerHeight; }
  resize();
  addEventListener("resize", resize);

  (function loop() {
    ctx.clearRect(0, 0, c.width, c.height);
    puffs.forEach((p) => {
      p.y -= p.vy;
      p.x += p.vx;
      p.life += 0.008;
      if (p.y < -0.1) { p.y = 1.1; p.x = Math.random(); p.life = 0; }
      const alpha = Math.sin(p.life * Math.PI) * 0.08;
      ctx.beginPath();
      ctx.arc(p.x * c.width, p.y * c.height, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(loop);
  })();
}

function initHero() {
  $("#heroMetrics").innerHTML = HERO_METRICS.map(
    (m) => `<div class="metric-chip"><span class="metric-chip__val">${m.value}</span><span class="metric-chip__lbl">${m.label}</span></div>`
  ).join("");
}

function initPartsNav() {
  const rail = $("#partsRail");
  const list = $("#partsList");
  rail.innerHTML = list.innerHTML = "";
  Object.entries(PARTS).forEach(([k, p]) => {
    rail.innerHTML += `<button class="part-pill" data-part="${k}" type="button">${p.num}. ${p.name.split(" ")[0]}</button>`;
    list.innerHTML += `<button class="part-row" data-part="${k}" type="button"><span class="part-row__swatch" style="background:${p.color}"></span><span><span class="part-row__name">${p.name}</span><span class="part-row__sub">${p.role}</span></span><span class="part-row__num">${p.num}</span></button>`;
  });
  $$(".part-pill, .part-row").forEach((el) =>
    el.addEventListener("click", () => selectPart(el.dataset.part))
  );
}

function initSvgDefs() {
  const defs = $("#svgDefs");
  defs.innerHTML = `
    <linearGradient id="stageBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a1810"/><stop offset="100%" stop-color="#140c08"/>
    </linearGradient>
    <linearGradient id="frameGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#5c4033"/><stop offset="100%" stop-color="#2c1810"/>
    </linearGradient>
    <filter id="partGlow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  `;
  Object.entries(PARTS).forEach(([k, p]) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
    g.setAttribute("id", `grad-${k}`);
    g.setAttribute("x1", "0%"); g.setAttribute("y1", "0%"); g.setAttribute("x2", "100%"); g.setAttribute("y2", "100%");
    g.innerHTML = `<stop offset="0%" stop-color="${p.color}"/><stop offset="100%" stop-color="${p.colorDark || p.color}"/>`;
    defs.appendChild(g);
  });
}

function buildMachineFrame() {
  const frame = $("#machineFrame");
  frame.innerHTML = `
    <path d="M 100 60 L 780 60 L 820 680 L 80 680 Z" fill="url(#frameGrad)" opacity="0.85" stroke="#5c4033" stroke-width="2"/>
    <rect x="250" y="70" width="480" height="120" rx="12" fill="#1a100a" opacity="0.6"/>
    <text x="490" y="140" text-anchor="middle" fill="rgba(255,255,255,0.15)" font-size="48" font-family="Playfair Display">ESPRESSO</text>
    <rect x="350" y="560" width="300" height="15" rx="4" fill="#3d2b1f"/>
  `;
}

function createPartShape(key, p) {
  const s = p.shape;
  if (s.type === "rect")
    return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="${s.rx || 0}" fill="url(#grad-${key})"/>`;
  if (s.type === "circle")
    return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="url(#grad-${key})"/>`;
  return `<path d="${s.d}" fill="url(#grad-${key})"/>`;
}

function initMachineSvg() {
  initSvgDefs();
  buildMachineFrame();

  const partsG = $("#machineParts");
  const labelsG = $("#partLabels");
  const calloutsG = $("#calloutLines");
  const flowG = $("#flowPaths");

  Object.entries(PARTS).forEach(([key, p]) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "machine-part");
    g.setAttribute("data-part", key);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.innerHTML = createPartShape(key, p);
    partsG.appendChild(g);

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("class", "part-label");
    text.setAttribute("data-for", key);
    text.setAttribute("x", p.label.x);
    text.setAttribute("y", p.label.y);
    text.setAttribute("text-anchor", "middle");
    text.textContent = p.num;
    labelsG.appendChild(text);
  });

  FLOW_PATHS.forEach((fp) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", fp.points);
    path.setAttribute("stroke", fp.color);
    path.setAttribute("class", "flow-path is-visible");
    path.setAttribute("stroke-dasharray", "8 6");
    path.setAttribute("data-flow", fp.id);
    flowG.appendChild(path);
  });

  partsG.querySelectorAll(".machine-part").forEach((el) => {
    el.addEventListener("click", (e) => { e.stopPropagation(); stopTour(); selectPart(el.dataset.part); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectPart(el.dataset.part); }
    });
  });

  initSteamPlumes();
}

function initSteamPlumes() {
  const g = $("#steamPlumes");
  for (let i = 0; i < 5; i++) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    e.setAttribute("class", "steam-puff");
    e.setAttribute("cx", 185 + i * 8);
    e.setAttribute("cy", 400 - i * 5);
    e.setAttribute("rx", 12 + i * 3);
    e.setAttribute("ry", 8 + i * 2);
    e.style.animationDelay = `${i * 0.4}s`;
    g.appendChild(e);
  }
}

function initExploded() {
  $("#explodedGrid").innerHTML = Object.entries(PARTS).map(
    ([k, p]) => `<div class="exploded-card" data-part="${k}"><div class="exploded-card__icon">${p.icon}</div><div class="exploded-card__name">${p.name}</div></div>`
  ).join("");
  $$(".exploded-card").forEach((el) =>
    el.addEventListener("click", () => { selectPart(el.dataset.part); switchView("cutaway"); })
  );
}

function initBrewPhases() {
  $("#brewPhases").innerHTML = BREW_PHASES.slice(1).map(
    () => `<div class="phase-dot"></div>`
  ).join("");
}

function initJourney() {
  $("#journeySteps").innerHTML = JOURNEY.map(
    (j, i) => `<div class="journey-step"><span class="journey-step__num">${i + 1}</span><span><span class="journey-step__title">${j.title}</span><p class="journey-step__text">${j.text}</p></span></div>`
  ).join("");
}

function initCompare() {
  $("#compareMatrix").innerHTML = MACHINE_TYPES.map(
    (m) => `<div class="compare-col"><div class="compare-col__name">${m.name}</div><div class="compare-col__row">Pressure: ${m.pressure}</div><div class="compare-col__row">Temp: ${m.temp}</div><div class="compare-col__row">Skill: ${m.skill}</div><div class="compare-col__row">Price: ${m.price}</div></div>`
  ).join("");
}

function initLayerStack() {
  const layers = [
    { key: "water_tank", temp: "20°C" }, { key: "pump", temp: "20°C" }, { key: "boiler", temp: "93°C" },
    { key: "group_head", temp: "91°C" }, { key: "portafilter", temp: "88°C" }, { key: "basket", temp: "92°C" },
  ];
  $("#layerStack").innerHTML = layers.map((l) => {
    const p = PARTS[l.key];
    return `<div class="layer-bar" data-part="${l.key}"><span class="layer-bar__name">${p.name}</span><div class="layer-bar__track"><div class="layer-bar__fill" data-w="0" style="background:linear-gradient(90deg,${p.colorDark},${p.color})"></div></div><span class="layer-bar__temp">${l.temp}</span></div>`;
  }).join("");
  requestAnimationFrame(() => {
    $$(".layer-bar__fill").forEach((b, i) => { b.style.width = `${60 + i * 6}%`; });
  });
  $$(".layer-bar").forEach((el) => el.addEventListener("click", () => selectPart(el.dataset.part)));
}

function initVariables() {
  const vars = [
    { id: "dose", label: "Dose (g)", min: 14, max: 22, val: 18 },
    { id: "yield", label: "Yield (g)", min: 25, max: 45, val: 36 },
    { id: "time", label: "Time (s)", min: 20, max: 35, val: 28 },
  ];
  $("#variableSliders").innerHTML = vars.map(
    (v) => `<div class="var-row"><label><span>${v.label}</span><span id="val-${v.id}">${v.val}</span></label><input type="range" id="${v.id}" min="${v.min}" max="${v.max}" value="${v.val}"/></div>`
  ).join("");
  vars.forEach((v) => {
    $(`#${v.id}`).addEventListener("input", (e) => {
      $(`#val-${v.id}`).textContent = e.target.value;
      updateShotReadout();
    });
  });
  updateShotReadout();
}

function updateShotReadout() {
  const dose = +$("#dose").value;
  const yield_ = +$("#yield").value;
  const time = +$("#time").value;
  const ratio = (yield_ / dose).toFixed(1);
  $("#shotReadout").textContent = `Ratio 1:${ratio} · ${time}s · ${(yield_ / time).toFixed(1)} g/s flow`;
}

function initStaticPanels() {
  $("#scienceCards").innerHTML = SCIENCE.map(
    (s) => `<div class="science-card"><div class="science-card__title">${s.title}</div><p class="science-card__text">${s.text}</p></div>`
  ).join("");
  $("#maintList").innerHTML = MAINTENANCE.map(
    (m) => `<div class="maint-item"><div class="maint-item__freq">${m.freq}</div><div>${m.task}</div></div>`
  ).join("");
  $("#debugList").innerHTML = DEBUG.map(
    (d) => `<div class="debug-item"><div class="debug-item__symptom">${d.symptom}</div><p class="debug-item__fix">${d.fix}</p></div>`
  ).join("");
  $("#historyList").innerHTML = HISTORY.map(
    (h) => `<li><div class="history-list__year">${h.year}</div><div class="history-list__title">${h.title}</div><p class="history-list__text">${h.text}</p></li>`
  ).join("");
}

function selectPart(key) {
  if (!PARTS[key]) return;
  activePart = key;
  const p = PARTS[key];

  $$(".machine-part").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.part === key);
    el.classList.toggle("is-dimmed", el.dataset.part !== key);
  });
  $$(".part-label").forEach((el) => el.classList.toggle("is-visible", el.dataset.for === key));
  $$(".part-pill, .part-row, .exploded-card").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.part === key);
  });

  $("#partBadge").textContent = `Component ${p.num}`;
  $("#partTitle").textContent = p.name;
  $("#partRole").textContent = p.role;
  $("#partDescription").textContent = `${p.name} is essential to the espresso brewing system. ${p.role}.`;
  $("#partStats").innerHTML = p.stats.map(
    (s) => `<div class="stat-cell"><span class="stat-cell__label">${s.label}</span><span class="stat-cell__value">${s.value}</span></div>`
  ).join("");
  $("#relatedChips").innerHTML = p.related.map(
    (r) => `<button class="chip" data-part="${r}" type="button">${PARTS[r].name}</button>`
  ).join("");
  $("#relatedChips").querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => selectPart(c.dataset.part))
  );
  $("#tipList").innerHTML = p.tips.map((t) => `<li>${t}</li>`).join("");
  $("#relatedBlock").hidden = false;
  $("#tipsBlock").hidden = false;

  $("#specTable").innerHTML = Object.entries(p.specs).map(
    ([k, v]) => `<div class="spec-row"><span class="spec-row__key">${k.replace(/([A-Z])/g, " $1")}</span><span class="spec-row__val">${v}</span></div>`
  ).join("");

  $("#stageStatus").textContent = `${p.num} · ${p.name} — ${p.role}`;
  drawHeatChart();
  switchTab("overview");
}

function resetAll() {
  stopTour();
  if (brewAnim) cancelAnimationFrame(brewAnim);
  activePart = null;
  brewPhase = 0;
  $$(".machine-part").forEach((el) => el.classList.remove("is-active", "is-dimmed"));
  $$(".part-label").forEach((el) => el.classList.remove("is-visible"));
  $$(".part-pill, .part-row, .exploded-card").forEach((el) => el.classList.remove("is-active"));
  $("#partBadge").textContent = "Select a part";
  $("#partTitle").textContent = "Inside the Machine";
  $("#partRole").textContent = "";
  $("#partDescription").textContent = "A semi-automatic espresso machine transforms water into concentrated coffee through precise pressure, temperature, and timing.";
  $("#partStats").innerHTML = "";
  $("#relatedBlock").hidden = true;
  $("#tipsBlock").hidden = true;
  $("#stageStatus").textContent = "Select a component or run the brew cycle";
  updateGauges(0, 25);
  $("#brewSlider").value = 0;
  $$(".phase-dot").forEach((d) => d.classList.remove("is-active", "is-done"));
}

function updateGauges(pressure, temp) {
  $("#pressureVal").textContent = `${pressure} bar`;
  $("#tempVal").textContent = `${Math.round(temp)}°C`;
  drawGauge($("#pressureGauge"), pressure / 12, "#fbbf24");
  drawGauge($("#tempGauge"), temp / 130, "#ef4444");
}

function drawGauge(canvas, pct, color) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const cx = w / 2;
  const cy = w / 2;
  const r = w / 2 - 8;
  ctx.clearRect(0, 0, w, w);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0.75 * Math.PI, 2.25 * Math.PI);
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0.75 * Math.PI, 0.75 * Math.PI + pct * 1.5 * Math.PI);
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;
  ctx.stroke();
  ctx.shadowBlur = 0;
}

function setBrewPhase(idx) {
  brewPhase = idx;
  const phase = BREW_PHASES[idx];
  updateGauges(phase.pressure, phase.temp);
  $("#brewSlider").value = phase.pct;
  $$(".phase-dot").forEach((d, i) => {
    d.classList.toggle("is-done", i < idx);
    d.classList.toggle("is-active", i === idx - 1);
  });
  $("#stageStatus").textContent = `Brew phase: ${phase.name} · ${phase.pressure} bar · ${phase.temp}°C`;
  drawProfileChart(phase.pct);
  animateWaterDrops(phase.pct);
}

function animateWaterDrops(pct) {
  const g = $("#waterDrops");
  if (pct < 30) { g.innerHTML = ""; return; }
  g.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const drop = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    drop.setAttribute("class", "water-drop");
    drop.setAttribute("cx", 540 + i * 15);
    drop.setAttribute("cy", 470);
    drop.setAttribute("r", 4);
    drop.setAttribute("opacity", "0.8");
    g.appendChild(drop);
    let y = 470;
    (function fall() {
      y += 3;
      drop.setAttribute("cy", y);
      if (y < 560) requestAnimationFrame(fall);
      else drop.setAttribute("opacity", "0");
    })();
  }
}

function runBrewCycle() {
  stopTour();
  let step = 0;
  function next() {
    if (step >= BREW_PHASES.length) { step = 0; return; }
    setBrewPhase(step);
    selectPart(step === 3 ? "basket" : step === 2 ? "group_head" : "boiler");
    step++;
    if (step < BREW_PHASES.length) brewAnim = setTimeout(next, 1800);
  }
  next();
}

function drawProfileChart(progress = 0) {
  const canvas = $("#profileChart");
  const dpr = devicePixelRatio || 1;
  const w = canvas.parentElement.clientWidth - 40;
  canvas.width = w * dpr;
  canvas.height = 300 * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = "300px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, 300);

  const profile = [];
  for (let t = 0; t <= 30; t++) {
    let p = t < 3 ? 3 + t * 2 : t < 28 ? 9 : 9 - (t - 28) * 3;
    profile.push({ t, p });
  }

  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(40, 20, w - 60, 240);

  ctx.beginPath();
  profile.forEach((pt, i) => {
    const x = 40 + (pt.t / 30) * (w - 80);
    const y = 250 - (pt.p / 12) * 220;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = "#c9a227";
  ctx.lineWidth = 2.5;
  ctx.shadowColor = "#c9a227";
  ctx.shadowBlur = 6;
  ctx.stroke();
  ctx.shadowBlur = 0;

  if (progress > 0) {
    const px = 40 + (progress / 100) * 0.3 * 30 / 30 * (w - 80);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.beginPath();
    ctx.moveTo(Math.min(px, w - 40), 20);
    ctx.lineTo(Math.min(px, w - 40), 260);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.fillStyle = "#8a7968";
  ctx.font = "10px Sora";
  ctx.fillText("Time (s)", w / 2 - 20, 285);
}

function drawHeatChart() {
  const canvas = $("#heatChart");
  const dpr = devicePixelRatio || 1;
  const w = canvas.parentElement.clientWidth - 40;
  canvas.width = w * dpr;
  canvas.height = 260 * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = "260px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, 260);

  const keys = Object.keys(PARTS);
  const barW = Math.min(36, (w - 50) / keys.length - 4);
  keys.forEach((k, i) => {
    const temps = { water_tank: 20, pump: 25, boiler: 93, heating_element: 120, pid_controller: 45, steam_wand: 125, steam_valve: 110, group_head: 91, portafilter: 88, basket: 92, shower_screen: 90, gasket: 85, solenoid: 40, pressure_gauge: 30, drip_tray: 35 };
    const t = temps[k] || 40;
    const h = (t / 130) * 180;
    const x = 30 + i * (barW + 4);
    const grad = ctx.createLinearGradient(x, 220 - h, x, 220);
    grad.addColorStop(0, PARTS[k].color);
    grad.addColorStop(1, PARTS[k].colorDark || PARTS[k].color);
    ctx.fillStyle = grad;
    ctx.globalAlpha = k === activePart ? 1 : 0.45;
    ctx.fillRect(x, 220 - h, barW, h);
    ctx.globalAlpha = 1;
    if (k === activePart) {
      ctx.shadowColor = PARTS[k].color;
      ctx.shadowBlur = 10;
      ctx.fillRect(x, 220 - h, barW, h);
      ctx.shadowBlur = 0;
    }
    ctx.fillStyle = "#8a7968";
    ctx.font = "8px Sora";
    ctx.textAlign = "center";
    ctx.fillText(PARTS[k].num, x + barW / 2, 240);
  });
}

function drawExtractionChart() {
  const canvas = $("#extractionChart");
  const dpr = devicePixelRatio || 1;
  const w = canvas.parentElement.clientWidth - 20;
  canvas.width = w * dpr;
  canvas.height = 220 * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = "220px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, w, 220);
  const compounds = [
    { name: "Acids", start: 0, color: "#fbbf24" },
    { name: "Sugars", start: 0.2, color: "#f472b6" },
    { name: "Bitters", start: 0.5, color: "#78716c" },
  ];
  compounds.forEach((c) => {
    ctx.fillStyle = c.color;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(20 + c.start * (w - 40), 40, (w - 60) * 0.5, 30);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#faf6f1";
    ctx.font = "11px Sora";
    ctx.fillText(c.name, 24 + c.start * (w - 40), 58);
  });
}

function drawFlowCanvas() {
  const canvas = $("#flowCanvas");
  const dpr = devicePixelRatio || 1;
  const w = canvas.parentElement.clientWidth - 32;
  canvas.width = w * dpr;
  canvas.height = 520 * dpr;
  canvas.style.width = `${w}px`;
  canvas.style.height = "520px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let t = 0;
  (function anim() {
    ctx.clearRect(0, 0, w, 520);
    const bg = ctx.createLinearGradient(0, 0, 0, 520);
    bg.addColorStop(0, "#2a1810");
    bg.addColorStop(1, "#140c08");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, 520);

    const nodes = [
      { x: 0.12, label: "Tank", color: "#6ecff6" },
      { x: 0.28, label: "Pump", color: "#9ca3af" },
      { x: 0.48, label: "Boiler", color: "#ef4444" },
      { x: 0.65, label: "Group", color: "#b87333" },
      { x: 0.82, label: "Cup", color: "#c9a227" },
    ];

    ctx.strokeStyle = "rgba(110, 207, 246, 0.3)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    nodes.forEach((n, i) => {
      const x = n.x * w;
      const y = 260;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    const dotX = ((t * 0.003) % 1) * w * 0.75 + w * 0.1;
    ctx.fillStyle = "#6ecff6";
    ctx.shadowColor = "#6ecff6";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(dotX, 260, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    nodes.forEach((n) => {
      const x = n.x * w;
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.arc(x, 260, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px Sora";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.label, x, 260);
    });

    t++;
    requestAnimationFrame(anim);
  })();
}

function switchView(view) {
  $$(".view-tab").forEach((t) => t.classList.toggle("view-tab--active", t.dataset.view === view));
  $("#paneCutaway").classList.toggle("view-pane--active", view === "cutaway");
  $("#paneExploded").classList.toggle("view-pane--active", view === "exploded");
  $("#paneFlow").classList.toggle("view-pane--active", view === "flow");
  if (view === "flow") drawFlowCanvas();
}

function switchTab(name) {
  $$(".inspector__tab").forEach((t) => t.classList.toggle("inspector__tab--active", t.dataset.tab === name));
  ["overview", "specs", "science", "maintenance", "troubleshoot", "facts"].forEach((n) => {
    $(`#tab${n.charAt(0).toUpperCase() + n.slice(1)}`).classList.toggle("inspector__body--hidden", n !== name);
  });
  if (name === "science") drawExtractionChart();
}

function startTour() {
  stopTour();
  tourStep = 0;
  runTourStep();
}

function runTourStep() {
  const step = TOUR[tourStep];
  $("#tourToast").hidden = false;
  $("#tourToast").textContent = step.msg;
  selectPart(step.part);
  tourStep++;
  if (tourStep < TOUR.length) tourTimer = setTimeout(runTourStep, 2500);
  else tourTimer = setTimeout(() => { $("#tourToast").hidden = true; }, 2500);
}

function stopTour() {
  if (tourTimer) clearTimeout(tourTimer);
  tourTimer = null;
  $("#tourToast").hidden = true;
}

function bindEvents() {
  $$(".view-tab").forEach((t) => t.addEventListener("click", () => switchView(t.dataset.view)));
  $$(".inspector__tab").forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  $("#startBrew").addEventListener("click", runBrewCycle);
  $("#stepBrew").addEventListener("click", () => setBrewPhase(Math.min(brewPhase + 1, BREW_PHASES.length - 1)));
  $("#startTour").addEventListener("click", startTour);
  $("#resetAll").addEventListener("click", resetAll);
  $("#brewSlider").addEventListener("input", (e) => {
    const pct = +e.target.value;
    const idx = BREW_PHASES.findIndex((p, i) => pct <= p.pct || i === BREW_PHASES.length - 1);
    setBrewPhase(Math.max(0, idx));
  });
  $("#toggleSteam").addEventListener("change", (e) => { $("#steamPlumes").style.opacity = e.target.checked ? "1" : "0"; });
  $("#toggleFlow").addEventListener("change", (e) => { $("#flowPaths").style.opacity = e.target.checked ? "1" : "0"; });
  $("#toggleLabels").addEventListener("change", (e) => { $("#partLabels").style.opacity = e.target.checked ? "1" : "0"; });
  addEventListener("resize", () => { drawProfileChart(); drawHeatChart(); });
}

function init() {
  initSteamBg();
  initHero();
  initPartsNav();
  initMachineSvg();
  initExploded();
  initBrewPhases();
  initJourney();
  initCompare();
  initLayerStack();
  initVariables();
  initStaticPanels();
  bindEvents();
  updateGauges(0, 25);
  drawProfileChart();
  drawHeatChart();
  setTimeout(() => selectPart("group_head"), 700);
}

init();
