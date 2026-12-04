# Design Spec — Refonte Portfolio CHARAMOU.DEV (React + TypeScript + Tailwind + shadcn)

**Date :** 2026-12-04  
**Auteur :** Antigravity  
**Statut :** En attente de validation

---

## 1. Intention & Pourquoi

Faire évoluer le portfolio actuel `CHARAMOU.DEV` (Kalo Michel — développeur Full-Stack, Mobile & IA à Daloa, Côte d'Ivoire) d'une page statique HTML/CSS/JS v4 vers une application **React + TypeScript + Tailwind CSS + architecture shadcn (`/components/ui`)**, tout en :
- Intégrant nativement les composants **GlobeTraffic**, **Stats-06** et **OrbitRotation** adaptés à l'identité visuelle `#0D0D0D` / `#FF8C00` (Syne + DM Sans) et au contenu réel du développeur.
- Ajoutant une section **Badges & Certificats** basée sur les **15 badges vérifiés Credly** de *DJOLO MICHEL PRIVAT KALO* et ses certificats Anthropic.
- Mettant à jour la section **Projets GitHub** avec les dépôts réels de `michelkalo3-cell`, leurs **liens de visite en production** et une **prévisualisation interactive des sites**.

---

## 2. Objectifs, Non-objectifs et Anti-objectifs

### Objectifs
- Mettre en place une architecture **Vite + React + TypeScript + Tailwind CSS** compatible shadcn (`components.json`, alias `@/*`, `src/lib/utils.ts` avec `cn()`, dossier `src/components/ui/`).
- Adapter globalement la palette et l'ergonomie des nouveaux composants au thème sombre/orange `CHARAMOU.DEV` (`#0D0D0D`, `#161616`, `#FF8C00`, `#FFB347`) tout en conservant la lisibilité et l'accessibilité (`prefers-reduced-motion`, contrastes, navigation clavier).
- Intégrer les 3 composants demandés :
  1. `OrbitRotation` (`src/components/ui/orbit-rotation.tsx`) dans le Hero autour de la photo de profil (`IMAGE/MY.jpg`), affichant les technologies clés réelles.
  2. `Stats-06` (`src/components/ui/stats-06.tsx`) adapté aux métriques réelles du portfolio et recoloré dans l'univers orange/sombre.
  3. `GlobeTraffic` (`src/components/ui/globe-traffic.tsx`) adapté pour illustrer la portée internationale et le déploiement multi-régions (incluant un nœud `Abidjan / Daloa — ABJ`) avec accents harmonisés.
- Créer une section **Badges & Certificats** affichant les **15 badges Credly** réels (images officielles, émetteur, date, lien de vérification `credly.com/badges/...`) + les certificats *Claude 101* et *Claude Code in Action*, avec filtres par domaine.
- Refondre la section **Projets GitHub** : filtres par catégorie, aperçu visuel direct sur les cartes (remplaçant les cartes à retournement peu exploitables sur mobile), lien GitHub, lien de visite live et **modale de prévisualisation interactive** (vue Desktop/Mobile en `iframe` avec gestion de repli propre si `X-Frame-Options` bloque l'intégration).
- Préserver le formulaire de contact **EmailJS**, les métadonnées SEO/OpenGraph/JSON-LD, et le support **PWA** (`manifest.json`, `service-worker.js`) pour un déploiement statique sur Netlify.

### Non-objectifs
- Pas de backend personnalisé, de base de données ou de CMS : le site reste une SPA statique 100 % déployable sur Netlify (`dist/`).
- Pas d'authentification utilisateur.

### Anti-objectifs
- Ne pas laisser des couleurs par défaut (ex. `#FF725E` ou cartes pastel claires) jurer avec le thème sombre `#0D0D0D` / `#FF8C00`.
- Ne pas masquer d'informations essentielles sur mobile (comme le verso des anciennes cartes projets sous `480px`).
- Ne pas bloquer l'utilisateur sur une `iframe` vide si un site externe refuse l'embarquement.

---

## 3. Contraintes techniques

- **Environnement local** : Windows, Node `v26.14.0`, npm `12.2.3`.
- **Assets existants à conserver** : `IMAGE/MY.jpg`, `IMAGE/favicon.ico`, `IMAGE/icon-192.png`, `IMAGE/icon-512.png` (servis via `public/IMAGE/...` dans Vite), `manifest.json`, `robots.txt`, `sitemap.xml`, `service-worker.js`.
- **Intégration EmailJS existante à préserver** :
  - `SERVICE_ID = 'service_5ha6x3n'`
  - `TEMPLATE_ID = 'template_z0ip32b'`
  - `PUBLIC_KEY = 'mmMdyZ7efU8E23dzf'`
- **Structure shadcn** : les composants UI réutilisables résident dans `src/components/ui/` (résolu via `@/components/ui/*` dans `tsconfig.json` et `vite.config.ts`). Un fichier `components.json` documente cette configuration.

---

## 4. Approches considérées

### Approche 1 — Migration vers Vite + React + TypeScript + Tailwind CSS + shadcn *(Retenue)*
- **Description** : Initialisation d'un projet Vite React-TS propre dans le dépôt, Tailwind CSS v3.4 (`darkMode: "class"` avec `.dark` activé sur `<html>`), `lucide-react`, `react-icons`, `clsx`, `tailwind-merge`, `@emailjs/browser`. Les composants UI sont placés dans `src/components/ui/`.
- **Compromis** : Remplace les 3 fichiers vanilla (`index.html`, `styles.css`, `script.js`) par une codebase modulaire React/TS compilée en `dist/` pour Netlify. Offre des temps de build rapides, zéro surcharge serveur, et une compatibilité directe avec les snippets shadcn/21st.dev.

### Approche 2 — Migration vers Next.js App Router *(Écartée)*
- **Description** : Architecture Next.js complète avec dossier racine `components/ui/` et routes API.
- **Compromis** : Plus lourde pour un portfolio vitrine statique hébergé sur Netlify et ajoute une complexité de configuration inutile ici puisque toutes les données projets/Credly sont déjà connues et structurées.

---

## 5. Architecture & Décisions de conception

### 5.1 Structure des fichiers
```text
├── public/
│   ├── IMAGE/ (MY.jpg, favicon.ico, icon-192.png, icon-512.png)
│   ├── manifest.json
│   ├── robots.txt
│   ├── sitemap.xml
│   └── service-worker.js
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── globe-traffic.tsx      # Globe 3D Canvas interactif adapté
│   │   │   ├── orbit-rotation.tsx     # Orbites technologiques animées (Eldora UI)
│   │   │   └── stats-06.tsx           # Grille bento métriques + illustration SVG adaptée
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── BadgesSection.tsx          # 15 badges Credly + certificats Anthropic
│   │   ├── ProjectsSection.tsx        # Projets GitHub + filtres + aperçus
│   │   ├── SitePreviewModal.tsx       # Modale de prévisualisation live (Desktop/Mobile)
│   │   ├── GlobalReachSection.tsx     # Section intégrant GlobeTraffic
│   │   ├── ContactSection.tsx         # Coordonnées + formulaire EmailJS
│   │   ├── Footer.tsx
│   │   └── ParticleBackground.tsx     # Fond particules subtil + curseur optionnel
│   ├── data/
│   │   ├── badges.ts                  # Données des 15 badges Credly + Anthropic
│   │   ├── projects.ts                # Dépôts GitHub + URLs live + catégories
│   │   └── portfolio.ts               # Compétences, expériences, stack OrbitRotation
│   ├── lib/
│   │   └── utils.ts                   # Helper cn()
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                      # Variables thème, polices Syne/DM Sans, Tailwind
├── components.json
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

### 5.2 Adaptation globale des 3 composants UI *(Source & appels de conception)*
Les sources complètes de `globe-traffic.tsx` et `stats-06.tsx` ont été fournies directement dans la conversation ; `orbit-rotation.tsx` suit l'API publique Eldora UI (`icons`, `centerIcon` / `centerElement`, `orbitCount`, `orbitGap`, `size`) avec `react-icons` et Tailwind CSS.

1. **`orbit-rotation.tsx` (Hero — *notre choix : remplace la scène CSS orbitale manuelle*)** :
   - Composant réutilisable acceptant `icons`, `centerIcon` (ou `centerElement` pour afficher la photo `IMAGE/MY.jpg` au centre avec halo orange), `orbitCount`, `orbitGap`, `size`.
   - Icônes choisies pour refléter le stack réel de Kalo Michel : React, Next.js, TypeScript, Kotlin, Android, Python, Node.js, Supabase, Tailwind, Docker, GitHub, Figma, AI/Bot.
   - Anneaux pointillés orange subtil (`border-orange-500/25`), capsules sombres glassmorphism (`bg-[#161616]/90 border-white/10`), rotation fluide respectant `prefers-reduced-motion`.

2. **`stats-06.tsx` (Impact & Chiffres clés — *notre choix : remplace l'ancienne barre `hero-stats` pour éviter les doublons et chiffres contradictoires*)** :
   - Intégré juste après *À propos*, en mode sombre harmonisé (`dark` actif) :
     - *Expérience & Livraison* : `2+ Ans` de développement terrain (Côte d'Ivoire & remote)
     - *Projets GitHub & Clients* : `15+ Projets` conçus et livrés (web, mobile, IA)
     - *Carte centrale haute (`row-span-2`)* : `100%` Engagement qualité & accompagnement PME, avec l'illustration SVG dont les teintes corail `#FF725E` / rouge sont adaptées vers l'orange `CHARAMOU.DEV` (`#FF8C00` / `#FF6B00`).
     - *Certifications vérifiées* : `17 Badges` (15 Credly Cisco/IBM + 2 Anthropic)
     - *Sites en production* : `7+ Live` déployés (Vercel, Netlify & domaine propre)

3. **`globe-traffic.tsx` (Portée internationale & Architecture Edge)** :
   - Code source fourni intégré tel quel dans `src/components/ui/globe-traffic.tsx` avec conservation des exports `GlobeTraffic`, `GLOBE_REGIONS`, `GlobeRegion`, `GlobeRequest`, `GlobeTrafficProps`.
   - Intégré dans une section **"Portée Internationale & Infrastructure"** illustrant la capacité à concevoir et déployer des services accessibles depuis Daloa/Abidjan vers le monde entier.
   - Passage d'une liste étendue de régions incluant **Abidjan / Daloa (`ABJ`, lat `5.36`, lon `-4.01`, hue `30` orange)** en plus des nœuds mondiaux, avec palette CSS alignée sur `#0D0D0D` / `#161616` et bordures `rgba(255,140,0,0.16)`, et labels localisés en français (`Trafic Edge · live`, `Requêtes`, `Latence p50`, `Erreurs`, `Toutes les régions`).

### 5.3 Section Badges & Certificats (Credly + Anthropic)
- **Source vérifiée** : profil public `https://www.credly.com/users/djolo-michel-privat-kalo` (données récupérées directement depuis Credly).
- **Contenu** :
  - En-tête avec résumé (15 badges Credly + 2 certificats Anthropic) et bouton vers le profil Credly complet.
  - Filtres interactifs : `Tous`, `IA & Prompting`, `Développement Web`, `Réseaux & Cybersécurité`.
  - **15 badges Credly vérifiés** (avec `image_url` officielle `images.credly.com`, émetteur, date et lien `https://www.credly.com/badges/<id>`) :
    1. *Introduction to Modern AI* — Cisco (`2026-11-18`, id `96cdb62d-6ffc-4598-acf8-911a138c2c1c`) — Catégorie : IA & Prompting
    2. *AI Power User Launchpad* — Cisco (`2026-11-13`, id `eee3da42-f441-45ce-a2f4-b5e09ee3cd29`) — Catégorie : IA & Prompting
    3. *Prompt Like an Engineer* — Cisco (`2026-11-13`, id `47b30b48-2e8b-42da-bf39-382964e4621b`) — Catégorie : IA & Prompting
    4. *Network Technician Career Path* — Cisco (`2026-10-31`, id `deb7054e-5a3b-4952-a97c-15f69c76c5c9`) — Catégorie : Réseaux & Cybersécurité
    5. *JavaScript Essentials 1* — Cisco (`2026-10-02`, id `c3287aa8-0319-4851-b9b6-dbb856086dd9`) — Catégorie : Développement Web
    6. *CSS Essentials* — Cisco (`2026-09-22`, id `c8c1d960-14f5-491f-8502-bc74b4b60bf6`) — Catégorie : Développement Web
    7. *HTML Essentials* — Cisco (`2026-09-21`, id `3a6bebaf-00b4-44ff-b18b-3369529e010b`) — Catégorie : Développement Web
    8. *CCNA: Introduction to Networks* — Cisco (`2026-09-14`, id `2e060fdc-dcec-45bd-adc9-f98c779e2434`) — Catégorie : Réseaux & Cybersécurité
    9. *Digital Awareness* — Cisco (`2026-09-06`, id `7a78adb9-eaec-4a56-9386-1c31ace9ea6d`) — Catégorie : Réseaux & Cybersécurité
    10. *Build Your Resume with AI* — Cisco (`2026-08-14`, id `1848dcb3-e2b5-4861-a58b-1e8a52db2a81`) — Catégorie : IA & Prompting
    11. *Networking Basics* — Cisco (`2026-08-14`, id `d243ba47-48ea-42d4-bdae-b2fc4cf14bda`) — Catégorie : Réseaux & Cybersécurité
    12. *AI Fundamentals with IBM SkillsBuild* — Cisco (`2026-06-26`, id `86af305b-95da-4e27-b920-b3c70d488db7`) — Catégorie : IA & Prompting
    13. *Artificial Intelligence Fundamentals* — IBM SkillsBuild (`2026-06-26`, id `52ee849b-df7a-4f12-b3c8-ffd55543719d`) — Catégorie : IA & Prompting
    14. *Using Computer and Mobile Devices* — Cisco (`2026-05-14`, id `08fba639-7d14-4f61-9c59-90af8373cf9a`) — Catégorie : Réseaux & Cybersécurité
    15. *Introduction to Cybersecurity* — Cisco (`2026-05-10`, id `9da5a9e8-8e8d-4049-b888-b3dc9b9af72c`) — Catégorie : Réseaux & Cybersécurité
  - **2 certificats Anthropic** (*Claude 101*, *Claude Code in Action*) : affichés en cartes dédiées sans lien Credly externe (avec badge vérifié Anthropic, fidèle au portfolio actuel).

### 5.4 Section Projets GitHub avec liens de visite et prévisualisation
- **Filtres** : `Tous`, `Sites en ligne`, `Applications & IA`, `Mobile`.
- **Dépôts réels + projets phares conservés** (*notre choix : conserver aussi `OmniFlow` et `DevLab AI Factory` du portfolio v4 en plus des dépôts GitHub à jour*) :
  - *Avec site déployé (lien Visiter + Prévisualisation)* :
    1. **CHARAMOU Parfumerie** (`github.com/michelkalo3-cell/Boutique-de-parfumerie`) — Live : `https://charamou.vercel.app`
    2. **Jus Mouna** (`github.com/michelkalo3-cell/jus-mouna`) — Live : `https://jus-mouna.vercel.app`
    3. **Melxha Shop** (`github.com/michelkalo3-cell/e-commerce`) — Live : `https://www.melxha.shop`
    4. **Richard Kreme** (`github.com/michelkalo3-cell/richard-kreme`) — Live : `https://richard-kreme.vercel.app`
    5. **Point** (`github.com/michelkalo3-cell/Point-`) — Live : `https://point-amber-eight.vercel.app`
    6. **CA Design** (`github.com/michelkalo3-cell/Site-publicitaire-`) — Live : `https://c-adesign.netlify.app/`
    7. **Portfolio CHARAMOU.DEV** (`github.com/michelkalo3-cell/portfolio_final`) — Live : `https://kalomichel.netlify.app`
  - *Projets techniques & apps phares (GitHub + fiche détaillée)* :
    8. **ZILECO Sarl** (`github.com/michelkalo3-cell/ZILECO-sarl` — TypeScript, site réseaux & communication)
    9. **OmniFlow (WIP)** (SaaS multi-secteur PME Next.js / Supabase / Mistral / n8n — lien contact)
    10. **MAQUIS-GEST** (`github.com/michelkalo3-cell` — POS Android Kotlin/Compose + Flask/Supabase)
    11. **FlipperClone Web & Android** (`github.com/michelkalo3-cell/fliper-apk` — émulateur multi-outils mobile & web CRT)
    12. **Auto-Ivoire** (`github.com/michelkalo3-cell/auto-ivoire` — apprentissage du code de la route)
    13. **ASSISTANT IA** (`github.com/michelkalo3-cell/ASSISTANT` — Python, assistant personnel Windows)
    14. **DevLab AI Factory** (`github.com/michelkalo3-cell` — usine multi-agents CrewAI / Mistral / Gemini)
    15. **Site EIAFC** (`github.com/michelkalo3-cell/EIAFC` — refonte institutionnelle)
- **Prévisualisation de site (*notre choix : bandeau visuel léger sur carte + `iframe` en direct uniquement à l'ouverture de la modale*)** :
  - Chaque carte dotée d'une URL live affiche un bandeau miniature de navigateur léger (sans charger 7 `<iframe>` simultanées au chargement de la page pour préserver les performances mobiles), un badge `LIVE` et trois actions claires : **"Prévisualiser"**, **"Visiter"** et icône **GitHub**.
  - Au clic sur **"Prévisualiser"**, ouverture de `SitePreviewModal` : barre d'adresse HTTPS, sélecteur de format **Desktop / Mobile**, `<iframe>` interactive chargée à la demande avec spinner, et bouton de repli **"Ouvrir le site directement"** si un hébergeur bloque l'affichage en frame (`X-Frame-Options` / CSP).

---

## 6. Ce qui est laissé à l'implémentation
- Détails fins d'espacement responsive, transitions d'apparition au scroll (`IntersectionObserver`) et ordre exact des cartes dans chaque grille.
- Préservation du taux de rafraîchissement fluide des particules et du globe sur appareils mobiles (désactivation de la rotation auto si `prefers-reduced-motion`, pause automatique hors viewport via `IntersectionObserver`).
- Vérification finale par build de production (`npm run build`) et contrôle TypeScript (`tsc --noEmit`).
