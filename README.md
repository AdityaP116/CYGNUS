# 🌌 CYGNUS — The Next Stage of Human Evolution

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Three.js-WebGL-orange?style=for-the-badge&logo=three.js" alt="Three.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/GSAP-Interactive-green?style=for-the-badge&logo=greensock" alt="GSAP" />
</p>

### ⚡ Competition-Grade Futuristic AI-Cyborg Landing Page
> **Built For:** IIT Bombay Techfest Competition  
> **Tech Stack:** Next.js 15, React 19, TypeScript, Three.js, React Three Fiber, Drei, GSAP, Tailwind CSS v4, Framer Motion 12, Lenis

---

## 🔮 Overview

**CYGNUS** is an immersive, high-performance web experience that explores the theoretical boundary between biological humanity and cybernetic intelligence. Developed as an interactive portal into the future of human augmentation, CYGNUS combines cutting-edge WebGL graphics, kinetic typography, and scroll-driven storytelling to paint a vivid picture of cognitive evolution.

### The Vision
As machine intelligence approaches parity with organic brains, the ultimate evolution lies not in competition, but in **integration**. CYGNUS serves as the user interface of a theoretical cybernetic system, showcasing the visual and diagnostic protocols of human-machine symbiosis.

### Why It Was Built
Designed specifically for the prestigious **IIT Bombay Techfest Competition**, CYGNUS is a masterclass in frontend performance engineering, immersive UI design, and creative technology. It is built to push the limits of modern web engines, maintaining desktop-grade interactive 3D simulations at a consistent **60 FPS** while preserving absolute accessibility and search-engine indexability.

---

## 🚀 Key Features

*   🧠 **Interactive 3D Cyborg Experience:** A real-time rendering of a procedural cybernetic head that reacts to mouse positions, showcasing a floating skeletal structure, data-orbit rings, and interactive glowing optical nodes.
*   🌐 **Neural Network Background:** Global CSS grid layers and glowing particle clouds that respond dynamically to viewport interactions.
*   🌀 **AI Core Visualization:** A custom-material dodecahedral energy core that reacts dynamically when hovered, utilizing physical light mapping and additive blending particles.
*   💻 **Futuristic Terminal CLI Console:** An interactive developer shell permitting command queries such as `help`, `status`, `about`, and `evolve` with customized blinking caret tracking and inputs validation.
*   📜 **Scroll-Based Storytelling:** A GSAP-driven vertical scroll trigger system utilizing an SVG light conduit that illuminates and activates milestone nodes as the page progresses.
*   💎 **Premium Glassmorphic UI:** Smooth frosted overlays, cybernetic borders, glowing HUD labels, and animations styled around a dark cyberpunk theme.
*   📱 **Responsive & Mobile Optimization:** Dynamic DPR scaling and viewport-adapted assets (lower particle densities and reduced light counts) that ensure fluid frame rates on mobile screens.
*   ⚡ **Lighthouse Ready:** 100% SEO-indexable HTML layout structures coupled with comprehensive semantic tag structures and WCAG AA contrast configurations.

---

## 📸 Screenshots

### Hero Section
![Hero Section Mockup](https://raw.githubusercontent.com/AdityaP116/CYGNUS/main/public/screenshots/hero_preview.jpg)
*Desktop view of the interactive 3D Cyborg Head and staggered intro animations.*

### Timeline Milestone Tracking
![Timeline Scroll Mockup](https://raw.githubusercontent.com/AdityaP116/CYGNUS/main/public/screenshots/timeline_preview.jpg)
*GSAP ScrollTrigger SVG conduit lighting up milestone cards during scroll.*

### AI Core Synapse Integrator
![AI Core Mockup](https://raw.githubusercontent.com/AdityaP116/CYGNUS/main/public/screenshots/aicore_preview.jpg)
*Real-time energy sphere and interactive hacker shell diagnostics.*

### Terminal Interface Console
![Terminal Mockup](https://raw.githubusercontent.com/AdityaP116/CYGNUS/main/public/screenshots/terminal_preview.jpg)
*Interactive shell execution showing custom boot diagnostics logs.*

### Mobile View Responsive Scaling
![Mobile View Mockup](https://raw.githubusercontent.com/AdityaP116/CYGNUS/main/public/screenshots/mobile_preview.jpg)
*Optimized 30+ FPS responsive scaling layouts on mobile screen viewports.*

---

## 🛠️ Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | `Next.js 15 (Turbopack)` | Server-Side Rendering (SSR) & React 19 Core Engine |
| **Language** | `TypeScript 5` | Strict static typing and code reliability |
| **3D Rendering** | `Three.js` / `@react-three/fiber` | Custom WebGL scenes and procedural shapes |
| **3D Helpers** | `@react-three/drei` | Geometry hooks, custom particle materials, & shaders |
| **Timeline Control** | `GSAP 3` / `ScrollTrigger` | Cinematic scroll-linked layout animations |
| **Micro-Animations** | `Framer Motion 12` | Fluid taglines reveal, mobile menu entries, & loader fades |
| **Smooth Scrolling** | `Lenis v1.3` | Unified scroll physics and inertia controls |
| **Styling** | `Tailwind CSS v4` | Modern utility styling and custom layout configuration |
| **Icons** | `Lucide Icons` | Futuristic vector icons |

---

## 🏗️ Architecture

```
src/
├── app/          # App router layouts, page routing, and CSS globals
├── components/   # Modular UI components (Loader, Navbar, Hero, Terminal, Timeline, Footer)
├── scenes/       # Three.js R3F Canvas components (CanvasContainer, CyborgHead, AICoreScene)
├── hooks/        # Custom react hooks (device size detection, window events)
├── data/         # Mock data configuration files (timeline stages, capabilities data)
└── lib/          # Helper utilities (Tailwind classes merge resolver)
```

### Folder Breakdown
*   **`src/app`**: Contains `layout.tsx` (the root wrapper defining fonts, Lenis scroller, metadata, navbar/footer structure) and `page.tsx` (the page entry importing each section immediately to support HTML SEO crawling).
*   **`src/components`**: Handles individual sections. Built using semantic tags (`section`, `footer`) and accessibility features (`tabIndex`, interactive `role` parameters).
*   **`src/scenes`**: Contains all WebGL/Three.js render components. Features SSR-safe wrapping tags, custom materials, lighting parameters, and dynamic pixel densities.
*   **`src/hooks`**: Custom reusable hooks, such as `useMobileDetect`, which allows scenes to automatically toggle rendering complexity on mobile sizes.
*   **`src/data`**: Declarative files containing structural info, avoiding inline arrays in components and allowing easy text changes.
*   **`src/lib`**: Shared utilities (e.g. `cn` wrapper combining `clsx` and `tailwind-merge` to resolve CSS overriding).

---

## 📦 Installation

To run the CYGNUS platform locally, follow these steps:

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/AdityaP116/CYGNUS.git
   cd CYGNUS
   ```

2. **Install Package Dependencies:**
   ```bash
   npm install
   ```

3. **Launch the Development Server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` inside your browser to view the interface.

4. **Compile Production Build:**
   ```bash
   npm run build
   ```
   Ensures that Next.js successfully compiles and optimizes all files.

5. **Linting Check:**
   ```bash
   npm run lint
   ```
   Performs a thorough quality check using strict ESLint rules.

---

## 🧱 Key Components

*   🤖 **Hero Component ([Hero.tsx](file:///c:/Users/Admin/Desktop/CYGNUS/CYGNUS-2/src/components/Hero.tsx)):** Serves as the first viewport section. Features a split-column design containing staggered letter-reveal animations (powered by Framer Motion) on the left, and the interactive WebGL Cyborg Head on the right.
*   ⌛ **Timeline Component ([Timeline.tsx](file:///c:/Users/Admin/Desktop/CYGNUS/CYGNUS-2/src/components/Timeline.tsx)):** Renders a vertical layout path connecting chronological milestones of evolution. Utilizes a GSAP timeline and ScrollTrigger instance to trace an SVG pathway as it enters view.
*   ⚙️ **Capabilities Component ([Capabilities.tsx](file:///c:/Users/Admin/Desktop/CYGNUS/CYGNUS-2/src/components/Capabilities.tsx)):** Houses interactive tiles that use a 3D perspective spring tilt matrix reacting to user cursor movement. Configured to comply with WCAG AA accessibility rules (using keyboard hooks and contrast settings).
*   🌐 **AI Core Integrator ([AICore.tsx](file:///c:/Users/Admin/Desktop/CYGNUS/CYGNUS-2/src/components/AICore.tsx)):** A diagnostic system console containing metrics dashboards. Intertwined with a background evolving glow that triggers a full-view pulse when the evolution commands are executed.
*   💻 **Hacker CLI Terminal ([Terminal.tsx](file:///c:/Users/Admin/Desktop/CYGNUS/CYGNUS-2/src/components/Terminal.tsx)):** An emulation console running standard shell handlers. Features clean input sanitization (stripping bracket injections), relative caret blinking animation, and screen-reader polite notification updates.
*   🌌 **Neural Background / Canvas ([CanvasContainer.tsx](file:///c:/Users/Admin/Desktop/CYGNUS/CYGNUS-2/src/scenes/CanvasContainer.tsx)):** Controls WebGL canvas rendering. Injects `powerPreference: "high-performance"` to trigger discrete GPUs and adds touch handlers that prevent viewport scroll freezing.

---

## ⚡ Performance Optimizations

To deliver a competition-grade interactive visual experience, CYGNUS implements several optimization layers:

*   **Dynamic Client-Side Lazy Loading:** Three.js, React Three Fiber, and Drei libraries are heavy bundles. By wrapping them in Next.js `dynamic()` imports with `ssr: false`, we prevent server rendering blockage and dramatically reduce the initial page load time.
*   **WebGL Purity & Seeded Randomness:** React 19 enforces strict purity guidelines for rendered calculations. Traditional calculations using `Math.random()` inside `useMemo` hooks throw rendering warnings and trigger hydration failures. We developed a deterministic seeded-random mathematical function mapped to counters, guaranteeing completely pure calculations.
*   **Low-Level Memory Optimization:** All materials (e.g., `MeshPhysicalMaterial`, `MeshStandardMaterial`) and structural geometries (Torus, Sphere, Dodecahedron) are initialized inside custom `useMemo` hooks. This ensures they are cached and prevents Garbage Collection (GC) spikes, maintaining stable frame rates.
*   **Viewport-Aware Resource Scaling:** On viewport screens smaller than 768px, CYGNUS dynamically drops pixel densities (`dpr` forced to 1 instead of 2), cuts particle counts in half, and hides expensive rendering elements (like orbiting torus rings) to sustain standard mobile rendering speeds.
*   **CSS Animation Reductions:** Implemented a global `@media (prefers-reduced-motion: reduce)` block in our stylesheet which automatically overrides GSAP transitions and particle physics for users who prefer simplified animations.

---

## 🎨 Design System

### Colors
```
Primary Color   : #00E5FF (Neon Cyan / WebGL Highlights)
Secondary Color : #8A2BE2 (Neon Violet / Energy Core Glows)
Background      : #050505 (Deep Cybernetic Space)
Text (AA Body)  : #FFFFFF (White / Increased to 70% opacity for contrast)
```

### Typography
- **Headings:** `Orbitron` — A geometric sans-serif typeface designed for tech and science themes.
- **Body & Console:** `Inter` — High-contrast sans-serif font optimizing legibility across complex HUD structures.

### UI Principles
1.  **Glassmorphism:** Frosting panels using subtle border outlines and low-opacity dark backdrops (`backdrop-blur`).
2.  **HUD Aesthetics:** Displaying operational data, diagnostic markers, status values, and micro-metrics in small monospaced text blocks.
3.  **Kinetic Motion:** Relying on smooth scroll behaviors, micro-interactions (magnetic spotlights on buttons), and continuous slow-orbital canvas rotations to make the interface feel alive.

---

## 🔮 Future Enhancements

-   🎙️ **Voice Command Integration:** Implementing the Web Speech API to allow terminal control via verbal triggers.
-   👤 **3D AI Avatar Model:** Swapping the cyborg head skeleton with an animated custom glTF avatar mesh rigged with facial morph targets.
-   ✨ **Advanced Compute Shaders:** Using custom WebGL fragment and vertex shaders to display interactive flow fields responding to user clicks.
-   🤝 **Multiplayer Synapse Matrix:** Adding WebSocket nodes to showcase live user mouse coordinates as connected nodes on a global map.
-   🎯 **AI Personalization:** Storing user settings and cli behaviors locally to customize HUD panels.

---

## 🏆 Competition Submission

CYGNUS is built specifically for the **IIT Bombay Techfest Competition**, designed around four evaluation pillars:

1.  **Creativity:** Blending sci-fi aesthetics with a premium corporate aesthetic, delivering a futuristic product showcase layout.
2.  **Technical Excellence:** Implementing Next.js 15 App Router structure and strict React 19 purity guidelines alongside complex Three.js render scenes.
3.  **Interactive Experience:** Unifying scroll trigger conduits, interactive tilt elements, mouse tracking lights, and a functional command-line terminal interface.
4.  **Futuristic Design:** Combining sharp monospaced HUD typography, neon colors, glassmorphism overlays, and smooth scrolling curves to create an engaging experience.

---

## 👥 Author

**Your Name**  
*   💼 **LinkedIn:** [linkedin.com/in/your-profile](https://linkedin.com/in/your-profile)  
*   🐙 **GitHub:** [github.com/your-username](https://github.com/your-username)  
*   🌐 **Portfolio:** [your-portfolio.dev](https://your-portfolio.dev)  

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
