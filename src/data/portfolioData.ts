/**
 * src/data/portfolioData.ts
 * Single source of truth populated directly from Mistri Daksh Ashokkumar's Resume.
 * Update external profile/project URLs centrally below when ready.
 */

export type ClipVariant =
  | 'top-rip'
  | 'bottom-rip'
  | 'all-edges-rip'
  | 'corner-tear'
  | 'jagged-strip';

export interface SocialLinkConfig {
  id: 'email' | 'phone' | 'linkedin' | 'github' | 'portfolio';
  label: string;
  handle: string;
  url: string;
}

export interface ProjectCaseFile {
  id: string;
  caseNumber: string;
  issueRef: string;
  title: string;
  kicker: string;
  statusStamp: string;
  stampTone: 'accent' | 'secondary' | 'crimson' | 'navy';
  summary: string;
  leadParagraph: string;
  techStack: string[];
  architectureHighlights: string[];
  engineeringTakeaways: string[];
  clipVariant: ClipVariant;
  tiltDeg: number;
  screenshotUrl?: string;
  screenshotCaption?: string;
  sourceLabel?: string;
  sourceUrl: string;
  reportLabel?: string;
  reportUrl: string;
}

export interface TechCategory {
  id: string;
  deskCode: string;
  title: string;
  subtitle: string;
  items: { name: string; tag: string }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  badge: string;
}

export interface AchievementDispatch {
  id: string;
  wireCode: string;
  date: string;
  badge: string;
  headline: string;
  summary: string;
  tags: string[];
}

export interface DeskNote {
  id: string;
  stamp: string;
  title: string;
  body: string;
  footnote: string;
  initialX: number;
  initialY: number;
  rotation: number;
  pinColor: 'gold' | 'cyan' | 'crimson';
}

export const RESUME_PDF_PATH = '/Daksh_Mistri_Resume.pdf';
export const RESUME_DOWNLOAD_NAME = 'Mistri_Daksh_Ashokkumar_Resume.pdf';

export const SITE_PROFILE = {
  publicationName: 'DAKSH MISTRI',
  name: 'Mistri Daksh Ashokkumar',
  shortName: 'Daksh Mistri',
  roleHeadline: 'AI Research Engineer',
  subHeadline:
    'Computer Engineering undergraduate focused on multilingual NLP and speech recognition for devices with limited computing power.',
  editorialLead:
    'Built a Gujarati voice advisory system using retrieval-augmented generation (RAG) and benchmarked an 8-bit speech model on a CPU — alongside deterministic 2D/3D browser animations and multi-tool repository security scanning.',
  location: 'Mehsana, Gujarat, India',
  phone: '+91 9510902912',
  email: 'dakshmistri369@gmail.com',
} as const;

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'btech-spu',
    degree: 'B.Tech in Computer Engineering',
    institution: 'Sankalchand Patel University, Mehsana',
    period: 'Aug 2023 – May 2027 (expected)',
    badge: 'UNDERGRADUATE',
  },
  {
    id: 'class-xii',
    degree: 'Class XII (Science)',
    institution: 'Gujarat Board',
    period: 'March 2023',
    badge: 'HIGHER SECONDARY',
  },
];

/**
 * Centralized links from resume header.
 * Populate `linkedin`, `github`, or `portfolio` URLs when ready; empty URLs render cleanly as "Available on Request".
 */
export const CONTACT_LINKS: SocialLinkConfig[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'dakshmistri369@gmail.com',
    url: 'mailto:dakshmistri369@gmail.com',
  },
  {
    id: 'phone',
    label: 'Phone',
    handle: '+91 9510902912',
    url: 'tel:+919510902912',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'LinkedIn Profile',
    url: '',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'GitHub Profile',
    url: '',
  },
  {
    id: 'portfolio',
    label: 'Resume PDF',
    handle: 'Mistri_Daksh_Ashokkumar_Resume.pdf',
    url: RESUME_PDF_PATH,
  },
];

export const FEATURED_PROJECTS: ProjectCaseFile[] = [
  {
    id: 'gujarati-agri-advisory',
    caseNumber: 'PROJECT #01',
    issueRef: 'NLP-SPEECH // RAG',
    title: 'Gujarati Voice-Based Agricultural Advisory System',
    kicker: 'EIGHT-STAGE GUJARATI–ENGLISH VOICE RAG PIPELINE',
    statusStamp: 'RAG PIPELINE',
    stampTone: 'crimson',
    summary:
      'Built an eight-stage Gujarati–English RAG pipeline so farmers can ask about crop care, market prices, weather and government schemes by voice and hear answers in Gujarati.',
    leadParagraph:
      'Computer Engineering research project designed for regional agricultural accessibility: farmers speak naturally in Gujarati and receive grounded, spoken advisory responses even over constrained connections.',
    techStack: [
      'Whisper',
      'NLLB-200',
      'BGE-M3',
      'pgvector',
      'Qwen2.5',
      'Llama 3.1',
      'Piper TTS',
      'Meta MMS',
      'gTTS',
      'SQLite',
    ],
    architectureHighlights: [
      'Built an eight-stage Gujarati–English RAG pipeline covering crop care, market prices, weather, and government schemes.',
      'Transcribed and translated spoken questions using Whisper and NLLB-200, then retrieved passages via BGE-M3 embeddings and pgvector.',
      'Grounded response generation with Qwen2.5 and Llama 3.1 before synthesizing Gujarati speech via Piper, Meta MMS, and gTTS.',
    ],
    engineeringTakeaways: [
      'Added SQLite caching to keep repeat lookups responsive over slow regional network connections.',
      'Combined multilingual embeddings and pgvector semantic search to ground open-weight LLM outputs in domain sources.',
    ],
    clipVariant: 'top-rip',
    tiltDeg: -1.1,
    screenshotUrl: '',
    screenshotCaption: 'PLATE 01 — EIGHT-STAGE GUJARATI–ENGLISH VOICE RAG PIPELINE',
    sourceLabel: 'Source Code',
    sourceUrl: '',
    reportLabel: 'Project Details',
    reportUrl: '',
  },
  {
    id: 'orbit-atlas',
    caseNumber: 'PROJECT #02',
    issueRef: 'WEBGL // MOTION SKILL',
    title: 'Orbit Atlas — 2D and 3D Animation Skill for Coding Agents',
    kicker: 'OPEN-SOURCE BROWSER MOTION & FRAMING BENCHMARK',
    statusStamp: 'OPEN SOURCE',
    stampTone: 'secondary',
    summary:
      'Created an open-source skill that guides AI coding agents to map time or scroll position to key poses and camera angles. The animations run locally in a browser without an AI service.',
    leadParagraph:
      'Built with React, TypeScript, Canvas and Three.js to establish reproducible local browser animations—spanning a 72-frame bounce in 1D, 2D and 3D, a 3D laptop showing five worlds, an interactive framing lab, and Rumi & Puff, a 36-second film with English and Hindi captions.',
    techStack: [
      'React',
      'TypeScript',
      'Canvas',
      'Three.js',
      'Keyframing',
      'CSV Benchmark',
    ],
    architectureHighlights: [
      'Guides AI coding agents to map time or scroll position directly to deterministic key poses and camera angles locally in-browser.',
      'Implemented a 72-frame bounce study across 1D, 2D and 3D, a 3D laptop displaying five worlds, an interactive framing lab, and the 36-second captioned film Rumi & Puff.',
      'Evaluated camera framing mathematically across 3,609 simulated laptop poses on a 5:4 canvas.',
    ],
    engineeringTakeaways: [
      'At identical zoom, centering reduced the count of poses with a corner outside the frame from 2,518 down to zero.',
      'Shared full reproduction source code and CSV dataset so others can verify the camera framing comparison.',
    ],
    clipVariant: 'corner-tear',
    tiltDeg: 1.3,
    screenshotUrl: '',
    screenshotCaption: 'PLATE 02 — 3,609 SIMULATED POSES & 5:4 FRAMING BENCHMARK',
    sourceLabel: 'Source code',
    sourceUrl: '',
    reportLabel: 'Technical report',
    reportUrl: '',
  },
  {
    id: 'jarvise-desktop-assistant',
    caseNumber: 'PROJECT #03',
    issueRef: 'EDGE CPU // VOICE',
    title: 'Jarvise Desktop Assistant',
    kicker: 'LOCAL CPU VOICE ASSISTANT & LATENCY BENCHMARK',
    statusStamp: '98 TESTS PASS',
    stampTone: 'accent',
    summary:
      'Built a Python voice assistant that runs locally on a CPU using 8-bit faster-whisper, voice activity detection and Piper speech synthesis, with command safety checks and offline caching.',
    leadParagraph:
      'Engineered to operate reliably on CPU-constrained hardware without external cloud dependency, pairing 8-bit quantized speech recognition with voice activity detection, deterministic safety checks, and offline caching.',
    techStack: [
      'Python',
      '8-bit faster-whisper',
      'Voice Activity Detection',
      'Piper TTS',
      'Offline Caching',
      'Automated Testing',
    ],
    architectureHighlights: [
      'Local CPU speech pipeline combining 8-bit faster-whisper transcription, VAD segmentation, and Piper speech synthesis.',
      'Added explicit command safety checks and offline caching prior to executing local assistant actions.',
      'Benchmarked full sample-input latency: 1.27 s model load, 0.01 s warm transcription, and 3.34 s speech synthesis.',
    ],
    engineeringTakeaways: [
      'All 98 automated tests passed, covering core pipeline behavior and boundary edge cases.',
      'Quantized 8-bit CPU execution achieves near-instant warm transcription (0.01 s) on standard hardware.',
    ],
    clipVariant: 'all-edges-rip',
    tiltDeg: -1.3,
    screenshotUrl: '',
    screenshotCaption: 'PLATE 03 — CPU BENCHMARKS (1.27S LOAD / 0.01S TRANSCRIBE / 98 TESTS)',
    sourceLabel: 'Source Code',
    sourceUrl: '',
    reportLabel: 'Benchmark Suite',
    reportUrl: '',
  },
  {
    id: 'agentguard-ai',
    caseNumber: 'PROJECT #04',
    issueRef: 'APPSEC // ASYNC QUEUE',
    title: 'AgentGuard AI',
    kicker: 'STATIC & DEPENDENCY REPO SCANNER WITH NEMOTRON EXPLANATIONS',
    statusStamp: 'SECURITY SCAN',
    stampTone: 'navy',
    summary:
      'Integrated Semgrep, Bandit and OSV to scan GitHub repositories for code and dependency risks. Queued scans with Redis and ARQ to keep the FastAPI service responsive during analysis.',
    leadParagraph:
      'Combines deterministic static and dependency scanners with NVIDIA Nemotron explanations and persistent PostgreSQL scan histories so developers can track and compare security posture across commits.',
    techStack: [
      'FastAPI',
      'Semgrep',
      'Bandit',
      'OSV',
      'NVIDIA Nemotron',
      'Redis',
      'ARQ',
      'PostgreSQL',
    ],
    architectureHighlights: [
      'Integrated Semgrep, Bandit, and OSV scanners to surface both source-code vulnerabilities and third-party dependency risks across GitHub repositories.',
      'Used the NVIDIA Nemotron language model to translate raw scanner alerts into clear explanations and actionable fix suggestions.',
      'Offloaded scan execution through Redis and ARQ task queues so the FastAPI API stays non-blocking and responsive.',
    ],
    engineeringTakeaways: [
      'Persisted scan reports in PostgreSQL so engineering teams can diff and compare findings across repository versions over time.',
      'Decoupled long-running static analysis passes from HTTP request lifecycles using Redis + ARQ workers.',
    ],
    clipVariant: 'bottom-rip',
    tiltDeg: 1.0,
    screenshotUrl: '',
    screenshotCaption: 'PLATE 04 — SEMGREP + BANDIT + OSV + ARQ/REDIS ARCHITECTURE',
    sourceLabel: 'Source Code',
    sourceUrl: '',
    reportLabel: 'Technical Notes',
    reportUrl: '',
  },
];

export const TECH_ARSENAL: TechCategory[] = [
  {
    id: 'machine-learning',
    deskCode: 'SKILL // 01',
    title: 'Machine Learning',
    subtitle: 'Neural modeling, transformer ecosystems, chains & LLM integration',
    items: [
      { name: 'PyTorch', tag: 'DL CORE' },
      { name: 'TensorFlow', tag: 'DL CORE' },
      { name: 'scikit-learn', tag: 'CLASSICAL ML' },
      { name: 'Hugging Face', tag: 'MODELS' },
      { name: 'LangChain', tag: 'CHAINS' },
      { name: 'LLM integration', tag: 'INFERENCE' },
      { name: 'Qwen2.5 & Llama 3.1', tag: 'OPEN WEIGHTS' },
      { name: 'NVIDIA Nemotron', tag: 'REASONING' },
    ],
  },
  {
    id: 'speech-retrieval',
    deskCode: 'SKILL // 02',
    title: 'Speech & Retrieval',
    subtitle: 'Multilingual ASR, translation, neural TTS, embeddings & vector search',
    items: [
      { name: 'Whisper / faster-whisper (8-bit)', tag: 'ASR' },
      { name: 'NLLB-200', tag: 'TRANSLATION' },
      { name: 'Piper TTS', tag: 'LOCAL TTS' },
      { name: 'Meta MMS & gTTS', tag: 'SPEECH OUT' },
      { name: 'BGE-M3 & Multilingual Embeddings', tag: 'EMBEDDINGS' },
      { name: 'Semantic Search & RAG', tag: 'RETRIEVAL' },
      { name: 'pgvector', tag: 'VECTOR DB' },
      { name: 'Voice Activity Detection', tag: 'AUDIO' },
    ],
  },
  {
    id: 'languages-data',
    deskCode: 'SKILL // 03',
    title: 'Languages & Data',
    subtitle: 'Core programming, tabular analytics, relational & document storage',
    items: [
      { name: 'Python', tag: 'PRIMARY' },
      { name: 'SQL', tag: 'QUERY' },
      { name: 'TypeScript', tag: 'STRICT WEB' },
      { name: 'pandas', tag: 'DATA' },
      { name: 'PostgreSQL', tag: 'RDBMS' },
      { name: 'SQLite', tag: 'EMBEDDED/CACHE' },
      { name: 'MongoDB', tag: 'NOSQL' },
      { name: 'MySQL', tag: 'SQL' },
      { name: 'Supabase', tag: 'PLATFORM' },
    ],
  },
  {
    id: 'systems-evaluation',
    deskCode: 'SKILL // 04',
    title: 'Systems & Evaluation',
    subtitle: 'Async APIs, task queues, containers, security scanners & benchmarking',
    items: [
      { name: 'FastAPI', tag: 'ASYNC API' },
      { name: 'Redis & ARQ', tag: 'TASK QUEUE' },
      { name: 'Git & Docker', tag: 'DEVOPS' },
      { name: 'Streamlit', tag: 'UI APPS' },
      { name: 'React, Canvas & Three.js', tag: '3D/WEB' },
      { name: 'Semgrep, Bandit & OSV', tag: 'SECURITY' },
      { name: 'Automated Testing', tag: 'QA (98+)' },
      { name: 'Latency Benchmarking', tag: 'PROFILING' },
    ],
  },
];

export const ACHIEVEMENTS_LIST: AchievementDispatch[] = [
  {
    id: 'vibrant-2023',
    wireCode: 'HONOR-01',
    date: '2023',
    badge: 'FINALIST',
    headline: 'New India Vibrant Hackathon 2023 — State-Level Finalist',
    summary:
      'Selected as a Finalist in the New India Vibrant Hackathon 2023 state-level competition held at PDEU, Gandhinagar.',
    tags: ['State-Level Finalist', 'PDEU, Gandhinagar', 'Hackathon'],
  },
  {
    id: 'odoo-combat-2024',
    wireCode: 'SPRINT-02',
    date: '2024',
    badge: '24-HR HACKATHON',
    headline: 'Odoo Combat 2024 — 24-Hour Engineering Sprint',
    summary:
      'Competed as a participant in the 24-hour Odoo Combat 2024 software engineering hackathon.',
    tags: ['24 Hours', 'Odoo Combat 2024', 'Rapid Prototyping'],
  },
  {
    id: 'spu-hack-1',
    wireCode: 'SPRINT-03',
    date: 'SPU',
    badge: '10-HR HACKATHON',
    headline: 'SPU Hack for Tomorrow 1.0 — 10-Hour Campus Sprint',
    summary:
      'Built and pitched rapid prototype solutions during the 10-hour SPU Hack for Tomorrow 1.0 competition.',
    tags: ['10 Hours', 'Sankalchand Patel University', 'Hackathon'],
  },
];

export const DESK_NOTES: DeskNote[] = [
  {
    id: 'note-gujarati-rag',
    stamp: 'MULTILINGUAL RAG',
    title: '8-Stage Gujarati–English Pipeline',
    body: 'Whisper + NLLB-200 + BGE-M3 + pgvector grounding Qwen2.5 & Llama 3.1, with Piper, Meta MMS, gTTS & SQLite cache.',
    footnote: 'AGRI ADVISORY SYSTEM',
    initialX: 36,
    initialY: 52,
    rotation: -3.2,
    pinColor: 'crimson',
  },
  {
    id: 'note-orbit-atlas',
    stamp: 'FRAMING BENCHMARK',
    title: '3,609 Simulated Laptop Poses',
    body: 'On a 5:4 canvas at identical zoom, centering cut out-of-frame corners from 2,518 poses down to zero.',
    footnote: 'ORBIT ATLAS // 3D SKILL',
    initialX: 330,
    initialY: 168,
    rotation: 2.4,
    pinColor: 'cyan',
  },
  {
    id: 'note-jarvise',
    stamp: 'CPU BENCHMARK',
    title: '1.27 s Load • 0.01 s Transcribe',
    body: '8-bit faster-whisper + VAD + Piper synthesis running locally on CPU with 98/98 automated tests passing.',
    footnote: 'JARVISE DESKTOP ASSISTANT',
    initialX: 620,
    initialY: 58,
    rotation: -1.8,
    pinColor: 'gold',
  },
  {
    id: 'note-agentguard',
    stamp: 'SECURITY PIPELINE',
    title: 'Semgrep + Bandit + OSV + ARQ',
    body: 'Queued GitHub scans via Redis/ARQ + FastAPI with NVIDIA Nemotron explanations and PostgreSQL history.',
    footnote: 'AGENTGUARD AI',
    initialX: 890,
    initialY: 185,
    rotation: 2.1,
    pinColor: 'gold',
  },
];

export function formatISTClock(date: Date = new Date()): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date) + ' IST'
  );
}
