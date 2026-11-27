import { PROJECTS_DATA } from './projectsData'
import { PROFILE, SUMMARY } from './recruiterData'
import { dsa } from './dsa'

// ============================================================
// STORY MODE DATA — 8 CHAPTERS
// ============================================================

export const CHAPTERS = [
  { id: 'hello', label: 'HELLO', number: '01', progress: 0.0 },
  { id: 'identity', label: 'IDENTITY', number: '02', progress: 0.12 },
  { id: 'journey', label: 'JOURNEY', number: '03', progress: 0.24 },
  { id: 'domains', label: 'DOMAINS', number: '04', progress: 0.38 },
  { id: 'projects', label: 'PROJECTS', number: '05', progress: 0.54 },
  { id: 'certificates', label: 'CERTIFICATES', number: '06', progress: 0.72 },
  { id: 'exploring', label: 'EXPLORING', number: '07', progress: 0.86 },
  { id: 'end', label: 'END', number: '08', progress: 1.0 },
]

export const STORY_COPY = {
  hello: {
    eyebrow: '01 / HELLO',
    title: PROFILE.name,
    subtitle: `${PROFILE.role} — ${PROFILE.roleSubtitle}`,
    body: PROFILE.tagline,
  },
  identity: {
    eyebrow: '02 / IDENTITY',
    title: 'Engineering at the intersection of AI and systems.',
    body: 'Computer Science undergraduate building end-to-end software—from ML pipelines and LLM reasoning to production REST APIs.',
    pillars: [
      { label: 'AI / ML', detail: 'ML pipelines, RAG retrieval, and on-device inference.' },
      { label: 'Backend', detail: 'Spring Boot, FastAPI, PostgreSQL, and REST architectures.' },
      { label: 'Full Stack', detail: 'React interfaces wired end-to-end to real data.' },
    ],
  },
  journey: {
    eyebrow: '03 / JOURNEY',
    title: 'Academic & engineering progression.',
    body: 'Consistent academic and technical growth across core computer science, systems, and machine learning.',
  },
  domains: {
    eyebrow: '04 / DOMAINS',
    title: 'Three core engineering clusters.',
    foundation: `Connected by a shared problem-solving foundation: ${dsa.totals.solved} problems solved (${dsa.breakdown.dsa.total} DSA, ${dsa.breakdown.competitive.total} competitive, ${dsa.breakdown.fundamentals.total} fundamentals).`,
  },
  projects: {
    eyebrow: '05 / PROJECTS',
    title: 'Shipped systems & pipelines.',
    body: 'Each node in the constellation maps directly to a system below.',
  },
  certificates: {
    eyebrow: '06 / CERTIFICATES',
    title: 'Verified credentials & badges.',
    body: 'Hover or focus to pause. Select any credential to inspect.',
  },
  exploring: {
    eyebrow: '07 / EXPLORING',
    title: 'Active research & open edges.',
    body: 'Topics currently in progress at the outer edge of the graph.',
  },
  end: {
    eyebrow: '08 / END',
    title: 'Open to internships & engineering roles.',
    body: `${PROFILE.location} · ${PROFILE.availability}`,
  },
}

// Journey milestones
export const JOURNEY_MILESTONES = [
  {
    label: '10TH GRADE (SECONDARY)',
    sub: 'Strong academic foundation in science and mathematics.',
    tag: 'SCORE: 90%',
  },
  {
    label: '12TH GRADE (SENIOR SECONDARY)',
    sub: 'Specialized in Science / Mathematics stream.',
    tag: 'SCORE: 86%',
  },
  {
    label: 'B.TECH — 1ST SEMESTER',
    sub: 'Foundations of Computer Science & Engineering mathematics.',
    tag: 'SGPA: 8.00',
  },
  {
    label: 'B.TECH — 2ND SEMESTER',
    sub: 'Core programming, C language, and computer systems.',
    tag: 'SGPA: 8.64',
  },
  {
    label: 'B.TECH — 3RD SEMESTER',
    sub: 'Data Structures, Algorithms & Database Management Systems.',
    tag: 'SGPA: 7.98',
  },
  {
    label: 'B.TECH — 4TH SEMESTER',
    sub: 'Object-Oriented Programming, Java, and Machine Learning Fundamentals.',
    tag: 'SGPA: 7.64',
    active: true,
  },
]

// 3 Labeled Clusters for Chapter 4 (Domains)
export const DOMAINS = [
  {
    key: 'ai',
    label: 'AI / ML',
    description: 'Turning data into systems that can learn.',
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'FastAPI'],
  },
  {
    key: 'backend',
    label: 'BACKEND',
    description: 'Building the systems behind the interface.',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'JPA'],
  },
  {
    key: 'fullstack',
    label: 'FULL STACK',
    description: 'From API to interface, end to end.',
    tech: ['React', 'JavaScript', 'Tailwind', 'Vite'],
  },
]

// Projects for Story Mode (single source of truth from projectsData.js)
export const STORY_PROJECTS = PROJECTS_DATA

// Certificates & Badges for Story Mode
export const STORY_CERTIFICATES = [
  {
    id: 'cert-cs50',
    title: 'CS50x — Introduction to Computer Science',
    type: 'Certificate',
    issuer: 'Harvard University',
    date: '2025',
    detail: 'Completion of CS50x, including ten problem sets and one final project.',
    credentialId: null,
    verifyUrl: 'https://cs50.harvard.edu/certificates/d1633f48-5302-411d-8abd-80938fbad7b9',
    image: '/certificates/cs50_harvard.webp',
    width: 1024,
    height: 774,
    alt: 'Certificate of completion for CS50x issued by Harvard University',
  },
  {
    id: 'cert-aws',
    title: 'AWS Academy Graduate - Cloud Foundations',
    type: 'Training Badge',
    issuer: 'AWS Academy',
    date: '01/29/2026',
    detail: '20 course hours completed in Cloud Foundations.',
    credentialId: null,
    verifyUrl: 'https://www.credly.com/go/wuKLi4cs',
    image: '/certificates/aws_cloud_foundations.webp',
    width: 1024,
    height: 719,
    alt: 'AWS Academy Graduate Cloud Foundations Training Badge',
  },
  {
    id: 'badge-google-vertex',
    title: 'Prompt Design in Vertex AI',
    type: 'Skill Badge',
    issuer: 'Google Cloud',
    date: '2026',
    detail: 'Machine Learning & AI skill validation badge.',
    credentialId: null,
    verifyUrl: null,
    image: '/certificates/google_cloud_prompt_design.webp',
    width: 1024,
    height: 1024,
    alt: 'Google Cloud Skill Badge for Prompt Design in Vertex AI',
  },
  {
    id: 'cert-promptwars-1',
    title: 'PromptWars Virtual — Challenge 1',
    type: 'Challenge',
    issuer: 'Google for Developers & Hack2Skill',
    date: '04/08/2026',
    detail: 'Generative AI solution submission for Challenge 1 during PromptWars Virtual.',
    credentialId: '2026H2S04PWVCHL1-A00042',
    verifyUrl: null,
    image: '/certificates/promptwars_challenge_1.webp',
    width: 992,
    height: 742,
    alt: 'Challenge recognition for PromptWars Virtual Challenge 1 from Google for Developers & Hack2Skill',
  },
  {
    id: 'cert-promptwars-2',
    title: 'PromptWars Virtual — Challenge 2 (Top 400)',
    type: 'Challenge',
    issuer: 'Google for Developers & Hack2Skill',
    date: '11/08/2026',
    detail: 'Top 400 Leaderboard for Challenge 2 during PromptWars Virtual.',
    credentialId: '2026H2S05PWVCHL2-AT00186',
    verifyUrl: null,
    image: '/certificates/promptwars_challenge_2.webp',
    width: 1024,
    height: 767,
    alt: 'Challenge achievement for PromptWars Virtual Challenge 2 Top 400 from Google for Developers & Hack2Skill',
  },
  {
    id: 'cert-hr-java',
    title: 'Java (Basic)',
    type: 'Skill Certification',
    issuer: 'HackerRank',
    date: '20 Dec, 2025',
    detail: 'Passed the HackerRank skill certification test for Java.',
    credentialId: '908A8C76FA2E',
    verifyUrl: null,
    image: '/certificates/hackerrank_java.webp',
    width: 1024,
    height: 645,
    alt: 'HackerRank Java Basic Skill Certification for Narayan Singh',
  },
  {
    id: 'cert-hr-python',
    title: 'Python (Basic)',
    type: 'Skill Certification',
    issuer: 'HackerRank',
    date: '21 May, 2025',
    detail: 'Passed the HackerRank skill certification test for Python.',
    credentialId: '2CF679B32803',
    verifyUrl: null,
    image: '/certificates/hackerrank_python.webp',
    width: 1024,
    height: 704,
    alt: 'HackerRank Python Basic Skill Certification for Narayan Singh',
  },
]

// Currently exploring (user-confirmed topics)
export const EXPLORING_TOPICS = [
  { label: 'AI ENGINEERING', sub: 'RAG pipelines · retrieval systems' },
  { label: 'LLM AGENTS', sub: 'Agentic workflows · tool use' },
  { label: 'CLOUD DEPLOYMENT', sub: 'GCP · AWS infrastructure' },
  { label: 'OPEN SOURCE', sub: 'Contributing to the community' },
  { label: 'COMPETITIVE PROG.', sub: 'DSA · problem solving depth' },
]

export const SOCIAL = {
  github: 'https://github.com/Narayan1006',
  linkedin: 'https://www.linkedin.com/in/singhnarayan',
  email: 'singhnarayan0866@gmail.com',
  resume: '/Narayan_resume.pdf',
}
