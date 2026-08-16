# Déploiement — K&C Services

## Architecture cible

```text
Internet → Cloudflare (optionnel) → Reverse proxy (NPM/Traefik/Caddy)
         → docker network web-proxy → kc-services-web:8080
Harbor (image@digest + Cosign) ──► Deploy GitHub Actions (SSH)
```

- Conteneur **read-only**, user `1001`, health `GET /health` → `OK`
- Pas de bind hôte `:80` sur l’app si le proxy tient déjà 80/443
- Prod = digest ; `latest` refusé

## Remplacement de l’ancienne pipeline

L’ancienne chaîne (GHCR + `scripts/deploy.sh` + workflows CI/deploy ad hoc) a été **retirée**.  
Remplacée par la colonne DevSecOps Harbor / Cosign / digest (kit supply-chain).

## Première mise en service

1. Créer le projet Harbor + robot account ; Cosign project policy **OFF** si signatures keyless GitHub.
2. Configurer les secrets repo + environment `production` (voir README racine).
3. Sur le VPS : Docker, réseau `web-proxy`, répertoire `DEPLOY_APP_DIR`, user SSH dans le groupe `docker`.
4. Proxy : upstream `kc-services-web:8080`.
5. Branch protection : checks **CI summary** + **Security summary**.
6. Push `main` → Release → Deploy auto.

## Rollback

Le script `deploy/remote-deploy.sh` conserve l’image précédente et restaure si `/health` échoue après bascule.

## Smoke

`deploy/smoke-test.sh` : health conteneur + curl depuis le réseau proxy + HTTPS public best-effort.
