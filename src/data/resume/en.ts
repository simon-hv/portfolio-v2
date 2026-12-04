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
        items: ["LLM", "RAG", "pgvector", "Mastra", "AI SDK"],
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
      "TypeScript developer for 10+ years, comfortable across the whole stack, with a strong product mindset. I build AI into products and into my dev workflow.",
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
          "Semantic search on pgvector used daily by recruiters, up to 100k candidates per client, with results streamed over SSE",
          "AI notetaker that fills the CRM after each call: ~30 min saved",
          "Owned features from user interviews all the way to production",
          "GCP infra in Terraform, Datadog observability",
        ],
        stack:
          "Node.js, TypeScript, Fastify, PostgreSQL, Next.js, Claude Code",
      },
      {
        role: "Frontend Developer",
        company: "Welcome to the Jungle",
        period: "Jun 2023 - Mar 2025",
        description:
          "Leading job board in France, <strong>2M+ visitors/month</strong>.",
        achievements: [
          "Redesigned the homepage and the job page, both high-traffic pages",
          "Welcome UI design system contributions; DX (hot reload, Docker)",
        ],
        stack: "React, TypeScript, GraphQL, Docker",
      },
      {
        role: "Frontend Developer / Tech Lead",
        company: "Hawk",
        period: "Feb 2017 - May 2023",
        description:
          "Adtech (DSP). Promoted to <strong>Tech Lead</strong> in 2021 (team of 6&nbsp;devs).",
        achievements: [
          "AngularJS to Angular 2+ migration, code reviews, testing, mentoring",
          "React app built from scratch for creating ad creatives",
          "Node.js APIs and PostgreSQL data modeling; AWS infra in Terraform",
        ],
        stack:
          "React, Node.js, TypeScript, PostgreSQL, AWS, Terraform",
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
          "Gift-list app I built and run on my own: <strong>500&nbsp;sign-ups</strong>, 400+&nbsp;lists. Python scraper and AI gift suggestions.",
        stack: "Next.js, Supabase, PostgreSQL, Python, Jev, Claude Code",
      },
    ],
  },
};
