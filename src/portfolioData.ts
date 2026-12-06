export type Project = {
  id: string
  number: string
  name: string
  category: string
  tagline: string
  description: string
  tech: string[]
  pipeline: string[]
  highlights: string[]
  metrics: string[]
  github: string | null
  live: string | null
  image?: string
  featuredPage?: number
  tone: 'amber' | 'blue' | 'green' | 'violet' | 'coral' | 'ink'
}

export const PROFILE = {
  name: 'Narayan Singh',
  role: 'Software Engineer',
  subtitle: 'AI/ML · Backend · Full-stack',
  email: 'singhnarayan0866@gmail.com',
  location: 'Ghaziabad, India',
  availability: 'Open to software engineering internships',
  github: 'https://github.com/Narayan1006',
  linkedin: 'https://www.linkedin.com/in/singhnarayan',
}

export const PROJECTS: Project[] = [
  {
    id: 'proj-verihire',
    number: '01',
    name: 'VeriHire AI',
    category: 'AI Engineering',
    tagline: 'Candidate screening backed by semantic retrieval and GitHub evidence.',
    description:
      'A three-layer candidate verification engine combining dense semantic retrieval, live GitHub repository evidence checks, and structured LLM reasoning to produce transparent hiring verdicts.',
    tech: ['React 19', 'TypeScript', 'FastAPI', 'ChromaDB', 'Sentence Transformers', 'Groq / Llama', 'PostgreSQL', 'Docker'],
    pipeline: ['Resume + JD', 'Semantic Retrieval', 'GitHub Evidence', 'LLM Reasoning', 'Verdict'],
    highlights: [
      'Semantic resume-to-job matching using ChromaDB and Sentence Transformers.',
      'Live GitHub activity & repository evidence verification against resume claims.',
      'Explainable HIRE / REVIEW / REJECT verdicts with traceable supporting signals.',
    ],
    metrics: ['3-layer verification', 'Explainable verdicts', 'FastAPI + ChromaDB'],
    github: 'https://github.com/Narayan1006/VireHire',
    live: 'https://web-zeta-ruddy-39.vercel.app/',
    image: '/projects/verihire.png',
    image: '/projects/verihire.png',
    featuredPage: 3,
    tone: 'amber',
  },
  {
    id: 'proj-ranksense',
    number: '02',
    name: 'RankSense',
    category: 'Machine Learning',
    tagline: 'Two-stage offline ranking of 100,000 candidates in ~25s on CPU.',
    description:
      'Built for the India Runs Hackathon (Redrob AI): BM25 prunes 100,000 candidates to 1,000, then a PyTorch RankNet over 11 behavioral features re-ranks the top 100 completely offline.',
    tech: ['Python', 'BM25', 'RankNet', 'PyTorch', 'Pandas'],
    pipeline: ['100K Candidates', 'BM25 Retrieval', 'Top 1,000', '11 Features', 'RankNet', 'Top 100'],
    highlights: [
      'Stage 1: BM25 lexical retrieval prunes 100,000 candidates down to 1,000.',
      'Stage 2: PyTorch RankNet scores 11 engineered behavioral & relevance features.',
      'Executes end-to-end in ~25 seconds on CPU with zero network dependencies.',
    ],
    metrics: ['100,000 candidates', '~25 seconds on CPU', '0 network'],
    github: 'https://github.com/Narayan1006/RankSense',
    live: 'https://ranksense-demo.onrender.com/',
    image: '/projects/ranksense.png',
    image: '/projects/ranksense.png',
    featuredPage: 4,
    tone: 'blue',
  },
  {
    id: 'proj-factory-automation',
    number: '03',
    name: 'Factory Digital Twin',
    category: 'Industrial IoT & ML',
    tagline: 'Forecasting production-line defects 30 to 75 minutes ahead.',
    description:
      'An industrial predictive-maintenance pipeline trained on the 1.18M-part Bosch production dataset, streaming real-time MQTT telemetry into InfluxDB and Grafana for early defect alerts.',
    tech: ['PyTorch', 'LSTM Autoencoder', 'MLP', 'MQTT', 'InfluxDB', 'Grafana'],
    pipeline: ['1.18M Parts', 'MQTT Stream', 'InfluxDB', 'LSTM + MLP', 'Early Warning'],
    highlights: [
      'Trained LSTM Autoencoder + MLP anomaly models on 1.18M Bosch manufacturing parts.',
      'Real-time MQTT telemetry ingestion into InfluxDB time-series storage.',
      'Live Grafana observability dashboards forecasting defects 30–75 minutes ahead.',
    ],
    metrics: ['1.18M parts', '30–75 min warning', 'MQTT -> Grafana'],
    github: 'https://github.com/Narayan1006/Factory_Automation',
    live: null,
    tone: 'green',
  },
  {
    id: 'proj-aerotwin',
    number: '04',
    name: 'AeroTwin',
    category: 'Digital Twin & AI',
    tagline: 'Aircraft-engine digital twin predicting remaining useful life.',
    description:
      'Physics-calibrated aircraft-engine digital twin built for Smart India Hackathon, monitoring 14 telemetry channels across 6 failure modes to forecast Remaining Useful Life (RUL).',
    tech: ['Python', 'Digital Twin', 'Time Series', 'FastAPI', 'RUL Forecasting'],
    pipeline: ['14 Channels', 'Physics Calibration', '6 Failure Modes', 'RUL Forecast'],
    highlights: [
      'Monitors 14 real-time engine telemetry channels with physics-calibrated baselines.',
      'Diagnoses 6 distinct turbine and compressor degradation failure modes.',
      'Computes Remaining Useful Life (RUL) forecasts to schedule preventative maintenance.',
    ],
    metrics: ['14 channels', '6 failure modes', 'Built for SIH'],
    github: null,
    live: 'https://sih26054-male-uav-digital-twin.onrender.com',
    tone: 'violet',
  },
  {
    id: 'proj-fieldagent',
    number: '05',
    name: 'FieldAgent',
    category: 'On-Device AI',
    tagline: 'Offline-first clinical assistant for rural healthcare workers.',
    description:
      'A Flutter mobile clinical assistant built for ASHA healthcare workers in low-connectivity regions, pairing local SQLite records and deterministic danger-flag rules with on-device Gemma AI.',
    tech: ['Flutter', 'Dart', 'SQLite', 'Gemma 4 E4B', 'Firebase Firestore'],
    pipeline: ['Patient Data', 'SQLite', 'Danger Flags', 'On-device Gemma', 'Cloud Sync'],
    highlights: [
      '100% offline-first patient triage with deterministic clinical danger-flag detection.',
      'Runs Gemma 4 E4B on-device to generate structured referral notes without internet.',
      'Automatic background synchronization to Firebase Firestore when connectivity returns.',
    ],
    metrics: ['Offline-first', 'On-device Gemma', 'ASHA clinical workflow'],
    github: 'https://github.com/Narayan1006/FieldAgent',
    live: 'https://github.com/Narayan1006/FieldAgent/releases/latest/download/app-release.apk',
    tone: 'coral',
  },
  {
    id: 'proj-dealflow',
    number: '06',
    name: 'DealFlow',
    category: 'AI Automation',
    tagline: 'Automated insurance claim verification and settlement workflow.',
    description:
      'End-to-end automated claim processing system combining Gemini Vision evidence inspection, policy rule verification, Make.com orchestration, Supabase persistence, and Ethers.js settlement.',
    tech: ['React', 'Gemini Vision', 'Make.com', 'Supabase', 'Ethers.js'],
    pipeline: ['Claim Evidence', 'Gemini Vision', 'Policy Check', 'AI Verdict', 'Settlement'],
    highlights: [
      'Multimodal Gemini Vision analysis of uploaded claim photos and supporting documents.',
      'Automated policy-coverage cross-checking and Make.com workflow orchestration.',
      'Audit-logged claim state in Supabase with Ethers.js settlement triggers.',
    ],
    metrics: ['End-to-end workflow', 'Gemini Vision', 'Automated settlement'],
    github: 'https://github.com/Narayan1006/Deal-Flow',
    live: 'https://deal-flows.netlify.app/',
    tone: 'ink',
  },
]

export const DSA = {
  solved: 343,
  contests: 25,
  activeDays: 101,
  maxStreak: 26,
}

export const SKILLS = [
  { label: '01 / Languages', items: ['Java', 'Python', 'TypeScript', 'C'] },
  { label: '02 / Backend', items: ['Spring Boot', 'FastAPI', 'REST APIs', 'PostgreSQL'] },
  { label: '03 / AI & ML', items: ['PyTorch', 'RAG', 'Embeddings', 'Vector DBs'] },
]

export const CERTIFICATIONS = [
  { name: 'CS50x', issuer: 'Harvard', file: '/certificates/cs50_harvard.webp' },
  { name: 'AWS Cloud Foundations', issuer: 'AWS Academy', file: '/certificates/aws_cloud_foundations.webp' },
  { name: 'Prompt Design in Vertex AI', issuer: 'Google Cloud', file: '/certificates/google_cloud_prompt_design.webp' },
  { name: 'Java (Basic)', issuer: 'HackerRank', file: '/certificates/hackerrank_java.webp' },
  { name: 'Python (Basic)', issuer: 'HackerRank', file: '/certificates/hackerrank_python.webp' },
]

export const PARTICIPATIONS = [
  { name: 'Smart India Hackathon (SIH)', detail: 'AeroTwin · Aircraft Digital Twin', file: null },
  { name: 'India Runs Hackathon', detail: 'Redrob AI · RankSense (100K in ~25s)', file: null },
  { name: 'PromptWars Challenge I & II', detail: 'AI Prompt Engineering', file: '/certificates/promptwars_challenge_1.webp' },
  { name: '25 CP Contests', detail: 'CodeChef (13) · Codeforces (8) · AtCoder (4)', file: null },
]
