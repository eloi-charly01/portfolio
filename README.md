# Portfolio — Eloi Charly

Portfolio professionnel de **RANDRIAMIHAINGO Herinandrianina Eloi Charly**, développeur Full Stack PHP (Symfony, Laravel) & Next.js basé à Antananarivo, Madagascar.

## Stack technique

- **Framework** : Next.js 16 (App Router) + React 19
- **Langage** : TypeScript (strict)
- **Styles** : Tailwind CSS 4
- **Formulaire** : React Hook Form + Zod
- **Email** : Resend (route API `/api/contact`)
- **Icônes** : Lucide React
- **Hébergement** : Vercel

## Structure du projet

```
app/                  Pages (App Router), route API contact, sitemap, robots
components/
  layout/             Navbar, Footer
  sections/           Sections de la page d'accueil (Hero, About, Skills…)
  ui/                 Composants réutilisables (CyberButton, Badge…)
constants/data.ts     Contenu du portfolio (expériences, projets, compétences)
features/contact/     Formulaire de contact
lib/                  Utilitaires (cn, SITE_URL)
public/
  cv/                 CV téléchargeable (PDF)
  projects/           Captures d'écran des projets
types/                Types TypeScript partagés
```

## Développement local

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev
```

### Variables d'environnement

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com/api-keys) pour le formulaire de contact |
| `CONTACT_EMAIL` | Adresse de réception des messages |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (SEO, sitemap, OpenGraph) |

## Déploiement (Vercel)

1. Importer le dépôt sur [vercel.com](https://vercel.com)
2. Renseigner les variables d'environnement ci-dessus dans *Settings → Environment Variables*
3. Chaque push sur `master` déclenche un déploiement automatique

## Mise à jour du contenu

- **Textes / projets / expériences** : [constants/data.ts](constants/data.ts)
- **CV** : remplacer `public/cv/eloi-charly-cv.pdf`
- **Captures projets** : déposer dans `public/projects/` puis renseigner le champ `image` du projet dans `data.ts`
