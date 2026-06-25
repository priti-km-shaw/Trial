export const personalInfo = {
  name: "Alex Johnson",
  role: "Full Stack Developer",
  tagline: "Crafting digital experiences that inspire",
  bio: "I'm a passionate full-stack developer with 5+ years of experience building scalable web applications. I love turning complex problems into elegant, performant solutions — from pixel-perfect UIs to robust backend architectures.",
  email: "alex@portfolio.dev",
  location: "San Francisco, CA",
  resumeLink: "#",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  stats: [
    { label: "Years Experience", value: "5+" },
    { label: "Projects Completed", value: "40+" },
    { label: "Happy Clients", value: "30+" },
    { label: "GitHub Stars", value: "1.2k" },
  ],
};

export const skills = [
  {
    category: "Frontend",
    icon: "🎨",
    items: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Three.js / WebGL", level: 80 },
      { name: "CSS / Animations", level: 92 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: [
      { name: "Node.js / Express", level: 88 },
      { name: "Python / FastAPI", level: 82 },
      { name: "PostgreSQL", level: 85 },
      { name: "GraphQL", level: 78 },
    ],
  },
  {
    category: "Tools & Cloud",
    icon: "☁️",
    items: [
      { name: "AWS / GCP", level: 80 },
      { name: "Docker / K8s", level: 75 },
      { name: "Git / CI/CD", level: 90 },
      { name: "Figma", level: 85 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "NexusAI Platform",
    description:
      "An enterprise AI-powered analytics dashboard with real-time data visualization, ML model integration, and collaborative workspaces.",
    tech: ["Next.js", "Python", "TensorFlow", "PostgreSQL", "AWS"],
    github: "https://github.com",
    live: "https://example.com",
    color: "#6366f1",
    featured: true,
  },
  {
    id: 2,
    title: "3D Commerce Store",
    description:
      "A cutting-edge e-commerce platform with 3D product previews, AR try-on features, and seamless checkout experience.",
    tech: ["React", "Three.js", "Node.js", "Stripe", "MongoDB"],
    github: "https://github.com",
    live: "https://example.com",
    color: "#8b5cf6",
    featured: true,
  },
  {
    id: 3,
    title: "DevCollab Hub",
    description:
      "Real-time collaborative coding platform with live code sharing, video calls, integrated terminals, and GitHub sync.",
    tech: ["React", "WebSockets", "Docker", "Redis", "TypeScript"],
    github: "https://github.com",
    live: "https://example.com",
    color: "#06b6d4",
    featured: true,
  },
  {
    id: 4,
    title: "CryptoFlow Tracker",
    description:
      "Advanced cryptocurrency portfolio tracker with AI-driven insights, price alerts, and interactive market charts.",
    tech: ["Next.js", "Web3.js", "D3.js", "FastAPI", "Redis"],
    github: "https://github.com",
    live: "https://example.com",
    color: "#10b981",
    featured: false,
  },
];
