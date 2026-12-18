import {
  FaAndroid,
  FaDocker,
  FaFigma,
  FaGithub,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import {
  SiJetpackcompose,
  SiKotlin,
  SiNextdotjs,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { GLOBE_REGIONS, type GlobeRegion } from "@/components/ui/globe-traffic";
import type { OrbitIconItem } from "@/components/ui/orbit-rotation";

export type SkillItem = {
  id: string;
  title: string;
  level: number;
  iconName: "laptop" | "smartphone" | "server" | "brain" | "database" | "palette";
  accentClass: string;
  badges: string[];
};

export type ExperienceItem = {
  id: string;
  tag: string;
  title: string;
  organization: string;
  period: string;
  description: string;
};

export const SKILLS: SkillItem[] = [
  {
    id: "frontend",
    title: "Frontend Web",
    level: 88,
    iconName: "laptop",
    accentClass: "from-[#F1B434] to-[#C8102E] text-[#04101F]",
    badges: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind", "shadcn/ui"],
  },
  {
    id: "mobile",
    title: "Mobile Android",
    level: 80,
    iconName: "smartphone",
    accentClass: "from-[#3DDC84] to-[#00C853] text-[#04101F]",
    badges: ["Kotlin", "Jetpack Compose", "Hilt/Room", "MVVM", "AdMob"],
  },
  {
    id: "backend",
    title: "Backend & API",
    level: 75,
    iconName: "server",
    accentClass: "from-[#00BCD4] to-[#0097A7] text-[#04101F]",
    badges: ["Python Flask", "Node.js", "REST API", "Supabase", "PostgreSQL"],
  },
  {
    id: "ai",
    title: "IA & Agents",
    level: 74,
    iconName: "brain",
    accentClass: "from-[#9C27B0] to-[#7B1FA2] text-[#FFFFFF]",
    badges: ["Mistral API", "Gemini API", "Claude Code", "RAG", "n8n", "CrewAI"],
  },
  {
    id: "devops",
    title: "Data & DevOps",
    level: 72,
    iconName: "database",
    accentClass: "from-[#F44336] to-[#C62828] text-[#FFFFFF]",
    badges: ["Supabase", "MySQL", "GitHub Actions", "Vercel", "Netlify", "Docker"],
  },
  {
    id: "design",
    title: "UI/UX & Design",
    level: 85,
    iconName: "palette",
    accentClass: "from-[#F1B434] to-[#C8102E] text-[#04101F]",
    badges: ["Figma", "shadcn/ui", "21st.dev", "HeroUI", "Canva"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "charamou",
    tag: "En cours",
    title: "Fondateur & Développeur — CHARAMOU.DEV",
    organization: "Freelance · Daloa & Remote",
    period: "2024 – Présent",
    description:
      "Conception et livraison de solutions numériques pour PME ivoiriennes et clients remote : boutiques e-commerce, applications POS, apps Android et intégrations IA.",
  },
  {
    id: "zileco",
    tag: "Projet client",
    title: "Développeur Web — ZILECO Sarl",
    organization: "IT Network Services, Daloa",
    period: "2025 – 2026",
    description:
      "Création du site vitrine TypeScript et de supports digitaux de communication pour une entreprise de réseaux informatiques à Daloa.",
  },
  {
    id: "eiafc-web",
    tag: "Client institutionnel",
    title: "Développeur Web — EIAFC",
    organization: "École EIAFC, Côte d'Ivoire",
    period: "2025",
    description:
      "Refonte et correction du site universitaire multi-pages (jQuery, GSAP, AOS, particles.js). 12 bugs corrigés, 6 améliorations livrées en production.",
  },
  {
    id: "bts",
    tag: "Formation",
    title: "Étudiant BTS Informatique — EIAFC",
    organization: "Daloa, Côte d'Ivoire",
    period: "2023 – Présent",
    description:
      "Formation en développement logiciel, bases de données, réseaux (CCNA/Cisco) et systèmes. Projets académiques et certifications Cisco/IBM obtenus en parallèle.",
  },
];

export const ORBIT_TECH_ICONS: OrbitIconItem[] = [
  { Icon: FaReact, name: "React", colorClassName: "text-cyan-400" },
  { Icon: SiTypescript, name: "TypeScript", colorClassName: "text-sky-400" },
  { Icon: SiNextdotjs, name: "Next.js", colorClassName: "text-[#0B2141]" },
  { Icon: SiKotlin, name: "Kotlin", colorClassName: "text-purple-400" },
  { Icon: FaAndroid, name: "Android", colorClassName: "text-emerald-400" },
  { Icon: FaPython, name: "Python", colorClassName: "text-yellow-400" },
  { Icon: FaNodeJs, name: "Node.js", colorClassName: "text-green-400" },
  { Icon: SiSupabase, name: "Supabase", colorClassName: "text-emerald-400" },
  { Icon: SiTailwindcss, name: "Tailwind CSS", colorClassName: "text-cyan-300" },
  { Icon: SiJetpackcompose, name: "Jetpack Compose", colorClassName: "text-emerald-300" },
  { Icon: FaDocker, name: "Docker", colorClassName: "text-blue-400" },
  { Icon: FaGithub, name: "GitHub", colorClassName: "text-[#3A4B63]" },
  { Icon: FaFigma, name: "Figma", colorClassName: "text-orange-400" },
];

export const CHARAMOU_GLOBE_REGIONS: GlobeRegion[] = [
  { id: "abj", name: "Abidjan / Daloa", code: "ABJ", lat: 5.36, lon: -4.01, hue: 33 },
  ...GLOBE_REGIONS,
];
