export interface ProjectItem {
  id: string;
  title: string;
  category: "Security" | "Full-Stack" | "Systems" | "DevOps" | "Frontend";
  impact: string;
  description: string;
  image?: string;
  imageAlt?: string;
  tags: readonly string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  featured: boolean;
  status: "Live" | "Completed" | "Ongoing";
  span?: "wide" | "normal";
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
    "1337 School (42 Network / UM6P) graduate building full-stack Next.js & Supabase applications and auditing web systems for security vulnerabilities.",
  about: [
    "I'm a full-stack developer and security engineer based in Benguerir, Morocco, and a graduate of 1337 School (42 Network / UM6P).",
    "I build production web applications with Next.js, TypeScript, Node.js, and Supabase/PostgreSQL—including serverless Edge Functions—grounded in low-level systems experience in C, C++, Unix networking, and Docker.",
    "Alongside shipping product code, I run application security audits focused on authentication flows, PostgreSQL Row-Level Security (RLS), API boundaries, and deployment hardening.",
  ],
  contact: {
    email: "oussamaelboukhari11@gmail.com",
    // TODO: Confirm which phone number you want displayed publicly (+212647189080 vs WhatsApp +212618933638).
    phone: "+212647189080",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/oussama22x",
      },
      LinkedIn: {
        name: "LinkedIn",
        // TODO: Verify whether your active LinkedIn slug is oussama-el-boukhari-1a031a364 or oussama-elboukhari-1a031a364.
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
      summary: "Accessible, server-rendered interfaces with clean motion and strict types.",
      items: [
        "Next.js (App Router)",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Framer Motion",
        "HTML & CSS",
      ],
    },
    {
      name: "Backend",
      summary: "Type-safe APIs, real-time sockets, relational data modeling, and edge compute.",
      items: [
        "Node.js",
        "Supabase",
        "PostgreSQL",
        "Edge Functions",
        "Django REST API",
        "WebSockets",
        "C / C++",
      ],
    },
    {
      name: "Security",
      summary: "Practical offensive review and defensive hardening across the web stack.",
      items: [
        "Application Security Auditing",
        "Supabase RLS Policy Review",
        "Auth & Session Hardening",
        "OWASP Top 10 Testing",
        "API & Edge Boundary Validation",
      ],
    },
    {
      name: "Tools",
      summary: "Reproducible containers, reverse proxies, and Unix/Linux workflows.",
      items: ["Docker", "Nginx", "Git & GitHub", "Linux / Unix", "Vercel"],
    },
  ] satisfies readonly SkillGroup[],
  projects: [
    {
      id: "security-audits",
      title: "Application Security Audits & RLS Hardening",
      category: "Security",
      impact:
        "Uncovered and remediated broken access control, leaky Edge Functions, and misconfigured Supabase RLS policies before production release.",
      description:
        "Hands-on security auditing engagements for full-stack Next.js and Supabase applications—evaluating JWT lifecycle, tenant isolation, PostgreSQL Row-Level Security, server-side input validation, and OWASP Top 10 exposure.",
      // TODO: Add a sanitized audit report preview image under public/Projects/ and set `image` + `githubUrl` / `liveUrl` if you publish a case study.
      tags: [
        "Security Auditing",
        "Supabase RLS",
        "PostgreSQL",
        "Edge Functions",
        "Next.js",
        "OWASP",
      ],
      featured: true,
      status: "Ongoing",
      span: "wide",
    },
    {
      id: "ft-transcendence",
      title: "Ft_Transcendence",
      category: "Full-Stack",
      impact:
        "Engineered a real-time multiplayer Pong platform with matchmaking, WebSocket game state sync, and persistent match history.",
      description:
        "Full-stack web application built at 1337 featuring user authentication, live matchmaking, WebSocket-driven multiplayer gameplay, and PostgreSQL persistence orchestrated in Docker.",
      image: "/Projects/okaay.jpg",
      imageAlt: "Ft_Transcendence multiplayer web application preview",
      tags: ["Django REST API", "JavaScript", "WebSockets", "PostgreSQL", "Docker"],
      liveUrl: "https://unique-smakager-9627e1.netlify.app/",
      liveLabel: "Live Demo",
      githubUrl: "https://github.com/oussama22x/ft_transcendence",
      featured: true,
      status: "Live",
      span: "normal",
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
      span: "normal",
    },
    {
      id: "inception",
      title: "Inception",
      category: "DevOps",
      impact:
        "Provisioned an isolated multi-container stack with TLS-terminated Nginx reverse proxy, WordPress, and MariaDB.",
      description:
        "System administration and containerization project assembling custom Dockerfiles for Nginx, WordPress, and MariaDB connected over a private Docker network with strict TLS and volume isolation.",
      image: "/Projects/DOCKER.png",
      imageAlt: "Inception Docker multi-container architecture diagram",
      tags: ["Docker", "Nginx", "WordPress", "MariaDB", "Security"],
      liveUrl: "/Projects/inception.pdf",
      liveLabel: "Spec PDF",
      githubUrl: "https://github.com/oussama22x/inception",
      featured: true,
      status: "Completed",
      span: "wide",
    },
    {
      id: "minishell",
      title: "Minishell",
      category: "Systems",
      impact:
        "Implemented a POSIX-style Unix shell in C with pipelines, I/O redirections, environment expansion, and signal handling.",
      description:
        "Simplified Unix shell built in C covering tokenization, AST/command execution, heredocs, pipes, built-in commands, and clean file-descriptor and process lifecycle management.",
      image: "/Projects/nice.png",
      imageAlt: "Minishell C Unix shell terminal preview",
      tags: ["C", "Unix", "Shell", "Signals", "Processes"],
      liveUrl: "/Projects/minishell.pdf",
      liveLabel: "Spec PDF",
      githubUrl: "https://github.com/oussama22x/minishell",
      featured: false,
      status: "Completed",
      span: "normal",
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
      span: "normal",
    },
    // TODO: Add your recent Next.js / TypeScript / Supabase / Edge Functions projects here with screenshots, GitHub links, and live URLs.
  ] satisfies readonly ProjectItem[],
  experience: [
    {
      organization: "Freelance — Full-Stack & Security",
      role: "Full-Stack Developer & Application Security Engineer",
      location: "Benguerir, Morocco (Remote)",
      // TODO: Replace with your exact freelance start month/year.
      period: "2024 – Present",
      summary:
        "Architecting Next.js and Supabase/PostgreSQL applications and conducting application security audits for web products.",
      highlights: [
        "Build end-to-end TypeScript applications with Next.js App Router, Node.js, PostgreSQL, and Supabase Edge Functions.",
        "Audit authentication, role-based access control, API endpoints, and Supabase RLS policies to eliminate privilege-escalation paths.",
        // TODO: Add 1–2 concrete client outcomes or metrics (e.g., latency reduction, vulnerabilities patched, or shipped products).
      ],
    },
  ] satisfies readonly TimelineItem[],
  education: [
    {
      organization: "1337 School (42 Network / UM6P)",
      role: "Software Engineering & Systems Architecture",
      location: "Benguerir, Morocco",
      // TODO: Replace with your exact 1337 cohort start and graduation years.
      period: "Graduate",
      href: "https://1337.ma",
      summary:
        "Intensive peer-to-peer engineering program grounded in C/C++, Unix internals, network protocols, containerization, and full-stack development.",
      highlights: [
        "Built low-level systems from scratch without high-level abstractions (Minishell in C, RFC 1459 IRC server in C++).",
        "Delivered containerized full-stack applications (Ft_Transcendence, Inception) following strict peer code reviews and security checks.",
      ],
    },
  ] satisfies readonly TimelineItem[],
} as const;
