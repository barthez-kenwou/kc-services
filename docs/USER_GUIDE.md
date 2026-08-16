# Guide utilisateur — Mettre à jour le site K&C Services

> Document destiné aux **personnes non développeuses** (équipe communication, direction). Pour chaque modification listée ici, un développeur peut appliquer le changement en quelques minutes.

## 1. Changer un numéro de téléphone, un email ou une adresse

**Fichier :** `src/data/site.ts`

Tout est centralisé dans un seul fichier. Une seule modification met à jour :

- Le footer
- La page Contact
- Les liens WhatsApp
- Les mentions légales
- Les données structurées (SEO, Google)

## 2. Modifier les réseaux sociaux

**Fichier :** `src/data/site.ts` → bloc `socials`

```ts
socials: {
  facebook:  "https://www.facebook.com/kcservices",
  instagram: "https://www.instagram.com/kcservices",
  linkedin:  "https://www.linkedin.com/company/kcservices",
  youtube:   "https://www.youtube.com/@kcservices",
}
```

## 3. Mettre à jour l'organigramme (équipe)

**Fichier :** `src/data/about.ts`

- `ORG_DIRECTOR` : nom + rôle du dirigeant.
- `ORG_POLES` : liste des pôles, chacun avec un `lead` (responsable) et des `members` (équipe).

Format d'un membre : `{ name: "Prénom Nom", role: "Fonction" }`.

> ✅ Les noms doivent suivre la **capitalisation classique** (« Tchio Djoumessi Arnold Landry ») et non TOUT EN MAJUSCULES.

## 4. Ajouter ou modifier un service

**Fichier :** `src/data/services.ts`

Chaque service contient titre, description, icône, et éventuellement des sous-prestations.

## 5. Ajouter une réalisation / un projet

**Fichier :** `src/data/projects.ts`

Pour les images de couverture (placeholders vidéo), les placer dans `src/assets/real/` puis les importer dans `projects.ts`.

## 6. Modifier les mentions légales / politique de confidentialité

**Fichiers :**

- `src/pages/MentionsLegales.tsx`
- `src/pages/Confidentialite.tsx`

Les valeurs juridiques (RCCM, NIU, capital, hébergeur) sont dans `src/data/site.ts` → `legal`.

## 7. Optimiser le référencement (SEO)

### Tags globaux (titre du site, description, image de partage)

**Fichier :** `index.html`

### Tags par page

Chaque page utilise le composant `<Seo title="…" description="…" path="/…" />`. Modifier le titre ou la description d'une page = éditer cette balise dans le fichier de la page concernée (`src/pages/*.tsx`).

### Sitemap (liste des pages indexées par Google)

**Fichier :** `public/sitemap.xml`

## 8. Accessibilité IA / LLM

Le fichier `public/llms.txt` est un résumé du site destiné aux assistants IA (ChatGPT, Claude, Perplexity…). Le maintenir à jour si l'offre change.

Le fichier `public/robots.txt` autorise les crawlers IA — ne pas le modifier sans raison.

## 9. Demander un changement

Pour toute modification non listée ici (nouvelle section, refonte visuelle, nouvelle page…), créer un ticket à l'équipe technique en précisant :

- L'objectif (ex. « ajouter une section témoignages clients »).
- Le contenu (textes, images).
- La page concernée.

## 10. Mise en ligne

Chaque modification poussée sur la branche `main` est :

1. Vérifiée automatiquement (tests, build).
2. Déployée automatiquement sur le serveur de production.

Délai moyen : **5 à 10 minutes** après le push.
