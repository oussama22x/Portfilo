export interface ProjectItem {
  id: string;
  title: string;
  category: "Security" | "Full-Stack" | "Systems" | "DevOps" | "Frontend";
  impact: string;
  description: string;
  image?: string;
  imageAlt?: string;
  previewType?: "security-audit" | "vettedai";
  tags: readonly string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  featured: boolean;
  status: "Live" | "Completed" | "Ongoing";
}

export interface SkillGroup {
  name: "Frontend" | "Backend" | "Security" | "Tools";
  summary: string;
  items: readonly string[];
}

export interface TimelineItem {
  organization: string;
  role: string;
  location: string;
  period: string;
  href?: string;
  summary: string;
  highlights: readonly string[];
}

export const DATA = {
  name: "Oussama El Boukhari",
  initials: "OEB",
  role: "Full-stack developer & security engineer",
  location: "Benguerir, Morocco",
  locationUrl: "https://www.google.com/maps/place/Benguerir",
  url: "https://portfilo-oelboukh.vercel.app",
  avatarUrl: "/oelboukh.jpeg",
  cvUrl: "/Projects/CV.pdf",
  tagline:
    "1337 School (42 Network / UM6P) software engineer building production Next.js & Supabase platforms and auditing authentication, Edge Functions, and OAuth 2.1 systems.",
  about: [
    "I'm a full-stack developer and security engineer based in Benguerir, Morocco, studying Computer Science at 1337 Coding School (42 Network / UM6P) since 2022.",
    "During my internship at UM6P and ongoing work at VettedAI, I built talent.vettedai.app from scratch using Next.js, TypeScript, Supabase, PostgreSQL, and Edge Functions—while shipping and maintaining both talent.vettedai.app and vettedai.app.",
    "Alongside product engineering, I lead application security audits across production backends—covering 165+ Supabase Edge Functions, database migrations, Row-Level Security (RLS), MCP OAuth 2.1 integrations, webhook verification, and platform-wide CSP hardening.",
  ],
  contact: {
    email: "oussamaelboukhari11@gmail.com",
    phone: "+212647189080",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/oussama22x",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/oussama-el-boukhari-1a031a364",
      },
      Email: {
        name: "Email",
        url: "mailto:oussamaelboukhari11@gmail.com",
      },
    },
  },
  skills: [
    {
      name: "Frontend",
      summary: "Production interfaces with strict TypeScript, server rendering, and accessible UI.",
      items: [
        "Next.js",
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "shadcn/ui",
        "Framer Motion",
        "HTML5 & CSS3",
      ],
    },
    {
      name: "Backend",
      summary: "Full-stack platforms, relational modeling, serverless edge compute, and systems code.",
      items: [
        "Node.js",
        "Supabase",
        "PostgreSQL",
        "Edge Functions",
        "Django",
        "REST APIs",
        "Python",
        "WebSockets",
        "C & C++",
        "SQL",
      ],
    },
    {
      name: "Security",
      summary: "Production vulnerability auditing, auth/authz hardening, and defense-in-depth.",
      items: [
        "Application Security Auditing",
        "Row-Level Security (RLS)",
        "OAuth 2.1 (MCP)",
        "Auth & AuthZ Review",
        "Webhook Security",
        "Content Security Policy (CSP)",
        "IDOR & OWASP Top 10",
      ],
    },
    {
      name: "Tools",
      summary: "Containerization, Unix/Linux infrastructure, deployment, and AI-assisted workflows.",
      items: [
        "Docker",
        "Docker Compose",
        "Nginx",
        "Linux / Unix",
        "Bash",
        "CI/CD",
        "Git & GitHub",
        "Vercel",
        "Cursor",
        "Claude Code",
      ],
    },
  ] satisfies readonly SkillGroup[],
  projects: [
    {
      id: "security-audits",
      title: "Production Security Audits — VettedAI & Supabase Edge",
      category: "Security",
      impact:
        "Audited 165+ Supabase Edge Functions, hundreds of DB migrations, and a 14-tool MCP OAuth 2.1 server—eliminating a P0 unauthenticated IDOR and fail-open auth guards.",
      description:
        "End-to-end production security engineering across web, API, and AI integrations: resolved open-redirect, consent-screen spoofing, and prompt-injection risks in MCP OAuth 2.1; fixed fail-open webhook authentication and service-role key rotation auth bypasses; enforced RLS and platform-wide CSP.",
      previewType: "security-audit",
      tags: [
        "OAuth 2.1 (MCP)",
        "Supabase RLS",
        "Edge Functions",
        "IDOR Remediation",
        "Webhook Security",
        "CSP",
      ],
      featured: true,
      status: "Ongoing",
    },
    {
      id: "vettedai",
      title: "VettedAI — Talent Audition Marketplace",
      category: "Full-Stack",
      impact:
        "Built talent.vettedai.app from scratch and retained post-internship to scale and secure VettedAI's two-sided recruiter & candidate marketplace.",
      description:
        "Full-stack hiring platform that evaluates candidates through role-specific work-sample auditions and ranks them for employer shortlists. Engineered with Next.js, TypeScript, Supabase/PostgreSQL, Edge Functions, Row-Level Security, and deployed on Vercel.",
      previewType: "vettedai",
      // TODO: Add a screenshot under public/Projects/vettedai.png and set `image: "/Projects/vettedai.png"` if desired.
      tags: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Edge Functions",
        "Vercel",
      ],
      liveUrl: "https://talent.vettedai.app",
      liveLabel: "talent.vettedai.app",
      featured: true,
      status: "Live",
    },
    {
      id: "ft-transcendence",
      title: "Ft_Transcendence",
      category: "Full-Stack",
      impact:
        "Engineered a full-stack multiplayer Pong platform with authentication, matchmaking, WebSocket gameplay, and match history.",
      description:
        "Real-time multiplayer web application built at 1337 with user accounts, live matchmaking, WebSocket game state sync, and PostgreSQL persistence orchestrated in Docker.",
      image: "/Projects/okaay.jpg",
      imageAlt: "Ft_Transcendence multiplayer web application preview",
      tags: ["Django REST API", "JavaScript", "WebSockets", "PostgreSQL", "Docker"],
      liveUrl: "https://unique-smakager-9627e1.netlify.app/",
      liveLabel: "Live Demo",
      githubUrl: "https://github.com/oussama22x/ft_transcendence",
      featured: true,
      status: "Live",
    },
    {
      id: "ft-irc",
      title: "IRC Protocol Server (ft_irc)",
      category: "Systems",
      impact:
        "Built an RFC 1459-compliant non-blocking C++ IRC server supporting concurrent clients, channels, and operator commands.",
      description:
        "Multi-client IRC server implemented from scratch in C++ using POSIX sockets and non-blocking I/O multiplexing to handle channel management, user modes, and real-time messaging.",
      image: "/Projects/IRC2.webp",
      imageAlt: "ft_irc C++ socket server architecture preview",
      tags: ["C++", "POSIX Sockets", "Networking", "RFC 1459"],
      liveUrl: "/Projects/irc.pdf",
      liveLabel: "Spec PDF",
      githubUrl: "https://github.com/oussama22x/IRC-",
      featured: true,
      status: "Completed",
    },
    {
      id: "inception",
      title: "Inception",
      category: "DevOps",
      impact:
        "Provisioned an isolated multi-container stack with TLS-terminated Nginx reverse proxy, WordPress, and MariaDB.",
      description:
        "Containerized WordPress infrastructure assembling custom Dockerfiles for Nginx, WordPress, and MariaDB connected over a private Docker network with strict TLS and volume isolation.",
      image: "/Projects/DOCKER.png",
      imageAlt: "Inception Docker multi-container architecture diagram",
      tags: ["Docker", "Nginx", "WordPress", "MariaDB", "Security"],
      liveUrl: "/Projects/inception.pdf",
      liveLabel: "Spec PDF",
      githubUrl: "https://github.com/oussama22x/inception",
      featured: false,
      status: "Completed",
    },
    {
      id: "minishell",
      title: "Minishell",
      category: "Systems",
      impact:
        "Implemented a POSIX-style Unix shell in C with pipelines, I/O redirections, environment expansion, and signal handling.",
      description:
        "Custom Unix command interpreter written in C covering tokenization, execution pipelines, heredocs, built-in commands, and clean process and file-descriptor lifecycle management.",
      image: "/Projects/nice.png",
      imageAlt: "Minishell C Unix shell terminal preview",
      tags: ["C", "Unix", "Shell", "Signals", "Processes"],
      liveUrl: "/Projects/minishell.pdf",
      liveLabel: "Spec PDF",
      githubUrl: "https://github.com/oussama22x/minishell",
      featured: false,
      status: "Completed",
    },
    {
      id: "movie-app",
      title: "Movie App",
      category: "Frontend",
      impact:
        "Delivered a responsive movie discovery interface powered by real-time TMDB search and catalog endpoints.",
      description:
        "Modern React frontend to browse trending films, filter collections, and inspect movie details using external REST data from TMDB.",
      image: "/Projects/movieapp.jpg",
      imageAlt: "Movie App React frontend interface preview",
      tags: ["React", "REST API", "Frontend", "UI/UX"],
      liveUrl: "https://movie-app2-tau-two.vercel.app/",
      liveLabel: "Live Demo",
      githubUrl: "https://github.com/oussama22x/movie-app",
      featured: false,
      status: "Live",
    },
  ] satisfies readonly ProjectItem[],
  experience: [
    {
      organization: "VettedAI",
      role: "Software Developer · Freelancer",
      location: "Remote",
      period: "2026 – Present",
      href: "https://vettedai.app",
      summary:
        "Retained after internship to continue developing, maintaining, and securing talent.vettedai.app and vettedai.app—VettedAI's two-sided marketplace connecting recruiters and candidates.",
      highlights: [
        "Led a security audit of a production MCP OAuth 2.1 integration exposing 14 tools to AI clients, identifying and fixing open-redirect, consent-screen spoofing, and prompt-injection risks.",
        "Identified and resolved a critical P0 unauthenticated IDOR vulnerability that enabled unauthorized user-profile modifications through an admin-privileged API endpoint.",
        "Fixed a fail-open webhook authentication vulnerability that allowed unsigned payloads to be processed as trusted.",
        "Implemented a platform-wide Content Security Policy (CSP) to reduce XSS risks and help prevent token theft.",
      ],
    },
    {
      organization: "Mohammed VI Polytechnic University (UM6P)",
      role: "Software Developer Intern · 6 Months",
      location: "UM6P, Ben Guerir",
      period: "2025 – 2026",
      href: "https://talent.vettedai.app",
      summary:
        "Built talent.vettedai.app from scratch—a full-stack platform evaluating candidates through role-specific work-sample auditions and ranking them for employer shortlists.",
      highlights: [
        "Designed and implemented backend services with Supabase and PostgreSQL (Edge Functions and Row-Level Security), built the Next.js frontend, and deployed on Vercel.",
        "Audited 165+ Supabase Edge Functions and hundreds of database migrations, remediating authentication bypass patterns, fail-open security guards, and CORS/webhook security gaps.",
        "Identified a critical authentication bypass in the admin module caused by a service-role key rotation issue and collaborated with the tech lead to ship the fix.",
      ],
    },
  ] satisfies readonly TimelineItem[],
  education: [
    {
      organization: "Mohammed VI Polytechnic University — 1337 Coding School (42 Network)",
      role: "Computer Science Program",
      location: "UM6P, Ben Guerir",
      period: "2022 – Present",
      href: "https://1337.ma",
      summary:
        "Highly selective peer-to-peer software engineering program and member of the international 42 Network, built around a project-based curriculum.",
      highlights: [
        "Intensive hands-on training in C/C++, algorithms, Unix systems programming, network protocols, and containerization.",
        "Delivered low-level and full-stack systems (Minishell, ft_irc, Inception, ft_transcendence) through strict peer reviews and memory/security testing.",
      ],
    },
  ] satisfies readonly TimelineItem[],
} as const;
