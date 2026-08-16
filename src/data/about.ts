export const PILLARS = [
  {
    k: "Vision",
    t: "Devenir une référence incontournable en Afrique centrale dans la création de contenus marketing et audiovisuels à haute valeur ajoutée.",
  },
  {
    k: "Mission",
    t: "Accompagner les entreprises dans leur croissance grâce à des stratégies efficaces, des contenus puissants et une exécution professionnelle.",
  },
  {
    k: "Promesse",
    t: "Des livrables qui ne se contentent pas d'être beaux : ils performent, convertissent et marquent durablement les esprits.",
  },
] as const;

export const VALUES = [
  "Excellence",
  "Créativité stratégique",
  "Réactivité",
  "Innovation",
  "Résultats",
] as const;

/** Organigramme — hiérarchie pour affichage en arbre */
export interface OrgMember {
  name: string;
  role: string;
}

export interface OrgPole {
  name: string;
  lead: OrgMember;
  members?: readonly OrgMember[];
}

export const ORG_DIRECTOR: OrgMember = {
  name: "Zogo NAMA Kenneth",
  role: "Directeur Général & Fondateur",
};

export const ORG_POLES: readonly OrgPole[] = [
  {
    name: "Pôle Production audiovisuelle",
    lead: { name: "Fotso Nguemeni Steve", role: "Directeur de production" },
    members: [
      { name: "Mbarga Etoga Junior", role: "Chef opérateur image" },
      { name: "Ndjock Bilong Yannick", role: "Monteur & étalonneur" },
      { name: "Tchakounté Sandrine", role: "Directrice artistique photo" },
    ],
  },
  {
    name: "Pôle Diffusion & Communication",
    lead: {
      name: "Tchio Djoumessi Arnold Landry",
      role: "Chargé de communication, voix-off & présentateur",
    },
    members: [
      { name: "Mougnol Atangana Laetitia", role: "Social media manager" },
      { name: "Hamadou Bachirou", role: "Stratège média & campagnes Ads" },
    ],
  },
  {
    name: "Pôle Communication sonore & événementiel",
    lead: { name: "Eyenga Manga Patrick", role: "Directeur événementiel" },
    members: [
      { name: "Njoya Aboubakar", role: "Voix off & animateur radio" },
      { name: "Kemajou Donfack Bertin", role: "Régisseur général" },
    ],
  },
  {
    name: "Support & opérations",
    lead: { name: "Ngo Bayiha Clarisse", role: "Responsable administrative & financière" },
    members: [
      { name: "Tchouante Maxime", role: "Business developer" },
      { name: "Ayissi Mvondo Pauline", role: "Assistante de coordination" },
    ],
  },
] as const;

export const KEYWORDS = ["Stratégie", "Production", "Branding", "Performance"] as const;
