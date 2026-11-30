# Refonte claire et professionnelle du portfolio

## Objectif

Remplacer le thème sombre « cyber » (rouge néon, glows, coins coupés) par un thème clair, monochrome et sobre, en conservant toutes les sections et le contenu. Cible : 100/100 sur les 4 catégories Lighthouse (Performance, Accessibilité, Bonnes pratiques, SEO), mobile et desktop.

## Périmètre

- Style uniquement : aucune section ajoutée/supprimée, aucun changement de contenu (`constants/data.ts`).
- Pas de mode sombre.

## Design tokens (`app/globals.css`, `@theme inline`)

Les noms de tokens existants sont conservés pour limiter les changements dans les sections ; seules les valeurs changent.

| Token        | Valeur    | Usage                                   |
|--------------|-----------|-----------------------------------------|
| background   | `#fafafa` | fond de page                            |
| surface      | `#ffffff` | cartes                                  |
| panel        | `#f4f4f5` | blocs secondaires, badges               |
| wire         | `#e5e5e5` | bordures                                |
| foreground   | `#171717` | texte principal                         |
| dim          | `#525252` | texte secondaire (≈7.8:1 sur #fafafa)   |
| ghost        | `#6b6b6b` | texte discret (≥5:1 sur #fafafa)        |
| primary      | `#171717` | accent : boutons pleins, liens actifs   |

Tout texte doit atteindre 4.5:1 minimum (WCAG AA). Aucune couleur rouge/néon ne subsiste.

## Typographie

- Inter (variable, `next/font/google`, subset latin, `display: swap`) comme unique police. Geist Mono et Be Vietnam Pro sont supprimés ; `--font-mono` pointe sur la pile système monospace.
- Titres : graisse 600–700, casse normale (plus de `uppercase` sur les titres), `letter-spacing: -0.02em`.
- Corps : 16–18px, `line-height: 1.6`.

## Composants

- `CyberButton` → `Button` (`components/ui/Button.tsx`) : `rounded-lg`, variantes `primary` (fond noir, texte blanc), `outline` (bordure grise, texte noir), `ghost` (texte gris, fond au survol). Pas de scale, pas de glow, pas d'uppercase.
- `CyberCard` → `Card` (`components/ui/Card.tsx`) : fond blanc, bordure `wire`, `rounded-xl`, survol = bordure plus foncée. Coins décoratifs supprimés.
- `ProgressBar` : barre grise foncée sur fond `wire`, sans shimmer ni animation de remplissage.
- `SectionTitle`, `Badge` : restylés sobrement (séparateurs fins gris, badges neutres).
- `useTypewriter` supprimé ; le sous-titre du hero devient un texte statique.

## Nettoyage CSS

Supprimer : `glow-red*`, `clip-cyber*`, `grid-bg`, scrollbar personnalisée, `* { backface-visibility }`, `content-visibility` sur `section`/`img`, `image-rendering`, animations progress/shimmer/bounce. Conserver un `fade-in` léger et le bloc `prefers-reduced-motion`.

## Performance et accessibilité

- Le contenu du hero (dont le `h1`, candidat LCP) n'est pas rendu avec `opacity: 0` initial.
- Focus visible : `outline: 2px solid #171717; outline-offset: 2px`.
- Vérifier : hiérarchie des titres, noms accessibles des liens/boutons, `aria-hidden` sur les icônes décoratives, cibles tactiles ≥ 24px.
- Toutes les sections, pages d'erreur, 404, page projet et formulaire de contact sont restylées.

## Validation

1. `npm run lint` et `npm run build` passent.
2. Lighthouse (mobile + desktop) sur `next start` : 100 dans les 4 catégories ; corriger tout audit en échec.
3. Recherche finale : aucune occurrence de `Cyber`, `glow`, `clip-cyber`, `grid-bg`, `255,45,85`, `ff2d55`.

## Optimisations ajoutées pendant l'implémentation

- `experimental.inlineCss: true` (CSS Tailwind inliné, plus de requête CSS bloquante).
- Formulaire de contact (react-hook-form + zod) monté uniquement à l'approche de la section (`features/contact/LazyContactForm.tsx`).
- `tailwind-merge` exclu du bundle client initial : les composants chargés côté client utilisent `clsx`.
- `<Analytics />` / `<SpeedInsights />` rendus uniquement sur Vercel (`process.env.VERCEL`), évitant des 404 console hors Vercel.
