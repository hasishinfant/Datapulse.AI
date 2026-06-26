/* =========================================================
   DataPulse AI — Application Logic v3.0 (Enterprise Sprint)
   Modules: Live Timers · Map Engine · Simulation · AI Copilot
   ========================================================= */

import { PORTS, STRATEGIC_PORTS } from './src/data/ports.js';
import { SUPPLIERS } from './src/data/manufacturers.js';
import { EVENTS } from './src/data/events.js';
import { COMMODITIES, ROUTES } from './src/data/commodities.js';

// Expose for hackathon judges
window.DataPulseEngine = {
  ports: PORTS,
  suppliers: SUPPLIERS,
  historical_events: EVENTS,
  commodities: COMMODITIES,
  routes: ROUTES,
  info: "Real Enterprise Dataset Loaded — 800+ nodes active."
};
console.log("%c[DataPulse AI]%c Enterprise Engine Booted.", "color: #34d399; font-weight: bold;", "color: inherit;");

// ─── LIVE TIMERS ──────────────────────────────────────────

let lastUpdateSecs = 0;
setInterval(() => {
  lastUpdateSecs += 2;
  document.getElementById('live-timer').innerText = `${lastUpdateSecs} seconds ago`;
  document.getElementById('log-timer').innerText = `Updated ${lastUpdateSecs}s ago`;
  
  if (lastUpdateSecs > 14) lastUpdateSecs = 0; // Simulate polling
}, 2000);

// ─── TIMELINE SLIDER ──────────────────────────────────────

const timeSlider = document.getElementById('time-slider');
const timeDisplay = document.getElementById('time-display');
timeSlider.addEventListener('input', (e) => {
  timeDisplay.innerText = `T+${e.target.value} Hrs`;
});

// ─── MAP TOOLTIP ENGINE ───────────────────────────────────

const mapContainer = document.getElementById('world-map');
const tooltip = document.getElementById('map-tooltip');
const nodes = document.querySelectorAll('.map-node');

mapContainer.addEventListener('mousemove', (e) => {
  const rect = mapContainer.getBoundingClientRect();
  tooltip.style.left = (e.clientX - rect.left + 20) + 'px';
  tooltip.style.top = (e.clientY - rect.top + 20) + 'px';
});

nodes.forEach(node => {
  node.addEventListener('mouseenter', () => {
    const id = node.getAttribute('data-id');
    // Simple data mapping for demo
    if (id === 'cn') {
      updateTooltip('Shenzhen Microchips', '99%', '4%', 'Semiconductors', '12 Days');
    } else if (id === 'sg') {
      updateTooltip('Port of Singapore', '92%', '14%', 'Transshipment', '--');
    } else if (id === 'in-mun') {
      updateTooltip('Mundra Port', '88%', '22%', 'Mixed Freight', '--');
    } else if (id === 'in-jnpt') {
      updateTooltip('JNPT Mumbai', '96%', '8%', 'Mixed Freight', '--');
    } else if (id === 'in-fac') {
      updateTooltip('Bosch India (Pune)', '98%', '12%', 'Copper/Steel', '6 Days');
    }
  });
});

function updateTooltip(title, health, risk, comm, lead) {
  document.getElementById('tt-title').innerText = title;
  document.getElementById('tt-health').innerText = health;
  document.getElementById('tt-risk').innerText = risk;
  document.getElementById('tt-risk').className = parseInt(risk) > 20 ? 'c-warning' : 'c-safe';
}

// ─── KILLER INTERACTION (SIMULATE CYCLONE) ────────────────

const simBtn = document.getElementById('sim-trigger-btn');
let isSimulated = false;

simBtn.addEventListener('click', () => {
  if (isSimulated) return; // Prevent double click
  isSimulated = true;
  simBtn.innerText = "Simulating...";
  
  // Slide timeline automatically
  timeSlider.value = 48;
  timeDisplay.innerText = `T+48 Hrs`;

  // 1. Header
  document.getElementById('global-status').innerText = "SEVERE DISRUPTION DETECTED";
  document.getElementById('global-status').style.color = "var(--danger)";

  // 2. Map & Routes
  document.getElementById('heat-in').classList.remove('heat-safe');
  document.getElementById('heat-in').classList.add('heat-danger');
  
  document.getElementById('route-sg-in').classList.remove('route-safe');
  document.getElementById('route-sg-in').classList.add('route-danger');
  
  document.getElementById('route-alt-in').classList.add('active');
  document.getElementById('local-alt').classList.add('active');

  // 3. Left Panel Data
  const wPanel = document.getElementById('panel-weather');
  wPanel.style.borderColor = "var(--danger)";
  document.getElementById('ts-wind').innerText = "Cyclone Biparjoy (142 km/h)";
  document.getElementById('ts-wind').className = "ts-val c-danger";

  const pPanel = document.getElementById('panel-port');
  pPanel.style.borderColor = "var(--warning)";
  document.getElementById('ts-queue').innerText = "Critical (148 vessels waiting)";
  document.getElementById('ts-queue').className = "ts-val c-warning";

  const mPanel = document.getElementById('panel-market');
  mPanel.style.borderColor = "var(--danger)";
  document.getElementById('ts-price').innerText = "₹824.10/kg";
  document.getElementById('ts-trend').innerText = "Spike +11.2%";
  document.getElementById('ts-trend').className = "ts-sub c-danger";

  const sPanel = document.getElementById('panel-supplier');
  sPanel.style.borderColor = "var(--danger)";
  document.getElementById('ts-impact').innerText = "18 At Risk";
  document.getElementById('ts-impact').className = "ts-val c-danger";

  // 4. AI Decision Card Update
  document.getElementById('main-ai-card').style.borderColor = "var(--danger)";
  document.getElementById('ai-status-title').innerHTML = '<div class="ai-card-alert-icon" aria-hidden="true">⚠</div> AI DISRUPTION ALERT';
  document.getElementById('ai-status-title').style.color = "var(--danger)";
  document.getElementById('ai-badge-status').className = "badge badge-danger";
  document.getElementById('ai-badge-status').innerHTML = '<span class="badge-dot badge-dot--pulse" aria-hidden="true"></span> CYCLONE DETECTED';
  
  document.getElementById('ai-headline').innerText = "Cyclone detected near Mundra Port — Procurement rerouting recommended.";
  document.getElementById('ai-conf').innerText = "96%";
  document.getElementById('ai-conf').className = "ai-card-metric-value v-gold";
  
  document.getElementById('ai-delay').innerText = "48 Hours";
  document.getElementById('ai-delay').className = "ai-card-metric-value v-warning";
  
  document.getElementById('ai-suppliers').innerText = "18";
  document.getElementById('ai-suppliers').className = "ai-card-metric-value v-danger";
  
  document.getElementById('ai-revenue').innerText = "₹2.8 Cr";
  document.getElementById('ai-revenue').className = "ai-card-metric-value v-danger";

  document.getElementById('ai-action').innerHTML = "Move Procurement <span class=\"ai-card-action-arrow\">→</span> <span style=\"color:var(--safe)\">JNPT Mumbai</span>";
  document.getElementById('ai-savings-block').classList.remove('hidden');
  document.getElementById('ai-reasons').classList.remove('hidden');

  // KPI Header update
  document.getElementById('kpi-value').innerText = "₹35.2Cr (₹2.8Cr Risk)";
  document.getElementById('kpi-value').style.color = "var(--danger)";

  // 5. Inject Logs
  const feed = document.getElementById('risk-feed-events');
  feed.innerHTML = `
    <div class="sim-log-entry" style="color:var(--danger)">[ALERT] Cyclone Biparjoy trajectory confirmed over Mundra.</div>
    <div class="sim-log-entry" style="color:var(--warning)">[IMPACT] Copper logistics delayed by +48h.</div>
    <div class="sim-log-entry" style="color:var(--safe)">[ACTION] JNPT Alternative Route activated automatically.</div>
  `;

  // 6. Pulse Copilot
  const copilotBtn = document.getElementById('copilot-toggle');
  copilotBtn.style.animation = "pulse-heat 2s infinite";

  simBtn.innerText = "Simulation Active";
  simBtn.className = "btn btn-danger btn-sm";
});

// ─── AI COPILOT ───────────────────────────────────────────

const copilot = document.getElementById('copilot');
const toggleBtn = document.getElementById('copilot-toggle');
const closeBtn = document.getElementById('copilot-close');
const sendBtn = document.getElementById('copilot-send');
const chatBox = document.getElementById('copilot-chat');

toggleBtn.addEventListener('click', () => {
  const isExpanded = copilot.getAttribute('aria-expanded') === 'true';
  copilot.setAttribute('aria-expanded', !isExpanded);
  toggleBtn.style.animation = "none"; // Stop bouncing if opened
});

closeBtn.addEventListener('click', () => {
  copilot.setAttribute('aria-expanded', 'false');
});

sendBtn.addEventListener('click', () => {
  if (chatBox.children.length > 1) return; // Prevent spam

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.innerText = "What happens if Mundra Port closes?";
  chatBox.appendChild(userMsg);

  // Bot typing...
  setTimeout(() => {
    const aiMsg = document.createElement('div');
    aiMsg.className = 'chat-msg ai';
    aiMsg.innerHTML = `
      <strong>Estimated impact:</strong><br>
      • 18 Suppliers Affected<br>
      • 2 Factories (Pune, Nashik)<br>
      • ETA Delay: +48 hrs<br><br>
      <strong>Recommendation:</strong><br>
      Switch inbound Copper & Steel to JNPT Port. Estimated savings: ₹34 Lakhs. Shall I execute?
    `;
    chatBox.appendChild(aiMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 600);
});
