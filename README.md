# K&C Services

[![CI](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/ci.yml)
[![Security](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/security.yml/badge.svg)](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/security.yml)
[![Release](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/release.yml/badge.svg)](https://github.com/Barthez-Organisation/impact-studio-pro/actions/workflows/release.yml)

Site vitrine **K&C Services** — [ketc-services.com](https://ketc-services.com)

Stack : Vite + React + TypeScript → image nginx → Harbor → Cosign → deploy par digest sur VPS (réseau `web-proxy`).

## Pipeline DevSecOps

Colonne vertébrale alignée sur le kit [supply-chain-pipeline](https://github.com/barthez-kenwou/supply-chain-pipeline) / ZENORA :

| Workflow | Rôle |
| -------- | ---- |
| `ci.yml` | Qualité (lint, typecheck, tests, build), Gitleaks, Hadolint, SonarQube (si secrets) |
| `security.yml` | Trivy fs/config, CodeQL, ZAP (cron / manuel) |
| `release.yml` | Build image → Trivy image → push Harbor → Cosign → SBOM → artifact `release-image` |
| `deploy.yml` | Verify Cosign → SSH → pull digest ou `docker load` → health / rollback → smoke |

Détail secrets & diagrammes : [`.github/README.md`](.github/README.md) · [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## Développement local

```bash
npm ci
npm run dev          # http://localhost:8080
npm run ci           # lint + format + typecheck + test + build
```

### Image Docker locale

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build
curl -fsS http://127.0.0.1:8080/health   # OK
```

Conteneur : `kc-services-web` sur le port **8080** (TLS géré par le reverse proxy en prod).

## Production — secrets à configurer

### Repo

- `HARBOR_REGISTRY` · `HARBOR_PROJECT` · `HARBOR_USERNAME` · `HARBOR_PASSWORD`
- Optionnel : `SONAR_HOST_URL` · `SONAR_TOKEN` · `SLACK_WEBHOOK_URL`

### Environment GitHub `production`

- `DEPLOY_SSH_HOST` · `DEPLOY_SSH_USER` · `DEPLOY_SSH_PORT` · `DEPLOY_SSH_KEY`
- `DEPLOY_APP_DIR` (ex. `/opt/kc-services`)
- `DEPLOY_SSH_KNOWN_HOSTS` (`ssh-keyscan -p PORT HOST`)
- Vars : `PROXY_NETWORK=web-proxy` · `PUBLIC_BASE_HOST=ketc-services.com`

Upstream proxy : `kc-services-web:8080` sur le réseau Docker partagé.

## Analytics

Plausible self-hosted (`analytics.zenora360.com`) injecté dans `index.html`. CSP nginx autorise ce domaine.

## Licence / auteur

Projet K&C Services — livraison DevSecOps par [Barthez Kenwou](https://barthez-kenwou.dev/).
