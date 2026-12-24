# Technical Specification: Kinetic 3D Neo-Brutalist Portfolio (Part 1: Architecture & Content)

## 1. Project Overview & Concept
Build a high-impact, single-page developer portfolio combining **Neo-Brutalism** (high contrast, strict grid borders, raw typography, hard shadows, technical metadata badges) with **Kinetic 3D Typography & WebGL Distortions**.
Because the portfolio highlights **one flagship product (Delox)** rather than a large gallery of small projects, the website itself must act as a technical showcase of frontend engineering, shader programming, and UI/UX precision.

## 2. Tech Stack & Dependencies
- **Core:** React 19+, TypeScript (strict mode), Vite
- **Styling:** Tailwind CSS v4 (utility-first, custom design tokens)
- **3D & WebGL:** `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`
- **Animation & Scroll:** `gsap` (with `ScrollTrigger`), `lenis` (smooth inertial scrolling)
- **Icons:** `lucide-react`
- **Localization:** Built-in `UA` / `EN` language switcher (default: `UA`, persisted in `localStorage`)

## 3. Visual Design System (Neo-Brutalism)
- **Color Palette:**
  - Background Primary: `#09090B` (Deep Obsidian)
  - Surface / Cards: `#121215` with `2px solid #27272A` borders (hover border: `#E4E4E7` or accent)
  - Text Primary: `#FAFAFA`
  - Text Muted: `#A1A1AA`
  - Primary Accent: `#CCFF00` (Acid Lime — for CTAs, active states, and shader highlights)
  - Secondary Accent: `#FF3B00` (Signal Orange — for technical alerts/badges)
- **Typography:**
  - Display / Headings: `'Syne'` or `'Space Grotesk'` (Bold/ExtraBold, tight tracking `-0.04em`, uppercase)
  - Body: `'Inter'`
  - Technical / Code / Metadata: `'JetBrains Mono'` (used for coordinates, FPS counter, stack tags, and index numbers `[01]`, `[02]`)
- **Brutalist UI Rules:**
  - Sharp corners (`rounded-none` or max `rounded-[2px]`).
  - Hard offset shadows on interactive buttons (`shadow-[4px_4px_0px_#CCFF00]`, shifting on `:active` to `translate(2px, 2px)`).
  - Visible architectural grid lines (`1px` subtle dividers between sections).

## 4. Folder Structure
```text
src/
├── components/
│   ├── canvas/               # All React Three Fiber 3D components & shaders
│   │   ├── SceneCanvas.tsx   # Fixed full-screen WebGL canvas wrapper
│   │   ├── KineticRibbon.tsx # 3D curved typography ribbon reacting to scroll
│   │   ├── DistortionPlane.tsx # WebGL plane synced with DOM project preview
│   │   └── HeroArtifact.tsx  # Interactive 3D wireframe/metallic brutalist object
│   ├── layout/
│   │   ├── Navbar.tsx        # Minimalist sticky header with UA/EN toggle & CV link
│   │   └── SmoothScroll.tsx  # Lenis + GSAP ScrollTrigger synchronization
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutCapabilities.tsx
│   │   ├── FlagshipCaseSection.tsx
│   │   ├── EngineeringLabSection.tsx
│   │   └── ContactFooter.tsx
│   └── ui/                   # Brutalist buttons, marquee banners, scramble text
├── shaders/
│   ├── imageDistortion.vert
│   ├── imageDistortion.frag
│   ├── kineticText.vert
│   └── kineticText.frag
├── hooks/
│   ├── useDomSync.ts         # Maps DOM element bounding boxes to 3D world coords
│   └── useScrollVelocity.ts  # Tracks Lenis scroll speed for shader uniforms
├── data/
│   └── portfolioContent.ts   # Structured UA/EN copy & technical metrics
└── App.tsx