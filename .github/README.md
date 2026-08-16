# CI/CD — K&C Services

Automation that builds, checks, and ships the [ketc-services.com](https://ketc-services.com) website.

Aligned with the same supply-chain approach used for [zenora360.com](https://zenora360.com).

| Workflow | Purpose |
| -------- | ------- |
| `ci.yml` | Quality (lint, typecheck, tests, build), Gitleaks, Hadolint, SonarQube (when secrets exist) |
| `security.yml` | Trivy fs/config, CodeQL, ZAP (cron / manual) |
| `release.yml` | Build image → Trivy image → Harbor → Cosign keyless → SBOM → `release-image` artifact |
| `deploy.yml` | Cosign verify → SSH → digest or `docker load` → health / rollback → smoke |

## Identifiers

| Key | Value |
| --- | ----- |
| Image / container | `kc-services-web` |
| Internal port | `8080` |
| Sonar `projectKey` | `kc-services` |
| Public host | `ketc-services.com` |
| Proxy network | `web-proxy` (`PROXY_NETWORK`) |

## Secrets & variables

**Repository:** `HARBOR_*` · optional `SONAR_*` · `SLACK_WEBHOOK_URL`

**Environment `production`:** `DEPLOY_SSH_HOST` · `DEPLOY_SSH_USER` · `DEPLOY_SSH_PORT` · `DEPLOY_SSH_KEY` · `DEPLOY_APP_DIR` · `DEPLOY_SSH_KNOWN_HOSTS`

**Environment variables:** `PROXY_NETWORK` · `PUBLIC_BASE_HOST=ketc-services.com`

Reverse-proxy upstream: `kc-services-web:8080`.

## Operational notes

- Turn Harbor Cosign project policy OFF for keyless GitHub signatures (otherwise pulls may return 412 — fall back to the `release-image` artifact).
- Branch protection should require **CI summary** and **Security summary**.
- Never deploy the `latest` tag in production.
