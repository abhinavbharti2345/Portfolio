# Graph Report - Portfolio  (2026-12-08)

## Corpus Check
- 39 files · ~103,851 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 177 nodes · 264 edges · 17 communities (10 shown, 4 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 18 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8159de12`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Home.jsx
- devDependencies
- components/Hero.jsx
- dependencies
- App.jsx
- HeroBackdrop.jsx
- Contact.jsx
- package.json
- GlowEffect.jsx
- starfield.js
- SKILL.md
- rules/graphify.md
- workflows/graphify.md
- README.md

## God Nodes (most connected - your core abstractions)
1. `SECTION_IDS` - 8 edges
2. `ParticleCanvasComponent()` - 7 edges
3. `clamp01()` - 6 edges
4. `scripts` - 5 edges
5. `App()` - 5 edges
6. `fadeSlide` - 5 edges
7. `staggerContainer` - 5 edges
8. `hash01()` - 5 edges
9. `smoothstep()` - 5 edges
10. `StarfieldCanvasComponent()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `CosmicStream()` --calls--> `useHeroParallaxRef()`  [EXTRACTED]
  src/3d/CosmicStream.jsx → src/context/HeroParallaxContext.jsx
- `FloatingElements()` --calls--> `useHeroParallaxRef()`  [EXTRACTED]
  src/3d/FloatingElements.jsx → src/context/HeroParallaxContext.jsx
- `App()` --calls--> `initParallaxLayers()`  [EXTRACTED]
  src/App.jsx → src/animations/gsapAnimations.js
- `App()` --calls--> `initSectionReveal()`  [EXTRACTED]
  src/App.jsx → src/animations/gsapAnimations.js
- `App()` --calls--> `useCursor()`  [EXTRACTED]
  src/App.jsx → src/hooks/useCursor.js

## Import Cycles
- None detected.

## Communities (17 total, 4 thin omitted)

### Community 0 - "Home.jsx"
Cohesion: 0.09
Nodes (18): cardHover, fadeSlide, modalBackdrop, modalPanel, staggerContainer, ScrollTransition, About, Hobbies (+10 more)

### Community 1 - "devDependencies"
Cohesion: 0.08
Nodes (25): eslint, @eslint/js, eslint-plugin-react, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, devDependencies, eslint (+17 more)

### Community 2 - "components/Hero.jsx"
Cohesion: 0.22
Nodes (12): computeContainRect(), disintegrationPhase(), particleOffset(), sampleParticlesFromImage(), clamp01(), smoothstep(), Hero, ParticleCanvas (+4 more)

### Community 3 - "dependencies"
Cohesion: 0.12
Nodes (17): framer-motion, gsap, lenis, dependencies, framer-motion, gsap, lenis, react (+9 more)

### Community 4 - "App.jsx"
Cohesion: 0.21
Nodes (8): initParallaxLayers(), initSectionReveal(), App(), Footer, SpaceBackground, getFinePointer(), useCursor(), SITE

### Community 5 - "HeroBackdrop.jsx"
Cohesion: 0.24
Nodes (7): CosmicStream(), hash01(), FloatingElements(), HeroBackdrop(), fallbackParallaxRef, HeroParallaxRefContext, useHeroParallaxRef()

### Community 6 - "Contact.jsx"
Cohesion: 0.18
Nodes (7): links, Navbar, Contact, links, ACCENT, SECTION_IDS, SOCIAL

### Community 7 - "package.json"
Cohesion: 0.20
Nodes (9): name, private, scripts, build, dev, lint, preview, type (+1 more)

### Community 13 - "starfield.js"
Cohesion: 0.50
Nodes (7): fieldStarPoint(), flowStarPoint(), hash01(), HERO_SPACE_BG, drawStar(), StarfieldCanvas, StarfieldCanvasComponent()

### Community 16 - "SKILL.md"
Cohesion: 0.50
Nodes (3): Intensity, Persistence, Rules

## Knowledge Gaps
- **46 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+41 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 73 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `SECTION_IDS` connect `Contact.jsx` to `Home.jsx`, `components/Hero.jsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _46 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0915915915915916 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._