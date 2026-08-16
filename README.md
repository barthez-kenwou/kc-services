# K&C Services

**Digital marketing, branding & audiovisual production — Yaoundé, Cameroon**

[![Website](https://img.shields.io/badge/website-ketc--services.com-0B1F3A?style=flat)](https://ketc-services.com)
[![CI](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/ci.yml)

[ketc-services.com](https://ketc-services.com) is the official website of **K&C Services**, an agency that helps African brands grow through strategic communication, impactful video production, podcasting, and digital campaigns.

## What this project is

This repository powers the public marketing site for K&C Services — a corporate showcase that presents the agency’s offer, portfolio, team, and contact channels.

| Area | What visitors find |
| ---- | ------------------ |
| **Home** | Positioning, expertises, trust signals, and a clear path to contact |
| **Services** | Marketing & communication, audiovisual production, and related offers |
| **Portfolio** | Selected projects and realisations |
| **About** | Agency story, organisation, and values |
| **Contact** | Phone, email, WhatsApp, and enquiry form |

Live site: **[https://ketc-services.com](https://ketc-services.com)**

## Who it’s for

- **Prospects & clients** discovering the agency and requesting a quote
- **Partners** reviewing the brand presence and portfolio
- **Internal teams** updating content (services, projects, contact details)

## Quick start (local preview)

```bash
npm ci
npm run dev          # http://localhost:8080
```

Full quality gate before opening a PR:

```bash
npm run ci           # lint · format · typecheck · test · build
```

## Documentation

| Guide | Audience |
| ----- | -------- |
| [User guide](docs/USER_GUIDE.md) | Content & communication teams — update texts, contacts, SEO |
| [Developer guide](docs/DEVELOPER.md) | Engineers — stack, structure, local workflow |
| [Deployment](docs/DEPLOYMENT.md) | Ops — production architecture and release flow |
| [CI/CD pipeline](.github/README.md) | Platform — workflows, secrets, and deploy identifiers |

## Stack (at a glance)

Vite · React · TypeScript · Tailwind — static build served by nginx.

## Licence / credit

K&C Services · Site delivery by [Barthez Kenwou](https://barthez-kenwou.dev/).
