export type ProjectCategory = "Sites en ligne" | "Applications & IA" | "Mobile";

export type ProjectItem = {
  id: string;
  title: string;
  repoName: string;
  category: ProjectCategory;
  badge: string;
  description: string;
  details: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  previewImage?: string;
  cardImage?: string;
  accentGradient: string;
  featured?: boolean;
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "charamou-parfumerie",
    title: "CHARAMOU Parfumerie",
    repoName: "Boutique-de-parfumerie",
    category: "Sites en ligne",
    badge: "E-Commerce · Live",
    description:
      "Vitrine en ligne d'une parfumerie haut de gamme basée à Daloa (Côte d'Ivoire).",
    details:
      "Catalogue interactif, présentation des fragrances de luxe, expérience mobile-first et commande directe.",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/michelkalo3-cell/Boutique-de-parfumerie",
    liveUrl: "https://charamou.vercel.app",
    cardImage: "/project-previews/charamou-parfumerie.png",
    accentGradient: "from-orange-500/30 via-amber-500/15 to-[#161616]",
    featured: true,
  },
  {
    id: "jus-mouna",
    title: "Jus Mouna",
    repoName: "jus-mouna",
    category: "Sites en ligne",
    badge: "Vitrine · Live",
    description:
      "Vitrine en ligne dédiée à la vente de jus artisanaux 100 % naturels, sans colorant ni additif.",
    details:
      "Mise en valeur des saveurs locales, parcours de commande rapide et identité visuelle fraîche et responsive.",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/michelkalo3-cell/jus-mouna",
    liveUrl: "https://jus-mouna.vercel.app",
    cardImage: "/project-previews/jus-mouna.png",
    accentGradient: "from-emerald-500/25 via-orange-500/10 to-[#161616]",
    featured: true,
  },
  {
    id: "melxha-shop",
    title: "Melxha Shop",
    repoName: "e-commerce",
    category: "Sites en ligne",
    badge: "Boutique · Live",
    description:
      "Plateforme e-commerce moderne destinée à la vente de divers articles en ligne.",
    details:
      "Interface marchande complète déployée sur domaine personnalisé avec présentation produits et navigation fluide.",
    tags: ["HTML5", "CSS3", "E-Commerce", "Custom Domain"],
    githubUrl: "https://github.com/michelkalo3-cell/e-commerce",
    liveUrl: "https://melxha-shop-nu.vercel.app/",
    cardImage: "/project-previews/melxha-shop.png",
    accentGradient: "from-amber-500/25 via-rose-500/10 to-[#161616]",
  },
  {
    id: "richard-kreme",
    title: "Richard Kreme",
    repoName: "richard-kreme",
    category: "Sites en ligne",
    badge: "Portfolio / Vitrine · Live",
    description:
      "Site web vitrine élégant développé et déployé sur Vercel pour valoriser une marque personnelle.",
    details:
      "Design soigné, animations fluides et optimisation responsive multi-écrans.",
    tags: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/michelkalo3-cell/richard-kreme",
    liveUrl: "https://richard-kreme.vercel.app",
    previewImage: "/project-previews/richard-kreme.png",
    cardImage: "/project-previews/richard-kreme.png",
    accentGradient: "from-sky-500/25 via-indigo-500/10 to-[#161616]",
  },
  {
    id: "point-app",
    title: "Point",
    repoName: "Point-",
    category: "Sites en ligne",
    badge: "Web App · Live",
    description:
      "Application web légère hébergée sur Vercel avec interface épurée et réactive.",
    details:
      "Déploiement continu GitHub vers Vercel, interface rapide adaptée aux connexions mobiles.",
    tags: ["HTML", "CSS", "JavaScript", "Vercel"],
    githubUrl: "https://github.com/michelkalo3-cell/Point-",
    liveUrl: "https://point-amber-eight.vercel.app",
    previewImage: "/project-previews/point-amber-eight.png",
    cardImage: "/project-previews/point-amber-eight.png",
    accentGradient: "from-orange-500/25 via-yellow-500/10 to-[#161616]",
  },
  {
    id: "ca-design",
    title: "CA Design",
    repoName: "Site-publicitaire-",
    category: "Sites en ligne",
    badge: "Site Publicitaire · Live",
    description:
      "Site publicitaire créatif conçu pour présenter des offres et services visuels en ligne.",
    details:
      "Hébergé sur Netlify avec mise en page impactante orientée conversion et prise de contact.",
    tags: ["HTML5", "CSS3", "Design", "Netlify"],
    githubUrl: "https://github.com/michelkalo3-cell/Site-publicitaire-",
    liveUrl: "https://c-adesign.netlify.app/",
    cardImage: "/project-previews/ca-design.png",
    accentGradient: "from-purple-500/25 via-orange-500/10 to-[#161616]",
  },
  {
    id: "portfolio-charamou",
    title: "Portfolio CHARAMOU.DEV",
    repoName: "portfolio_final",
    category: "Sites en ligne",
    badge: "PWA · Live",
    description:
      "Mon portfolio professionnel présentant mes services, certifications et réalisations.",
    details:
      "Application React/TypeScript avec Globe 3D, OrbitRotation, PWA et formulaire EmailJS.",
    tags: ["React", "TypeScript", "Tailwind", "shadcn"],
    githubUrl: "https://github.com/michelkalo3-cell/portfolio_final",
    liveUrl: "https://kalomichel.netlify.app",
    cardImage: "/project-previews/portfolio-charamou.png",
    accentGradient: "from-orange-500/35 via-orange-600/15 to-[#161616]",
  },
  {
    id: "zileco-sarl",
    title: "ZILECO Sarl",
    repoName: "ZILECO-sarl",
    category: "Applications & IA",
    badge: "TypeScript · Client",
    description:
      "Site de prestation réseaux informatiques et communication pour l'entreprise ZILECO Sarl à Daloa.",
    details:
      "Développé en TypeScript avec présentation des services IT, câblage réseau et supports digitaux.",
    tags: ["TypeScript", "React", "IT Network", "PME"],
    githubUrl: "https://github.com/michelkalo3-cell/ZILECO-sarl",
    accentGradient: "from-blue-500/25 via-cyan-500/10 to-[#161616]",
  },
  {
    id: "omniflow",
    title: "OmniFlow",
    repoName: "OmniFlow (WIP)",
    category: "Applications & IA",
    badge: "SaaS · En cours",
    description:
      "SaaS multi-secteur pour PME : CRM, inventaire, email marketing, automatisations n8n, IA Mistral + Gemini.",
    details:
      "6 secteurs (Agriculture, Maquis, Restauration, Commerce, Éducation, Services Pro) avec dashboard généré par IA.",
    tags: ["Next.js", "Supabase", "Mistral", "n8n", "HeroUI"],
    githubUrl: "https://github.com/michelkalo3-cell",
    accentGradient: "from-purple-500/25 via-orange-500/15 to-[#161616]",
    featured: true,
  },
  {
    id: "maquis-gest",
    title: "MAQUIS-GEST",
    repoName: "MAQUIS-GEST",
    category: "Mobile",
    badge: "POS Android & Web",
    description:
      "Logiciel de caisse pour maquis et restaurants en Côte d'Ivoire : 47 produits préconfigurés, prix FCFA, hors-ligne.",
    details:
      "App Android native Kotlin/Compose + version web Flask/Supabase + version HTML offline avec AdMob et RLS.",
    tags: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Flask", "Supabase"],
    githubUrl: "https://github.com/michelkalo3-cell",
    accentGradient: "from-orange-500/30 via-red-500/15 to-[#161616]",
  },
  {
    id: "flipperclone",
    title: "FlipperClone Web & Android",
    repoName: "fliper-apk",
    category: "Mobile",
    badge: "Android & CRT Web",
    description:
      "Adaptation mobile & émulateur web du Flipper Zero : IR, WiFi, BLE, NFC, SubGHz et outils embarqués.",
    details:
      "Architecture MVVM avec Hilt, Room, Jetpack Compose (SDK 35) côté Android et 30 modules CRT terminal côté Web.",
    tags: ["Kotlin", "Compose", "BLE", "NFC", "HTML/JS", "PWA"],
    githubUrl: "https://github.com/michelkalo3-cell/fliper-apk",
    accentGradient: "from-emerald-500/25 via-teal-500/10 to-[#161616]",
  },
  {
    id: "auto-ivoire",
    title: "Auto-Ivoire",
    repoName: "auto-ivoire",
    category: "Mobile",
    badge: "EdTech · Code Route",
    description:
      "Application conçue pour faciliter l'apprentissage du code de la route en Côte d'Ivoire.",
    details:
      "Parcours interactif d'entraînement aux panneaux, règles de circulation et examens blancs.",
    tags: ["EdTech", "Mobile-First", "Côte d'Ivoire"],
    githubUrl: "https://github.com/michelkalo3-cell/auto-ivoire",
    accentGradient: "from-amber-500/25 via-emerald-500/10 to-[#161616]",
  },
  {
    id: "assistant-ia",
    title: "ASSISTANT IA",
    repoName: "ASSISTANT",
    category: "Applications & IA",
    badge: "Python · IA Desktop",
    description:
      "Assistant personnel multitâche propulsé par IA conçu pour automatiser les tâches sous Windows.",
    details:
      "Automatisation système, commandes vocales/textuelles et orchestration Python.",
    tags: ["Python", "IA", "Automation", "Windows"],
    githubUrl: "https://github.com/michelkalo3-cell/ASSISTANT",
    accentGradient: "from-sky-500/25 via-purple-500/10 to-[#161616]",
  },
  {
    id: "devlab-ai",
    title: "DevLab AI Factory",
    repoName: "DevLab AI Factory",
    category: "Applications & IA",
    badge: "Multi-Agents IA",
    description:
      "Usine logicielle autonome multi-agents avec CrewAI générant des applications full-stack JS depuis un brief.",
    details:
      "Orchestration Mistral (génération de code) + Gemini (raisonnement et planification).",
    tags: ["Python", "CrewAI", "Mistral", "Gemini", "Multi-Agent"],
    githubUrl: "https://github.com/michelkalo3-cell",
    accentGradient: "from-zinc-500/25 via-purple-500/15 to-[#161616]",
  },
  {
    id: "site-eiafc",
    title: "Site EIAFC",
    repoName: "EIAFC",
    category: "Applications & IA",
    badge: "Institutionnel",
    description:
      "Refonte et correction du site universitaire multi-pages de l'EIAFC (12 bugs corrigés, 6 améliorations).",
    details:
      "Optimisation navigation mobile, animations GSAP/AOS, formulaires, accessibilité et SEO.",
    tags: ["HTML/CSS/JS", "jQuery", "GSAP", "Foundation CSS"],
    githubUrl: "https://github.com/michelkalo3-cell/EIAFC",
    accentGradient: "from-blue-600/25 via-indigo-500/10 to-[#161616]",
  },
];
