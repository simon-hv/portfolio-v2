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
        items: ["LLM/RAG", "pgvector", "Mastra", "AI SDK", "Claude Code"],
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
      "10 ans de développement web en TypeScript. Chez Crew (YC S21) : API, IA et front. Avant : Welcome to the Jungle, Tech Lead chez Hawk.",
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
          "Recherche sémantique pgvector avec streaming SSE, jusqu’à 100k candidats par client ; notetaker IA qui fait gagner ~30 min par call",
          "Développement de toutes les nouvelles features front (Next.js 15)",
          "Infra GCP en Terraform, observabilité Datadog",
        ],
        stack:
          "Node.js, TypeScript, Fastify, PostgreSQL, GCP, Next.js, Claude Code",
      },
      {
        role: "Frontend Developer",
        company: "Welcome to the Jungle",
        period: "Juin 2023 - Mars 2025",
        description:
          "Job board leader en France, <strong>2M+ visiteurs/mois</strong>.",
        achievements: [
          "Refonte homepage et page offre ; contributions à Welcome UI",
        ],
        stack: "React, TypeScript, GraphQL, Docker",
      },
      {
        role: "Frontend Developer → Tech Lead",
        company: "Hawk",
        period: "Fév. 2017 - Mai 2023",
        description:
          "Adtech (DSP). <strong>Tech Lead</strong> de l’équipe front (6 devs) de 2021 à 2023.",
        achievements: [
          "Migration AngularJS → Angular 2+, code reviews, tests, mentoring",
          "App React from scratch pour la création de créatives publicitaires",
          "APIs Node.js métier, modélisation et migrations PostgreSQL",
          "Infra AWS en Terraform (EC2/ALB, Lambda, S3, CloudFront)",
        ],
        stack:
          "React, Node.js, TypeScript, PostgreSQL, AWS, Terraform, Angular",
      },
      {
        role: "Fullstack Developer",
        company: "CGI",
        period: "Fév. 2015 - Fév. 2017",
        description:
          "Conseil grands comptes : EDF, SNCF Réseau, Notaires de France.",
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
          "App de listes de cadeaux AI-native, créée et opérée seul : <strong>500&nbsp;inscrits</strong>, 400+&nbsp;listes. Scraper Python et suggestions de cadeaux par IA.",
        stack: "Next.js, Supabase, PostgreSQL, Python, Jev, Claude Code",
      },
    ],
  },
};
