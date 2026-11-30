# Refonte claire du portfolio — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remplacer le thème sombre « cyber » par un thème clair monochrome (Inter), Lighthouse 100 sur les 4 catégories.

**Architecture:** Les tokens Tailwind v4 (`@theme inline` dans `app/globals.css`) gardent leurs noms (`background`, `surface`, `panel`, `wire`, `foreground`, `dim`, `ghost`, `primary`) mais changent de valeur ; les composants UI sont renommés/restylés ; chaque section est nettoyée des classes cyber (`clip-cyber`, `grid-bg`, glows, `uppercase tracking-widest`, `text-white` sur fond clair).

**Tech Stack:** Next.js 16.2 (App Router), React 19, Tailwind CSS v4, `next/font/google`, lucide-react.

**Spec:** `docs/superpowers/specs/2026-11-29-light-redesign-design.md`

**Validation (pas de framework de test dans le repo) :** `npm run lint`, `npm run build`, puis Lighthouse CLI sur `npm run start`.

---

## Conventions de style à appliquer partout

| Avant (cyber)                                   | Après (clair)                                   |
|-------------------------------------------------|-------------------------------------------------|
| `clip-cyber`, `clip-cyber-lg`                   | `rounded-lg` (boutons) / `rounded-xl` (cartes)  |
| `grid-bg`, radial-gradient rouge, `textShadow`  | supprimé                                        |
| `shadow-[...rgba(255,45,85...)]`                | supprimé                                        |
| `hover:border-primary/40`                       | `hover:border-neutral-400`                      |
| `text-primary` sur texte décoratif              | `text-foreground` ou `text-dim`                 |
| `bg-primary/10 border-primary/30` (pastilles)   | `bg-panel border-wire`                          |
| `uppercase tracking-widest` sur titres/liens    | casse normale, `tracking-tight` sur titres      |
| labels d'eyebrow `text-xs uppercase tracking-[0.3em] text-primary` | `text-sm font-medium text-dim` |
| `font-extrabold`                                | `font-semibold` (titres) / `font-bold` (h1)     |
| `text-xs` pour paragraphes                      | `text-sm` minimum                               |
| `text-red-400` (erreurs)                        | `text-red-700` (contraste AA sur blanc)         |
| icônes décoratives sans `aria-hidden`           | `aria-hidden="true"`                            |

---

### Task 1: Tokens, typo et CSS global

**Files:** Modify `app/globals.css` (réécriture), `app/layout.tsx`

- [ ] Réécrire `globals.css` : tokens clairs de la spec, `--font-sans: var(--font-inter), system-ui, sans-serif`, `--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace`; body `#fafafa`/`#171717`, `line-height:1.6`; `::selection` gris; `:focus-visible { outline:2px solid #171717; outline-offset:2px; border-radius:4px }`; titres `letter-spacing:-0.02em`; garder `fade-in`, `fade-in-up` (translateY 12px, 0.5s) et `prefers-reduced-motion`. Supprimer glows, clips, grid-bg, scrollbar, `backface-visibility`, `content-visibility`, `image-rendering`, `backdrop-premium`, progress/shimmer/bounce.
- [ ] `layout.tsx` : remplacer Be_Vietnam_Pro + Geist_Mono par `Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' })`; `<html className={inter.variable}>`; skip link `focus:bg-foreground focus:text-white focus:rounded-md`; ajouter `themeColor: '#fafafa'` au viewport.
- [ ] `npm run build` → OK attendu (les sections compilent encore).

### Task 2: Composants UI

**Files:** Create `components/ui/Button.tsx`, `components/ui/Card.tsx`; Delete `components/ui/CyberButton.tsx`, `components/ui/CyberCard.tsx`, `hooks/useTypewriter.ts`; Modify `ProgressBar.tsx`, `SectionTitle.tsx`, `Badge.tsx`

- [ ] `Button` : même API que `CyberButton` (`href`, `onClick`, `variant`, `size`, `type`, `disabled`, `download`, `className`), composant serveur (pas de `'use client'`). Base `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors`. Tailles `sm: h-9 px-3 text-sm`, `md: h-10 px-4 text-sm`, `lg: h-11 px-5 text-base`. Variantes `primary: bg-foreground text-white hover:bg-neutral-700`, `outline: border border-wire bg-surface text-foreground hover:border-neutral-400`, `ghost: text-dim hover:text-foreground hover:bg-panel`.
- [ ] `Card` : `as`, `size`, `hover`, `className`; `rounded-xl border border-wire bg-surface`, hover `hover:border-neutral-300 hover:shadow-sm`. Pas de coins décoratifs.
- [ ] `ProgressBar` : `role="progressbar"` + `aria-valuenow/min/max` + `aria-label`, piste `h-1.5 rounded-full bg-wire`, barre `bg-foreground` à `width: value%` statique, niveau en `text-xs text-dim`.
- [ ] `SectionTitle` : `h2 text-3xl sm:text-4xl font-semibold tracking-tight`, description `text-dim text-lg max-w-2xl`, marge `mb-12`, pas de séparateurs décoratifs.
- [ ] `Badge` : `rounded-md px-2 py-0.5 text-xs font-medium`; `default`/`tech` = `bg-panel text-dim border border-wire`, `outline` = `border border-wire text-foreground`.

### Task 3: Navbar et Footer

**Files:** Modify `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`

- [ ] Navbar : logo texte `Eloi Charly` `font-semibold`, sans icône Zap; header `bg-background/90 backdrop-blur border-b border-wire` quand scrollé; liens `text-sm text-dim hover:text-foreground`, actif `text-foreground font-medium`; CTA = `Button size="sm"`; bouton mobile `h-10 w-10` avec icônes `aria-hidden`; menu mobile `bg-background`, liens `text-xl font-medium`, sans coins décoratifs.
- [ ] Footer : logo texte, liens icônes `p-2 text-dim hover:text-foreground`, `<nav aria-label>` au lieu de `div role="navigation"`, copyright `text-sm text-dim`.

### Task 4: Hero

**Files:** Modify `components/sections/HeroSection.tsx`

- [ ] Retirer `'use client'`, `useTypewriter`, `grid-bg`, indicateur Scroll. Mise en page alignée à gauche, `max-w-5xl`, `min-h-[90vh]`.
- [ ] Ordre : eyebrow `Développeur Full Stack · Antananarivo` (`text-dim`), `h1` `Eloi Charly` (`text-5xl sm:text-6xl font-bold tracking-tight`, **sans classe d'animation**), paragraphe statique `PHP · Symfony · Laravel · API Platform · React · Next.js` en `text-lg text-dim`, boutons `Button` (primary/outline/ghost), liens sociaux, stats (`text-3xl font-semibold text-foreground`, label `text-sm text-dim`).

### Task 5: Sections About, Skills, Experience

**Files:** Modify `AboutSection.tsx`, `SkillsSection.tsx`, `ExperienceSection.tsx`

- [ ] About : `Card` remplace `CyberCard`; `strong` en `text-foreground font-semibold`; numéros `text-sm font-mono text-ghost`; `h4` → `h3`; texte `text-sm`; supprimer import `Clock` inutilisé.
- [ ] Skills : retirer `grid-bg`; onglets `rounded-lg h-9 px-3 text-sm`, actif `bg-foreground text-white`, inactif `bg-surface border border-wire text-dim`; `aria-pressed` sur chaque onglet.
- [ ] Experience : ligne `bg-wire`, point `rounded-full bg-foreground ring-4 ring-background`; carte `rounded-xl`; métriques `bg-panel border-wire rounded-lg`, chiffre `text-xl font-semibold text-foreground`; badge « Actuel » neutre; textes `text-sm`.

### Task 6: Sections Projects, Services, Education, Contact

**Files:** Modify `ProjectsSection.tsx`, `ServicesSection.tsx`, `EducationSection.tsx`, `ContactSection.tsx`

- [ ] Projects : cartes `rounded-xl overflow-hidden`; retirer overlay dégradé et `textShadow`; placeholder sans image = `bg-panel` avec initiales `text-ghost`; lien GitHub des « autres projets » avec `aria-label`; `h4` → `h3`; textes `text-sm`.
- [ ] Services : retirer `grid-bg` et coins; icône dans `rounded-lg bg-panel border border-wire`; puces `rounded-full bg-ghost`; CTA `Button`.
- [ ] Education : `Card`; pastilles icônes neutres; `h4` → `h3`; encart GitHub `bg-panel border-wire rounded-xl`.
- [ ] Contact : retirer glow radial; icônes `text-dim`; loader neutre; citation `border-l-2 border-wire`.

### Task 7: Formulaire, page projet, erreurs

**Files:** Modify `features/contact/ContactForm.tsx`, `app/projects/[slug]/page.tsx`, `app/error.tsx`, `app/not-found.tsx`

- [ ] ContactForm : `Button`; inputs `rounded-lg bg-surface border-wire focus:border-foreground focus:ring-2 focus:ring-neutral-200`; labels `text-sm font-medium text-foreground` en casse normale; erreurs `text-red-700` liées via `aria-describedby`; succès en `rounded-xl border-wire bg-surface`; honeypot conservé.
- [ ] Page projet : retirer gradient, `textShadow`, `clip-cyber*`; h1 `font-bold tracking-tight` casse normale; h2 `text-lg font-semibold`; boutons via `Button`.
- [ ] error / not-found : retirer `grid-bg` et `textShadow`; code `text-7xl font-bold text-foreground`; bouton/lien `Button`.

### Task 8: Vérification

- [ ] `grep -rE "Cyber|glow|clip-cyber|grid-bg|255,45,85|ff2d55|useTypewriter" app components features hooks` → aucun résultat.
- [ ] `npm run lint` → 0 erreur. `npm run build` → succès.
- [ ] `npm run start` puis `npx lighthouse http://localhost:3000 --preset=desktop` et en mobile (par défaut) → 100 ×4 ; corriger et relancer tant qu'un audit échoue. Vérifier aussi `/projects/<slug>`.
