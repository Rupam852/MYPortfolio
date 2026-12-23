export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  techStack: string[];
  category: "Full-Stack / AI" | "Full-Stack / Cloud" | "Mobile" | "Frontend / Systems";
  metrics: Record<string, string>;
  liveLink: string;
  repoLink: string;
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  title: string;
  subtitle: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const profile = {
  name: "Rupam Bairagya",
  shortName: "Rupam",
  handle: "Rupam852",
  brand: "Rupam.dev",
  role: "Full-Stack Software Engineer & AI Systems Architect",
  roles: [
    "Full-Stack Software Engineer",
    "AI Systems Architect",
    "Native Mobile Developer",
    "Product Builder",
  ],
  bio: "Engineering resilient full-stack platforms, distributed systems, and AI-powered document intelligence workflows. Passionate about performant code, polyglot architectures, and polished UX.",
  location: "India",
  email: "rupambairagya08@gmail.com",
  avatar: "https://avatars.githubusercontent.com/u/168587583?v=4",
  github: "https://github.com/Rupam852",
  linkedin: "https://www.linkedin.com/in/rupam-bairagya",
  linksHub: "https://link-flow-program.vercel.app/rupam-bairagya",
  stats: [
    { label: "Live SaaS Apps", value: "16+" },
    { label: "Public Repos", value: "35" },
    { label: "Stars Earned", value: "121" },
    { label: "Followers", value: "15" },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Core Languages",
    items: ["TypeScript", "Python", "Kotlin", "Dart", "JavaScript", "Java", "C++", "SQL", "HTML5 / CSS3"],
  },
  {
    title: "Frontend & Mobile",
    items: ["React", "Next.js", "Flutter", "Jetpack Compose", "Vite", "Tailwind CSS", "Figma", "Web Workers"],
  },
  {
    title: "Backend & Cloud",
    items: ["Node.js", "Express", "FastAPI", "Firebase", "Supabase", "PostgreSQL", "MongoDB", "Redis", "Vercel"],
  },
  {
    title: "AI & Document Intelligence",
    items: ["Gemini API", "OpenAI API", "Computer Vision", "RAG Architecture", "OCR Pipelines", "Vector Search", "Document AI"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "Jan 2026 – Present",
    title: "Independent Full-Stack Developer & Product Builder",
    subtitle: "Open-Source Ecosystem & Production SaaS Apps",
    bullets: [
      "Architected and shipped 14+ live apps including Fasal-Drishti-AI, OmniPDF (hybrid TS gateway + Python workers), and AI-Career-Mentor.",
      "Engineered virtual cloud directory structures using Google Drive SDK, Firestore, and optimistic UI synchronization on G-Drive-Vault and Drive_Flow.",
      "Built zero-trust WebRTC browser file sharing on Neo-Files-Transfer with sub-second direct peer transfers.",
    ],
  },
  {
    period: "2024 – 2025",
    title: "Native Mobile & Systems Engineer",
    subtitle: "Cross-Platform & Native Android Ecosystem",
    bullets: [
      "Shipped CloudStream-TV, a native media client for Android and Android TV with Kotlin, Jetpack Compose, and reactive Flow pipelines.",
      "Built Expense-App, an offline-first budget manager in Flutter/Dart utilizing HiveDB, SQLite, and BLoC state architecture.",
      "Created local OCR engines, RAG pipelines, and automated document parsing workflows.",
    ],
  },
  {
    period: "2022 – 2026",
    title: "B.Tech in Computer Science & Engineering",
    subtitle: "Academic Foundations & Systems Mastery",
    bullets: [
      "Core foundations: Data Structures & Algorithms, Systems Design, Operating Systems, Computer Networks, and DBMS.",
      "Led university hackathon builds, winning recognition for practical web architectures and native mobile apps.",
      "Authored documented lab repositories for compiler design, operating systems, and network protocols.",
    ],
  },
  {
    period: "2021",
    title: "Code Genesis & Early Automation",
    subtitle: "First Compilations & Workflow Automation",
    bullets: [
      "Started building web scrapers, command-line utilities, and algorithms in Python, C, and JavaScript.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "syncdoc",
    title: "SyncDoc",
    subtitle: "Collaborative Document Sync Platform",
    description: "A TypeScript-powered document synchronization and management web application deployed on Cloudflare Pages.",
    longDescription: "SyncDoc provides fast, cloud-synced document workflows built with TypeScript and deployed on Cloudflare Pages for low-latency global access.",
    techStack: ["TypeScript", "React", "Cloudflare Pages"],
    category: "Full-Stack / Cloud",
    metrics: { Hosting: "Cloudflare Pages", Stack: "TypeScript" },
    liveLink: "https://syncdoc.pages.dev",
    repoLink: "https://github.com/Rupam852/SyncDoc",
    featured: true,
  },
  {
    id: "ledgerguard",
    title: "LedgerGuard",
    subtitle: "Financial & Ledger Management App",
    description: "A TypeScript financial ledger and tracking web application deployed on Cloudflare Pages.",
    longDescription: "LedgerGuard is a modern TypeScript ledger application designed for reliable transaction tracking and clean financial oversight on Cloudflare Pages.",
    techStack: ["TypeScript", "React", "Cloudflare Pages"],
    category: "Full-Stack / Cloud",
    metrics: { Hosting: "Cloudflare Pages", Stack: "TypeScript" },
    liveLink: "https://ledgerguard-app.pages.dev/",
    repoLink: "https://github.com/Rupam852/LedgerGuard",
    featured: true,
  },
  {
    id: "otp-automation-bot",
    title: "OTP-Automation-BOT",
    subtitle: "Automated OTP Workflow Utility",
    description: "A JavaScript automation bot designed to streamline OTP verification and testing workflows.",
    longDescription: "OTP-Automation-BOT automates one-time password handling and verification flows in JavaScript for faster developer testing and workflow automation.",
    techStack: ["JavaScript", "Node.js", "Automation"],
    category: "Frontend / Systems",
    metrics: { Language: "JavaScript", Type: "Automation Bot" },
    liveLink: "https://github.com/Rupam852/OTP-Automation-BOT",
    repoLink: "https://github.com/Rupam852/OTP-Automation-BOT",
  },
  {
    id: "fasal-drishti-ai",
    title: "Fasal-Drishti-AI",
    subtitle: "AI Agricultural Vision & Crop Health Diagnostic Engine",
    description: "An AI-powered agricultural diagnosis platform enabling instant crop disease detection, leaf scan analysis, and tailored treatment recommendations.",
    longDescription: "Fasal-Drishti-AI is a modern agricultural intelligence platform designed to empower farmers and agronomists. Using computer vision models, the system processes plant leaf imagery in real time, identifies bacterial/fungal infections, assesses severity, and delivers localized remediation advice with offline scan caching.",
    techStack: ["Kotlin", "Python", "Computer Vision", "FastAPI", "Vercel"],
    category: "Full-Stack / AI",
    metrics: { Model: "Agricultural Vision AI", Diagnosis: "Real-Time Crop Health" },
    liveLink: "https://fasaldrishti-ai.vercel.app/",
    repoLink: "https://github.com/Rupam852/Fasal-Drishti-AI",
    featured: true,
  },
  {
    id: "omnipdf",
    title: "OmniPDF",
    subtitle: "AI-Powered PDF Processing Platform",
    description: "A production-grade, distributed multi-service PDF processor facilitating seamless document conversions, OCR, compression, and AI analytics.",
    longDescription: "OmniPDF uses a polyglot architecture to achieve sub-second execution times for complex PDF operations. A TypeScript API gateway manages client requests, coordinates with Firebase services, and dispatches heavy workloads to Python background worker nodes.",
    techStack: ["React", "TypeScript", "Node.js", "Python", "Firebase", "OCR"],
    category: "Full-Stack / AI",
    metrics: { Performance: "Sub-second conversions", Architecture: "Hybrid Polyglot Microservices" },
    liveLink: "https://omnipdf-converter.vercel.app",
    repoLink: "https://github.com/Rupam852/OmniPDF",
    featured: true,
  },
  {
    id: "ai-career-mentor",
    title: "AI-Career-Mentor",
    subtitle: "AI-Powered Career Guidance & Mentorship Hub",
    description: "An intelligent career mentorship platform that evaluates student skill profiles, parses resumes, and generates personalized industry learning paths.",
    longDescription: "AI-Career-Mentor guides tech students and aspiring software engineers by analyzing target roles against current capabilities. Integrated with LLM intelligence, it generates step-by-step career roadmaps, mock interview questions, and ATS resume reviews.",
    techStack: ["Python", "JavaScript", "Gemini API", "Vercel"],
    category: "Full-Stack / AI",
    metrics: { Intelligence: "LLM Career Guidance", Features: "Dynamic Roadmap Generator" },
    liveLink: "https://ai-career-mentor-project.vercel.app/",
    repoLink: "https://github.com/Rupam852/AI-Career-Mentor",
    featured: true,
  },
  {
    id: "resume-analyzer",
    title: "Resume-Analyzer",
    subtitle: "AI Resume Screening & ATS Matcher",
    description: "An AI-powered ATS resume analyzer providing instant feedback, score metrics, keyword optimization, and formatting suggestions.",
    longDescription: "Resume-Analyzer parses submitted resumes against job descriptions to provide automated ATS scoring, identifying missing keywords, formatting anomalies, and section improvements to enhance interview callback rates.",
    techStack: ["JavaScript", "AI / ML", "PDF Parser", "Vercel"],
    category: "Full-Stack / AI",
    metrics: { Analysis: "Real-time ATS Scoring", Speed: "Instant PDF/DOCX Parsing" },
    liveLink: "https://ai-resume-analyzer-tech.vercel.app/",
    repoLink: "https://github.com/Rupam852/Resume-Analyzer",
  },
  {
    id: "gdrive-vault",
    title: "G-Drive-Vault",
    subtitle: "Cloud File Management System",
    description: "A feature-complete virtual cloud file system showcasing dynamic CRUD operations, drag-and-drop batch upload, and real-time folder synchronization.",
    longDescription: "G-Drive-Vault serves as an elegant, secure portal to Google Drive, isolated via OAuth 2.0 scopes. It uses a custom-built file system layer in Firestore to coordinate folders with instant drag-and-drop uploads and optimistic state rendering.",
    techStack: ["React", "TypeScript", "Firebase Auth", "Firestore", "Google Drive API"],
    category: "Full-Stack / Cloud",
    metrics: { Security: "OAuth 2.0 Isolated Scopes", Features: "Drag-and-Drop Batch Upload" },
    liveLink: "https://g-drive-vault.pages.dev/",
    repoLink: "https://github.com/Rupam852/G-Drive-Vault",
    featured: true,
  },
  {
    id: "trafficflow-ai",
    title: "TRAFFICFLOW-AI",
    subtitle: "AI-Powered Traffic Signal Optimizer",
    description: "An AI-powered smart traffic management platform using real-time monitoring and intelligent signal optimization to reduce city congestion.",
    longDescription: "TrafficFlow AI is an intelligent traffic signal coordinator designed to reduce transit delays by monitoring vehicle flows in real time and running predictive analytics pipelines to adapt signal intervals dynamically.",
    techStack: ["JavaScript", "Node.js", "Express", "Vercel"],
    category: "Full-Stack / AI",
    metrics: { Analytics: "Real-time flow simulation", Optimization: "Predictive timing patterns" },
    liveLink: "https://trafficflowai.vercel.app",
    repoLink: "https://github.com/Rupam852/TRAFFICFLOW-AI",
  },
  {
    id: "glick-x-notes",
    title: "Glick-X-Notes",
    subtitle: "Real-Time Collaborative Notes",
    description: "A high-performance developer note-taking app featuring instant cross-session synchronization, offline persistence, and full-text local search.",
    longDescription: "Glick-X-Notes is built with an offline-first architectural mindset. It synchronizes notes across multiple client windows using Firestore realtime listeners while preserving offline edits via IndexedDB and Web Workers.",
    techStack: ["React", "TypeScript", "Firebase", "IndexedDB", "Web Workers"],
    category: "Frontend / Systems",
    metrics: { Latency: "Instant cross-session sync", Storage: "Offline-first IndexedDB cache" },
    liveLink: "https://glick-x-notes.pages.dev/",
    repoLink: "https://github.com/Rupam852/Glick-X-Notes",
  },
  {
    id: "neo-files-transfer",
    title: "Neo-Files-Transfer",
    subtitle: "P2P Web-Based File Transfer Client",
    description: "A fast, secure web-based file transfer application built on P2P WebRTC sharing, hosted on Cloudflare Pages.",
    longDescription: "Neo-Files-Transfer facilitates instantaneous serverless file transfers directly between browser clients using WebRTC peer connections and service workers for zero-trust private file sharing.",
    techStack: ["JavaScript", "Cloudflare Pages", "WebRTC", "Service Workers"],
    category: "Frontend / Systems",
    metrics: { Privacy: "Direct peer-to-peer piping", Speed: "Zero-server transit delay" },
    liveLink: "https://neofilestransfer.site",
    repoLink: "https://github.com/Rupam852/Neo-Files-Transfer",
    featured: true,
  },
  {
    id: "drive-flow",
    title: "Drive_Flow",
    subtitle: "Modern Cloud Drive Client",
    description: "A cloud file management platform allowing users to upload, organize, and access files securely through a fast card-based web interface.",
    longDescription: "Drive_Flow provides a streamlined web layout to manage and group private assets in real time, linking serverless storage buckets with a responsive database back-end for sub-second query filters.",
    techStack: ["React", "TypeScript", "Firebase", "Node.js", "Vercel"],
    category: "Full-Stack / Cloud",
    metrics: { UX: "Card-based asset view", Latency: "Sub-second query filters" },
    liveLink: "https://driveflowrupam.vercel.app",
    repoLink: "https://github.com/Rupam852/Drive_Flow",
  },
  {
    id: "cloudstream-tv",
    title: "CloudStream-TV",
    subtitle: "Native Android Streaming Client",
    description: "A modern media catalog and video streaming interface engineered for mobile and Android TV platforms using native declarative components.",
    longDescription: "CloudStream-TV is a native Android streaming application featuring MVVM + Clean Architecture, Kotlin, Jetpack Compose, custom media stream parsing, Retrofit, and Coroutines/Flow.",
    techStack: ["Kotlin", "Jetpack Compose", "Coroutines", "Flow", "Android TV"],
    category: "Mobile",
    metrics: { Architecture: "MVVM + Clean Architecture", UI: "Fluid Jetpack Compose Animations" },
    liveLink: "https://cloudstream-tv.vercel.app",
    repoLink: "https://github.com/Rupam852/CloudStream-TV",
    featured: true,
  },
  {
    id: "expense-app",
    title: "Expense-App",
    subtitle: "Cross-Platform Finance Tracker",
    description: "A finance tracking application providing rich analytics, local database caching, and custom charting tools.",
    longDescription: "Expense-App simplifies personal budgeting by keeping operations local and private using Flutter, Dart, BLoC state management, HiveDB, SQLite, and FlChart visualizations.",
    techStack: ["Flutter", "Dart", "HiveDB", "SQLite", "BLoC Pattern"],
    category: "Mobile",
    metrics: { Security: "100% Local Encrypted DB", UX: "FlChart Visualizations" },
    liveLink: "https://growexpense.vercel.app",
    repoLink: "https://github.com/Rupam852/Expense-App",
    featured: true,
  },
  {
    id: "wrist-rx",
    title: "Wrist-Rx",
    subtitle: "Wearable Health & Prescription Tracker",
    description: "A smart health monitoring and prescription management client offering dosage reminders, vital telemetry, and emergency alerts.",
    longDescription: "Wrist-Rx is engineered for healthcare tracking across mobile and wearable touchpoints with Flutter and Dart, managing medication schedules and syncing biometric metrics.",
    techStack: ["Flutter", "Dart", "Firebase", "WearOS UI"],
    category: "Mobile",
    metrics: { Platform: "Cross-Platform Flutter", Sync: "Cloud Health Telemetry" },
    liveLink: "https://wrist-rx.vercel.app",
    repoLink: "https://github.com/Rupam852/Wrist-Rx",
  },
  {
    id: "gmailmnt",
    title: "GmailMNT",
    subtitle: "Gmail Account Management Dashboard",
    description: "A smart Gmail account management tool for organizing emails, managing multiple accounts, and improving productivity.",
    longDescription: "GmailMNT integrates with official Google Gmail APIs to construct an account manager interface with custom automation rules, instant folder filtering, and OAuth 2.0.",
    techStack: ["Kotlin", "JavaScript", "Node.js", "Gmail API", "OAuth 2.0"],
    category: "Full-Stack / Cloud",
    metrics: { Scope: "Multi-Account Sync", Automation: "Custom Inbox Rules Engine" },
    liveLink: "https://gmailmntorg.vercel.app/",
    repoLink: "https://github.com/Rupam852/GmailMNT",
  },
  {
    id: "link-flow",
    title: "Link-Flow",
    subtitle: "Developer Bookmark & Profile Hub",
    description: "A modern link management platform that helps users organize, share, and access multiple links from a single customizable profile page.",
    longDescription: "Link-Flow is an active bookmark dashboard built with React, TailwindCSS, and Firebase that scrapes Open Graph metadata for pasted URLs and supports keyboard-shortcut navigation.",
    techStack: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    category: "Frontend / Systems",
    metrics: { Features: "Auto Metadata Scraper", UX: "Keyboard Shortcut Navigation" },
    liveLink: "https://link-flow-program.vercel.app/",
    repoLink: "https://github.com/Rupam852/Link-Flow",
  },
  {
    id: "calculator",
    title: "Calculator",
    subtitle: "Dual-Platform Glassmorphic Calculator",
    description: "A dual-platform calculator featuring a glassmorphic design system, responsive layouts, and persistent calculation history.",
    longDescription: "A hybrid project hosting both a web application and a native Flutter/Dart mobile application with smart backspace undo, scientific notation formatting, and local history.",
    techStack: ["React", "TypeScript", "Flutter", "Dart"],
    category: "Mobile",
    metrics: { Design: "Glassmorphism & Neon Glow", Platforms: "Web & Mobile" },
    liveLink: "https://devcalculatoronline.vercel.app/",
    repoLink: "https://github.com/Rupam852/Calculator",
  },
  {
    id: "cmd-music-downloader",
    title: "CMD_Music_Downloader",
    subtitle: "CLI High-Speed Audio Stream Downloader",
    description: "A multithreaded command-line utility for searching, extracting, and downloading high-bitrate audio streams with automatic ID3 tagging.",
    longDescription: "CMD_Music_Downloader is built in Python with concurrent chunk downloading, automatic album art fetching, and seamless FFmpeg conversion.",
    techStack: ["Python", "CLI", "FFmpeg", "Multithreading"],
    category: "Frontend / Systems",
    metrics: { Concurrency: "Multithreaded Streams", Audio: "320kbps MP3" },
    liveLink: "https://github.com/Rupam852/CMD_Music_Downloader",
    repoLink: "https://github.com/Rupam852/CMD_Music_Downloader",
  },
];
