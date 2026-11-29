import { type ProjectGalleryImage, type ProjectSpecData } from '../components/ProjectSpecModal';

export interface ProjectItem extends ProjectSpecData {
  slug: string;
  description: string;
  language: string;
  col1Img1: string;
  col1Img2: string;
  col2Img: string;
  gallery: ProjectGalleryImage[];
}

export const projectsData: ProjectItem[] = [
  {
    number: '01',
    slug: 'nanu-ai-assistant',
    name: 'N.A.N.U',
    category: 'Multi-Model AI Infrastructure & Conversational AI',
    subtitle: 'AI ASSISTANT & REAL-TIME MULTI-MODEL ROUTER',
    impactQuote:
      'Architected dynamic multi-model routing (Gemini Flash, Qwen 2.5 27B) with voice dictation, multimodal file ingest, and reasoning trace streaming.',
    techStack: ['JavaScript', 'Node.js', 'Google Gemini', 'Qwen 2.5', 'Web Speech API', 'Tailwind CSS', 'Express', 'Vercel'],
    demoMode: 'Multi-Model Dynamic Routing & Voice Dictation',
    description:
      'Fast, intelligent AI chat assistant with real-time streaming, quick model switching between Gemini & Qwen, speech-to-text dictation, multimodal attachments, and deep thinking mode.',
    language: 'JavaScript / Node.js / AI',
    githubUrl: 'https://github.com/PriyanshuPundir01/N.A.N.U',
    liveUrl: 'https://n-a-n-u.vercel.app',
    col1Img1: '/assets/projects/nanu_auth_16x9.png',
    col1Img2: '/assets/projects/nanu_interaction_16x9.png',
    col2Img: '/assets/projects/nanu_home_16x9.png',
    gallery: [
      { url: '/assets/projects/nanu_home_16x9.png', label: '01 · Main Workspace' },
      { url: '/assets/projects/nanu_auth_16x9.png', label: '02 · Auth Portal' },
      { url: '/assets/projects/nanu_interaction_16x9.png', label: '03 · Multi-Model Interaction' },
      { url: '/assets/projects/nanu_companion.png', label: '04 · Cybernetic Companion' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Multi-Model Intent Router',
        detail:
          'Classifies query intent and dynamically routes requests between Gemini Flash and Qwen 2.5 27B models for optimal speed versus reasoning depth.',
      },
      {
        stage: 'STAGE 02',
        title: 'Speech-to-Text Pipeline',
        detail:
          'Integrates Web Speech API with real-time speech recognition, noise suppression, and continuous microphone audio streaming.',
      },
      {
        stage: 'STAGE 03',
        title: 'Multimodal Payload Encoder',
        detail:
          'Parses and encodes image attachments and PDF documents into base64 visual tokens for zero-loss vision analysis.',
      },
    ],
    telemetryLogs: [
      '[ROUTER] Intent classified: Complex reasoning -> Routed to Gemini Flash / Qwen 2.5.',
      '[SPEECH] Voice recognition audio chunk transcribed with 98.4% confidence.',
      '[PAYLOAD] Multimodal document parsed: 12 images, 1.4 MB context payload.',
      '[REASONING] Deep reasoning trace generated in 340ms.',
    ],
  },
  {
    number: '02',
    slug: 'nexus-intelligence',
    name: 'Nexus Intelligence (NI)',
    category: 'Enterprise AI & Multimodal RAG',
    subtitle: 'MULTIMODAL AI KNOWLEDGE HUB',
    impactQuote:
      'Architected a fullstack multimodal RAG platform indexing PDFs, vision OCR diagrams, and YouTube media with ChromaDB vector search and 87–92% semantic retrieval accuracy.',
    techStack: ['Python', 'LangChain', 'Google Gemini', 'ChromaDB', 'PyMuPDF', 'Streamlit', 'Vector Search'],
    demoMode: 'Multimodal Vector Retrieval & Vision OCR',
    description:
      'Fullstack enterprise RAG application powered by Google Gemini and ChromaDB. Ingests PDFs, diagrams via Gemini Vision OCR, and YouTube transcripts with grounded, citation-backed answers.',
    language: 'Python / Gemini / Vector RAG',
    githubUrl: 'https://github.com/PriyanshuPundir01/Nexus_Intelligence-NI',
    liveUrl: 'https://nexusintelligence-ni.vercel.app/',
    col1Img1: '/assets/projects/nexus_intelligence_pdf_16x9.png',
    col1Img2: '/assets/projects/nexus_intelligence_light_16x9.png',
    col2Img: '/assets/projects/nexus_intelligence_hero_16x9.png',
    gallery: [
      { url: '/assets/projects/nexus_intelligence_hero_16x9.png', label: '01 · Dark Hub Workspace' },
      { url: '/assets/projects/nexus_intelligence_pdf_16x9.png', label: '02 · PDF Ingestion & RAG' },
      { url: '/assets/projects/nexus_intelligence_light_16x9.png', label: '03 · Light Mode Workspace' },
      { url: '/assets/projects/nexus_intelligence_core_16x9.jpg', label: '04 · Core System View' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Multimodal Document Ingestion',
        detail:
          'Extracts verbatim text, tables, and vision-based diagram OCR from PDFs and images with 1,000-character semantic chunking and metadata preservation.',
      },
      {
        stage: 'STAGE 02',
        title: 'ChromaDB Vector Indexing',
        detail:
          'Generates high-dimensional semantic embeddings stored in ChromaDB vector space for sub-50ms cosine similarity lookup.',
      },
      {
        stage: 'STAGE 03',
        title: 'Grounded Gemini RAG Synthesis',
        detail:
          'Retrieves Top-4 context chunks with expandable source verification drawers to eliminate hallucination and guarantee provenance.',
      },
    ],
    telemetryLogs: [
      '[INGEST] Ingested 42-page technical PDF: 128 semantic chunks indexed.',
      '[EMBED] ChromaDB vector store: 768-dimensional embeddings active.',
      '[RETRIEVAL] Top-4 semantic matches resolved in 34ms (Cosine similarity: 0.914).',
      '[SYNTHESIS] Answer synthesized via Gemini 3.6 Flash with 100% grounded citations.',
    ],
  },
  {
    number: '03',
    slug: 'dronetv-ai',
    name: 'DroneTV AI',
    category: 'Enterprise AI & Autonomous Robotics',
    subtitle: 'AI SUPPORT & LEAD ASSISTANT FOR AERIAL ECOSYSTEM',
    impactQuote:
      'Built an enterprise AI support & automated lead qualification platform for autonomous aerial drone operations, featuring real-time chat, analytics dashboards, and multi-tier role authorization.',
    techStack: ['React 18', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Vite', 'Tailwind CSS'],
    demoMode: 'Live Drone Assistant & Admin Lead Telemetry',
    description:
      'Enterprise-grade AI support and lead management assistant designed for autonomous aerial robotics ecosystems. Features interactive support chat, automated customer inquiry classification, real-time analytics, and secure administrative controls.',
    language: 'TypeScript / React / Node.js',
    githubUrl: 'https://github.com/PriyanshuPundir01/DroneTV-AI',
    liveUrl: 'https://dronetv-ai.vercel.app/',
    col1Img1: '/assets/projects/dronetv_03_chatbot_services.png',
    col1Img2: '/assets/projects/dronetv_05_admin.png',
    col2Img: '/assets/projects/dronetv_01_home.png',
    gallery: [
      { url: '/assets/projects/dronetv_01_home.png', label: '01 · Home Page' },
      { url: '/assets/projects/dronetv_03_chatbot_services.png', label: '02 · Chatbot Services Query' },
      { url: '/assets/projects/dronetv_05_admin.png', label: '03 · Admin Dashboard' },
      { url: '/assets/projects/dronetv_00_intro.png', label: '04 · Intro Animation' },
      { url: '/assets/projects/dronetv_02_services.png', label: '05 · Services & Metrics' },
      { url: '/assets/projects/dronetv_04_chatbot_courses.png', label: '06 · Chatbot Courses Query' },
      { url: '/assets/projects/dronetv_06_admin_search.png', label: '07 · Admin Search & Filter' },
      { url: '/assets/projects/dronetv_07_enquiry_modal.png', label: '08 · Enquiry Detail Modal' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Client Interaction & Query Classifier',
        detail:
          'Captures client requests through a responsive React 18 interface, routing queries between technical drone diagnostics and commercial sales inquiries.',
      },
      {
        stage: 'STAGE 02',
        title: 'Secure REST & Lead Ingestion Pipeline',
        detail:
          'Processes payloads through Express REST API protected by Helmet, rate limiting, and CORS with Mongoose ODM validation.',
      },
      {
        stage: 'STAGE 03',
        title: 'Administrative Telemetry & Analytics Dashboard',
        detail:
          'Provides real-time lead analytics, ticket statuses, and aerial system inquiries with authenticated operational oversight.',
      },
    ],
    telemetryLogs: [
      '[QUERY] Client session connected: Diagnostic query classified [DRONE_SPECS].',
      '[API] Express REST payload sanitized and validated via Helmet & Mongoose.',
      '[DATABASE] Lead record saved to MongoDB cluster with sub-20ms write latency.',
      '[ADMIN] Real-time telemetry dashboard updated: 99.8% query resolution rate.',
    ],
  },
  {
    number: '04',
    slug: 'cryptscale',
    name: 'CryptScale',
    category: 'Cybersecurity & Cryptography',
    subtitle: 'PASSWORD INTELLIGENCE PLATFORM',
    impactQuote:
      'Engineered client-side GPU crack-time simulations and entropy analysis with zero-knowledge breach telemetry across 1M+ hash vectors.',
    techStack: ['Python', 'Flask', 'CSPRNG', 'Tailwind CSS', 'Zxcvbn', 'REST APIs'],
    demoMode: 'Real-Time Entropy & GPU Crack Simulator',
    description:
      'Full-stack password intelligence platform built with Python, Flask, and CSPRNG. Features real-time entropy analysis, GPU-class crack-time simulation, and zero-knowledge breach detection.',
    language: 'Python / Flask',
    githubUrl: 'https://github.com/PriyanshuPundir01/CryptScale',
    liveUrl: 'https://crypt-scale-five.vercel.app',
    col1Img1: '/assets/projects/cryptscale_generator_16x9.jpeg',
    col1Img2: '/assets/projects/cryptscale_auditor_16x9.jpeg',
    col2Img: '/assets/projects/cryptscale_criticality_16x9.jpeg',
    gallery: [
      { url: '/assets/projects/cryptscale_criticality_16x9.jpeg', label: '01 · Criticality Telemetry' },
      { url: '/assets/projects/cryptscale_generator_16x9.jpeg', label: '02 · CSPRNG Generator' },
      { url: '/assets/projects/cryptscale_auditor_16x9.jpeg', label: '03 · Password Auditor' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'CSPRNG Entropy Engine',
        detail:
          'Utilizes OS-level entropy pools with cryptographic randomness to prevent PRNG predictability and seed collision attacks.',
      },
      {
        stage: 'STAGE 02',
        title: 'Zero-Knowledge Hash Audit',
        detail:
          'Executes local SHA-256 pre-hashing and k-anonymity prefix lookups to verify password exposure without transmitting credentials.',
      },
      {
        stage: 'STAGE 03',
        title: 'GPU Attack Simulation',
        detail:
          'Simulates high-throughput RTX 4090 hash arrays (10^11 H/s) across PBKDF2, Argon2, and raw NTLM iteration profiles.',
      },
    ],
    telemetryLogs: [
      '[CSPRNG] Entropy pool status: 256-bit cryptographically secure.',
      '[AUDIT] Evaluating SHA-256 prefix hash vector: 5da7e... [OK].',
      '[GPU_SIM] Benchmark: 1.2e11 hash/sec across simulated 8x RTX 4090 cluster.',
      '[METRIC] Zero-knowledge audit completed with 0 leaked plaintexts.',
    ],
  },
  {
    number: '05',
    slug: 'moneymatrix',
    name: 'MONEYMATRIX',
    category: 'Financial Engineering & Algorithms',
    subtitle: 'ALGORITHMIC CORE BANKING ENGINE',
    impactQuote:
      'Processed 10,000+ atomic P2P transactions with 100% ACID integrity using in-memory BST indexing and salted DJB2 ledger hashing.',
    techStack: ['C', 'Binary Search Trees', 'DJB2 Hashing', 'Atomic Persistence', 'Memory Pools', 'POSIX File I/O'],
    demoMode: 'In-Memory Banking Ledger & Atomic Persistence',
    description:
      'High-integrity banking system in pure C featuring dual-tier accounts, real-time P2P transfers, atomic persistence, in-memory Binary Search Tree indexing, and salted DJB2 hashing across 10,000+ transactions.',
    language: 'C / Algorithms',
    githubUrl: 'https://github.com/PriyanshuPundir01/MONEYMATRIX',
    col1Img1: '/assets/projects/moneymatrix_account_16x9.png',
    col1Img2: '/assets/projects/moneymatrix_user_dash_16x9.png',
    col2Img: '/assets/projects/moneymatrix_dashboard_16x9.png',
    gallery: [
      { url: '/assets/projects/moneymatrix_dashboard_16x9.png', label: '01 · Ledger Dashboard' },
      { url: '/assets/projects/moneymatrix_account_16x9.png', label: '02 · Account Creation' },
      { url: '/assets/projects/moneymatrix_user_dash_16x9.png', label: '03 · User Account Dashboard' },
      { url: '/assets/projects/moneymatrix_ui_16x9.png', label: '04 · Core Console Menu' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'In-Memory BST Indexing',
        detail:
          'Organizes 10,000+ customer records in a balanced Binary Search Tree enabling O(log N) account retrieval and rapid balance updates.',
      },
      {
        stage: 'STAGE 02',
        title: 'Atomic 2-Phase Transfers',
        detail:
          'Implements transactional locking with rollback checkpoints to guarantee zero balance inconsistencies during unexpected crashes.',
      },
      {
        stage: 'STAGE 03',
        title: 'Salted DJB2 Ledger Audit',
        detail:
          'Computes cryptographic rolling checksums across ledger blocks to detect unauthorized file tampering or balance modifications.',
      },
    ],
    telemetryLogs: [
      '[INIT] Memory pool allocated: 10,000 accounts indexed in BST.',
      '[TX_START] P2P Atomic Transfer: ACC_1092 -> ACC_4481 ($2,500.00).',
      '[DJB2_HASH] Ledger block checksum: 0x8F4A21EC [INTEGRITY_VERIFIED].',
      '[COMMIT] Transaction state committed. Zero anomalies detected.',
    ],
  },
  {
    number: '06',
    slug: 'automotive-hub',
    name: 'Automotive Hub',
    category: 'Automotive Systems & Full-Stack UI',
    subtitle: 'VEHICLE DISCOVERY & TELEMETRY PORTAL',
    impactQuote:
      'Delivered sub-100ms real-time multi-parameter vehicle search and instant telemetry PDF order receipt compilation.',
    techStack: ['HTML5', 'JavaScript (ES6+)', 'Tailwind CSS', 'jsPDF Engine', 'Telemetry API', 'Vite'],
    demoMode: 'Dynamic Telemetry & Instant Receipt Generation',
    description:
      'Responsive automotive showcase portal featuring real-time vehicle telemetry, 0-100 km/h acceleration statistics, multi-segment filtering, and automated order receipt downloads.',
    language: 'HTML5 / JS / Tailwind',
    githubUrl: 'https://github.com/PriyanshuPundir01/Automotive_Hub',
    liveUrl: 'https://automotive-hub-two.vercel.app',
    col1Img1: '/assets/projects/automotive_specs_new.png',
    col1Img2: '/assets/projects/automotive_fleet_new.png',
    col2Img: '/assets/projects/automotive_home_new.png',
    gallery: [
      { url: '/assets/projects/automotive_home_new.png', label: '01 · Homepage Preview' },
      { url: '/assets/projects/automotive_specs_new.png', label: '02 · Car Specs Showcase' },
      { url: '/assets/projects/automotive_fleet_new.png', label: '03 · Fleet Catalogue Grid' },
      { url: '/assets/projects/automotive_booking_new.png', label: '04 · Booking Reservation' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Faceted Attribute Engine',
        detail:
          'Indexes vehicle datasets for sub-millisecond client-side filtering across price, fuel-type, horsepower, and brand vectors.',
      },
      {
        stage: 'STAGE 02',
        title: '0-100 km/h Telemetry Model',
        detail:
          'Calculates acceleration curves and powertrain telemetry graphs rendered interactively on client dashboards.',
      },
      {
        stage: 'STAGE 03',
        title: 'Client-Side PDF Generator',
        detail:
          'Compiles dynamic vector order receipts with verified transaction hashes and vehicle specifications in <50ms.',
      },
    ],
    telemetryLogs: [
      '[CATALOG] 120 vehicle configurations indexed in memory.',
      '[SEARCH] Multi-facet query resolved in 12ms.',
      '[TELEMETRY] 0-100 km/h curve interpolated: 3.8s launch profile.',
      '[RECEIPT] Client-side vector PDF compiled (84 KB).',
    ],
  },
  {
    number: '07',
    slug: 'sangeet',
    name: 'Sangeet',
    category: 'Media Streaming & DSP Audio',
    subtitle: 'MUSIC STREAMING & AUDIO ENGINE',
    impactQuote:
      'Architected a custom Web Audio API DSP pipeline streaming 35+ lossless folk audio tracks with real-time spectrum visualization and zero audio buffer underflow.',
    techStack: ['React', 'Web Audio API', 'Node.js', 'HTML5 Audio', 'Cloudinary', 'Tailwind CSS'],
    demoMode: 'Low-Latency Audio Engine & Spectrum Analyzer',
    description:
      'Client-side web streaming platform celebrating Uttarakhand’s folk music with a custom audio engine, glassmorphic UI, responsive controls, and 35+ Garhwali, Kumaoni, and Jaunsari tracks.',
    language: 'HTML5 / Web Audio',
    githubUrl: 'https://github.com/PriyanshuPundir01/Sangeet',
    liveUrl: 'https://sangeet-omega.vercel.app',
    col1Img1: '/assets/projects/sangeet_ui_new.jpeg',
    col1Img2: '/assets/projects/sangeet_music_new.jpeg',
    col2Img: '/assets/projects/sangeet_song_new.png',
    gallery: [
      { url: '/assets/projects/sangeet_song_new.png', label: '01 · Audio Player View' },
      { url: '/assets/projects/sangeet_ui_new.jpeg', label: '02 · Home & Releases UI', orientation: 'portrait' },
      { url: '/assets/projects/sangeet_music_new.jpeg', label: '03 · Music Catalogue', orientation: 'portrait' },
      { url: '/assets/projects/sangeet_video_new.jpeg', label: '04 · Folk Video Library', orientation: 'portrait' },
      { url: '/assets/projects/sangeet_contact_new.jpeg', label: '05 · Contact & Studio Info', orientation: 'portrait' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Web Audio Node Graph',
        detail:
          'Constructs an AudioContext graph routing media through GainNode, BiquadFilter, and AnalyserNode for high-fidelity signal control.',
      },
      {
        stage: 'STAGE 02',
        title: 'Adaptive Buffer Streamer',
        detail:
          'Pipelined CDN chunk delivery through Cloudinary edge caching with automated pre-buffering to eliminate playback stutter.',
      },
      {
        stage: 'STAGE 03',
        title: 'Real-Time 60 FPS Visualizer',
        detail:
          'Extracts 2048-bin Fast Fourier Transform (FFT) frequency domain arrays rendered via Canvas 2D at native monitor refresh rates.',
      },
    ],
    telemetryLogs: [
      '[AUDIO_CTX] AudioContext initialized at 48,000 Hz sample rate.',
      '[BUFFER] Pre-loaded 35 high-definition Garhwali, Kumaoni & Jaunsari master tracks.',
      '[FFT] AnalyserNode FFT size: 2048 bins, smoothing factor 0.85.',
      '[PERF] Audio underrun rate: 0.00% across 500+ listening sessions.',
    ],
  },
  {
    number: '08',
    slug: 'cybersentinel',
    name: 'CyberSentinel',
    category: 'Security & Auth',
    subtitle: 'AUTONOMOUS INTRUSION DETECTION SYSTEM',
    impactQuote:
      'Engineered real-time threat detection using socket streaming and automated rule triggers with sub-second latency across 10Gbps virtualized traffic.',
    techStack: ['Python', 'Scapy', 'Snort Rules', 'FastAPI', 'WebSockets', 'React Terminal'],
    demoMode: 'Architecture Spec & Terminal Telemetry',
    description:
      'Desktop SOC network monitor and threat analyzer built with CustomTkinter and Matplotlib. Delivers real-time packet inspection, anomaly detection, live PPS telemetry, and forensic log exports.',
    language: 'Python / CustomTkinter',
    githubUrl: 'https://github.com/PriyanshuPundir01/CyberSentinal',
    col1Img1: '/assets/projects/cybersentinal_traffic_feed.png',
    col1Img2: '/assets/projects/cybersentinal_analytics.png',
    col2Img: '/assets/projects/cybersentinal_repo_ss.png',
    gallery: [
      { url: '/assets/projects/cybersentinal_repo_ss.png', label: '01 · SOC Monitor UI' },
      { url: '/assets/projects/cybersentinal_traffic_feed.png', label: '02 · Live Traffic Feed' },
      { url: '/assets/projects/cybersentinal_analytics.png', label: '03 · Telemetry Analytics' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Raw Packet Ingestion',
        detail:
          'Leverages kernel-level libpcap hooks with Scapy in promiscuous mode to dissect Ethernet, IP, TCP, and UDP packet headers in real-time.',
      },
      {
        stage: 'STAGE 02',
        title: 'Snort Rule Matching Engine',
        detail:
          'Evaluates incoming traffic against heuristic anomaly filters and signature rules to detect port sweeps, syn floods, and malware beaconing.',
      },
      {
        stage: 'STAGE 03',
        title: 'Sub-Second Event Dispatch',
        detail:
          'Streams categorized security events over low-latency WebSockets into operator terminal consoles with forensic timestamps.',
      },
    ],
    telemetryLogs: [
      '[SNIFFER] Kernel libpcap stream open on interface eth0.',
      '[INSPECT] Analyzing incoming TCP SYN flood: 14,200 PPS.',
      '[ALERT] Snort Rule SID:200141 triggered: Suspicious Port Sweep on subnet 10.0.0.0/24.',
      '[DISPATCH] WebSocket broadcast sent in 2.4ms to SOC operator console.',
    ],
  },
  {
    number: '09',
    slug: 'shadowtrace',
    name: 'ShadowTrace',
    category: 'Endpoint Security & Telemetry',
    subtitle: 'REAL-TIME TELEMETRY & TERMINAL UI',
    impactQuote:
      'Engineered asynchronous event hooks capturing keystroke telemetry with sub-5ms local processing and encrypted syslog persistence.',
    techStack: ['Python', 'Flask', 'pynput', 'WebSockets', 'Hacker Terminal UI', 'REST APIs'],
    demoMode: 'Hacker Terminal Telemetry Feed',
    description:
      'Lightweight real-time keystroke monitoring tool featuring a live web-based dashboard and hacker-style terminal interface built with Python, Flask, and pynput.',
    language: 'Python / Flask',
    githubUrl: 'https://github.com/PriyanshuPundir01/ShadowTrace',
    col1Img1: '/assets/projects/shadowtrace_terminal_view.jpeg',
    col1Img2: '/assets/projects/shadowtrace_stats_view.jpeg',
    col2Img: '/assets/projects/shadowtrace_hero.jpeg',
    gallery: [
      { url: '/assets/projects/shadowtrace_hero.jpeg', label: '01 · Live Monitor UI' },
      { url: '/assets/projects/shadowtrace_terminal_view.jpeg', label: '02 · Keystroke Stream' },
      { url: '/assets/projects/shadowtrace_stats_view.jpeg', label: '03 · Telemetry Counters' },
      { url: '/assets/projects/shadowtrace_repo_ui.jpeg', label: '04 · Port 5005 Terminal' },
    ],
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'OS Hardware Event Hooks',
        detail:
          'Hooks low-level OS input events via non-blocking asynchronous listener threads with microsecond latency.',
      },
      {
        stage: 'STAGE 02',
        title: 'Event Buffer Normalization',
        detail:
          'Applies privacy masking, sensitive credential redaction, and typing frequency analytics.',
      },
      {
        stage: 'STAGE 03',
        title: 'WebSocket Terminal Push',
        detail:
          'Streams live event telemetry to a terminal dashboard styled with CRT scanline aesthetics.',
      },
    ],
    telemetryLogs: [
      '[HOOK] OS low-level input listener hooked.',
      '[STREAM] WebSocket client connected: SID:991a-fe02.',
      '[EVENT] Typing burst detected: 84 WPM normalized.',
      '[FLUSH] Telemetry buffer synced to encrypted disk storage.',
    ],
  },
];
