# Pipeline DevSecOps — K&C Services

Colonne vertébrale OCI pour [ketc-services.com](https://ketc-services.com)  
(même doctrine que [zenora360.com](https://zenora360.com) / kit supply-chain).

| Workflow | Rôle |
| -------- | ---- |
| `ci.yml` | Qualité Node (lint, typecheck, tests, build), Gitleaks, Hadolint, Sonar (si secrets) |
| `security.yml` | Trivy fs/config (bloquant), CodeQL JS/TS, ZAP baseline (cron / manuel) |
| `release.yml` | Build image → Trivy image → Harbor → Cosign keyless → SBOM → artifact `release-image` |
| `deploy.yml` | Cosign verify → SSH → digest ou `docker load` → health / rollback → smoke |

## Identifiants

| Clé | Valeur |
| --- | ------ |
| `IMAGE_NAME` / conteneur | `kc-services-web` |
| Port interne | `8080` |
| Sonar `projectKey` | `kc-services` |
| Public | `ketc-services.com` |
| Réseau proxy | `web-proxy` (var `PROXY_NETWORK`) |

## Secrets

**Repo :** `HARBOR_*` · optionnel `SONAR_*` · `SLACK_WEBHOOK_URL`  

**Environment `production` :** `DEPLOY_SSH_HOST` · `DEPLOY_SSH_USER` · `DEPLOY_SSH_PORT` · `DEPLOY_SSH_KEY` · `DEPLOY_APP_DIR` · `DEPLOY_SSH_KNOWN_HOSTS`  

**Vars environment :** `PROXY_NETWORK` · `PUBLIC_BASE_HOST=ketc-services.com`

Upstream reverse proxy : `kc-services-web:8080`.

## Notes ops

- Harbor Cosign project policy OFF si signatures keyless GitHub (sinon pulls 412 → artifact `release-image`).
- Branch protection : **CI summary** + **Security summary**.
- Ne jamais déployer `latest`.
