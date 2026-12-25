export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  gallery?: { label: string; src: string }[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  studioExclusive?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  location?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  period: string;
  grade?: string;
}

export const PERSONAL_INFO = {
  name: "Naman",
  headline: "Engineering at the intersection of Hardware & Intelligence.",
  roles: [
    "Full stack & Android Developer",
    "AI/ML & Embedded System",
    "Web Developer"
  ],
  bio: "Building scalable web applications while exploring the depths of Data Structures, Artificial Intelligence, and Embedded Systems. Passionate about creating intelligent solutions that bridge software and hardware."
};

export const PROJECTS: Project[] = [
  {
    id: "thirdeye",
    title: "ThirdEye",
    description: "THIRD EYE: Intelligent Crowd Safety System. THIRD EYE is a real-time monitoring platform engineered to enhance safety and situational awareness in public environments. The system leverages integrated edge hardware and AI NPU acceleration to process multi-modal sensor inputs, enabling the tracking of crowd dynamics and the identification of anomalies for proactive management. Currently in the early stages of development, the platform features a centralized dashboard designed to visualize live system telemetry and performance analytics through a refined, user-centric interface.",
    image: "/projects/thirdeye.jpg",
    technologies: ["Hardware + Software", "AI NPU Acceleration", "Edge Computing", "Multi-Modal Sensors", "Real-Time Dashboard", "Final Year Project"],
    githubUrl: "https://github.com/NamanGaonkar/THIRDEYE-ShowCase",
    liveUrl: "https://thirdeye-show-case.vercel.app/",
    featured: true
  },
  {
    id: "whis",
    title: "WHIS",
    description: "A hyper-lean, token-surgical AI coding assistant available as both an ember-on-black Go CLI (Bubble Tea & Lip Gloss) and a clean Desktop workspace. Supports local Ollama models and remote DeepSeek, Anthropic, OpenAI, and OpenRouter providers with concurrent tools, browser automation, session recovery, and safe terminal workflows.",
    image: "/projects/whis.png",
    technologies: ["Go", "Desktop + CLI", "Bubble Tea", "Ollama", "AI Coding Agent", "Browser Automation", "TUI"],
    githubUrl: "https://github.com/NamanGaonkar/WHIS---CLi-coder",
    featured: true,
    studioExclusive: true
  },
  {
    id: "conclave",
    title: "Conclave",
    description: "A local-first desktop workspace that turns coding agents into a collaborative virtual office, coordinating parallel work while keeping execution, memory, and control on your machine with zero telemetry. Supports Claude Code, Codex, Cursor, Grok, Kimi, Antigravity, and custom CLIs.",
    image: "/projects/conclave.jpg",
    technologies: ["Electron", "React", "Pixi.js", "Monaco", "xterm.js", "SQLite", "Multi-Agent", "Local-First"],
    githubUrl: "",
    featured: true,
    studioExclusive: true
  },
  {
    id: "visionx-ide",
    title: "VisionX IDE",
    description: "A high-velocity autonomous AI-powered Code-OSS developer workspace for Windows x64 featuring a liquid glass interface, BYOK AI model discovery (OpenRouter, OpenAI, Anthropic, Gemini, DeepSeek, Groq, and Ollama), and a privacy-first Open VSX extension ecosystem.",
    image: "/projects/visionx.png",
    technologies: ["Code-OSS", "BYOK AI", "Open VSX", "OpenRouter", "Ollama", "Windows x64", "Liquid Glass UI"],
    githubUrl: "",
    featured: true,
    studioExclusive: true
  },
  {
    id: "cerebro",
    title: "Cerebro MAX",
    description: "A high-performance CLI search aggregator and stream downloader written in Go. Built on Charm's Bubble Tea and Lip Gloss, it dispatches concurrent scrapers and channels to fetch torrents, video games, YouTube videos (with automatic ffmpeg muxing), PDFs, EPUBs, and archive media in real time through a modern TUI.",
    image: "/projects/cerebro.png",
    technologies: ["Go", "Bubble Tea", "Lip Gloss", "CLI", "Concurrency", "TUI"],
    githubUrl: "https://github.com/NamanGaonkar/CEREBRO",
    featured: true,
    studioExclusive: true
  },
  {
    id: "whis-stream",
    title: "Whis Stream",
    description: "A high-performance cross-platform media platform (Desktop + Mobile) for movies, series, and anime with a cinematic browsing experience and privacy-first playback. Features TMDB-powered catalog metadata, automatic source failover, hardware decoding, and built-in ad and tracker blocking.",
    image: "/projects/whis-stream.jpg",
    gallery: [
      { label: "Desktop", src: "/projects/whis-stream.jpg" },
      { label: "Mobile", src: "/projects/whis-stream-mobile.jpg" }
    ],
    technologies: ["Desktop + Mobile", "TMDB API", "Hardware Decoding", "Source Failover", "Privacy-First", "Ad Blocker"],
    githubUrl: "",
    featured: true,
    studioExclusive: true
  },
  {
    id: "whis-beats",
    title: "Whis Beats",
    description: "A blazingly fast music player across Desktop (Rust & GPUI for GPU-accelerated native performance) and Mobile, supporting streaming services, synced lyrics, and local audio libraries with powerful CLI integration.",
    image: "/projects/whis-beats.jpg",
    gallery: [
      { label: "Desktop (Rust + GPUI)", src: "/projects/whis-beats.jpg" },
      { label: "Mobile", src: "/projects/whis-beats-mobile.jpg" }
    ],
    technologies: ["Rust", "GPUI", "Desktop + Mobile", "CLI Integration", "Synced Lyrics", "Audio Streaming"],
    githubUrl: "",
    featured: true,
    studioExclusive: true
  },
  {
    id: "arcadex",
    title: "ArcadeX",
    description: "A new way to play on Windows — discover and launch legally available, free-to-play, open-source, and owned games with less friction and no login required. Currently in active development and testing.",
    image: "/projects/arcadex.jpg",
    technologies: ["Windows", "Desktop Launcher", "Game Discovery", "In Development"],
    githubUrl: "",
    featured: true,
    studioExclusive: true
  },
  {
    id: "terrapulse",
    title: "TerraPulse",
    description: "A premium environmental dashboard that tracks hyper-local air quality and weather shifts in real time. The platform handles full data lifecycle management—fetching live telemetry streams, mapping metrics across dynamic coordinates, and storing snapshots in a relational database. It integrates an intelligent analysis engine to process raw JSON datasets, running predictive what-if climate simulations and generating context-specific carbon reduction paths.",
    image: "/projects/terrapulse.jpeg",
    technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "Recharts", "Leaflet", "Supabase", "Gemini 2.5 Flash API", "Axios"],
    githubUrl: "https://github.com/NamanGaonkar/TerraPulse-AI",
    liveUrl: "https://terra-pulse-jev04vgl3-naman-gaonkars-projects.vercel.app/",
    featured: true
  },
  {
    id: "genosha",
    title: "GENOSHA",
    description: "A full-stack freelancer marketplace platform built for the gig economy. Clients post jobs, freelancers submit proposals, and both parties collaborate through real-time chat, milestone tracking, and video calls.",
    image: "/projects/genosha.png",
    technologies: ["React", "Node.js", "PostgreSQL", "Real-Time Chat", "Milestone Tracking", "Video Calls"],
    githubUrl: "",
    liveUrl: "https://genosha-inf-260.vercel.app/",
    featured: true
  },
  {
    id: "utsavdesk-ai",
    title: "UtsavDesk AI",
    description: "A full-stack platform built to automate festival marketing creatives and customized greeting cards for brands and creators. Users can generate on-brand high-resolution visuals and marketing copy in seconds instead of designing from scratch or hiring agencies for each holiday.",
    image: "/projects/utsavdesk.png",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "REST APIs", "Groq API", "HTML5 Canvas"],
    githubUrl: "",
    featured: true
  },
  {
    id: "civiclens-ai",
    title: "Locality-AI",
    description: "AI-powered civic monitoring platform leveraging computer vision and machine learning to analyze and improve urban infrastructure.",
    image: "/projects/civiclens.png",
    technologies: ["Python", "AI/ML", "Computer Vision", "TensorFlow"],
    githubUrl: "https://github.com/NamanGaonkar/CivicLensAi-",
    liveUrl: "https://locality-ai-inky.vercel.app/",
    featured: true
  },
  {
    id: "chatbot-jarvis",
    title: "J.A.R.V.I.S",
    description: "Intelligent conversational AI assistant built with advanced NLP, capable of context-aware interactions and task automation.",
    image: "/projects/jarvis.png",
    technologies: ["Python", "NLP", "React"],
    githubUrl: "https://github.com/NamanGaonkar/J.A.R.V.I.S-A.i-",
    featured: true
  },
  {
    id: "stratos-f1",
    title: "STRATOS.f1",
    description: "F1 race replay & telemetry desktop app — replay any race from 2018–2026 with all 20 cars live on the circuit layout. Click any car for a full telemetry HUD with real-time gaps, tyre strategy, and driver data.",
    image: "/projects/stratos.png",
    technologies: ["Python", "Python Arcade", "PySide6", "FastF1", "pandas", "NumPy", "SciPy", "matplotlib"],
    githubUrl: "https://github.com/NamanGaonkar/STRATOS.f1",
    featured: true
  },
  {
    id: "vortex-holomap",
    title: "Vortex HoloMap",
    description: "Real-time local network discovery and visualization tool that discovers live devices, renders network topology in an interactive 2D map, shows device details, tracks traffic activity, and supports traceroute directly from the UI.",
    image: "/projects/vortexholomap.png",
    technologies: ["React", "Vite", "Flask", "Flask-SocketIO", "Scapy", "Tailwind CSS", "Socket.IO", "Framer Motion"],
    githubUrl: "https://github.com/NamanGaonkar/Vortex-HOLOMAP",
    featured: true
  },
  {
    id: "nrg-industries",
    title: "NRG Industries — Full-Stack Industrial SaaS & Quote Management System",
    description: "Designed and engineered a full-stack corporate web application and quote management platform for modern industrial enterprises. Features dynamic product catalogs, automated lead generation with instant receipt downloads, and a secure Supabase-powered admin portal for lead tracking and database management.",
    image: "/projects/NRG.png",
    technologies: ["Next.js", "React", "Supabase", "PostgreSQL", "Tailwind CSS", "TypeScript"],
    githubUrl: "",
    liveUrl: "https://nrg-industries-internship-project-i.vercel.app/",
    featured: true
  },
  {
    id: "trackify",
    title: "Trackify",
    description: "A modern, lightweight team workspace and project management application built for seamless workflow coordination with full-stack authentication, email verification, role-based onboarding, and real-time database synchronization.",
    image: "/projects/Trackify.png",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    githubUrl: "https://github.com/NamanGaonkar/Trackify",
    liveUrl: "https://trackify-xi-five.vercel.app/",
    featured: true
  },
  {
    id: "baristahub",
    title: "Barista Hub",
    description: "An enterprise café management and POS platform that streamlines order workflows, item customizations, recipe-level inventory depletion, and multi-outlet master data with real-time revenue analytics.",
    image: "/projects/baristahub.png",
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    githubUrl: "",
    featured: true
  },
  {
    id: "unipass",
    title: "UniPass",
    description: "Real-time smart attendance system with secure, time-bound QR sessions for classroom check-ins, instant dashboard updates, and duplicate-mark prevention.",
    image: "/projects/unipass.png",
    technologies: ["React", "Vite", "Tailwind CSS", "React Native CLI", "Expo", "Node.js", "Express", "REST APIs", "SHA Validation", "JSON DB"],
    githubUrl: "https://github.com/NamanGaonkar/Unipass---QR-based-App-For-University",
    featured: true
  },
  {
    id: "smoke-detector",
    title: "IoT Fire & Smoke Detector",
    description: "IoT-based safety system built with Arduino and ESP32 featuring real-time smoke detection, automatic alerts via email and mobile notifications to fire departments and homeowners. Includes smoke sensor, buzzer, motor driver, and 16x2 display for immediate response and safety action.",
    image: "/projects/smoke.png",
    technologies: ["Arduino", "ESP32", "IoT", "C++", "Sensors"],
    githubUrl: "",
    featured: false
  },
  {
    id: "cypher-wav",
    title: "CYPHER.WAV",
    description: "Cyberpunk-inspired standalone desktop music streamer with instant search and real-time playback, built with a custom PyQt6 interface and threaded background processing.",
    image: "/projects/cypher.png",
    technologies: ["Python 3", "PyQt6", "PyQt6 Multimedia", "yt-dlp", "QThreads", "QSS", "Mutagen/JSON"],
    githubUrl: "https://github.com/NamanGaonkar/CYPHER.WAV",
    liveUrl: "https://drive.google.com/file/d/18kY3kNcaEbP6YSQT9huXMKu8OxtuXpUb/view?usp=sharing",
    featured: false
  },
  {
    id: "clipstack",
    title: "ClipStack",
    description: "Modern minimalist app for instantly saving and organizing links, code snippets, and notes with auto content detection and burn timers for temporary snippets.",
    image: "/projects/clipstack.png",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Lucide React", "Supabase"],
    githubUrl: "",
    featured: false
  },
  {
    id: "mindcare-ai",
    title: "MindCareAI",
    description: "Mental health support platform using AI to provide personalized recommendations and emotional wellness tracking.",
    image: "/projects/mindcare.png",
    technologies: ["Next.js", "AI/ML", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/NamanGaonkar/MindCareAi",
    featured: false
  },
  {
    id: "vitemate",
    title: "Vitemate.v1",
    description: "ViteMate is a personal health monitoring application designed to track and analyze vital health metrics with the help of an AI assistant. It allows users to log their blood pressure and pulse, visualize health trends, and receive personalized insights and recommendations.",
    image: "/projects/vitemate.png",
    technologies: ["Vite", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/NamanGaonkar/ViteMate.V1",
    featured: false
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description: "A modern, full-featured web application for tracking expenses, managing budgets, and achieving financial goals. Built with PHP, MySQL, Chart.js, and vanilla JavaScript with a beautiful responsive UI.",
    image: "/projects/expense.png",
    technologies: ["PHP", "MySQL", "Chart.js", "JavaScript", "HTML/CSS"],
    githubUrl: "https://github.com/NamanGaonkar/Expense-Tracker",
    featured: false
  }
];

export const SKILLS: Skill[] = [
  {
    category: "Software",
    items: ["React", "Next.js", "Node.js", "Full-Stack Web Dev", "TypeScript", "JavaScript", "REST APIs", "GraphQL"]
  },
  {
    category: "Intelligence & Logic",
    items: ["Python", "AI/ML", "Data Structures & Algorithms (DSA)", "TensorFlow", "PyTorch", "NLP", "Computer Vision"]
  },
  {
    category: "Systems",
    items: ["Embedded Systems", "C/C++", "IoT", "Arduino", "Raspberry Pi", "Microcontrollers", "Real-Time Systems"]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "infipre",
    company: "InfiPre IT Services (OPC) Pvt. Ltd.",
    role: "Software Development Intern",
    period: "Aug 2026 - Oct 2026",
    location: "Sanquelim, Goa",
    description: "Engineered full-stack features and production modules across enterprise web and mobile applications (PowerFleet360, Genosha, UtsavDesk), architecting normalized relational database schemas with 30+ tables to streamline system data integrity. Developed and integrated secure RESTful API endpoints for cross-platform data synchronization, implemented multilingual AI pipelines for dynamic client workflows, and collaborated in an Agile setting conducting regression testing, technical audits, and staging deployments."
  },
  {
    id: "CODEXINTERN",
    company: "CODEXINTERN",
    role: "Web Development Intern",
    period: "Nov 2025 - Dec 2025",
    location: "Remote",
    description: "Completed a 1‑month virtual Front-End Development internship at CODEXINTERN, where I cloned a production website and worked on heavy UI components, responsive layouts, and interactive features using modern web technologies."
  },
  {
    id: "lenovo",
    company: "Lenovo",
    role: "AI Development Internship",
    period: "Oct 2025 - Nov 2025",
    location: "Remote",
    description: "Developed AI-powered solutions for enterprise applications, focusing on machine learning models and intelligent automation systems."
  },
  {
    id: "smarted",
    company: "SmartED Innovations",
    role: "Artificial Intelligence Internship",
    period: "Aug 2025 - Oct 2025",
    location: "Remote",
    description: "Worked on artificial intelligence projects and gained hands-on experience with machine learning algorithms, data processing, and AI model development."
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/NamanGaonkar",
  linkedin: "https://www.linkedin.com/in/naman-gaonkar-640822325/",
  resume: "https://drive.google.com/file/d/1zTpAJZlK4XuPov6n6cgeHFRCdF8Bv2HZ/view?usp=sharing",
  email: "namanrgaonkar@gmail.com"
};

export const EDUCATION: Education[] = [
  {
    id: "agnel",
    institution: "Agnel Institute of Technology and Design",
    degree: "Bachelor of Engineering - BE Electronics and Computer",
    field: "Engineering",
    period: "Aug 2023 - Aug 2027",
  },
  {
    id: "kv",
    institution: "Kendriya Vidyalaya (KV)",
    degree: "Secondary Education",
    period: "Apr 2011 - May 2023",
    grade: "1st - 12th",
  }
];
