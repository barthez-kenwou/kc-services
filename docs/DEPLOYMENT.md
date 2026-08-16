# Deployment — K&C Services

How the marketing site reaches production at [ketc-services.com](https://ketc-services.com).

## Target architecture

```text
Internet → Cloudflare (optional) → Reverse proxy (NPM / Traefik / Caddy)
         → Docker network web-proxy → kc-services-web:8080
Harbor (image@digest + Cosign) ──► Deploy via GitHub Actions (SSH)
```

- Container is **read-only**, runs as user `1001`
- Health check: `GET /health` → `OK`
- No host bind on `:80` for the app when the reverse proxy already owns 80/443
- Production deploys by **digest** only (`latest` is rejected)

## First production setup

1. Create the Harbor project and robot account. Keep Cosign project policy **OFF** if you use keyless GitHub signatures.
2. Configure repository secrets and the GitHub `production` environment (see root [README](../README.md) and [pipeline notes](../.github/README.md)).
3. On the VPS: Docker, shared network `web-proxy`, app directory `DEPLOY_APP_DIR`, SSH user in the `docker` group.
4. Point the reverse proxy upstream to `kc-services-web:8080`.
5. Protect `main` with **CI summary** and **Security summary** checks.
6. Push to `main` → Release → automatic Deploy.

## Rollback

`deploy/remote-deploy.sh` keeps the previous image and restores it if `/health` fails after the switch.

## Smoke tests

`deploy/smoke-test.sh` checks container health, connectivity from the proxy network, and public HTTPS (best-effort).

## Secrets checklist

### Repository

- `HARBOR_REGISTRY` · `HARBOR_PROJECT` · `HARBOR_USERNAME` · `HARBOR_PASSWORD`
- Optional: `SONAR_HOST_URL` · `SONAR_TOKEN` · `SLACK_WEBHOOK_URL`

### GitHub environment `production`

- `DEPLOY_SSH_HOST` · `DEPLOY_SSH_USER` · `DEPLOY_SSH_PORT` · `DEPLOY_SSH_KEY`
- `DEPLOY_APP_DIR` (e.g. `/opt/kc-services`)
- `DEPLOY_SSH_KNOWN_HOSTS` (from `ssh-keyscan -p PORT HOST`)
- Variables: `PROXY_NETWORK=web-proxy` · `PUBLIC_BASE_HOST=ketc-services.com`

## Local Docker preview

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build
curl -fsS http://127.0.0.1:8080/health   # OK
```

Container name: `kc-services-web` on port **8080** (TLS is handled by the reverse proxy in production).
