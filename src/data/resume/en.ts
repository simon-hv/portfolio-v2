import type { ResumeData } from "./types";

export const resumeEn: ResumeData = {
  lang: "en",
  meta: {
    title: "Resume - Simon Haïoun-Viet",
  },
  ui: {
    exportPdf: "Export to PDF",
    back: "Back",
  },
  contact: {
    title: "Contact",
    email: "simon.haiounviet@pm.me",
    phone: "+33 6 88 67 33 92",
    location: "Montpellier, France",
    portfolio: "simon-hv.dev",
    linkedin: "simonhaiounviet",
  },
  skills: {
    title: "Skills",
    categories: [
      {
        label: "Backend",
        items: ["Node.js", "TypeScript", "Fastify", "Express", "PostgreSQL"],
      },
      {
        label: "Infra",
        items: ["GCP", "AWS", "Terraform", "Docker", "Pub/Sub", "Datadog"],
      },
      {
        label: "AI",
        items: ["LLM/RAG", "pgvector", "Mastra", "AI SDK", "Claude Code"],
      },
      {
        label: "Frontend",
        items: ["React", "Next.js", "Angular"],
      },
    ],
  },
  languages: {
    title: "Languages",
    items: [
      {
        name: "French",
        level: "Native",
      },
      {
        name: "English",
        level: "Professional",
      },
    ],
  },
  education: {
    title: "Education",
    items: [
      {
        degree: "Computer Science Engineer",
        school: "Polytech Montpellier",
        period: "2012 - 2015",
      },
      {
        degree: "Technical Degree in CS",
        school: "IUT Montpellier",
        period: "2010 - 2012",
      },
    ],
  },
  header: {
    name: "Simon Haïoun-Viet",
    role: "Senior Fullstack Developer · Product Engineer",
    summary:
      "10 years of web development in TypeScript. At Crew (YC S21): API, AI and front end. Before: Welcome to the Jungle, Tech Lead at Hawk.",
  },
  experience: {
    title: "Experience",
    items: [
      {
        role: "Product Engineer",
        company: "Crew",
        period: "Mar 2025 - Present",
        description:
          "<strong>YC-backed startup (S21)</strong>, CRM for recruiters. Team of 3.",
        achievements: [
          "Built the Node.js/Fastify API from scratch in TypeScript, with event-driven async processing (Pub/Sub)",
          "Semantic search on PostgreSQL/pgvector with SSE streaming, up to 100k candidates per client; AI notetaker saving ~30 min per call",
          "Built all new front-end features (Next.js 15)",
          "GCP infra in Terraform, Datadog observability",
        ],
        stack:
          "Node.js, TypeScript, Fastify, PostgreSQL, GCP, Next.js, Claude Code",
      },
      {
        role: "Frontend Developer",
        company: "Welcome to the Jungle",
        period: "Jun 2023 - Mar 2025",
        description:
          "Leading job board in France, <strong>2M+ visitors/month</strong>.",
        achievements: [
          "Homepage and job page redesigns; contributions to Welcome UI",
        ],
        stack: "React, TypeScript, GraphQL, Docker",
      },
      {
        role: "Frontend Developer → Tech Lead",
        company: "Hawk",
        period: "Feb 2017 - May 2023",
        description:
          "Adtech (DSP). <strong>Tech Lead</strong> of the front-end team (6 devs), 2021-2023.",
        achievements: [
          "AngularJS → Angular 2+ migration, code reviews, testing, mentoring",
          "React app built from scratch for creating ad creatives",
          "Node.js business APIs, PostgreSQL data modeling and migrations",
          "AWS infrastructure in Terraform (EC2/ALB, Lambda, S3, CloudFront)",
        ],
        stack:
          "React, Node.js, TypeScript, PostgreSQL, AWS, Terraform, Angular",
      },
      {
        role: "Fullstack Developer",
        company: "CGI",
        period: "Feb 2015 - Feb 2017",
        description:
          "Consulting for major clients: EDF, SNCF Réseau, French Notaries.",
        achievements: [],
        stack: "Java, Spring, PHP, Symfony, AngularJS",
      },
    ],
  },
  projects: {
    title: "Side project",
    items: [
      {
        name: "LoveList · lovelist.fr",
        url: "https://lovelist.fr",
        period: "2026",
        description:
          "AI-native gift-list app I built and run on my own: <strong>500&nbsp;sign-ups</strong>, 400+&nbsp;lists. Python scraper and AI gift suggestions.",
        stack: "Next.js, Supabase, PostgreSQL, Python, Jev, Claude Code",
      },
    ],
  },
};
