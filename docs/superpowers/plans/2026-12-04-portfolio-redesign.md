# CHARAMOU.DEV Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrer le portfolio `CHARAMOU.DEV` vers Vite + React + TypeScript + Tailwind CSS + structure shadcn (`src/components/ui`), en intégrant `GlobeTraffic`, `Stats-06` et `OrbitRotation` adaptés au thème noir/orange, la section des 15 badges Credly + 2 certificats Anthropic, et les projets GitHub à jour avec liens de visite et modale de prévisualisation interactive.

**Architecture:** Application React monopage (SPA statique) compilée par Vite vers `dist/` pour Netlify, conservant les assets PWA dans `public/`, le style sombre `#0D0D0D` / `#FF8C00` (Syne + DM Sans) et le formulaire EmailJS. Les composants UI réutilisables suivent la convention shadcn dans `src/components/ui/` avec alias `@/*` pointant vers `src/*`.

**Tech Stack:** Vite 6, React 19, TypeScript 5, Tailwind CSS 3.4, `lucide-react`, `react-icons`, `clsx`, `tailwind-merge`, `@emailjs/browser`, Vitest + React Testing Library.

**Spec:** [docs/superpowers/specs/2026-12-04-portfolio-redesign-design.md](file:///C:/Users/CHARAMOU/Desktop/portfolio_final-main/docs/superpowers/specs/2026-12-04-portfolio-redesign-design.md)

## Global Constraints

- Palette principale `CHARAMOU.DEV` : fond `#0D0D0D` / `#161616`, accent `#FF8C00` / `#FF6B00` / `#FFB347`, polices `Syne` et `DM Sans`, classe `.dark` activée sur `<html>`.
- Structure shadcn obligatoire : `components.json`, `src/lib/utils.ts` (`cn()`), et composants dans `src/components/ui/` via l'alias `@/components/ui/*`.
- Identifiants EmailJS conservés à l'identique : `SERVICE_ID = 'service_5ha6x3n'`, `TEMPLATE_ID = 'template_z0ip32b'`, `PUBLIC_KEY = 'mmMdyZ7efU8E23dzf'`.
- Assets statiques (`IMAGE/MY.jpg`, `favicon.ico`, `icon-192.png`, `icon-512.png`, `manifest.json`, `robots.txt`, `sitemap.xml`, `service-worker.js`) préservés et servis depuis `public/`.
- Respect de `prefers-reduced-motion: reduce` et compatibilité totale desktop/mobile (aucune info critique masquée sur petit écran).

## Review Focus

1. **Modale de prévisualisation (`SitePreviewModal`)** : si un site bloque `iframe` (`X-Frame-Options` / CSP) ou est lent à charger, la modale doit afficher un indicateur de chargement, basculer Desktop/Mobile, se fermer via `Escape` ou clic hors cadre, et proposer un lien direct `"Ouvrir le site directement"`.
2. **Images et filtres Credly (`BadgesSection`)** : le filtrage par catégorie doit mettre à jour les badges sans erreur et toute image `images.credly.com` en erreur doit basculer proprement sur une icône de secours sans casser la carte.
3. **Cartes projets sans URL live (`ProjectsSection`)** : les boutons `"Prévisualiser"` et `"Visiter"` ne doivent apparaître que si `liveUrl` est défini ; les projets sans `liveUrl` affichent le lien GitHub ou Contact.
4. **Validation & anti-spam EmailJS (`ContactSection`)** : champs vides ou email invalide doivent afficher un message d'erreur sans appeler `emailjs.sendForm`, et un nouvel envoi dans les 30 secondes doit être bloqué.
5. **Environnements sans WebGL/Canvas complet ou `prefers-reduced-motion` (`GlobeTraffic`, `OrbitRotation`, `ParticleBackground`)** : aucun crash si `ResizeObserver`, `IntersectionObserver` ou `getContext('2d')` est absent ou mocké, et animations arrêtées si `prefers-reduced-motion: reduce`.

---

### Task 1: Scaffolding Vite + React + TypeScript + Tailwind + shadcn & Migration des assets

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `components.json`, `src/lib/utils.ts`, `src/index.css`, `src/test/setup.ts`, `src/lib/__tests__/utils.test.ts`
- Modify: `.gitignore`, `index.html`
- Move to `public/`: `IMAGE/*`, `manifest.json`, `robots.txt`, `sitemap.xml`, `service-worker.js`

**Interfaces:**
- Produces: `cn(...inputs: ClassValue[]): string` in `src/lib/utils.ts`, alias `@/* -> src/*`, Tailwind theme tokens + `.dark` root class.

- [ ] **Step 1: Déplacer les assets statiques dans `public/` et mettre à jour `.gitignore`**

Déplacer `IMAGE`, `manifest.json`, `robots.txt`, `sitemap.xml`, `service-worker.js` dans `public/`. Ajouter `dist/` dans `.gitignore`. Adapter `public/service-worker.js` pour mettre en cache `/`, `/index.html`, `/manifest.json` en stratégie network-first.

- [ ] **Step 2: Créer les fichiers de configuration Vite, TypeScript, Tailwind, shadcn et Vitest**

Créer `package.json` avec :
- `dependencies`: `react`, `react-dom`, `lucide-react`, `react-icons`, `clsx`, `tailwind-merge`, `@emailjs/browser`
- `devDependencies`: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `tailwindcss@^3.4.17`, `postcss`, `autoprefixer`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`
- Scripts: `dev`, `build` (`tsc -b && vite build` ou `vite build`), `preview`, `test` (`vitest run`).

Configurer `tsconfig.json` (`paths: { "@/*": ["./src/*"] }`), `vite.config.ts` (`resolve.alias["@"]`, configuration `test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' }`), `tailwind.config.ts` (`darkMode: ['class']`, `content: ['./index.html', './src/**/*.{ts,tsx}']`, polices `syne` et `sans: ['DM Sans', ...]`), `components.json` (shadcn style default, `tsx: true`, `tailwind.config: tailwind.config.ts`, `aliases: { components: '@/components', utils: '@/lib/utils', ui: '@/components/ui' }`).

- [ ] **Step 3: Créer `index.html`, `src/index.css`, `src/lib/utils.ts` et `src/test/setup.ts`**

`index.html` inclut `<html lang="fr" class="dark">`, toutes les balises SEO/OpenGraph/Twitter/JSON-LD d'origine, les Google Fonts `Syne` et `DM Sans`, `<div id="root"></div>`, `<script type="module" src="/src/main.tsx"></script>`, et l'enregistrement unique du service worker.
`src/lib/utils.ts` exporte `cn(...inputs: ClassValue[])`.
`src/test/setup.ts` importe `@testing-library/jest-dom/vitest` et fournit des mocks sûrs pour `IntersectionObserver`, `ResizeObserver` et `window.matchMedia` si absents de jsdom.

- [ ] **Step 4: Écrire le test de vérification `src/lib/__tests__/utils.test.ts` et installer les dépendances**

```tsx
import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn utility', () => {
  it('merges conditional and conflicting tailwind classes', () => {
    expect(cn('px-4 py-2', false && 'hidden', 'px-6')).toBe('py-2 px-6');
  });
});
```

- [ ] **Step 5: Installer npm et exécuter les vérifications**

Run: `npm install && npx vitest run src/lib/__tests__/utils.test.ts`
Expected: `1 passed`

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite React TypeScript Tailwind shadcn setup"
```

---

### Task 2: Composants shadcn dans `src/components/ui/` (`globe-traffic.tsx`, `stats-06.tsx`, `orbit-rotation.tsx`)

**Files:**
- Create: `src/components/ui/globe-traffic.tsx`
- Create: `src/components/ui/stats-06.tsx`
- Create: `src/components/ui/orbit-rotation.tsx`
- Test: `src/components/ui/__tests__/ui-components.test.tsx`

**Interfaces:**
- Consumes: `cn` from `@/lib/utils`
- Produces:
  - `GlobeTraffic`, `GLOBE_REGIONS`, `GlobeRegion`, `GlobeRequest`, `GlobeTrafficProps` in `src/components/ui/globe-traffic.tsx`
  - `Stats` (named & default export) in `src/components/ui/stats-06.tsx`
  - `OrbitRotation`, `OrbitIconItem`, `OrbitRotationProps` in `src/components/ui/orbit-rotation.tsx`

- [ ] **Step 1: Écrire les tests des 3 composants UI dans `src/components/ui/__tests__/ui-components.test.tsx`**

Tester :
1. `GlobeTraffic` : rend le titre, les compteurs (`Requêtes` / `p50` / `Erreurs`), la liste des régions (`US East`, etc.), et bascule le bouton Pause/Reprendre au clic ainsi que le focus sur une région.
2. `Stats` : rend les 5 blocs métriques adaptés à `CHARAMOU.DEV` (`2+`, `15+`, `100%`, `17`, `7+`) et le titre de section.
3. `OrbitRotation` : rend les icônes passées dans `icons`, le contenu central (`centerElement` ou `centerIcon`), et les anneaux d'orbite selon `orbitCount`.

- [ ] **Step 2: Exécuter les tests pour confirmer l'échec initial**

Run: `npx vitest run src/components/ui/__tests__/ui-components.test.tsx`
Expected: FAIL (modules introuvables)

- [ ] **Step 3: Implémenter `src/components/ui/globe-traffic.tsx`**

Reprendre intégralement le code canvas fourni par l'utilisateur (`LAND`, `CITIES`, `toV`, `rot`, `slerp`, `decodeLand`, `GLOBE_REGIONS`, `GlobeTrafficProps`), avec :
- Palette sombre alignée sur `#0D0D0D` / `#161616` et bordures orange subtil `rgba(255,140,0,.18)` en mode `.dark`.
- Garde sûre si `cv.getContext('2d')` retourne `null` (déjà géré) et si `ResizeObserver` / `IntersectionObserver` est absent.
- Labels localisés en français dans l'interface (`live`, `Requêtes`, `p50`, `Erreurs`, `Toutes les régions`, `Régions`) tout en gardant toutes les props optionnelles (`regions`, `rate`, `subscribe`, `title`, `spin`, `className`, `style`).

- [ ] **Step 4: Implémenter `src/components/ui/stats-06.tsx`**

Adapter le layout bento 5 cartes de `stats-06.tsx` à `CHARAMOU.DEV` en thème sombre/orange :
- Titre : `Des chiffres qui comptent` + sous-titre sur l'impact terrain.
- 5 cartes harmonisées sombre/orange (`border-orange-500/25 bg-orange-500/10`, accents ambre/émeraude/cyan subtils sur `#161616`), carte centrale haute (`row-span-2`) avec `100%` Satisfaction & accompagnement PME et l'illustration `PersonalGoalsIllustration` recolorée de `#FF725E`/`red-400` vers `#FF8C00` / `orange-500`.

- [ ] **Step 5: Implémenter `src/components/ui/orbit-rotation.tsx`**

Signature :
```tsx
export type OrbitIconItem = { Icon: React.ComponentType<{ className?: string }>; name: string; colorClassName?: string };
export type OrbitRotationProps = {
  icons: OrbitIconItem[];
  centerIcon?: OrbitIconItem;
  centerElement?: React.ReactNode;
  orbitCount?: number;
  orbitGap?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
};
```
Calculer la répartition des `icons` sur `orbitCount` cercles concentriques pointillés (`border-dashed border-orange-500/25`) avec rotation CSS `@keyframes` inverse sur les capsules pour garder les icônes droites, et `motion-reduce:animate-none`.

- [ ] **Step 6: Exécuter les tests et vérifier le passage**

Run: `npx vitest run src/components/ui/__tests__/ui-components.test.tsx`
Expected: PASS

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add GlobeTraffic, Stats-06, and OrbitRotation UI components"
```

---

### Task 3: Données typées du portfolio (`src/data/badges.ts`, `src/data/projects.ts`, `src/data/portfolio.ts`)

**Files:**
- Create: `src/data/badges.ts`
- Create: `src/data/projects.ts`
- Create: `src/data/portfolio.ts`
- Test: `src/data/__tests__/data.test.ts`

**Interfaces:**
- Produces:
  - `BadgeItem`, `BadgeCategory`, `CREDLY_PROFILE_URL`, `CREDLY_BADGES` (15 items), `ANTHROPIC_CERTS` (2 items) in `src/data/badges.ts`
  - `ProjectItem`, `ProjectCategory`, `PROJECTS` (15 items) in `src/data/projects.ts`
  - `SKILLS`, `EXPERIENCES`, `ORBIT_TECH_ICONS`, `CHARAMOU_GLOBE_REGIONS` in `src/data/portfolio.ts`

- [ ] **Step 1: Écrire les tests d'intégrité des données dans `src/data/__tests__/data.test.ts`**

Assertions :
- `CREDLY_BADGES` contient exactement 15 badges uniques avec `id`, `name`, `issuer`, `issuedAt`, `imageUrl` commençant par `https://images.credly.com/`, et `badgeUrl` commençant par `https://www.credly.com/badges/`.
- `ANTHROPIC_CERTS` contient 2 certificats (`Claude 101`, `Claude Code in Action`).
- `PROJECTS` contient au moins 7 projets avec `liveUrl` valide (`https://...`), inclut `Boutique-de-parfumerie`, `jus-mouna`, `e-commerce`, `richard-kreme`, `Point-`, `Site-publicitaire-`, `portfolio_final`, `ZILECO-sarl`, `OmniFlow`, `MAQUIS-GEST`, `FlipperClone`, `auto-ivoire`, `ASSISTANT`, `DevLab AI Factory`, `EIAFC`.
- `CHARAMOU_GLOBE_REGIONS` contient le nœud `abj` (Abidjan / Daloa).

- [ ] **Step 2: Exécuter le test pour vérifier l'échec**

Run: `npx vitest run src/data/__tests__/data.test.ts`
Expected: FAIL

- [ ] **Step 3: Créer `src/data/badges.ts`, `src/data/projects.ts`, `src/data/portfolio.ts`**

Remplir exactement les 15 badges Credly vérifiés dans la spec (section 5.3) et les 15 projets dans la spec (section 5.4), ainsi que les 6 blocs de compétences, 4 expériences timeline, icônes `react-icons` pour `OrbitRotation` et `CHARAMOU_GLOBE_REGIONS` (`abj` + `iad`, `sfo`, `gru`, `fra`, `lhr`, `bom`, `sin`, `hnd`, `syd`).

- [ ] **Step 4: Exécuter les tests**

Run: `npx vitest run src/data/__tests__/data.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add verified Credly badges, GitHub projects, and portfolio data"
```

---

### Task 4: Structure principale (`Navbar`, `ParticleBackground`, `HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`)

**Files:**
- Create: `src/components/Navbar.tsx`, `src/components/ParticleBackground.tsx`, `src/components/HeroSection.tsx`, `src/components/AboutSection.tsx`, `src/components/SkillsSection.tsx`, `src/components/ExperienceSection.tsx`
- Test: `src/components/__tests__/core-sections.test.tsx`

**Interfaces:**
- Consumes: `OrbitRotation` (`src/components/ui/orbit-rotation.tsx`), `Stats` (`src/components/ui/stats-06.tsx`), `SKILLS`, `EXPERIENCES`, `ORBIT_TECH_ICONS` (`src/data/portfolio.ts`).
- Produces: Components `Navbar`, `ParticleBackground`, `HeroSection`, `AboutSection`, `SkillsSection`, `ExperienceSection`.

- [ ] **Step 1: Écrire les tests dans `src/components/__tests__/core-sections.test.tsx`**

Vérifier :
- `Navbar` rend les liens (`Accueil`, `À propos`, `Certifications`, `Projets`, `Portée`, `Contact`) et le bouton menu mobile bascule `aria-expanded`.
- `HeroSection` affiche `KALO MICHEL`, la photo `/IMAGE/MY.jpg`, `Claude 101`, `Claude Code in Action`, et l'orbite technologique.
- `AboutSection` affiche la carte 3D profil `Kalo Michel` et la grille `Stats`.
- `SkillsSection` et `ExperienceSection` affichent les 6 compétences et 4 étapes d'expérience.

- [ ] **Step 2: Exécuter les tests pour vérifier l'échec**

Run: `npx vitest run src/components/__tests__/core-sections.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implémenter les 6 composants de section**

- `Navbar.tsx` : barre fixe glassmorphism avec scroll-spy (`IntersectionObserver`) et menu mobile accessible (`aria-expanded`, fermeture au clic sur lien).
- `ParticleBackground.tsx` : canvas particules orange léger qui se désactive sous `prefers-reduced-motion: reduce` et se met en pause si l'onglet est caché.
- `HeroSection.tsx` : texte d'accroche avec effet machine à écrire, CTAs (`#contact`, `#projets`), pills `Claude 101` & `Claude Code in Action` (liées vers `#badges`), et `OrbitRotation` avec `/IMAGE/MY.jpg` au centre.
- `AboutSection.tsx` : bio + chips + liens GitHub/LinkedIn + carte 3D inclinable au survol + intégration directe du bloc `<Stats />` (`stats-06.tsx`).
- `SkillsSection.tsx` : 6 cartes compétences avec barres animées au scroll.
- `ExperienceSection.tsx` : timeline verticale à 4 entrées.

- [ ] **Step 4: Exécuter les tests**

Run: `npx vitest run src/components/__tests__/core-sections.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/Navbar.tsx src/components/ParticleBackground.tsx src/components/HeroSection.tsx src/components/AboutSection.tsx src/components/SkillsSection.tsx src/components/ExperienceSection.tsx src/components/__tests__/core-sections.test.tsx
git commit -m "feat: add Navbar, Hero with OrbitRotation, About with Stats-06, Skills, Experience"
```

---

### Task 5: Section Badges Credly + Section Projets GitHub & Modale de Prévisualisation

**Files:**
- Create: `src/components/BadgesSection.tsx`
- Create: `src/components/SitePreviewModal.tsx`
- Create: `src/components/ProjectsSection.tsx`
- Test: `src/components/__tests__/badges-and-projects.test.tsx`

**Interfaces:**
- Consumes: `CREDLY_BADGES`, `ANTHROPIC_CERTS`, `CREDLY_PROFILE_URL` (`src/data/badges.ts`), `PROJECTS`, `ProjectItem` (`src/data/projects.ts`).
- Produces: `BadgesSection`, `SitePreviewModal({ project, onClose }: { project: ProjectItem | null; onClose: () => void })`, `ProjectsSection`.

- [ ] **Step 1: Écrire les tests dans `src/components/__tests__/badges-and-projects.test.tsx`**

Vérifier :
1. `BadgesSection` : affiche les 15 badges Credly + 2 certificats Anthropic par défaut, filtre correctement par catégorie (`IA & Prompting`, `Développement Web`, `Réseaux & Cybersécurité`), contient les liens `https://www.credly.com/badges/...`, et gère `onError` d'image sans crash.
2. `ProjectsSection` : filtre par catégorie (`Tous`, `Sites en ligne`, `Applications & IA`, `Mobile`), n'affiche `"Prévisualiser"` et `"Visiter"` que pour les projets ayant `liveUrl`, et ouvre `SitePreviewModal` au clic sur `"Prévisualiser"`.
3. `SitePreviewModal` : affiche l'URL du site dans la barre navigateur, bascule le format `Desktop` / `Mobile`, inclut le lien de secours `"Ouvrir le site directement"`, et appelle `onClose` à l'appui sur `Escape` ou au clic sur le bouton fermer.

- [ ] **Step 2: Exécuter les tests pour vérifier l'échec**

Run: `npx vitest run src/components/__tests__/badges-and-projects.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implémenter `BadgesSection.tsx`, `SitePreviewModal.tsx` et `ProjectsSection.tsx`**

- `BadgesSection.tsx` : en-tête avec lien vers `CREDLY_PROFILE_URL`, onglets de filtre avec compteurs, grille responsive des badges Credly (avec fallback SVG/Lucide `Award` sur `onError`) et mise en avant des 2 certificats Anthropic.
- `SitePreviewModal.tsx` : modale accessible (`role="dialog"`, `aria-modal="true"`, fermeture `Escape` et clic overlay), barre d'adresse affichant `project.liveUrl`, toggle `Desktop` (100%) / `Mobile` (`390px`), spinner pendant `onLoad` de l'`iframe` (`sandbox="allow-scripts allow-same-origin allow-forms allow-popups"`), bandeau d'aide + bouton `"Ouvrir le site directement"` si l'`iframe` est bloquée.
- `ProjectsSection.tsx` : filtres par catégorie, cartes unifiées (pas de flip 3D masqué sur mobile), bandeau aperçu visuel navigateur pour les sites live (avec badge `LIVE` animé et domaine affiché), tags techniques, et boutons `"Prévisualiser"`, `"Visiter"` (`target="_blank"`) et `"GitHub"`.

- [ ] **Step 4: Exécuter les tests**

Run: `npx vitest run src/components/__tests__/badges-and-projects.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/BadgesSection.tsx src/components/SitePreviewModal.tsx src/components/ProjectsSection.tsx src/components/__tests__/badges-and-projects.test.tsx
git commit -m "feat: add Credly Badges section and GitHub Projects with live preview modal"
```

---

### Task 6: Portée Internationale (`GlobeTraffic`), Contact EmailJS, Footer, App & Vérification Finale

**Files:**
- Create: `src/components/GlobalReachSection.tsx`, `src/components/ContactSection.tsx`, `src/components/Footer.tsx`, `src/App.tsx`, `src/main.tsx`
- Remove obsolete vanilla files: `styles.css`, `script.js`
- Test: `src/components/__tests__/contact-and-app.test.tsx`

**Interfaces:**
- Consumes: `GlobeTraffic` (`src/components/ui/globe-traffic.tsx`), `CHARAMOU_GLOBE_REGIONS` (`src/data/portfolio.ts`), `@emailjs/browser`, toutes les sections des Tasks 4-5.
- Produces: Application complète montée dans `src/main.tsx`.

- [ ] **Step 1: Écrire les tests dans `src/components/__tests__/contact-and-app.test.tsx`**

Mocker `@emailjs/browser` (`sendForm`) et tester :
1. Soumission avec champs vides → message d'erreur, `sendForm` non appelé.
2. Soumission avec email invalide (`"abc"`) → message `"Adresse email invalide."`, `sendForm` non appelé.
3. Soumission valide → `emailjs.sendForm('service_5ha6x3n', 'template_z0ip32b', ...)` appelé, message de succès affiché, puis seconde soumission immédiate bloquée (anti-spam 30s).
4. Rendu complet `<App />` sans erreur, contenant les sections clés (`#accueil`, `#apropos`, `#badges`, `#projets`, `#portee`, `#contact`).

- [ ] **Step 2: Exécuter les tests pour vérifier l'échec**

Run: `npx vitest run src/components/__tests__/contact-and-app.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implémenter `GlobalReachSection.tsx`, `ContactSection.tsx`, `Footer.tsx`, `src/App.tsx`, `src/main.tsx`**

Supprimer les anciens fichiers racine `styles.css` et `script.js` désormais remplacés par l'app React.

- [ ] **Step 4: Exécuter la suite complète de tests, le typecheck et le build de production**

Run: `npx vitest run && npx tsc --noEmit && npm run build`
Expected:
- Tous les tests Vitest passent (`0 failed`).
- `tsc --noEmit` quitte avec code `0`.
- `npm run build` génère `dist/` sans erreur.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: integrate GlobalReach GlobeTraffic, Contact EmailJS, Footer, and App"
```
