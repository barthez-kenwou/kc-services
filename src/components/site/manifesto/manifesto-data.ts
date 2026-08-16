export interface ManifestoPillar {
  n: string;
  label: string;
  body: string;
}

export const MANIFESTO_WORDS = ["Stratégie.", "Créativité.", "Précision.", "Impact."] as const;

export const MANIFESTO_PILLARS: readonly ManifestoPillar[] = [
  {
    n: "01",
    label: "Penser",
    body: "Avant chaque pixel, chaque plan, chaque mot — une stratégie qui répond à un objectif business clair.",
  },
  {
    n: "02",
    label: "Créer",
    body: "L'audace d'un studio créatif. La rigueur d'une agence performance. Aucun compromis sur l'exécution.",
  },
  {
    n: "03",
    label: "Mesurer",
    body: "Engagement, conversion, ROI. Vous savez exactement ce que votre investissement génère.",
  },
  {
    n: "04",
    label: "Faire grandir",
    body: "Chaque livrable est conçu pour servir la trajectoire long terme de votre marque.",
  },
];

export const MANIFESTO_TICKER = [
  "Strategy first",
  "Cinema-grade production",
  "Made in Yaoundé",
  "Data-driven creativity",
  "Brand performance",
  "Audiovisual excellence",
] as const;
