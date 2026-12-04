import type { ResumeData } from "./types";

export const resumeFr: ResumeData = {
  lang: "fr",
  meta: {
    title: "CV - Simon Haïoun-Viet",
  },
  ui: {
    exportPdf: "Exporter en PDF",
    back: "Retour",
  },
  contact: {
    title: "Contact",
    email: "simon.haiounviet@pm.me",
    phone: "06 88 67 33 92",
    location: "Montpellier, France",
    portfolio: "simon-hv.dev",
    linkedin: "simonhaiounviet",
  },
  skills: {
    title: "Compétences",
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
        label: "IA",
        items: ["LLM", "RAG", "pgvector", "Mastra", "AI SDK"],
      },
      {
        label: "Frontend",
        items: ["React", "Next.js", "Angular"],
      },
    ],
  },
  languages: {
    title: "Langues",
    items: [
      {
        name: "Français",
        level: "Natif",
      },
      {
        name: "Anglais",
        level: "Professionnel",
      },
    ],
  },
  education: {
    title: "Formation",
    items: [
      {
        degree: "Ingénieur Informatique",
        school: "Polytech Montpellier",
        period: "2012 - 2015",
      },
      {
        degree: "DUT Informatique",
        school: "IUT Montpellier",
        period: "2010 - 2012",
      },
    ],
  },
  header: {
    name: "Simon Haïoun-Viet",
    role: "Senior Fullstack Developer · Product Engineer",
    summary:
      "Développeur TypeScript depuis plus de 10 ans, à l’aise sur toute la stack et particulièrement attaché à l’approche produit. J’intègre l’IA dans les produits comme dans mon workflow de dev.",
  },
  experience: {
    title: "Expérience",
    items: [
      {
        role: "Product Engineer",
        company: "Crew",
        period: "Mars 2025 - Présent",
        description:
          "Startup <strong>YC-backed (S21)</strong>, CRM pour recruteurs. Équipe de 3.",
        achievements: [
          "API Node.js/Fastify en TypeScript créée from scratch, traitements asynchrones événementiels (Pub/Sub)",
          "Recherche sémantique pgvector utilisée chaque jour par les recruteurs, jusqu’à 100k candidats par client, résultats streamés en SSE",
          "Notetaker IA qui remplit le CRM après chaque call : ~30 min gagnées",
          "Features portées de l’interview utilisateur jusqu’à la mise en prod",
          "Infra GCP en Terraform, observabilité Datadog",
        ],
        stack:
          "Node.js, TypeScript, Fastify, PostgreSQL, Next.js, Claude Code",
      },
      {
        role: "Frontend Developer",
        company: "Welcome to the Jungle",
        period: "Juin 2023 - Mars 2025",
        description:
          "Job board leader en France, <strong>2M+ visiteurs/mois</strong>.",
        achievements: [
          "Refonte de la homepage et de la page offre, pages à forte audience",
          "Contributions au design system Welcome UI ; DX (hot reload, Docker)",
        ],
        stack: "React, TypeScript, GraphQL, Docker",
      },
      {
        role: "Frontend Developer / Tech Lead",
        company: "Hawk",
        period: "Fév. 2017 - Mai 2023",
        description:
          "Adtech (DSP). Évolution vers <strong>Tech Lead</strong> en 2021 (équipe de 6&nbsp;devs).",
        achievements: [
          "Migration AngularJS vers Angular 2+, code reviews, tests, mentoring",
          "App React from scratch pour la création de créatives publicitaires",
          "APIs Node.js et modélisation PostgreSQL ; infra AWS en Terraform",
        ],
        stack:
          "React, Node.js, TypeScript, PostgreSQL, AWS, Terraform",
      },
      {
        role: "Fullstack Developer",
        company: "CGI",
        period: "Fév. 2015 - Fév. 2017",
        description:
          "Conseil grands comptes : EDF, SNCF Réseau, Notaires de France.",
        achievements: [],
        stack: "Java, Spring, PHP, Symfony, AngularJS",
      },
    ],
  },
  projects: {
    title: "Projet perso",
    items: [
      {
        name: "LoveList · lovelist.fr",
        url: "https://lovelist.fr",
        period: "2026",
        description:
          "App de listes de cadeaux, créée et opérée seul : <strong>500&nbsp;inscrits</strong>, 400+&nbsp;listes. Scraper Python et suggestions de cadeaux par IA.",
        stack: "Next.js, Supabase, PostgreSQL, Python, Jev, Claude Code",
      },
    ],
  },
};
