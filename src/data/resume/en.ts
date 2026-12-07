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
        items: ["LLM/RAG", "pgvector", "Mastra", "AI SDK", "Claude Code"],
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
    role: "Product Engineer · Senior Fullstack Developer",
    summary:
      "Fullstack TypeScript developer with a strong product focus. I build AI into what I make and into my daily dev work. Available now.",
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
          "Fastify API built from scratch, now powering all AI features",
          "Semantic search (pgvector) used daily by recruiters to source candidates, up to 100k per client",
          "AI notetaker that fills the CRM after each call: ~30 min saved",
          "AI enrichment workflows that keep the CRM up to date",
          "Owned features end-to-end, from user interviews to production",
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
          "Redesigned the job page, the site’s most visited, and the homepage",
          "Welcome UI design system; DX: hot reload over 20 s faster",
        ],
        stack: "React, TypeScript, GraphQL, Docker",
      },
      {
        role: "Frontend Developer / Tech Lead",
        company: "Hawk",
        period: "Feb 2017 - May 2023",
        description:
          "Adtech (DSP), 500k&nbsp;bid requests/s. Promoted to <strong>Tech Lead</strong> in 2021.",
        achievements: [
          "Led the platform migration from AngularJS to Angular 2+",
          "Led a team of 6: code review standards, testing strategy, mentoring",
          "React app built from scratch, used by advertisers to manage their ads",
          "Node.js / PostgreSQL APIs for new features",
        ],
        stack:
          "Angular, React, Node.js, TypeScript, PostgreSQL, AWS",
      },
      {
        role: "Fullstack Developer",
        company: "CGI",
        period: "Feb 2015 - Feb 2017",
        description:
          "EDF customer portal, SNCF Réseau intranet, French Notaries website.",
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
          "Gift-list app I built and run on my own: <strong>500&nbsp;sign-ups</strong>, 400+&nbsp;lists. Python scraper and AI gift suggestions (Jev model).",
        stack: "Next.js, Supabase, PostgreSQL, Python, Jev, Claude Code",
      },
    ],
  },
};