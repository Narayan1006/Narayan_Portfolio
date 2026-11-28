# Copywriting Review (`polish/copy`)

Every fact, tool, and number below is traced to its exact source field in `src/data/`.
`EXPERIENCE[0].period` (`15 Jun 2026 – 06 Jul 2026`), `EXPERIENCE[0].bullets[1]` (`6+ LMS entities`), and empty `metrics: []` on `VeriHire AI`, `FieldAgent`, and `DealFlow` remain flagged as `TODO` and unchanged.

---

## 1. Gateway (`/`)

| Location | Before | After | Source |
|---|---|---|---|
| Role line (`GatewayScreen.jsx`) | `Software Engineer, AI/ML and Backend` | `Software Engineer · AI/ML, Backend, Full-stack` | `PROFILE.role`, `PROFILE.roleSubtitle` |
| `GATEWAY_PROOF` (`recruiterData.js`) | `343 algorithmic problems solved · 6 AI/ML & full-stack projects` | `343 DSA problems solved · 6 AI/ML and full-stack projects` | `dsa.totals.solved` (`343`), `PROJECTS_DATA.length` (`6`) |
| `PROFILE.availability` (`recruiterData.js`) | `Open to Internships & Opportunities` | `Open to software engineering internships` | `PROFILE.availability` |
| Card 1 (`GatewayScreen.jsx`) | `Explore the story` / `8-chapter walkthrough` | `Explore the story` / `8-chapter interactive tour` | `CHAPTERS.length` (`8`) |
| Card 2 (`GatewayScreen.jsx`) | `Recruiter view` / `Profile & resume PDF` | `Recruiter view` / `Resume, skills, and projects` | `PROFILE.resumePdf`, `SKILLS`, `PROJECTS` |
| Top-right link (`GatewayScreen.jsx`) | `Skip to Recruiter →` | `Skip to Recruiter view →` | UI navigation |
| Footer hint (`GatewayScreen.jsx`) | `Press [1] Story · [2] Recruiter` | `Shortcuts: 1 for Story · 2 for Recruiter` | `GatewayScreen.jsx` keydown handler |

---

## 2. Story Mode (`/explore`)

| Location | Before | After | Source |
|---|---|---|---|
| `PROFILE.tagline` (`recruiterData.js`) | `Building intelligent systems and production-oriented software.` | `I build AI/ML pipelines, backend APIs, and full-stack web apps.` | `SKILLS['AI / ML']`, `SKILLS.Backend`, `SKILLS.Frontend` |
| `01 / HELLO` prompt (`StoryChapters.jsx`) | `Scroll to trace the constellation ↓` | `Scroll to explore ↓` | UI prompt |
| `02 / IDENTITY` title (`storyData.js`) | `Engineering at the intersection of AI and systems.` | `I build software where AI meets backend engineering.` | `SUMMARY` (`recruiterData.js`) |
| `02 / IDENTITY` body (`storyData.js`) | `Computer Science undergraduate building end-to-end software...` | `I am a 3rd-year Computer Science student focused on ML pipelines, LLM applications, and REST APIs.` | `EDUCATION.degree`, `SKILLS['AI / ML']`, `SKILLS.Backend` |
| `02 / IDENTITY` pillars (`storyData.js`) | `AI / ML`, `Backend`, `Full Stack` | `AI/ML`, `Backend`, `Full-stack` (`Spring Boot, FastAPI, PostgreSQL, and REST APIs.`) | `DOMAINS`, `SKILLS` |
| `03 / JOURNEY` title & body (`storyData.js`) | `Academic & engineering progression.` / `Consistent academic...` | `Academic and engineering timeline.` / `My progression across science, mathematics, core computer science, and machine learning.` | `JOURNEY_MILESTONES[0,2,5].sub` |
| `04 / DOMAINS` title & foundation (`storyData.js`) | `Three core engineering clusters.` / `Connected by a shared problem-solving foundation...` | `Three core areas of work.` / `All three areas rest on DSA practice: 343 problems solved (181 DSA, 119 competitive, 43 fundamentals).` | `dsa.totals.solved`, `dsa.breakdown` |
| `DOMAINS[0..2]` (`storyData.js`) | `AI / ML`, `BACKEND`, `FULL STACK` | `AI/ML`, `Backend`, `Full-stack` | `DOMAINS` (`storyData.js`) |
| `05 / PROJECTS` title & body (`storyData.js`) | `Shipped systems & pipelines.` / `Each node in the constellation maps directly to a system below.` | `Projects and systems.` / `Select any card to inspect its pipeline, highlights, and GitHub repository.` | `PROJECTS_DATA` (`pipeline`, `highlights`, `github`), `ProjectModal.jsx` |
| `06 / CERTIFICATES` (`storyData.js`) | `Verified credentials & badges.` | `Certifications and challenges.` | `STORY_CERTIFICATES` |
| `07 / EXPLORING` (`storyData.js`) | `Active research & open edges.` | `What I am exploring next.` | `EXPLORING_TOPICS` |
| `08 / END` (`storyData.js`) | `Open to internships & engineering roles.` / `Ghaziabad, India · Open to Internships & Opportunities` | `Open to software engineering internships.` / `Ghaziabad, India · Open to software engineering internships` | `PROFILE.location`, `PROFILE.availability` |

---

## 3. Projects (`src/data/projectsData.js`)

| Project | Field | After | Source |
|---|---|---|---|
| **VeriHire AI** | `tagline` | `Candidate screening backed by semantic retrieval and GitHub evidence.` | `projectsData.js` `proj-verihire.description` |
| **VeriHire AI** | `description` | `A candidate screening platform combining ChromaDB semantic resume retrieval, live GitHub evidence checks, and LLM reasoning to produce explainable HIRE, REVIEW, or REJECT verdicts.` | `proj-verihire.tech` (`ChromaDB`), `proj-verihire.highlights` |
| **RankSense** | `tagline` | `Two-stage offline ranking of 100,000 candidates in ~25s on CPU.` | `proj-ranksense.metrics` (`100,000 candidates`, `~25 s`, `CPU`) |
| **RankSense** | `description` | `An offline two-stage candidate ranking system built for the India Runs Hackathon (Redrob AI). BM25 prunes 100,000 candidates to 1,000, and a PyTorch RankNet over 11 behavioral features re-ranks them in ~25s on CPU with zero network access.` | `proj-ranksense.tech` (`BM25`, `PyTorch`, `RankNet`), `proj-ranksense.highlights` |
| **Factory Automation Digital Twin** | `tagline` | `Forecasting production-line defects 30 to 75 minutes ahead.` | `proj-factory-automation.description`, `metrics` (`30-75 min early warning`) |
| **Factory Automation Digital Twin** | `description` | `A production-line digital twin trained on the 1.18M-part Bosch dataset. It combines a PyTorch defect MLP and LSTM autoencoder with MQTT telemetry streamed into InfluxDB and Grafana to forecast defects 30 to 75 minutes ahead.` | `proj-factory-automation.tech` (`PyTorch`, `LSTM Autoencoder`, `MQTT`, `InfluxDB`, `Grafana`), `highlights` (`1.18 million parts`) |
| **AeroTwin** | `tagline` | `Aircraft-engine digital twin predicting remaining useful life.` | `proj-aerotwin.tagline`, `metrics` (`RUL forecast`) |
| **AeroTwin** | `description` | `A physics-calibrated aircraft-engine digital twin built for Smart India Hackathon that monitors 14 telemetry channels across 6 failure modes to forecast remaining useful life (RUL).` | `proj-aerotwin.metrics` (`14 telemetry channels`, `6 failure modes`, `Built for SIH`), `highlights` |
| **FieldAgent** | `tagline` | `Offline-first clinical assistant for rural healthcare workers.` | `proj-fieldagent.description` (`ASHA healthcare workers`) |
| **FieldAgent** | `description` | `An offline-first Flutter clinical assistant for ASHA healthcare workers in low-connectivity areas, combining local SQLite storage, deterministic danger-flag detection, on-device Gemma 4 E4B referral notes, and Firebase Firestore sync.` | `proj-fieldagent.tech` (`Flutter`, `SQLite`, `Gemma 4 E4B`, `Firebase Firestore`), `highlights` |
| **DealFlow** | `tagline` | `Automated insurance claim verification and settlement workflow.` | `proj-dealflow.tagline`, `description` |
| **DealFlow** | `description` | `An insurance claim workflow combining a React dashboard, Gemini evidence analysis, Make.com automation, Supabase policy records, and wallet settlement infrastructure.` | `proj-dealflow.tech` (`React`, `Gemini`, `Make.com`, `Supabase`), `highlights` |

*(Added optional `role: ''` field to each project in `projectsData.js`, rendered in `ProjectModal.jsx` only when non-empty.)*

---

## 4. Recruiter Mode (`/recruiter`)

| Location | Before | After | Source |
|---|---|---|---|
| `PROFILE.roleSubtitle` | `AI / ML  ·  Backend  ·  Full Stack` | `AI/ML · Backend · Full-stack` | `PROFILE.roleSubtitle` |
| `SUMMARY` | `Computer Science undergraduate focused on AI/ML engineering...` | `I am a 3rd-year Computer Science undergraduate focused on AI/ML, backend services, and full-stack web apps. I have built end-to-end systems spanning ML pipelines, LLM applications, REST APIs, and SQL/vector databases. Open to software engineering internships.` | `EDUCATION.degree`, `SKILLS`, `PROFILE.availability` |
| `EXPERIENCE[0].description` | `Worked on a production-oriented Learning Management System...` | `Contributed to frontend development and backend REST API implementation for a Learning Management System.` | `EXPERIENCE[0].description` |
| `EXPERIENCE[0].bullets[1]` | `Worked on database integration and persistence across 6+ LMS entities...` | `Implemented database integration and persistence across 6+ LMS entities using PostgreSQL and H2.` | `EXPERIENCE[0].bullets[1]` (`TODO` preserved) |
| `EXPERIENCE[0].bullets[3]` | `Worked across frontend and backend areas of the LMS...` | `Contributed across React UI and Spring Boot services to support end-to-end LMS features.` | `EXPERIENCE[0].tech`, `EXPERIENCE[0].bullets[3]` |
| Section H2s | `Selected Systems & Projects`, `Data Structures & Competitive Programming`, `Technical Proficiency & Tooling`, `Education, Certifications & Achievements` | `Selected projects`, `DSA and competitive programming`, `Technical skills and tools`, `Education and certifications` | Section headings |
| `ContactSection` body | `Open to Internships & Opportunities. Reach out directly for...` | `Open to software engineering internships. Reach out directly by email or LinkedIn.` | `PROFILE.availability`, `PROFILE.email`, `PROFILE.linkedin` |

---

## 5. SEO, Metadata & JSON-LD (`src/config/siteConfig.js`, `index.html`)

| Field | After | Source |
|---|---|---|
| `gateway.title` | `Narayan Singh — Software Engineer (AI/ML, Backend, Full-stack)` | `PROFILE.name`, `PROFILE.role`, `PROFILE.roleSubtitle` |
| `gateway.description` | `Portfolio of Narayan Singh, a Computer Science student building AI/ML pipelines, backend APIs, and full-stack web apps. Open to software engineering internships.` | `EDUCATION.degree`, `SKILLS`, `PROFILE.availability` |
| `explore.title` | `Story Mode — Narayan Singh` | `PROFILE.name` |
| `explore.description` | `An 8-chapter interactive tour of Narayan Singh's background, AI/ML and backend projects, and certifications.` | `CHAPTERS.length`, `PROJECTS`, `CERTIFICATIONS` |
| `recruiter.title` | `Recruiter Profile & Resume — Narayan Singh` | `PROFILE.name`, `PROFILE.resumePdf` |
| `recruiter.description` | `Engineering profile of Narayan Singh: internship experience, AI/ML and full-stack projects, 343 DSA problems solved, certifications, and resume PDF.` | `EXPERIENCE`, `PROJECTS`, `dsa.totals.solved`, `CERTIFICATIONS` |
| JSON-LD `jobTitle` (`index.html`) | `Software Engineer (AI/ML, Backend, Full-stack)` | `PROFILE.role`, `PROFILE.roleSubtitle` |
