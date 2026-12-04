export type BadgeCategory =
  | "IA & Prompting"
  | "Développement Web"
  | "Réseaux & Cybersécurité";

export type BadgeItem = {
  id: string;
  name: string;
  issuer: string;
  issuedAt: string;
  imageUrl: string;
  badgeUrl: string;
  category: BadgeCategory;
};

export type AnthropicCert = {
  id: string;
  name: string;
  issuer: string;
  description: string;
  year: string;
};

export const CREDLY_PROFILE_URL =
  "https://www.credly.com/users/djolo-michel-privat-kalo";

export const CREDLY_BADGES: BadgeItem[] = [
  {
    id: "96cdb62d-6ffc-4598-acf8-911a138c2c1c",
    name: "Introduction to Modern AI",
    issuer: "Cisco",
    issuedAt: "2026-11-18",
    imageUrl:
      "https://images.credly.com/images/e2d12302-10f9-40d4-8ff1-066a7008b61d/blob",
    badgeUrl:
      "https://www.credly.com/badges/96cdb62d-6ffc-4598-acf8-911a138c2c1c",
    category: "IA & Prompting",
  },
  {
    id: "eee3da42-f441-45ce-a2f4-b5e09ee3cd29",
    name: "AI Power User Launchpad",
    issuer: "Cisco",
    issuedAt: "2026-11-13",
    imageUrl:
      "https://images.credly.com/images/8025ffd4-17eb-4538-b9a5-bd98022be8b4/blob",
    badgeUrl:
      "https://www.credly.com/badges/eee3da42-f441-45ce-a2f4-b5e09ee3cd29",
    category: "IA & Prompting",
  },
  {
    id: "47b30b48-2e8b-42da-bf39-382964e4621b",
    name: "Prompt Like an Engineer",
    issuer: "Cisco",
    issuedAt: "2026-11-13",
    imageUrl:
      "https://images.credly.com/images/cafee69a-0443-4054-9916-e6644dd75961/blob",
    badgeUrl:
      "https://www.credly.com/badges/47b30b48-2e8b-42da-bf39-382964e4621b",
    category: "IA & Prompting",
  },
  {
    id: "deb7054e-5a3b-4952-a97c-15f69c76c5c9",
    name: "Network Technician Career Path",
    issuer: "Cisco",
    issuedAt: "2026-10-31",
    imageUrl:
      "https://images.credly.com/images/978f88dc-c247-4093-9d39-6efac3651297/image.png",
    badgeUrl:
      "https://www.credly.com/badges/deb7054e-5a3b-4952-a97c-15f69c76c5c9",
    category: "Réseaux & Cybersécurité",
  },
  {
    id: "c3287aa8-0319-4851-b9b6-dbb856086dd9",
    name: "JavaScript Essentials 1",
    issuer: "Cisco",
    issuedAt: "2026-10-02",
    imageUrl:
      "https://images.credly.com/images/b93bf373-3da6-4ada-9879-a0c39d6a11f8/image.png",
    badgeUrl:
      "https://www.credly.com/badges/c3287aa8-0319-4851-b9b6-dbb856086dd9",
    category: "Développement Web",
  },
  {
    id: "c8c1d960-14f5-491f-8502-bc74b4b60bf6",
    name: "CSS Essentials",
    issuer: "Cisco",
    issuedAt: "2026-09-22",
    imageUrl:
      "https://images.credly.com/images/bd2bba36-66ad-4de2-9d91-e29433e51a16/blob",
    badgeUrl:
      "https://www.credly.com/badges/c8c1d960-14f5-491f-8502-bc74b4b60bf6",
    category: "Développement Web",
  },
  {
    id: "3a6bebaf-00b4-44ff-b18b-3369529e010b",
    name: "HTML Essentials",
    issuer: "Cisco",
    issuedAt: "2026-09-21",
    imageUrl:
      "https://images.credly.com/images/b1c17d0c-e76b-45fc-9b28-87b01ae1caf3/blob",
    badgeUrl:
      "https://www.credly.com/badges/3a6bebaf-00b4-44ff-b18b-3369529e010b",
    category: "Développement Web",
  },
  {
    id: "2e060fdc-dcec-45bd-adc9-f98c779e2434",
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco",
    issuedAt: "2026-09-14",
    imageUrl:
      "https://images.credly.com/images/70d71df5-f3dc-4380-9b9d-f22513a70417/CCNAITN__1_.png",
    badgeUrl:
      "https://www.credly.com/badges/2e060fdc-dcec-45bd-adc9-f98c779e2434",
    category: "Réseaux & Cybersécurité",
  },
  {
    id: "7a78adb9-eaec-4a56-9386-1c31ace9ea6d",
    name: "Digital Awareness",
    issuer: "Cisco",
    issuedAt: "2026-09-06",
    imageUrl:
      "https://images.credly.com/images/29e7c859-4719-4081-a12f-6bdc073a43d2/image.png",
    badgeUrl:
      "https://www.credly.com/badges/7a78adb9-eaec-4a56-9386-1c31ace9ea6d",
    category: "Réseaux & Cybersécurité",
  },
  {
    id: "1848dcb3-e2b5-4861-a58b-1e8a52db2a81",
    name: "Build Your Resume with AI",
    issuer: "Cisco",
    issuedAt: "2026-08-14",
    imageUrl:
      "https://images.credly.com/images/f8561eaa-3263-4a14-b8e6-2b31484963be/blob",
    badgeUrl:
      "https://www.credly.com/badges/1848dcb3-e2b5-4861-a58b-1e8a52db2a81",
    category: "IA & Prompting",
  },
  {
    id: "d243ba47-48ea-42d4-bdae-b2fc4cf14bda",
    name: "Networking Basics",
    issuer: "Cisco",
    issuedAt: "2026-08-14",
    imageUrl:
      "https://images.credly.com/images/5bdd6a39-3e03-4444-9510-ecff80c9ce79/image.png",
    badgeUrl:
      "https://www.credly.com/badges/d243ba47-48ea-42d4-bdae-b2fc4cf14bda",
    category: "Réseaux & Cybersécurité",
  },
  {
    id: "86af305b-95da-4e27-b920-b3c70d488db7",
    name: "AI Fundamentals with IBM SkillsBuild",
    issuer: "Cisco",
    issuedAt: "2026-06-26",
    imageUrl:
      "https://images.credly.com/images/26c21273-c0ab-485b-98a7-f1212dcb82b8/image.png",
    badgeUrl:
      "https://www.credly.com/badges/86af305b-95da-4e27-b920-b3c70d488db7",
    category: "IA & Prompting",
  },
  {
    id: "52ee849b-df7a-4f12-b3c8-ffd55543719d",
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    issuedAt: "2026-06-26",
    imageUrl:
      "https://images.credly.com/images/82b908e1-fdcd-4785-9d32-97f11ccbcf08/image.png",
    badgeUrl:
      "https://www.credly.com/badges/52ee849b-df7a-4f12-b3c8-ffd55543719d",
    category: "IA & Prompting",
  },
  {
    id: "08fba639-7d14-4f61-9c59-90af8373cf9a",
    name: "Using Computer and Mobile Devices",
    issuer: "Cisco",
    issuedAt: "2026-05-14",
    imageUrl:
      "https://images.credly.com/images/9835a120-6adb-492f-88f5-dbf62df300b6/image.png",
    badgeUrl:
      "https://www.credly.com/badges/08fba639-7d14-4f61-9c59-90af8373cf9a",
    category: "Réseaux & Cybersécurité",
  },
  {
    id: "9da5a9e8-8e8d-4049-b888-b3dc9b9af72c",
    name: "Introduction to Cybersecurity",
    issuer: "Cisco",
    issuedAt: "2026-05-10",
    imageUrl:
      "https://images.credly.com/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png",
    badgeUrl:
      "https://www.credly.com/badges/9da5a9e8-8e8d-4049-b888-b3dc9b9af72c",
    category: "Réseaux & Cybersécurité",
  },
];

export const ANTHROPIC_CERTS: AnthropicCert[] = [
  {
    id: "claude-101",
    name: "Claude 101",
    issuer: "Anthropic",
    description:
      "Fondamentaux de l'ingénierie de prompts, workflows LLM et utilisation productive de Claude.",
    year: "2026",
  },
  {
    id: "claude-code-in-action",
    name: "Claude Code in Action",
    issuer: "Anthropic",
    description:
      "Développement logiciel assisté par agent, automatisation de dépôts et intégration CI/CD.",
    year: "2026",
  },
];
