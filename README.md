# Explore Algeria

**Discover Algeria. Experience its beauty.**

Plateforme touristique bilingue (français / anglais) dédiée à la découverte des destinations, régions, expériences et du patrimoine de l'Algérie. Projet Next.js complet : 13 destinations, photographies réelles HD sous licence Creative Commons, catalogue filtrable, fiches dynamiques, favoris persistants, planificateur de voyage et formulaire de contact validé.

> **Projet de démonstration.** Aucune affiliation officielle. Les contenus non vérifiés sont identifiés « Contenu de démonstration ». Aucun tarif, horaire, disponibilité ou coordonnée GPS n'est inventé.

---

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Démarrage rapide](#démarrage-rapide)
- [Scripts](#scripts)
- [Structure du projet](#structure-du-projet)
- [Base de données](#base-de-données)
- [Modifier le contenu](#modifier-le-contenu)
- [Ajouter une destination](#ajouter-une-destination)
- [Sources et vérification](#sources-et-vérification)
- [Photos et crédits](#photos-et-crédits)
- [Internationalisation et RTL](#internationalisation-et-rtl)
- [Formulaire de contact](#formulaire-de-contact)
- [Sécurité et qualité](#sécurité-et-qualité)
- [Tests effectués](#tests-effectués)
- [Déploiement](#déploiement)
- [Limites connues](#limites-connues)

---

## Aperçu

Le site comporte 10 pages fonctionnelles :

| Page | Route | Contenu |
| --- | --- | --- |
| Accueil | `/` | Hero immersif, recherche, destinations populaires, régions, expériences, nature, culture, gastronomie, « pourquoi l'Algérie », témoignages d'exemple, CTA |
| Destinations | `/destinations` | Catalogue + recherche, filtres région/catégorie, tri A→Z / Z→A, pagination |
| Fiche destination | `/destinations/[slug]` | Galerie photo, présentation, attractions, activités, conseils, infos utiles, sources, favoris, ajout au voyage, notice carte |
| Régions | `/regions` | 6 régions avec photographie réelle et destinations associées |
| Expériences | `/experiences` | 8 expériences illustrées par des photographies réelles |
| Culture & patrimoine | `/culture` | Gastronomie, traditions, artisanat, architecture, musique, histoire, monuments — photographies réelles |
| Planificateur | `/planner` | Création de voyages, étapes, réordonnancement, notes, résumé, copie, sauvegarde auto |
| Favoris | `/favorites` | Liste des destinations sauvegardées, suppression, tout retirer |
| À propos | `/about` | Vision, mission, objectifs, engagements, sources, crédits photos, mentions |
| Contact | `/contact` | Formulaire validé + API, messages de confirmation/erreur |
| 404 | route inconnue | Page d'erreur dédiée |

---

## Fonctionnalités

- **Navigation complète** entre toutes les pages, header sticky, menu mobile.
- **Bilingue FR/EN** avec sélecteur de langue persistant (`localStorage`), architecture prête pour l'arabe/RTL.
- **Recherche** par nom sur le catalogue et depuis le hero.
- **Filtres fonctionnels** par région et catégorie, **tri alphabétique**, **pagination**.
- **13 destinations** (dont Timimoun) avec fiches générées statiquement.
- **Photographies réelles HD** intégrées à l'accueil, aux cartes, aux régions, aux expériences, à la culture et aux fiches destinations.
- **Favoris persistants** (`localStorage`) avec compteur dans le header.
- **Planificateur de voyage** interactif : création, nom, ajout d'étapes, ordre, notes, suppression, résumé, export presse-papiers, sauvegarde automatique.
- **Formulaire de contact** : validation client + serveur, limitation de débit, messages d'état explicites.
- **SEO** : métadonnées, titres par page, Open Graph, `sitemap.xml`, `robots.txt`.
- **Accessibilité** : lien d'évitement, focus visible, labels, `aria-*`, contrastes, respect de `prefers-reduced-motion`.
- **Responsive** du mobile au desktop.
- **États de chargement** (route loading, squelettes pour les vues dépendantes du stockage local).
- **Page 404**.

### Photographies et visuels

- **19 photographies réelles** (13 destinations, 4 thèmes culture, 1 vue nocturne d'Alger, 1 palmeraie) hébergées localement dans `public/images/`.
- Trois tailles par image (**800 / 1600 / 1920 px**) servies via `srcSet` + `sizes` pour un rendu net sur mobile comme sur desktop.
- Licences **CC BY 4.0**, **CC BY-SA 2.0 / 3.0 / 4.0**, avec auteur, lien de licence et page source dans `data/photos.ts` et sur `/about#credits`.
- Le composant `Photo` bascule automatiquement vers une **illustration SVG locale** (`ScenicVisual`) si une image est absente ou ne se charge pas.
- Aucune dépendance à un hébergeur d'images externe à l'exécution.

---

## Stack technique

- **Next.js 15.5** (App Router) + **React 19**
- **TypeScript** strict
- **Tailwind CSS 3.4**
- **Prisma 6** + **SQLite** (migration PostgreSQL prévue)
- ESLint (`eslint-config-next`)

---

## Démarrage rapide

Prérequis : **Node.js ≥ 18.18** et npm.

```bash
# 1. Installer les dépendances (génère aussi le client Prisma)
npm install

# 2. Créer la base SQLite et appliquer les migrations
npm run db:migrate

# 3. Insérer les données de démonstration
npm run db:seed

# 4. Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

> Sous Windows PowerShell, si les scripts npm sont bloqués par la stratégie d'exécution, utilisez `npm.cmd` / `npx.cmd` (ex. `npm.cmd install`).

---

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production (après build) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Vérification TypeScript (`tsc --noEmit`) |
| `npm run validate:data` | Validation des données de démonstration + parité des traductions FR/EN |
| `npm run db:generate` | Génère le client Prisma |
| `npm run db:migrate` | Crée/applique les migrations Prisma |
| `npm run db:seed` | Réinsère les données de démonstration |
| `npm run db:studio` | Ouvre Prisma Studio |

`npx prisma db seed` fonctionne également (seed configuré dans `package.json`).

---

## Structure du projet

```
explore-algeria/
├─ app/                     # Routes App Router
│  ├─ layout.tsx            # Layout global (header, footer, providers)
│  ├─ page.tsx              # Accueil
│  ├─ destinations/         # Catalogue + [slug] dynamique
│  ├─ regions/ experiences/ culture/
│  ├─ planner/ favorites/ about/ contact/
│  ├─ api/contact/route.ts  # API de validation du formulaire
│  ├─ globals.css           # Styles globaux Tailwind
│  ├─ not-found.tsx loading.tsx sitemap.ts robots.ts
├─ components/
│  ├─ layout/               # Header, footer, hero de page
│  ├─ providers/            # Langue, favoris, planificateur
│  ├─ ui/                   # Icônes, boutons, cartes, composant Photo, visuels SVG de secours
│  ├─ home/ destinations/ regions/ experiences/ culture/ planner/ favorites/ about/ contact/
├─ data/                    # Données de démonstration (source de vérité)
│  ├─ destinations.ts regions.ts categories.ts experiences.ts culture.ts testimonials.ts
│  ├─ photos.ts             # Métadonnées photos, crédits, licences et associations
├─ lib/                     # i18n, stockage local, utilitaires, site URL
├─ prisma/
│  ├─ schema.prisma         # Modèle relationnel
│  ├─ seed.ts               # Seed depuis data/
│  └─ migrations/           # Migration initiale SQLite
├─ public/
│  ├─ favicon.svg
│  └─ images/               # 19 photos × 3 tailles (800 / 1600 / 1920 px)
├─ scripts/validate-data.ts # Contrôles d'intégrité + présence des images
├─ types/index.ts
└─ _legacy/                 # Ancienne version statique archivée
```

Les données (`data/`) sont séparées de la logique (`lib/`, providers) et de l'interface (`components/`, `app/`).

---

## Base de données

- Schéma : `prisma/schema.prisma`
- Développement : SQLite (`prisma/dev.db`, ignoré par Git)
- Seed : `prisma/seed.ts` lit les fichiers de `data/` (source de vérité) et remplit les tables `Region`, `Category`, `Destination`, `Attraction`, `Activity`, `Tip`, `UsefulInfo`, `Source`.

> L'interface publique lit les données TypeScript de `data/` pour un rendu déterministe et rapide. La base Prisma est pleinement initialisée et prête pour une bascule progressive des lectures vers la base (API ou Server Actions).

### Migration vers PostgreSQL

1. Dans `prisma/schema.prisma`, remplacer `provider = "sqlite"` par `provider = "postgresql"`.
2. Définir `DATABASE_URL` (ex. `postgresql://user:pass@host:5432/db`).
3. Supprimer l'ancienne migration SQLite et en créer une nouvelle :
   ```bash
   npx prisma migrate dev --name init_postgres
   npm run db:seed
   ```
4. Pour un déploiement serverless (Vercel), utiliser PostgreSQL : le système de fichiers SQLite n'est pas persistant.

---

## Modifier le contenu

Tout le contenu éditorial est centralisé dans `data/` :

- `data/destinations.ts` — fiches destinations (bilingue).
- `data/regions.ts` — 6 régions.
- `data/categories.ts` — 7 catégories.
- `data/experiences.ts` — 8 expériences.
- `data/culture.ts` — 7 entrées culture.
- `data/testimonials.ts` — témoignages **fictifs** (identifiés comme exemples).
- `data/photos.ts` — crédits, licences et associations photos (destinations, régions, expériences, culture).
- `public/images/` — photographies locales en 800, 1600 et 1920 px.
- `lib/i18n.ts` — tous les libellés d'interface FR/EN.

Après une modification des données :

```bash
npm run validate:data   # vérifie l'intégrité + la parité FR/EN
npm run db:seed         # resynchronise la base Prisma
```

---

## Ajouter une destination

1. Ouvrir `data/destinations.ts` et ajouter un objet conforme au type `Destination` :
   - `id` et `slug` **uniques** ;
   - `regionId` valide (`nord`, `est`, `ouest`, `centre`, `sud`, `sahara`) ;
   - `categories` valides (`plages`, `montagnes`, `desert`, `sites-historiques`, `patrimoine-culturel`, `villes`, `parcs-naturels`) ;
   - champs bilingues `{ fr, en }` complets ;
   - `sources` avec `url`, `isOfficial` et `verifiedAt` (`null` tant que non vérifié) ;
   - `coordinates: null` tant que les coordonnées ne sont pas vérifiées ;
   - `isDemo: true`.
2. Ajouter la photographie :
   - placer `slug-800.jpg`, `slug-1600.jpg` et `slug-1920.jpg` dans `public/images/` ;
   - ajouter une entrée dans `data/photos.ts` avec l'auteur, la licence, l'URL de licence et la page source.
   - Sans photo, le composant `Photo` affiche automatiquement l'illustration SVG de secours.
3. Lancer `npm run validate:data` (vérifie aussi la présence des 3 tailles).
4. Lancer `npm run db:seed` pour mettre à jour la base.
5. Rebuild (`npm run build`). La page `/destinations/<slug>` est générée automatiquement.

Pour ajouter une région, une catégorie ou une expérience, modifier le fichier correspondant dans `data/` (les libellés bilingues y sont inclus) et compléter `data/photos.ts` pour l'association d'image.

---

## Sources et vérification

Chaque fiche destination possède un tableau `sources` :

```ts
{
  label: "UNESCO — Casbah d'Alger",
  url: "https://whc.unesco.org/en/list/565",
  verifiedAt: null,      // null = non vérifiée
  isOfficial: true
}
```

Règles appliquées dans le projet :

- **Aucun tarif, horaire, disponibilité ou coordonnée inventé.**
- Les coordonnées restent `null` : la carte affiche une notice explicative au lieu d'une carte.
- `verifiedAt: null` est affiché « Non vérifiée ».
- Les contenus sont marqués « Contenu de démonstration ».
- Les sources officielles/institutionnelles sont privilégiées.
- Aucun faux témoignage réel, faux partenaire ou fausse évaluation.

---

## Photos et crédits

Les photographies proviennent de **Wikimedia Commons** et sont utilisées sous licence Creative Commons :

| Élément | Détail |
| --- | --- |
| Nombre | 19 photos : 13 destinations, 4 thèmes culture, 1 vue nocturne d'Alger, 1 palmeraie |
| Formats | JPEG, 800 / 1600 / 1920 px de large, générés localement depuis les fichiers sources |
| Licences | CC BY 4.0, CC BY-SA 2.0, CC BY-SA 3.0, CC BY-SA 4.0 |
| Attribution | Auteur, licence et lien source sur `/about#credits` et dans `data/photos.ts` |
| Utilisation | Affichage uniquement ; recadrage CSS sans modification du fichier |
| Disponibilité | Fichiers locaux : aucune requête vers Wikimedia au chargement du site |

Pour remplacer une photo : conserver la même clé (`alger`, `djanet`, etc.), remplacer les trois fichiers `public/images/<clé>-{800,1600,1920}.jpg`, puis mettre à jour les crédits dans `data/photos.ts`. Lancer `npm run validate:data` pour vérifier.

Les illustrations SVG (`ScenicVisual`) restent utilisées comme **secours automatique** en cas d'image manquante ou d'échec de chargement, ainsi que pour certains éléments décoratifs.

---

## Internationalisation et RTL

- Tous les libellés sont dans `lib/i18n.ts` (`dictionaries.fr` / `dictionaries.en`).
- Le type `Lang` vaut actuellement `"fr" | "en"`.
- `AppProviders` met à jour `document.documentElement.lang` et `dir`.
- La direction RTL est déjà gérée (`dir="rtl"` si la langue est `ar`).

Pour ajouter l'arabe :

1. Ajouter `ar` au type `Lang` et un dictionnaire `ar` complet (mêmes clés que `fr`).
2. Ajouter l'entrée dans `LANGUAGES` et les sélecteurs de langue.
3. Vérifier les styles pour le RTL (`dir="rtl"`, alignements, icônes directionnelles).

`npm run validate:data` compare les clés FR/EN : il aide à détecter les libellés manquants.

---

## Formulaire de contact

Le formulaire :

- valide les champs côté client **et** côté serveur (`app/api/contact/route.ts`) ;
- limite les requêtes (5/min par IP, en mémoire) ;
- affiche des messages de succès/erreur explicites.

**Aucun e-mail n'est réellement envoyé.** L'API renvoie `delivery: "not-configured"`. Pour activer un envoi réel :

1. Choisir un fournisseur (Resend, SMTP, etc.).
2. Ajouter les identifiants **uniquement côté serveur** via `.env` (voir `.env.example`).
3. Implémenter l'envoi dans `app/api/contact/route.ts`.
4. Ne jamais exposer de clé avec le préfixe `NEXT_PUBLIC_`.

---

## Sécurité et qualité

- Validation serveur des entrées (nom, e-mail, sujet autorisé, longueur du message).
- Limitation de débit simple sur l'API de contact.
- Aucun secret dans le code ni dans le client.
- Contenus fictifs explicitement identifiés.
- TypeScript strict, ESLint sans avertissement.
- Composants réutilisables, données centralisées, logique isolée.
- `localStorage` protégé par des accès `try/catch`.

---

## Tests effectués

Vérifications réellement exécutées :

| Commande / test | Résultat |
| --- | --- |
| `npm run validate:data` | OK — 13 destinations, 6 régions, 7 catégories, 8 expériences, 7 entrées culture, 19 photos, clés FR/EN alignées, 57 fichiers images présents |
| `npm run typecheck` | OK — aucune erreur TypeScript |
| `npm run lint` | OK — aucun avertissement/erreur ESLint |
| `npm run build` | OK — 28 routes générées (dont les 13 fiches destinations en SSG) |
| Serveur de production : routes principales | HTTP 200 (24 routes testées : pages, 13 fiches destinations, `sitemap.xml`, `robots.txt`) |
| 13 fiches destinations | HTTP 200, badge « Contenu de démonstration » et sources présents |
| 57 variantes d'images | HTTP 200 (`19 photos × 800 / 1600 / 1920 px`) |
| Intégration visuelle | Accueil sert `/images/alger-night-800.jpg` ; fiche Timimoun sert `/images/timimoun-800.jpg` et le lien « Crédits photos » |
| Layout headless Edge | 7 pages × 2 viewports (390 px / 1440 px) : aucun débordement horizontal (`scrollWidth <= innerWidth`) |
| Chargement des images | Toutes les images des 7 pages testées chargées (`naturalWidth > 0`), aucune image cassée |
| Route inexistante | HTTP 404 |
| `POST /api/contact` valide | HTTP 200, `delivery: "not-configured"` |
| `POST /api/contact` invalide | HTTP 422 |
| `sitemap.xml` | Contient les 13 liens de destinations |
| `robots.txt` | HTTP 200 |

**Non testé par automatisation navigateur** (implémenté et vérifié par compilation/types, mais à valider manuellement) :

- persistance réelle des favoris et voyages après rechargement ;
- réordonnancement des étapes et notes du planificateur ;
- filtres/tri/pagination au clic (Timimoun apparaît en page 3 du tri A→Z) ;
- bascule FR/EN et ouverture du menu mobile ;
- appréciation visuelle humaine des recadrages photos et de l'esthétique générale (un contrôle automatisé a vérifié l'absence de débordement et le chargement des images, pas la qualité artistique).

Checklist manuelle recommandée :

1. Ajouter des favoris, recharger la page → ils restent.
2. Créer un voyage, ajouter/réordonner/supprimer des étapes, saisir des notes, recharger → tout est conservé.
3. Sur `/destinations`, tester recherche, filtres, tri et pagination (vérifier Timimoun en page 3).
4. Basculer FR/EN et vérifier les libellés.
5. Tester le menu mobile et le formulaire de contact (cas valide et invalide).
6. Vérifier en mobile et desktop : hero d'accueil, cartes destinations, régions, expériences, culture, galerie d'une fiche destination, absence de débordement horizontal, et lisibilité de `/about#credits`.
7. Vérifier que `/about#credits` liste bien les 19 photos avec auteurs, licences et sources.

---

## Déploiement

- Build de production : `npm run build` puis `npm run start`.
- Sur Vercel/Netlify, définir `DATABASE_URL` vers une base **PostgreSQL** persistante et `NEXT_PUBLIC_SITE_URL` avec l'URL publique.
- Exécuter `npx prisma migrate deploy` lors du déploiement.
- Configurer un fournisseur d'e-mail si l'envoi réel du formulaire est souhaité.

---

## Limites connues

- Contenu **de démonstration**, non vérifié, sans données officielles.
- Les photographies sont des images **Creative Commons** de Wikimedia Commons, créditées ; elles illustrent les villes, régions ou thèmes et ne sont pas des visuels promotionnels officiels. Certaines peuvent ne pas représenter un site précis.
- Les crédits photos sont consultables sur `/about#credits`, avec un lien depuis le pied de page.
- Le formulaire de contact n'envoie pas d'e-mail sans configuration.
- La carte n'est pas affichée tant que les coordonnées ne sont pas vérifiées.
- Les interactions basées sur `localStorage` dépendent du navigateur (pas de synchronisation serveur/compte utilisateur).
- L'absence de débordement horizontal et le chargement des images ont été vérifiés automatiquement en headless ; l'appréciation visuelle fine des recadrages et de l'esthétique reste à faire manuellement.
- L'ancienne version statique est conservée dans `_legacy/` à titre d'archive.

---

© Explore Algeria — projet de démonstration. Aucun partenariat officiel.
# explore-algeria
