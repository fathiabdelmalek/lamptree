# AGENTS.md — TREELAMP / Bio City OS (Hackathon Web Platform)

This document defines how Codex-style agents should implement the TREELAMP + Bio City OS website and dashboard. Treat it as the single source of truth for scope, UX, data contracts, and completion criteria.

---

## 0) Mission

Build a web experience that feels like a **living Smart City Control Center**:
- **High-tech, dark UI** (black + neon)
- **Nature vitality** (emerald greens, transparency, soft glow)
- Subtle motion implying **breathing / pulse / biological growth**
- A landing page + interactive dashboard that communicates:
  - Real-time environmental impact (CO₂ → O₂, cooling)
  - Circular economy loop (organic waste → nutrients → microalgae → clean air)
  - AI supervision of bioreactors (monitoring + anomaly alerts)
  - Stakeholder-specific value (municipalities, investors, citizens)

---

## 1) Non-Goals (Out of Scope for Hackathon)

Do **not** build:
- Authentication / accounts / payments
- Full backend, production-grade streaming, or complex infra
- Real IoT integrations (use mocks/simulated streams instead)
- Full admin CRUD for devices/locations

Optional: a minimal mock API (local JSON or lightweight server) is acceptable.

---

## 2) Target Deliverable

### Pages/Routes
1. `/` — Landing / Story + control-center feel  
2. `/dashboard` — Bio City OS dashboard experience (interactive)

### Key UI Sections
- **Live Hero (3D + live ticker)**
- **Bio City OS Dashboard**
  - City Heat Map
  - AI intervention visualization
  - Growth Over Time slider (Day 1 → Year 5)
- **The Bio-Loop (circular economy infographic)**
- **Stakeholders gateway (Municipality / Investor / Citizen views)**
- **Tech Charter (Breathing Algorithm explanation)**
- **Interactive map of bioreactors + environmental impact**

---

## 3) UX & Visual System Requirements

### Look & Feel
- Background: near-black / charcoal with subtle gradients
- Accent: neon green + emerald tones
- Use translucency (glassmorphism) for panels
- Maintain high contrast & readability

### Motion Language
- Animations must be **subtle**, short, and purposeful:
  - Pulse/breath on key metrics
  - Flow animations in Bio-Loop infographic
  - Gentle shimmer/glow on active system elements
- Avoid heavy/laggy effects; keep performance stable.

### Accessibility
- Ensure keyboard navigation for interactive controls (slider, tabs)
- Provide text alternatives for critical numbers and status
- Avoid relying solely on color for alerts (use icons/labels)

---

## 4) Functional Requirements (Must-Haves)

### 4.1 Live Hero
- Show a **3D TREELAMP unit** (acceptable options):
  - Three.js / react-three-fiber
  - Or a high-quality looping render/video fallback
- Include a **live ticker** that updates at least every 1–3 seconds:
  - `o2ProducedNow` (e.g., liters/hour or kg/day — pick one and be consistent)
  - `temperatureReducedNow` (°C)
  - Optional: `co2AbsorbedNow`

If using mock data, simulate realistic fluctuations.

---

### 4.2 Bio City OS Dashboard
#### Heat Map
- Display a **city heat map** (canvas/WebGL or simple grid-based heat intensity).
- Show **AI intervention**:
  - When congestion/heat spikes occur, the system “reacts”:
    - highlight affected zones
    - show mitigation progression (cooling effect increasing)

#### Growth Over Time (Day 1 → Year 5)
- Slider control:
  - left: Day 1
  - right: Year 5
- As slider changes, update:
  - algae growth level
  - cooling effectiveness
  - oxygen output
  - biomass value (optional)

---

### 4.3 Bio-Loop (Circular Economy)
- Infographic (animated or interactive) that explains:
  1. Smart organic waste containers fill
  2. Waste processed → converted to nutrients
  3. Nutrients injected into TREELAMP bioreactors
  4. Microalgae growth → O₂ output + CO₂ absorption + cooling
- Must communicate **closed-loop sustainability** clearly.

---

### 4.4 Stakeholders Gateway
Provide a segmented UI (tabs/cards/route sections):

**Municipalities**
- Carbon reduction (CO₂ absorption)
- Energy savings / urban cooling metrics
- City-level aggregated stats

**Investors**
- Biomass production quantity
- Biomass value as economic return

**Citizens**
- “My Environment” view:
  - local air quality indicator near user area (mock location allowed)
  - earned rewards/incentives (mock points)

---

### 4.5 Tech Charter (“Breathing Algorithm”)
Explain simply but accurately:
- Sensors feed the AI:
  - air/environment sensors
  - nutrient sensors
  - pH and temperature sensors
- AI regulates:
  - nutrient injection timing/quantity
  - alerts on anomalies
- The system behaves like it “breathes” with the city.

Include a small diagram (SVG/ASCII/flowchart style) if possible.

---

### 4.6 System Monitoring (Bioreactor Control Core)
Dashboard must include real-time status of a bioreactor:
- pH
- temperature
- nutrient level
- algae growth phase/state
- smart container fill level (organic waste)

AI-based anomaly detection:
- trigger alert states when values exceed thresholds
- show “AI detected anomaly” + recommended action (text)

---

### 4.7 Interactive Bioreactor Map
- Show locations of bioreactors on a map (Leaflet/Mapbox or simple SVG map).
- Each location should display:
  - CO₂ absorbed
  - O₂ produced
  - cooling effect
- Clicking a marker opens a side panel with detailed metrics.

---

## 5) Data Contracts (Mock API Schema)

Agents should implement a stable mock data layer.

### 5.1 Types (suggested)
```ts
type Bioreactor = {
  id: string;
  name: string;
  lat: number;
  lon: number;

  // Real-time telemetry
  ph: number;                 // e.g., 6.5–8.5
  temperatureC: number;       // e.g., 18–38
  nutrientLevel: number;      // 0–100 (%)
  algaeGrowthStage: "Inoculation" | "Growth" | "Peak" | "Harvest" | "Recovery";

  // Environmental impact (current / rolling)
  co2AbsorbedKgPerDay: number;
  o2ProducedKgPerDay: number;
  coolingEffectC: number;

  // Waste loop
  smartBinFillLevel: number;  // 0–100 (%)

  // AI supervision
  aiStatus: "Normal" | "Watch" | "Alert";
  aiNotes?: string;
  lastUpdatedISO: string;
};

type CityZoneHeat = {
  zoneId: string;
  heatIndex: number;          // 0–1 or 0–100
  congestionIndex: number;    // 0–1 or 0–100
  aiInterventionLevel: number;// 0–1 or 0–100
};
