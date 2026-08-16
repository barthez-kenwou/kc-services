# User guide — Updating the K&C Services website

Guide for **non-developers** (communications, marketing, leadership). For each change below, a developer can apply the update in a few minutes.

## 1. Change a phone number, email, or address

**File:** `src/data/site.ts`

All contact details live in one place. Editing this file updates:

- The footer
- The Contact page
- WhatsApp links
- Legal notices
- Structured data (SEO / Google)

## 2. Update social networks

**File:** `src/data/site.ts` → `socials` block

```ts
socials: {
  facebook:  "https://www.facebook.com/kcservices",
  instagram: "https://www.instagram.com/kcservices",
  linkedin:  "https://www.linkedin.com/company/kcservices",
  youtube:   "https://www.youtube.com/@kcservices",
}
```

## 3. Update the organisation chart (team)

**File:** `src/data/about.ts`

- `ORG_DIRECTOR` — director name and role
- `ORG_POLES` — business units, each with a `lead` and `members`

Member format: `{ name: "First Last", role: "Title" }`.

Use standard capitalisation (e.g. “Tchio Djoumessi Arnold Landry”), not ALL CAPS.

## 4. Add or edit a service

**File:** `src/data/services.ts`

Each service includes a title, description, icon, and optional sub-offers.

## 5. Add a project / realisation

**File:** `src/data/projects.ts`

Place cover images in `src/assets/real/`, then import them in `projects.ts`.

## 6. Legal notice & privacy policy

**Files:**

- `src/pages/MentionsLegales.tsx`
- `src/pages/Confidentialite.tsx`

Legal entity fields (RCCM, NIU, capital, host) are in `src/data/site.ts` → `legal`.

## 7. SEO

### Global tags (site title, description, share image)

**File:** `index.html`

### Per-page tags

Each page uses `<Seo title="…" description="…" path="/…" />`. Edit that component in the relevant page under `src/pages/*.tsx`.

### Sitemap

**File:** `public/sitemap.xml`

## 8. AI / LLM discoverability

`public/llms.txt` is a curated summary of the site for AI assistants (ChatGPT, Claude, Perplexity, and similar tools). Keep it aligned when the offer or key pages change.

`public/robots.txt` allows AI crawlers — do not change it without a clear reason.

## 9. Request a change not listed here

Open a ticket for the technical team with:

- Goal (e.g. “add a client testimonials section”)
- Content (copy, images)
- Target page

## 10. Going live

Changes pushed to `main` are:

1. Checked automatically (tests, build)
2. Deployed automatically to production

Typical delay: **5–10 minutes** after the push.
