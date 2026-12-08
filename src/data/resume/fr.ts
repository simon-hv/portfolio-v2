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
        items: ["LLM/RAG", "pgvector", "Mastra", "AI SDK", "Langfuse"],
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
    role: "Product Engineer · Senior Fullstack Developer",
    summary:
      "Développeur Fullstack TypeScript très attaché au produit. J’intègre l’IA dans ce que je construis comme dans mon quotidien de dev. Disponible immédiatement.",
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
          "API Fastify créée from scratch, socle des features IA du produit",
          "Recherche sémantique (pgvector) utilisée chaque jour par les recruteurs pour sourcer, jusqu’à 100k candidats par client",
          "Notetaker IA qui remplit le CRM après chaque call : ~30 min gagnées",
          "Workflows d’enrichissement IA qui tiennent le CRM à jour",
          "Features portées de bout en bout, de l’interview utilisateur à la prod",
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
          "Refonte de la page offre, la plus visitée du site, et de la homepage",
          "Design system Welcome UI ; DX : hot reload accéléré de plus de 20 s",
        ],
        stack: "React, TypeScript, GraphQL, Docker",
      },
      {
        role: "Frontend Developer / Tech Lead",
        company: "Hawk",
        period: "Fév. 2017 - Mai 2023",
        description:
          "Adtech (DSP), 500k&nbsp;enchères/s. Évolution vers <strong>Tech Lead</strong> en 2021.",
        achievements: [
          "Pilotage de la migration de la plateforme d’AngularJS vers Angular 2+",
          "Lead d’une équipe de 6 : code reviews, stratégie de tests, mentoring",
          "App React utilisée par les annonceurs pour gérer leurs publicités",
          "APIs Node.js / PostgreSQL pour les nouvelles features",
        ],
        stack:
          "Angular, React, Node.js, TypeScript, PostgreSQL, AWS",
      },
      {
        role: "Fullstack Developer",
        company: "CGI",
        period: "Fév. 2015 - Fév. 2017",
        description:
          "Portail client EDF, intranet SNCF Réseau, site des Notaires de France.",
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
          "App de listes de cadeaux&nbsp;: <strong>500&nbsp;inscrits</strong>, 400+&nbsp;listes. Scraper Python, suggestions et tri des catalogues par IA (Jev), avec evals.",
        stack: "Next.js, Supabase, Python, Jev, Langfuse, Claude Code",
      },
    ],
  },
};