# Technical Specification: WebGL, Shaders & Kinetic Motion (Part 2)

## 1. Scroll & Animation Pipeline (`SmoothScroll.tsx`)
- Initialize `Lenis` for smooth scrolling (`lerp: 0.08`, `smoothWheel: true`).
- Connect `Lenis` scroll events directly to `gsap.ticker` and `ScrollTrigger.update()`.
- Export a reactive ref/store (`scrollState = { progress: 0, velocity: 0 }`) so 3D components inside `useFrame` can read scroll velocity without triggering React re-renders.

## 2. Global WebGL Canvas (`SceneCanvas.tsx`)
- Render a fixed `<Canvas>` covering `100vw x 100vh` (`pointer-events-none`, `z-index: 20` or `z-index: 0` with DOM `mix-blend-mode` where appropriate).
- Configure `<Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>`.
- Include `<Environment preset="city" />` or custom studio lightformers for crisp metallic/chrome reflections on 3D typography.
- Add `@react-three/postprocessing` (`<EffectComposer>`) with:
  - Subtle `<Noise opacity={0.035} />` for brutalist print texture.
  - Dynamic `<ChromaticAberration>` whose offset scales proportionally with `Math.abs(scrollState.velocity)`.

## 3. Kinetic 3D Typography Ribbon (`KineticRibbon.tsx`)
- Create a 3D curved mesh (e.g., `CylinderGeometry` with open ends or a custom sinusoidal `PlaneGeometry` with high segment count `64x32`).
- Use `@react-three/drei`'s `<RenderTexture>` to render crisp high-contrast brutalist text onto the mesh surface (repeating string: `"CREATIVE ENGINEER // FULLSTACK // DELOX // SYSTEM ARCHITECTURE //"`).
- **Vertex Shader (`kineticText.vert`):**
  - Displace vertices along Z and Y axes using `uTime` and `uScrollVelocity` to create a wave/flag distortion when scrolling fast.
- **Fragment Shader / Texture UV:**
  - Continuously scroll `uv.x` over time, accelerating and reversing direction based on `scrollState.velocity`.

## 4. DOM-Synced WebGL Image Distortion (`DistortionPlane.tsx` & `useDomSync.ts`)
- **Goal:** The flagship project preview (`Delox` screenshot) in `FlagshipCaseSection.tsx` is rendered as a WebGL plane aligned pixel-for-pixel with its HTML container.
- **Coordinate Mapping (`useDomSync.ts`):**
  - Track the target HTML `ref` using `getBoundingClientRect()` on resize and scroll.
  - Convert pixel coordinates `(top, left, width, height)` into Three.js orthographic/perspective viewport world units.
- **Custom Shaders (`imageDistortion.vert` & `imageDistortion.frag`):**
  - Uniforms: `uTexture`, `uHover` (smoothly lerped `0.0 -> 1.0`), `uMouse` (normalized UV coords), `uVelocity`, `uTime`.
  - **Vertex Effect:** Subtle Z-axis bulge near `uMouse` and vertical wave bend driven by `uVelocity`.
  - **Fragment Effect:** Liquid radial ripple around `uMouse` when hovered + RGB channel split (`texture2D(uTexture, uv + offset)` for R, G, B channels) proportional to `uHover` and `uVelocity`.

## 5. Performance & Mobile Fallback Rules
- Never update React `useState` inside `useFrame` or `onScroll`; mutate Three.js uniforms and refs directly.
- Dispose all geometries, materials, and textures on component unmount.
- On viewports `< 768px` (or `navigator.hardwareConcurrency <= 4`), disable `<EffectComposer>` post-processing and fall back to lightweight CSS/GSAP transforms for the project preview to guarantee 60 FPS on mobile devices.
Файл 3: 03_COPILOT_EXECUTION_PLAN.md
(Завантажуєш третім — чекліст кроків, щоб Copilot не зламав збірку і здав чистий код)

Markdown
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