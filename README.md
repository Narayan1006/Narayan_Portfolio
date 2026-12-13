# Narayan Singh — Personal Portfolio

An editorial, stacked-pages software engineering portfolio built with **React 19**, **TypeScript**, and **Vite 8**, featuring tactile warm off-white paper sheets (`#FCFAF2` / `#FFFDF6`), champagne-yellow accents (`#F5CD47`), and **Yolk**—a 100% client-side, retrieval-based portfolio buddy.

**Live:** [https://www.narayan06.me/](https://www.narayan06.me/)

---

## Overview

The portfolio is organized as a physical deck of **7 stacked sheets** that slide over one another via mouse wheel/trackpad, touch swipe, keyboard arrows, dot navigation, or the index menu:

| Sheet | Title | Content |
|-------|-------|---------|
| `01 / 07` | **Cover** | Name, role summary, availability indicator, and entry trigger |
| `02 / 07` | **Profile** | 343 DSA solves proof card, engineering bio, philosophy, and academic facts |
| `03 / 07` | **Selected Systems** | Interactive index of 6 shipped AI/ML & full-stack projects with hover previews and detail modals |
| `04 / 07` | **OneOff** | Single-owner scheduled UI component drop platform (Java 21, Spring Boot 4, PostgreSQL 16, Caddy) |
| `05 / 07` | **VeriHire AI** | 3-layer hiring verification pipeline case study |
| `06 / 07` | **Experience & Skills** | Technical stack, Yukti Software internship, ABES Engineering College, and hyperlinked certifications, hackathons & CP badges |
| `07 / 07` | **Contact** | Direct email, downloadable PDF résumé (`/Narayan_resume.pdf`), social links, and message form |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript + Vite 8 |
| Routing | `react-router` |
| Icons | `lucide-react` |
| Styling | Custom editorial CSS (`src/index.css` & `src/buddy/buddy.css`) |
| Typography | DM Serif Display, Inter (Google Fonts) |
| Hosting | Vercel (`vercel.json` SPA rewrites) |

---

## Project Structure

```text
public/
├── certificates/             # Verified PDF/image certificates & badges (CS50x, AWS, Nasscom, Google Cloud, UniHack, CodeChef, LeetCode, etc.)
├── projects/                 # Project UI preview screenshots
├── favicon.svg               # Stacked-pages SVG favicon
├── Narayan_resume.pdf        # Downloadable PDF résumé
├── robots.txt
└── sitemap.xml
src/
├── app/
│   ├── App.tsx               # RouterProvider entry
│   └── routes.tsx            # Route configuration
├── buddy/
│   ├── answerBank.ts         # 118 scripted Q&A entries across 12 categories
│   ├── matcher.ts            # Pure client-side retrieval, stemming, fuzzy & context matcher
│   ├── BuddyPet.tsx          # Draggable, resizable SVG/CSS "Yolk" character
│   ├── BuddyChat.tsx         # Lazy-loaded accessible chat panel (sessionStorage)
│   ├── buddy.css             # Scoped styles for Yolk & chat panel
│   └── testMatcher.ts        # CLI test script for 35+ sample queries
├── App.tsx                   # 7-sheet stacked portfolio & navigation
├── index.css                 # Editorial off-white tokens, stacked-sheet geometry & responsive rules
├── main.tsx
└── portfolioData.ts          # Single source of truth for profile, projects, DSA & skills
```

---

## Yolk — Offline Portfolio Buddy

Yolk (`src/buddy/`) is a 100% client-side, retrieval-based assistant with **zero backend calls or LLMs**. The chat panel and answer bank are lazy-loaded only when a visitor clicks Yolk.

### Features
- **Draggable & Resizable:** Visitors can drag Yolk anywhere on screen and adjust its size (`−` / `+` in the chat header), persisted in `sessionStorage`.
- **Interactive Reactions:** Idle blink & bob, cursor-tracking pupils, page-change hop, happy/puzzled expressions, and once-per-session page-aware speech bubbles.
- **Accessible Chat UI:** `Esc` closes, `Enter` sends, focus-trapped dialog, `aria-live="polite"` announcements, typing indicator + typewriter reveal, and `prefers-reduced-motion` support.

### Adding or Editing Answers
1. Open `src/buddy/answerBank.ts` and add or update an entry in `ANSWER_BANK`:
   ```ts
   {
     id: 'unique-entry-id',
     category: 'projects', // greetings | about | skills | projects | experience_education | availability_hiring | contact_resume | fun_personal | portfolio_meta | navigation | pet_personality | fallback
     topic: 'verihire',    // optional: enables pronoun follow-ups ("it", "that project")
     keywords: ['verihire', 'rag', 'chromadb'],
     patterns: ['tell me about verihire', 'how does verihire work'],
     answer: 'Concise 1-3 sentence reply in third person about Narayan.',
     followUps: ['Chip 1', 'Chip 2', 'Chip 3'],
     action: { type: 'goto', page: 3 }, // optional: navigates to page index 0-6
   }
   ```
2. Test changes with the offline matcher script:
   ```bash
   node src/buddy/testMatcher.ts
   ```

---

## Development & Build

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Type-check (tsc -b) and build production bundle
```
