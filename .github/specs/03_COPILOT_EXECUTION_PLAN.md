# Copilot Execution Checklist & Quality Gates (Part 3)

Execute the implementation strictly in the following phases. Verify TypeScript compilation (`npm run build`) after each phase before proceeding.

## Phase 1: Scaffolding & Brutalist Design System
1. Initialize Vite + React + TypeScript project and install all required packages (`three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `gsap`, `lenis`, `lucide-react`).
2. Configure Google Fonts (`Syne`, `Inter`, `JetBrains Mono`) in `index.html` and set up Tailwind CSS theme variables and custom brutalist utility classes (`brutalist-border`, `brutalist-shadow`, `grid-bg`).
3. Create `src/data/portfolioContent.ts` containing complete, realistic `UA` and `EN` translations for all sections (Hero, Engineering Philosophy, Stack Matrix, Delox Flagship Case Study, Interactive Micro-Lab, Contacts). Do not leave `Lorem Ipsum` placeholders anywhere.

## Phase 2: Layout, HTML Sections & GSAP Micro-Interactions
1. Build `SmoothScroll.tsx` integrating `Lenis` with `gsap.ScrollTrigger`.
2. Implement all 5 sections (`Navbar`, `HeroSection`, `AboutCapabilities`, `FlagshipCaseSection`, `EngineeringLabSection`, `ContactFooter`) with full responsive support (`375px` mobile to `1920px+` desktop).
3. Add GSAP animations:
   - Hero headline staggered reveal on mount.
   - Scramble-text effect on hover for brutalist buttons and nav links.
   - ScrollTrigger border/card entrance reveals.

## Phase 3: WebGL Canvas, 3D Kinetic Typography & Shaders
1. Implement `SceneCanvas.tsx` with proper camera setup, lighting, and resize handling.
2. Build `HeroArtifact.tsx` (interactive 3D brutalist metallic/wireframe centerpiece reacting to pointer parallax) and `KineticRibbon.tsx` (curved 3D typography band driven by scroll velocity).
3. Implement `useDomSync.ts` and `DistortionPlane.tsx` with custom GLSL vertex/fragment shaders for the Delox project showcase, including interactive controls in the `EngineeringLabSection` that dynamically modify shader uniforms.
4. Add mobile performance guards (`dpr={[1, 2]}`, conditional post-processing).

## Phase 4: Verification & Final Polish
1. Run `npx tsc --noEmit` and `npm run build` to ensure zero TypeScript or bundling errors.
2. Verify that switching between `UA` and `EN` updates all UI labels, technical badges, and case study descriptions seamlessly.
3. Verify keyboard accessibility and ensure the transparent `<Canvas>` never blocks pointer clicks on HTML buttons, links, or interactive controls (`pointer-events: none` on canvas wrapper).