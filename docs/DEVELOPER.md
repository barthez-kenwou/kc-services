# Guide développeur — K&C Services

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind + composants UI (sous-ensemble shadcn)
- Build statique servi par nginx (`:8080`) en production

## Commandes

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
npm run ci
```

Gestionnaire de paquets : **npm** (`package-lock.json`). Bun n’est plus utilisé dans la CI.

## Structure utile

- `src/pages` · `src/components/sections` — contenu métier
- `src/components/ui` — primitives UI réellement utilisées
- `public/` — favicon, vidéos, `og-cover.jpg`, `llms.txt`
- `.github/` + `deploy/` — pipeline DevSecOps

## Qualité avant PR

`npm run ci` doit rester vert. La CI GitHub exécute le même gate via `reusable-quality.yml`.
