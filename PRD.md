# Product Requirements Document (PRD): SafeField ePTW

## 1. Overview & Vision
**SafeField** is a modern, high-trust digital Permit-to-Work (PTW) and Simultaneous Operations (SIMOPS) safety platform built for upstream oil and gas facilities (designed with Niger Delta flow stations, gas compression trains, and field maintenance teams in mind—acting as a practical companion workflow alongside STRATA).

Unlike dense, intimidating legacy spreadsheets, SafeField combines **field-proof legibility** (large tap targets, clear hazard badges, high-contrast status states) with **tactile, approachable visual design** inspired by modern consumer-grade software—making safety compliance fast, clear, and engaging for both field technicians and HSE supervisors.

## 2. Visual Direction & Layout System
- **Primary Hero Layout Reference:** Uneven asymmetric split-grid layout with rounded/organic container contours, soft pastel/luminous accent blocks (such as fresh lime-green `#B8E954` / `#C6F065`, soft sky blue `#D9ECFF`, warm safety amber `#FFE082`, and crisp off-white `#FAFAFA` / `#FFFFFF` surfaces), floating pill tags, and a trust/status badge block—adapted cleanly to oil & gas field operations.
- **Secondary Layout & Mobile Reference:** Clean light-first cards, soft pastel feature blocks, mobile-first bottom/top navigation patterns, and tactile 3D equipment illustrations.
- **Typography:** Clean geometric sans (`Plus Jakarta Sans` or `Inter`) for headings and readable UI copy, paired with `JetBrains Mono` for permit IDs (`PTW-2026-084`), zone codes, and gas/pressure readings.
- **3D Sector Illustrations:** Tactile 3D safety equipment illustrations (`hardhat-3d.png`, `loto-3d.png`, `gas-detector-3d.png`, `pipeline-gauge-3d.png`) integrated across the landing page, permit builder, and live permit cards.

## 3. Dual-Mode Role System
Users can seamlessly switch roles via a **Dual-Mode Role Switcher** (accessible from the top bar / workspace header without needing complex backend auth):
1. **Field Technician (Performing Authority — PA):**
   - Creates and submits new permits using a guided, step-by-step mobile-friendly Permit Builder.
   - Checks zone SIMOPS status before requesting work.
   - Views assigned active permits and displays an instant **Digital QR Safety Pass** for field gate/supervisor verification.
2. **HSE / Area Authority (Approving Supervisor — AA):**
   - Reviews pending permit requests and inspects SIMOPS conflict warnings.
   - Approves, holds, or rejects permits with one-tap field-proof controls.
   - Monitors live facility zone safety readiness and active permit counts.

## 4. Core Features & "Wow" SIMOPS Conflict Radar
1. **Public Landing Page (`/`):**
   - Asymmetric uneven grid hero inspired by the primary layout reference (`image_0ae963.jpg`), tailored to oil & gas safety & PTW with 3D equipment visuals and floating operational tags (e.g., `Hot Work`, `Zone B · OML 34`, `LOTO Verified`, `0 LTI Streak`).
   - Interactive feature cards, dual-mode workflow preview, safety metrics strip, and clear call-to-action into `/app` (or `/workspace`).
2. **Interactive Facility Zone & SIMOPS Conflict Radar (`/workspace`):**
   - Interactive facility zone map/selector (e.g., *Gas Compression Train B*, *Crude Manifold Alpha*, *Produced Water Skim Tank*, *Export Pump Station 02*).
   - **SIMOPS Conflict Engine:** Automatically detects overlapping high-risk activities in the same facility zone (for example, requesting a *Hot Work / Welding* permit in a zone where *Hydrocarbon Line Opening* or another *Hot Work* permit is currently active) and surfaces a clear conflict alert with recommended mitigation steps.
3. **Guided Permit Builder (Step-by-Step):**
   - Step 1: Select Permit Type (*Hot Work*, *Cold Work*, *Confined Space Entry*, *Electrical / LOTO Isolation*) & Facility Zone.
   - Step 2: Automated SIMOPS Check + Gas Test & PPE/LOTO Checklist.
   - Step 3: Review & Submit (immediately visible in the HSE Supervisor queue when switched to AA mode).
4. **Live Permit Board & Digital QR Safety Pass:**
   - Filterable permits (*Pending Approval*, *Active*, *SIMOPS Flagged*, *Completed*).
   - Clicking any approved/active permit opens a crisp **Digital QR Safety Pass** modal/drawer with permit metadata, validity window, LOTO lock count, and a scannable-style SVG QR code + verification status.

## 5. Motion, Smooth Scroll & Responsiveness
- **Lenis + GSAP (`ScrollTrigger`):** Smooth scrolling via Lenis synced with GSAP `ScrollTrigger` for subtle scroll reveals, card entrances, and floating 3D illustration drift.
- **Mobile-First & Responsive:** Designed so a field engineer on a phone or tablet has large touch targets, clean spacing, and effortless navigation from mobile up to desktop screens.

## 6. Deployment Readiness
- Zero TypeScript or ESLint errors (`pnpm lint` and `pnpm build` passing cleanly) for deployment on Vercel.