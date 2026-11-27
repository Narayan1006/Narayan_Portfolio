# Narayan Singh — Portfolio ("The Constellation")

An architectural, interactive software engineering portfolio built around **The Constellation**—a deterministic graph of skills, academic milestones, domains, and shipped systems.

**Live:** [https://narayan-portfolio-zv2k.vercel.app/](https://narayan-portfolio-zv2k.vercel.app/)

---

## Overview

The site is organized into three focused routes:

| Mode | Route | Purpose |
|------|-------|---------|
| **Gateway** | `/` | Immediate entry screen with role summary, proof-point, and equal navigation cards to Story Mode and Recruiter View |
| **Story Mode** | `/explore` | 8-chapter GSAP ScrollTrigger narrative (`Hello` → `End`) driving the Constellation layout and `#EBE7DF` → `#040404` background transition |
| **Recruiter Mode** | `/recruiter` | Zero-WebGL, ATS-friendly editorial profile with verified metrics, experience, projects, DSA stats, certifications, and resume PDF |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + Vite 6 |
| 3D Rendering | Three.js + `@react-three/fiber` (instanced primitives) |
| Scroll Choreography | GSAP + `ScrollTrigger` |
| Styling | Tailwind CSS v4 + CSS custom properties (`src/index.css`) |
| Typography | Space Grotesk, Inter, JetBrains Mono (Google Fonts) |
| Hosting | Vercel (SPA rewrites via `vercel.json`) |

---

## Project Structure

```text
public/
├── certificates/               # 7 WebP certificate & badge assets
├── apple-touch-icon.png        # 180x180 developer-at-laptop touch icon
├── favicon.png                 # 64x64 developer-at-laptop favicon
├── hero-developer.webp         # 600x600 transparent illustration for shard assembly
├── monogram.webp               # 64x64 navbar monogram
├── Narayan_resume.pdf          # Downloadable resume
├── og-image.png                # 1200x630 Open Graph preview image
├── robots.txt
└── sitemap.xml
src/
├── components/
│   ├── constellation/
│   │   ├── Constellation.jsx   # Single InstancedMesh + single LineSegments WebGL renderer
│   │   ├── ConstellationSvg.jsx# Deterministic 2D SVG projection (mobile & Recruiter accent)
│   │   └── constellationData.js# Seeded Mulberry32 graph & 8 chapter layouts
│   ├── explore/
│   │   ├── StoryCanvas.jsx     # Desktop 52% right-hand Constellation + HTML domain overlays
│   │   ├── StoryChapters.jsx   # 8 chapters, marquee with pause/play, accessible lightbox
│   │   └── StoryStrip.jsx      # Sticky hairline chapter progress header
│   ├── recruiter/
│   │   ├── AtAGlance.jsx       # 4-stat summary strip
│   │   ├── ContactSection.jsx
│   │   ├── DsaSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── RecruiterHero.jsx   # Profile + desktop-only static ConstellationSvg accent
│   │   ├── RecruiterNav.jsx    # Sticky solid nav + mobile anchor bar
│   │   └── SkillsSection.jsx
│   ├── ui/                     # Reusable primitives (Button, Card, Nav, ProjectModal, etc.)
│   └── GatewayScreen.jsx
├── config/
│   └── siteConfig.js           # Canonical SITE_URL and per-route metadata
├── data/
│   ├── dsa.js                  # Problem-solving & contest ratings
│   ├── projectsData.js         # Single source of truth for projects
│   ├── recruiterData.js        # Profile, summary, experience, skills, education
│   └── storyData.js            # 8 chapters, domains, certificates, exploring topics
├── hooks/
│   ├── useDocumentMeta.js      # Updates title, description, canonical, OG/Twitter per route
│   └── useIsDesktop.js         # >= 768px media query hook (prevents WebGL mount on mobile)
├── pages/
│   ├── ExplorePage.jsx
│   └── RecruiterPage.jsx
├── App.jsx                     # Lazy-loaded routes + 404 fallback
├── index.css                   # Design tokens, typography scale, reduced-motion rules
└── main.jsx
```

---

## Mobile Behavior (`< 768px`)

| Route | Desktop (`>= 768px`) | Mobile (`< 768px`) |
|-------|----------------------|--------------------|
| **Gateway (`/`)** | Lazy-loaded WebGL `Constellation` on right 48% | Static `ConstellationSvg` backdrop (`opacity-25`), zero WebGL |
| **Story Mode (`/explore`)** | Fixed right 52% WebGL `Constellation` + 7 ScrollTriggers | Fixed `ConstellationSvg` backdrop (`opacity-20`), background still interpolates on scroll, all text visible immediately |
| **Recruiter (`/recruiter`)** | Static `ConstellationSvg` accent in hero (`>= 1024px`) | Accent hidden; 2×2 stats grid; horizontally scrollable section anchors with `Resume ↓` always reachable |

---

## Editing Content & `SITE_URL`

All portfolio content is decoupled from UI components:
- **Profile, Experience, Skills, Education, Certifications**: `src/data/recruiterData.js`
- **Projects (shared between Story & Recruiter)**: `src/data/projectsData.js`
- **DSA & Competitive Programming**: `src/data/dsa.js`
- **Story Chapters, Domains, Certificates, Exploring**: `src/data/storyData.js`
- **Canonical URL (`SITE_URL`)**: Update `SITE_URL` in `src/config/siteConfig.js`, and update the corresponding URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` if you attach a custom domain.

---

## Design Decisions

- **The Constellation**: Instead of a generic dark-neon template or character mascot, the visual anchor is a seeded, deterministic graph where nodes represent real projects, academic milestones, and engineering domains connected by logical edges (capped at degree 4 and `MAX_EDGE_LENGTH = 2.05` so the graph reads like a calm system architecture).
- **Instanced Rendering**: `Constellation.jsx` renders all nodes with a single `InstancedMesh` and all edges with a single `LineSegments` geometry, updating typed arrays imperatively inside `useFrame` with zero per-frame allocations, `dpr={[1, 1.75]}`, and automatic pausing when hidden or off-screen.
- **Accessibility**: Every foreground/background pair is verified for WCAG AA contrast (`#8E5908` for accent labels on `#EBE7DF` at `4.75:1`; `#14130F` at `15.07:1`; `#F2EFE8` on `#040404` at `17.85:1`). The certificate marquee includes a keyboard-accessible Pause/Play toggle, the lightbox traps and restores focus with `Esc` support, and `prefers-reduced-motion` disables rotation, drift, and marquee scrolling.
