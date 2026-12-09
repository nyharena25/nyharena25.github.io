export type ProjectStatus = 'public' | 'in-development' | 'research' | 'repository';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectRepo {
  label: string;
  url: string;
  platform: 'github' | 'gitlab' | 'live';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  milestone: string;
  windowSlug: string;
  status: ProjectStatus;
  statusLabel: string;
  category: 'Systems & OS' | 'Full-Stack & Mobile' | 'DevOps & Cloud' | 'AI & Tools';
  year: string;
  competence: string;
  impactMetric: string;
  impactLabel: string;
  presenterNote: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repos: ProjectRepo[];
  screenshots: ProjectScreenshot[];
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  /** Tools I reach for daily — rendered as filled chips. */
  core?: boolean;
  /** Project ids (from PROJECTS) whose shipped stack uses this tool. */
  projects?: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accentHex: string;
  items: SkillItem[];
}

export interface ContactLink {
  id: string;
  label: string;
  handle: string;
  detail: string;
  href?: string;
  copyValue?: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  note: string;
}

export const PROFILE = {
  firstName: 'Ny Harena',
  lastName: 'RAVELOMANANTSOA',
  fullName: 'Ny Harena RAVELOMANANTSOA',
  nationality: 'Malagasy',
  languages: ['Malagasy', 'French', 'English'],
  location: 'Greater Noida, India · Madagascar Roots',
  role: 'Systems, Full-Stack & Local AI Engineer',
  education: 'B.Tech CSE · Sharda University (SSET)',
  bio: 'CSE student building Linux desktops, full-stack and mobile apps, containerized pipelines, and local AI tools. I speak French, English, and Malagasy, and I like sharing what works and what breaks along the way.',
  email: 'rnyharena25@gmail.com',
  portrait: '/assets/profile/ny-harena-portrait.webp',
  cutoutPortrait: '/assets/profile/ny-harena-cutout.webp',
  catMascot: '/assets/profile/im-ok-cat.webp',
  availability: 'Open to internships, research collaborations, and engineering roles',
} as const;

export const HOBBIES: HobbyItem[] = [
  {
    id: 'marathon',
    title: 'Marathon Running',
    note: 'Ran UTOP Madagascar in 2019. Long trails teach steady pacing.',
  },
  {
    id: '3d-vroid',
    title: '3D Modeling & VRoid',
    note: 'Creating custom 3D avatars and characters in Blender and VRoid Studio.',
  },
  {
    id: 'anime',
    title: 'Watching Anime',
    note: 'Unwinding with great animation and long story arcs after coding.',
  },
  {
    id: 'manhwa',
    title: 'Manhwa & Manga',
    note: 'Always reading a few ongoing series on breaks.',
  },
  {
    id: 'cats',
    title: 'Cats',
    note: 'Big cat person, which explains the little companions around this page.',
  },
  {
    id: 'music',
    title: 'J-Pop & Old Songs',
    note: 'A mix of upbeat J-Pop tracks and classic older records while I work.',
  },
  {
    id: 'cooking',
    title: 'Cooking',
    note: 'Trying new recipes and cooking comfort meals from scratch.',
  },
];

export const CONTACTS: ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'rnyharena25@gmail.com',
    detail: 'Direct inbox, fastest way to reach me',
    href: 'mailto:rnyharena25@gmail.com',
    copyValue: 'rnyharena25@gmail.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'nyharena25',
    detail: 'Public repos, CLIs, and OS systems',
    href: 'https://github.com/nyharena25',
  },
  {
    id: 'gitlab',
    label: 'GitLab',
    handle: 'Ny Harena · ID 33366015',
    detail: 'Mirrors for 0xTsoa and ZeroAI',
    href: 'https://gitlab.com/nyharena25',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'rnyharena-dev',
    detail: 'Professional profile and career updates',
    href: 'https://www.linkedin.com/in/rnyharena-dev',
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: '@nyravelo',
    detail: 'Ny Harena R, copy username to connect',
    copyValue: 'nyravelo',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    handle: 'u/nyharena25',
    detail: 'Linux ricing, Wayland, and systems chats',
    href: 'https://www.reddit.com/user/nyharena25',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '0xtsoa',
    title: '0xTsoa',
    subtitle: 'Open-Source Linux Desktop Registry & zerotsoa Guided TUI',
    milestone: '1st Release Project',
    windowSlug: '01-0xtsoa',
    status: 'public',
    statusLabel: 'Public · Live',
    category: 'Systems & OS',
    year: '2026',
    competence: 'Static Registry Architecture & Safe CLI Tooling',
    impactMetric: '173+',
    impactLabel: 'Pinned Linux Setups',
    presenterNote: 'First public release, live at 0xtsoa.dev!',
    featured: true,
    summary:
      'Public, zero-database catalog and reproducible registry of 173+ Linux desktop configurations, dotfiles, Wayland and X11 rices, and themes. Every entry is validated with Zod and pinned to an exact Git commit or release tag, paired with the zerotsoa CLI/TUI for compatibility checks, dry-run install previews, and reversible rollbacks.',
    highlights: [
      'Public open-source platform live at 0xtsoa.dev with 173+ pinned Linux setups',
      'Client-side Pagefind full-text search across Wayland, Hyprland, KDE Plasma, GNOME, and X11',
      'Bundled zerotsoa Guided TUI detecting OS, display server, and package manager for safe installs',
      'Automated GitHub Actions validation, upstream syncing, and vote ingestion pipelines',
    ],
    stack: [
      'Astro 7',
      'TypeScript',
      'Tailwind CSS v4',
      'Pagefind',
      'Zod',
      'Vitest',
      'GitHub Actions',
      'Vercel',
      'CLI / TUI',
    ],
    repos: [
      { label: 'Live Platform', url: 'https://0xtsoa.dev', platform: 'live' },
      { label: 'GitHub (Public)', url: 'https://github.com/nyharena25/0xTsoa', platform: 'github' },
      { label: 'GitLab Mirror', url: 'https://gitlab.com/nyharena25/0xTsoa', platform: 'gitlab' },
    ],
    screenshots: [
      {
        src: '/assets/projects/0xtsoa-hero.webp',
        alt: '0xTsoa Linux Registry landing hero showing reproducible Linux desktop configs and dotfiles',
        caption: '0xTsoa Public Registry: Landing & Status Bar',
      },
      {
        src: '/assets/projects/0xtsoa-catalogue.webp',
        alt: '0xTsoa Linux desktop catalogue with faceted filters and 173 pinned setups',
        caption: 'Faceted Desktop Catalogue: 173 Pinned Setups',
      },
      {
        src: '/assets/projects/0xtsoa-tui.webp',
        alt: 'zerotsoa interactive terminal user interface filtering Linux rices by OS compatibility',
        caption: 'zerotsoa CLI Guided TUI: Compatibility & Safe Install',
      },
    ],
  },
  {
    id: 'happy-monitor',
    title: 'Happy Monitor',
    subtitle: 'Local LLM Observability & End-to-End Gated CI/CD Pipeline',
    milestone: 'Internship',
    windowSlug: '02-happy-monitor',
    status: 'repository',
    statusLabel: 'DevOps Stack',
    category: 'DevOps & Cloud',
    year: '2026',
    competence: 'Gated CI/CD, Infrastructure as Code & Observability',
    impactMetric: '41 Rules',
    impactLabel: '23 Recording · 18 Alerts',
    presenterNote: 'Built during my DevOps internship!',
    summary:
      'A complete DevOps delivery chain built during my internship to monitor local Ollama LLM GPU VRAM, per-model memory, inference latency, and host telemetry. Connects one multi-stage non-root Docker image (Streamlit UI, Ollama proxy, Prometheus exporter) through gated GitHub Actions and Trivy scans, Terraform IaC, and full Prometheus, Grafana, Loki, and Alertmanager observability.',
    highlights: [
      'Single multi-stage non-root Docker image with HEALTHCHECK serving 3 distinct runtime roles',
      'Gated GitHub Actions CI/CD pipeline with lint, unit tests, Trivy CVE scan, and smoke tests before pushing to Docker Hub',
      'Terraform Docker provider deploying digest-tracked immutable :sha-<commit> builds',
      '23 Prometheus recording rules, 18 alert rules, Loki/Promtail JSON logs, and Alertmanager Discord routing',
    ],
    stack: [
      'Docker',
      'Docker Compose',
      'NVIDIA Toolkit',
      'GitHub Actions',
      'Trivy',
      'Terraform',
      'Prometheus',
      'Grafana',
      'Loki & Promtail',
      'Alertmanager',
      'Python',
      'Streamlit',
    ],
    repos: [
      { label: 'GitHub Repo', url: 'https://github.com/nyharena25/devops-labs', platform: 'github' },
    ],
    screenshots: [
      {
        src: '/assets/projects/happy-monitor-grafana.webp',
        alt: 'Happy Monitor Grafana dashboard displaying RTX 4060 GPU VRAM, loaded Ollama llama3.2 model telemetry, and live inference logs',
        caption: 'Live Grafana Dashboard: Local AI GPU VRAM, Models & Logs',
      },
      {
        src: '/assets/projects/happy-monitor-arch.webp',
        alt: 'Happy Monitor end-to-end architecture connecting Docker Engine, Ollama proxy, Prometheus, Loki, Grafana, Alertmanager, and Discord',
        caption: 'Full System & Observability Data-Flow Architecture',
      },
    ],
  },
  {
    id: 'ek-ambulance',
    title: 'Ek-Ambulance (SAHAYAK-EMS)',
    subtitle: 'Server-Authoritative Emergency Medical Dispatch Platform',
    milestone: 'PBL-3 Project · 5th Sem',
    windowSlug: '03-ek-ambulance',
    status: 'public',
    statusLabel: 'Public · IEEE Paper',
    category: 'Full-Stack & Mobile',
    year: '2026',
    competence: 'Server-Authoritative Distributed & Realtime Systems',
    impactMetric: '64 RPCs',
    impactLabel: '29 RLS Policies · PostGIS',
    presenterNote: '5th semester PBL-3 + IEEE paper!',
    summary:
      'Multi-tier on-demand ambulance booking and wave-based dispatch platform built as my 5th semester PBL-3 project for Delhi and Uttar Pradesh. Organized as a Turborepo monorepo with Patient and Driver Expo/React Native apps, a Staff KYC and Operations Vite console, Kong 3.9 gateway, Centrifugo v5 + Redis real-time channels, and Supabase PostgreSQL 17 with PostGIS.',
    highlights: [
      'Server-authoritative PostgreSQL 17 + PostGIS engine: 64 SQL RPCs, 29 RLS policies, and append-only mission_events log',
      'Wave-based dispatch protocol with lock ordering and a partial unique index to prevent double assignment',
      'Real-time GPS telemetry and mission updates via Centrifugo v5 + Redis WSS with JWT channel scoping',
      'Evaluated in an IEEE conference paper covering latency, fan-out, Kong rate limiting, and Monte Carlo escalation',
    ],
    stack: [
      'TypeScript',
      'React Native',
      'Expo Router',
      'XState',
      'Zustand',
      'Vite',
      'Supabase',
      'PostgreSQL 17',
      'PostGIS',
      'Centrifugo v5',
      'Redis',
      'Kong 3.9',
      'Turborepo',
    ],
    repos: [
      { label: 'GitHub Repo', url: 'https://github.com/nyharena25/Ek-Ambulance', platform: 'github' },
    ],
    screenshots: [
      {
        src: '/assets/projects/ek-ambulance-arch.webp',
        alt: 'Ek-Ambulance deployment and trust boundary architecture showing Expo clients, Kong gateway, Supabase PostgreSQL PostGIS, and Centrifugo Redis',
        caption: 'IEEE Paper Fig. 1: Deployment & Zero-Trust Boundary Architecture',
      },
    ],
  },
  {
    id: 'sewasync',
    title: 'SewaSync',
    subtitle: 'On-Demand Emergency Home-Services Platform (SIH 2026)',
    milestone: 'SIH 2026 · Top 50',
    windowSlug: '04-sewasync',
    status: 'public',
    statusLabel: 'Live · Dual App',
    category: 'Full-Stack & Mobile',
    year: '2026',
    competence: 'Dual-App Realtime Dispatch & Database Concurrency',
    impactMetric: 'Top 50',
    impactLabel: 'SIH 2026 · 11 Migrations',
    presenterNote: 'Selected Top 50 for SIH 2026!',
    summary:
      'On-demand emergency home-services platform built for Smart India Hackathon (SIH) 2026 and selected among the Top 50 teams at Sharda University. Pairs two decoupled Next.js 16 web applications (Resident SOS Client and Technician Dispatch Console) over one shared Supabase Postgres, Auth, Storage, and Realtime websocket backend.',
    highlights: [
      'Selected among the Top 50 teams in the Internal Smart India Hackathon (SIH) 2026 at Sharda University',
      'Two independent Next.js 16 + React 19 apps (Resident Client and Technician Console) sharing one Supabase Realtime backend',
      'Data-layer single-job concurrency lock enforced by a PostgreSQL partial unique index across 11 numbered SQL migrations and RLS policies',
      'One-tap SOS triage with photo inspection before job acceptance, live status tracking, and Google Maps turn-by-turn routing',
    ],
    stack: [
      'Next.js 16',
      'TypeScript',
      'React 19',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'PostgreSQL RLS',
      'Realtime WSS',
      'pnpm',
      'Vercel',
    ],
    repos: [
      { label: 'Live Client', url: 'https://sewasync-client.vercel.app', platform: 'live' },
      { label: 'GitHub Repo', url: 'https://github.com/nyharena25/sewasync', platform: 'github' },
    ],
    screenshots: [
      {
        src: '/assets/projects/sewasync-sih2026.webp',
        alt: 'Internal Smart India Hackathon SIH 2026 Top 50 Team Certificate awarded to Ny Harena Ravelomanantsoa for SewaSync',
        caption: 'SIH 2026 Certificate of Achievement: SewaSync Selected Among Top 50 Teams',
      },
    ],
  },
  {
    id: 'carbon-os',
    title: 'AI Carbon Footprint Manager',
    subtitle: 'Agentic GHG Protocol Corporate ESG & Decarbonization Platform',
    milestone: 'PBL-2 · 4th Sem',
    windowSlug: '05-carbon-footprint',
    status: 'public',
    statusLabel: 'Public · 2 Stars',
    category: 'AI & Tools',
    year: '2026',
    competence: 'Agentic AI Workflows & Automated ESG Reporting',
    impactMetric: '57 Tests',
    impactLabel: 'Scopes 1, 2 & 3 Verified',
    presenterNote: '4th semester PBL-2 with ReACT AI!',
    summary:
      'Automated corporate carbon footprint calculation and decarbonization platform (CarbonOS) built for my 4th semester PBL-2 project. Implements GHG Protocol Scopes 1, 2, and 3 with ReACT AI agents (LangChain + OpenRouter), live emission factor APIs (ADEME, IEA, IPCC AR6), Paris 1.5°C trajectory benchmarking, and exportable executive ESG reports.',
    highlights: [
      'GHG Protocol Scopes 1, 2, and 3 calculations backed by ADEME, IEA, and IPCC AR6 factors',
      'ReACT AI agent pipeline generating hotspot analysis and prioritized reduction roadmaps',
      'FastAPI backend and Streamlit analytics UI with Paris 1.5°C urgency gauges and equivalents',
      'Exportable Markdown, CSV, TXT, and JSON reports backed by 57 passing automated tests',
    ],
    stack: [
      'Python 3.11+',
      'FastAPI',
      'Streamlit',
      'LangChain',
      'OpenRouter',
      'SQLAlchemy',
      'Alembic',
      'Altair',
      'Docker',
      'Pytest',
    ],
    repos: [
      { label: 'GitHub (Public)', url: 'https://github.com/nyharena25/AI-Carbon-Footprint', platform: 'github' },
    ],
    screenshots: [
      {
        src: '/assets/projects/carbon-dashboard.webp',
        alt: 'CarbonOS dashboard displaying Paris 1.5C climate urgency bar, Scope 1 2 3 KPI cards, and emission breakdown charts',
        caption: 'CarbonOS Executive Report: Paris 1.5°C Gauge & Scope Breakdown',
      },
      {
        src: '/assets/projects/carbon-report.webp',
        alt: 'AI-generated GHG Protocol carbon footprint analysis detailing critical hotspots and scope breakdown',
        caption: 'ReACT Agent Analysis: Automated GHG Protocol Report',
      },
    ],
  },
  {
    id: 'ny-flow',
    title: 'Ny-Flow',
    subtitle: 'Ubuntu Dynamic Desktop: GNOME Shell 46/50 Redesign & GTK4 Suite',
    milestone: 'First Project on Linux',
    windowSlug: '06-ny-flow',
    status: 'repository',
    statusLabel: 'Desktop Suite',
    category: 'Systems & OS',
    year: '2026',
    competence: 'Native Linux Desktop Shell & GTK4 UX Engineering',
    impactMetric: '4 Zones',
    impactLabel: 'GNOME 46/50 + 3 GTK4 Apps',
    presenterNote: 'My very first Linux desktop project!',
    summary:
      'My first major Linux systems project: a ground-up UX redesign of the Ubuntu GNOME desktop replacing the static top bar with a four-zone spatial layout. Features a Dynamic Island for status, media, and alerts, a Dynamic Dock, a Floating Edge Hub for favorites, Drop Zone, and clipboard history, plus custom GTK4/libadwaita apps and dual Flow 12 and Neo Glass themes.',
    highlights: [
      'Strict TypeScript GNOME Shell 46/50 extension built against @girs/gjs and @girs/gnome-shell',
      'Four-zone spatial shell: Dynamic Island, Dynamic Dock, Floating Edge Hub, and custom Desktop Canvas',
      'Native Python 3.12 + GTK4 / libadwaita companion apps: Interface Studio, Settings, and Explorer',
      'Dual cohesive visual themes engineered end-to-end: Flow 12 and Neo Glass',
    ],
    stack: [
      'TypeScript (strict)',
      'GJS',
      'GNOME Shell 46/50',
      'Python 3.12+',
      'GTK4',
      'libadwaita',
      'Nautilus API',
      'CSS',
      'GNU Make',
    ],
    repos: [
      { label: 'GitHub Repo', url: 'https://github.com/nyharena25/Ny-Flow', platform: 'github' },
    ],
    screenshots: [
      {
        src: '/assets/projects/ny-flow-start.webp',
        alt: 'Ny-Flow Flow 12 desktop showing Dynamic Island volume pill, floating dock, and glassmorphic Start Menu',
        caption: 'Flow 12 Theme: Dynamic Island, Start Menu & Floating Dock',
      },
      {
        src: '/assets/projects/ny-flow-neoglass.webp',
        alt: 'Ny-Flow Neo Glass desktop showcasing ambient status island and translucent dock',
        caption: 'Neo Glass Theme: Spatial Desktop & Dynamic Status Pill',
      },
    ],
  },
  {
    id: 'zeroos-zeroai',
    title: 'ZeroOS | ZeroAI',
    subtitle: 'AI-Native Personal Linux OS & Local Rust Agent Runtime',
    milestone: 'Currently In Dev',
    windowSlug: '07-zeroos-ai',
    status: 'in-development',
    statusLabel: 'In Development',
    category: 'Systems & OS',
    year: '2026, Ongoing',
    competence: 'Immutable OS Engineering & Local Rust AI Runtimes',
    impactMetric: '5 Spaces',
    impactLabel: 'QML Shell + Rust Runtime',
    presenterNote: 'Currently in active development!',
    featured: true,
    summary:
      'A personal AI-native Linux system currently in active development. It pairs a signed Fedora bootc immutable OS image derived from Universal Blue Aurora-DX (KDE Plasma, LUKS2, TPM2, and PIN) with ZeroAI, an independent multilingual (Malagasy, French, and English) local AI runtime written in Rust (Edition 2024) featuring a Bevy 3D desktop avatar, capability-gated tools, and a 5-Space Qt6/QML desktop shell.',
    highlights: [
      'Marked In Development with a specification-first architecture across the OS image, Plasma shell, and Rust crates',
      'Immutable Fedora bootc image recipe derived from Aurora-DX nvidia-open with LUKS2 and TPM2',
      'Rust Edition 2024 workspace (ZeroAI) with zeroai-avatar Bevy 3D desktop character runtime',
      'Custom 5-Space QML desktop shell (Home, Development, Research, Creative, Personal) with live hardware telemetry',
    ],
    stack: [
      'Rust (Ed. 2024)',
      'Bevy 3D',
      'Qt6 / QML',
      'KDE Plasma',
      'Fedora bootc',
      'Aurora-DX',
      'LUKS2 / TPM2',
      'Distrobox',
      'Blender / VRM',
      'Just',
    ],
    repos: [
      { label: 'ZeroAI (GitHub)', url: 'https://github.com/nyharena25/ZeroAI', platform: 'github' },
      { label: 'ZeroAI (GitLab)', url: 'https://gitlab.com/nyharena25/ZeroAI', platform: 'gitlab' },
      { label: 'zeroos-shell', url: 'https://github.com/nyharena25/zeroos-shell', platform: 'github' },
      { label: 'zeroos-image', url: 'https://github.com/nyharena25/zeroos-image', platform: 'github' },
    ],
    screenshots: [
      {
        src: '/assets/projects/zeroos-overview.webp',
        alt: 'ZeroOS 5-Space workspaces overview showing Home, Development, Research, Creative, and Personal spaces',
        caption: 'ZeroOS Shell (In Development): 5-Space Workspaces Overview',
      },
      {
        src: '/assets/projects/zeroos-desktop.webp',
        alt: 'ZeroOS desktop surface showing live system telemetry and ZeroAI launcher dock',
        caption: 'ZeroOS Desktop Surface: System Telemetry & ZeroAI Status',
      },
    ],
  },
  {
    id: 'merge-auditor',
    title: 'Merge Auditor',
    subtitle: 'git merge --dry-run, for Software Architecture',
    milestone: 'Codex Hackathon 2026',
    windowSlug: '08-merge-auditor',
    status: 'public',
    statusLabel: 'Public · CLI & Web',
    category: 'AI & Tools',
    year: '2026',
    competence: 'Static Code Analysis & Developer Tooling',
    impactMetric: 'file:line',
    impactLabel: 'Evidence-Backed Audits',
    presenterNote: 'Built for Codex Hackathon 2026!',
    featured: true,
    summary:
      'Source-level architectural compatibility auditor built for Codex Hackathon 2026 that compares two Next.js, React, or Node.js repositories before merging. It extracts served HTTP endpoints, outgoing client calls, ports, env vars, CORS config, and dependency drift to output an evidence-backed verdict, a concrete TODO checklist, and a conventional git log integration plan.',
    highlights: [
      'Static source analysis capturing file:line evidence for Express, Next.js App Router, and Pages APIs',
      'Cross-references client fetch/axios/SWR calls against backend routes to map the integration seam',
      'Produces deterministic verdicts (ready, compatible-with-work, or needs-decisions) and a git log plan',
      'Optional GitHub actuation via Octokit creating feature/fusion-draft PRs, FUSION_PLAN.md, and labeled issues',
    ],
    stack: [
      'TypeScript',
      'Node.js',
      'Express 5',
      'Commander CLI',
      'Octokit REST',
      'simple-git',
      'semver',
      'fast-glob',
      'OpenAI SDK',
    ],
    repos: [
      { label: 'GitHub (Public)', url: 'https://github.com/nyharena25/merge-auditor', platform: 'github' },
    ],
    screenshots: [
      {
        src: '/assets/projects/merge-auditor-ui.webp',
        alt: 'Merge Auditor dark web UI comparing repo A and repo B for route collisions and dependency drift',
        caption: 'Merge Auditor Web UI: Dual Repository Architecture Audit',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'What I write every day: systems, web, data, and scripts',
    accentHex: '#71463B',
    items: [
      { name: 'TypeScript', core: true, projects: ['0xtsoa', 'ek-ambulance', 'sewasync', 'ny-flow', 'merge-auditor'] },
      { name: 'Rust (2024 ed.)', core: true, projects: ['zeroos-zeroai'] },
      { name: 'Python', core: true, projects: ['happy-monitor', 'carbon-os', 'ny-flow'] },
      { name: 'SQL / PL/pgSQL', projects: ['ek-ambulance', 'sewasync'] },
      { name: 'Bash / Zsh' },
      { name: 'HTML / CSS', projects: ['0xtsoa', 'ny-flow'] },
      { name: 'GLSL' },
    ],
  },
  {
    id: 'systems-os',
    title: 'Linux & Desktop',
    subtitle: 'Immutable OS images, Wayland, and native desktop shells',
    accentHex: '#D6885E',
    items: [
      { name: 'Fedora bootc', core: true, projects: ['zeroos-zeroai'] },
      { name: 'GNOME Shell (GJS)', core: true, projects: ['ny-flow'] },
      { name: 'Qt 6 / QML', core: true, projects: ['zeroos-zeroai'] },
      { name: 'Aurora-DX / KDE Plasma', projects: ['zeroos-zeroai'] },
      { name: 'GTK4 & libadwaita', projects: ['ny-flow'] },
      { name: 'Wayland & X11', projects: ['0xtsoa'] },
      { name: 'LUKS2 + TPM2', projects: ['zeroos-zeroai'] },
      { name: 'Distrobox', projects: ['zeroos-zeroai'] },
    ],
  },
  {
    id: 'fullstack-mobile',
    title: 'Web, Mobile & 3D',
    subtitle: 'Web and mobile apps, plus real-time 3D scenes',
    accentHex: '#8F5A4B',
    items: [
      { name: 'React & React Native', core: true, projects: ['ek-ambulance', 'sewasync'] },
      { name: 'Next.js', projects: ['sewasync'] },
      { name: 'Expo Router', projects: ['ek-ambulance'] },
      { name: 'Astro & Vite', core: true, projects: ['0xtsoa', 'ek-ambulance'] },
      { name: 'Tailwind CSS v4', projects: ['0xtsoa', 'sewasync'] },
      { name: 'XState & Zustand', projects: ['ek-ambulance'] },
      { name: 'Bevy & Blender/VRM', core: true, projects: ['zeroos-zeroai'] },
      { name: 'Three.js / WebGL' },
      { name: 'GSAP' },
    ],
  },
  {
    id: 'backend-data',
    title: 'Backend & Data',
    subtitle: 'Rules enforced in the database, geospatial queries, and WebSockets',
    accentHex: '#71463B',
    items: [
      { name: 'PostgreSQL 17 & PostGIS', core: true, projects: ['ek-ambulance', 'sewasync'] },
      { name: 'Row-Level Security', core: true, projects: ['ek-ambulance', 'sewasync'] },
      { name: 'Supabase', core: true, projects: ['ek-ambulance', 'sewasync'] },
      { name: 'FastAPI', projects: ['carbon-os'] },
      { name: 'Node.js & Express 5', projects: ['merge-auditor'] },
      { name: 'SQLAlchemy & Alembic', projects: ['carbon-os'] },
      { name: 'Centrifugo & Redis', projects: ['ek-ambulance'] },
      { name: 'Kong Gateway', projects: ['ek-ambulance'] },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Observability',
    subtitle: 'Gated CI/CD, container security, and monitoring',
    accentHex: '#D6885E',
    items: [
      { name: 'Docker & Compose', core: true, projects: ['happy-monitor', 'carbon-os'] },
      { name: 'GitHub Actions', core: true, projects: ['0xtsoa', 'happy-monitor'] },
      { name: 'Prometheus & Grafana', core: true, projects: ['happy-monitor'] },
      { name: 'Terraform', projects: ['happy-monitor'] },
      { name: 'Trivy', projects: ['happy-monitor'] },
      { name: 'NVIDIA Container Toolkit', projects: ['happy-monitor'] },
      { name: 'Loki & Promtail', projects: ['happy-monitor'] },
      { name: 'Alertmanager & cAdvisor', projects: ['happy-monitor'] },
      { name: 'Vercel', projects: ['0xtsoa', 'sewasync'] },
    ],
  },
  {
    id: 'ai-verification',
    title: 'AI & Quality',
    subtitle: 'LLM agents, model tooling, validation, and automated tests',
    accentHex: '#8F5A4B',
    items: [
      { name: 'LangChain & ReAct', core: true, projects: ['carbon-os'] },
      { name: 'OpenRouter & OpenAI SDK', core: true, projects: ['carbon-os', 'merge-auditor'] },
      { name: 'Local LLMs (Ollama)', projects: ['happy-monitor'] },
      { name: 'Vitest & Pytest', core: true, projects: ['0xtsoa', 'carbon-os'] },
      { name: 'Zod', projects: ['0xtsoa'] },
      { name: 'Pagefind', projects: ['0xtsoa'] },
      { name: 'Streamlit', projects: ['happy-monitor', 'carbon-os'] },
    ],
  },
];
