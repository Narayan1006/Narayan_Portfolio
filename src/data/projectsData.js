// ============================================================
// SINGLE SOURCE OF TRUTH — PROJECTS DATA
// Shared between Story Mode (Explore) and Recruiter Mode
// ============================================================

export const PROJECTS_DATA = [
  {
    id: 'proj-verihire',
    number: '01',
    name: 'VeriHire AI',
    category: 'AI Engineering',
    tagline: 'Evidence-backed hiring intelligence beyond resume keywords.',
    description:
      'A candidate screening platform combining semantic resume retrieval, live GitHub evidence, and LLM reasoning to produce explainable HIRE, REVIEW, or REJECT verdicts.',
    tech: [
      'React 19',
      'TypeScript',
      'FastAPI',
      'ChromaDB',
      'Sentence Transformers',
      'Groq / Llama',
      'PostgreSQL',
      'Docker',
    ],
    highlights: [
      'Built a 3-layer hiring verification pipeline (semantic retrieval -> GitHub evidence verification -> LLM reasoning).',
      'Semantic resume-to-job matching using ChromaDB and Sentence Transformers.',
      'Automated reasoning layer generating explainable verdicts (HIRE / REVIEW / REJECT).',
      'Engineered modular evaluation pipeline with FastAPI backend and ChromaDB persistence.',
    ],
    pipeline: [
      'Resume + Job Description',
      'Semantic Retrieval',
      'GitHub Evidence',
      'LLM Reasoning',
      'HIRE / REVIEW / REJECT',
    ],
    metrics: [], // TODO: Narayan to supply verified metric for VeriHire AI
    github: 'https://github.com/Narayan1006/VireHire',
    live: 'https://vire-hire.vercel.app',
  },
  {
    id: 'proj-ranksense',
    number: '02',
    name: 'RankSense',
    category: 'Machine Learning',
    tagline: 'Ranking 100,000 candidates in approximately 25 seconds on CPU.',
    description:
      'An offline two-stage candidate ranking system built for the India Runs Hackathon (Redrob AI); BM25 prunes 100,000 candidates to 1,000, then a PyTorch RankNet over 11 behavioural features re-ranks candidates in about 25 seconds on CPU with zero network access.',
    tech: [
      'Python',
      'BM25',
      'RankNet',
      'PyTorch',
      'Pandas',
      'NumPy',
      'Scikit-Learn',
    ],
    highlights: [
      'Built an offline 2-stage candidate ranking pipeline for the India Runs Hackathon (Redrob AI).',
      'BM25 retrieval prunes 100,000 candidates down to top 1,000 based on career titles.',
      'PyTorch RankNet re-ranks candidates over 11 behavioural features.',
      'End-to-end inference completed in ~25 seconds on CPU with zero network access.',
    ],
    pipeline: [
      '100K Candidates',
      'BM25 Retrieval',
      'Top 1,000',
      '11 Behavioural Features',
      'RankNet',
      'Top 100',
    ],
    metrics: ['100,000 candidates', '~25 s', 'CPU', '0 network'],
    github: 'https://github.com/Narayan1006/RankSense',
    live: 'https://huggingface.co/spaces/Narayan1006/Ranksense',
  },
  {
    id: 'proj-factory-automation',
    number: '03',
    name: 'Factory Automation Digital Twin',
    category: 'Industrial IoT & ML',
    tagline: 'Predictive defect forecasting 30 to 75 minutes before physical inspection.',
    description:
      'A production-line digital twin trained on the Bosch dataset (1.18M parts). Combines PyTorch defect MLP and LSTM autoencoders with MQTT telemetry streamed into InfluxDB and Grafana dashboards to forecast defects 30 to 75 minutes ahead.',
    tech: [
      'Python',
      'PyTorch',
      'LSTM Autoencoder',
      'MQTT',
      'InfluxDB',
      'Grafana',
      'Pandas',
      'NumPy',
    ],
    highlights: [
      'Trained on Bosch production-line dataset spanning 1.18 million parts.',
      'PyTorch defect MLP classifier combined with an LSTM autoencoder for anomaly detection.',
      'Live telemetry pipeline streaming over MQTT into InfluxDB with Grafana dashboards.',
      'Forecasts assembly-line defects 30 to 75 minutes before physical inspection.',
    ],
    pipeline: [
      'Bosch Dataset (1.18M)',
      'MQTT Telemetry',
      'InfluxDB Storage',
      'LSTM Autoencoder + MLP',
      '30-75 min Forecast',
      'Grafana Dashboards',
    ],
    metrics: ['1.18M parts', '30-75 min early warning', 'MQTT -> InfluxDB', 'Grafana'],
    github: 'https://github.com/Narayan1006/Factory_Automation',
    live: null, // TODO: Narayan to fill
  },
  {
    id: 'proj-aerotwin',
    number: '04',
    name: 'AeroTwin',
    category: 'Digital Twin & AI',
    tagline: 'Physics-calibrated aircraft-engine digital twin with remaining-useful-life forecast.',
    description:
      'A physics-calibrated aircraft-engine digital twin monitoring 14 telemetry channels across 6 failure modes to predict remaining useful life (RUL), built for Smart India Hackathon.',
    tech: [
      'Python',
      'Digital Twin Modeling',
      'Time-Series Analysis',
      'RUL Forecasting',
      'FastAPI',
      'Telemetry Stream',
    ],
    highlights: [
      'Physics-calibrated digital twin architecture for aircraft-engine health monitoring.',
      'Monitors 14 real-time telemetry channels to diagnose 6 distinct failure modes.',
      'Predicts remaining useful life (RUL) to enable preventative maintenance interventions.',
      'Built for Smart India Hackathon.',
    ],
    pipeline: [
      '14 Telemetry Channels',
      'Physics Calibration',
      '6 Failure Modes',
      'RUL Forecasting',
      'Maintenance Verdict',
    ],
    metrics: ['14 telemetry channels', '6 failure modes', 'RUL forecast', 'Built for SIH'],
    github: null, // TODO: Narayan to fill
    live: 'https://sih26054-male-uav-digital-twin.onrender.com',
  },
  {
    id: 'proj-fieldagent',
    number: '05',
    name: 'FieldAgent',
    category: 'On-Device AI',
    tagline: 'Offline-first AI healthcare assistance for rural India.',
    description:
      'A Flutter mobile clinical assistant designed for ASHA healthcare workers in low-connectivity environments, combining local patient data, deterministic danger-flag detection, automatic cloud synchronization, and on-device Gemma AI for referral notes.',
    tech: [
      'Flutter',
      'Dart',
      'SQLite',
      'Firebase Firestore',
      'Gemma 4 E4B',
      'Flutter Gemma',
      'Connectivity Plus',
    ],
    highlights: [
      'Built offline-first patient data flow using SQLite for local persistence in zero-connectivity environments.',
      'Implemented deterministic danger-flag detection for clinical risk assessment without network access.',
      'Integrated on-device Gemma 4 E4B via Flutter Gemma to generate referral notes locally on the device.',
      'Added automatic cloud synchronization to Firebase Firestore when connectivity is restored.',
    ],
    pipeline: [
      'Patient Data',
      'Local SQLite',
      'Danger Flags',
      'On-Device Gemma',
      'Referral Note',
      'Firestore Sync',
    ],
    metrics: [], // TODO: Narayan to supply verified metric for FieldAgent
    github: 'https://github.com/Narayan1006/FieldAgent',
    live: 'https://github.com/Narayan1006/FieldAgent/releases/latest/download/app-release.apk',
  },
  {
    id: 'proj-dealflow',
    number: '06',
    name: 'DealFlow',
    category: 'AI Automation',
    tagline: 'AI-powered insurance claim verification and settlement.',
    description:
      'An AI-powered insurance workflow that analyzes claim evidence with Gemini, validates it against policy data, and automates claim decisions through an event-driven workflow connecting email, AI, Supabase, and wallet infrastructure.',
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Gemini',
      'Make.com',
      'Supabase',
      'PostgreSQL',
      'Ethers.js',
    ],
    highlights: [
      'Built an AI-assisted insurance claim workflow using Gemini for receipt and evidence analysis.',
      'Automated claim processing through Make.com connecting email, AI analysis, and application workflows.',
      'Worked on frontend and backend areas of the application, including the dashboard experience and workflow integration.',
      'Connected Supabase policy and financial data with wallet infrastructure for automated settlement workflows.',
    ],
    pipeline: [
      'Claim Evidence',
      'Gemini Vision',
      'Policy Verification',
      'AI Verdict',
      'Ledger Update',
      'Email Notification',
    ],
    metrics: [], // TODO: Narayan to supply verified metric for DealFlow
    github: 'https://github.com/Narayan1006/Deal-Flow',
    live: 'https://deal-flows.netlify.app/',
  },
];

