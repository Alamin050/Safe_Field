# SafeField

**Digital Permit-to-Work (PTW) & SIMOPS Safety Workspace**

SafeField is a digital Permit-to-Work and Simultaneous Operations (SIMOPS) safety platform built for upstream oil and gas field teams—designed around flow stations, gas compression trains, and field maintenance crews. It pairs a bento-styled landing experience with an interactive field workspace for checking zone conflicts, building permits, reviewing approvals, and generating digital QR safety passes.

---

## Key Features

- **Landing Experience (`/`)**: Features an asymmetric bento hero layout, custom 3D oil-and-gas safety equipment illustrations, floating operational status tags, a slanted lemon-lime bento footer with HSE photography, and smooth scrolling via Lenis and GSAP.
- **Dual-Mode Role Switcher**: Toggle seamlessly between **Field Technician (Performing Authority)** and **HSE / Area Authority Supervisor** to create permits, inspect conflicts, and approve or hold requests.
- **SIMOPS Conflict Radar**: Evaluates selected facility zones and permit types against active work to flag overlapping high-risk operations (such as hot work near active line openings or adjacent hot work) with clear resolution guidance.
- **Guided Permit Builder**: Step-by-step permit creation covering permit type, facility zone, pre-job hazard/gas checks, and live submission into the workspace queue.
- **Live Permit Queue & Digital QR Safety Pass**: Filterable permit board with supervisor actions and an instant **Digital QR Safety Pass** view showing permit ID, validity window, isolation/LOTO status, and verification code.

---

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + custom layout/shadow utilities
- **State Management**: Zustand
- **Animation & Smooth Scroll**: GSAP (`ScrollTrigger`) + Lenis
- **Icons & Visuals**: Lucide React + custom 3D HSE safety illustrations
- **Deployment**: Vercel

---

## Getting Started Locally

1. **Install dependencies**

   ```bash
   pnpm install

   Start the development server

   ```Bash
      pnpm dev


## Open the app

Visit http://localhost:3000 for the landing page or /workspace for the interactive PTW and SIMOPS workspace.

Pre-Deploy Verification & Vercel Deployment
Run lint and production build checks before pushing:

    ```Bash
    pnpm lint
    pnpm build

---
    
## To deploy on Vercel:

- Push the repository to GitHub (main).

- Import the repository into Vercel with the Next.js framework preset.

- Run the default build command (next build) and deploy, then verify both / and /workspace on the live preview/production URL.



## Disclaimer

**Built as a portfolio engineering project using simulated operational zones, permits, and safety telemetry for demonstration purposes. It is not an official production control-of-work system.**
