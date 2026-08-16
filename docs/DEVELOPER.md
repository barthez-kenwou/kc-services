# Developer guide — K&C Services website

Technical notes for engineers working on the [ketc-services.com](https://ketc-services.com) marketing site.

## Product context

This app is the agency’s public showcase: services, portfolio, about, and contact. Prefer clear content updates and stable UX over speculative architecture.

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS + a focused set of UI primitives (shadcn-style)
- Static production build served by nginx on port `8080`

## Commands

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
npm run ci
```

Package manager: **npm** (`package-lock.json`).

## Useful layout

| Path | Role |
| ---- | ---- |
| `src/pages` | Route-level pages |
| `src/components/sections` | Marketing sections (home, services, about…) |
| `src/data` | Content source of truth (site, services, projects, about) |
| `src/components/ui` | Shared UI primitives in use |
| `public/` | Favicon, media, `og-cover.jpg`, `llms.txt`, sitemap |
| `.github/` · `deploy/` | CI/CD and remote deploy scripts |

## Before opening a PR

`npm run ci` must stay green. GitHub CI runs the same gate via `reusable-quality.yml`.

## Related docs

- [User guide](USER_GUIDE.md) — content updates without deep code changes
- [Deployment](DEPLOYMENT.md) — production architecture
- [Pipeline](../.github/README.md) — workflows and secrets
