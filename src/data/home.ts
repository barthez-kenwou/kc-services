import {
  Camera,
  Megaphone,
  Sparkles,
  Target,
  TrendingUp,
  Video,
  type LucideIcon,
} from "lucide-react";
import strategy from "@/assets/real/service-marketing.jpg";
import editing from "@/assets/real/service-audiovisuel.jpg";

export interface ExpertiseCard {
  title: string;
  desc: string;
  items: readonly string[];
  img: string;
  icon: LucideIcon;
}

export const EXPERTISES: readonly ExpertiseCard[] = [
  {
    title: "Marketing & Communication",
    desc: "Stratégie digitale, branding, gestion réseaux sociaux et campagnes publicitaires conçues pour générer des résultats mesurables.",
    items: ["Stratégie digitale", "Branding", "Community management", "Campagnes ads"],
    img: strategy,
    icon: Megaphone,
  },
  {
    title: "Production audiovisuelle",
    desc: "Spots publicitaires, vidéos corporate, motion design et couvertures d'événements. Du tournage au montage final.",
    items: ["Spots publicitaires", "Vidéos corporate", "Motion design", "Couverture event"],
    img: editing,
    icon: Video,
  },
] as const;

export interface WhyCard {
  i: LucideIcon;
  t: string;
  d: string;
}

export const WHY_US: readonly WhyCard[] = [
  {
    i: Target,
    t: "Expertise stratégique",
    d: "Chaque livrable répond à un objectif business clair.",
  },
  {
    i: Sparkles,
    t: "Équipe créative & réactive",
    d: "Une équipe pluridisciplinaire mobilisée sur votre projet.",
  },
  {
    i: Camera,
    t: "Équipements professionnels",
    d: "Caméras cinéma, drones, studio son, post-production.",
  },
  {
    i: TrendingUp,
    t: "Compréhension du marché local",
    d: "Solutions adaptées aux réalités camerounaises et africaines.",
  },
] as const;

export const PROCESS_STEPS = [
  { n: "01", t: "Diagnostic", d: "Audit, objectifs business et compréhension de la marque." },
  { n: "02", t: "Stratégie", d: "Concept, axes créatifs, plan de production et KPIs." },
  { n: "03", t: "Production", d: "Tournage, design, rédaction, montage — exécution premium." },
  { n: "04", t: "Performance", d: "Diffusion, mesure, optimisation et reporting clair." },
] as const;

export const TRUST_LOGOS = [
  "Intelek BTP",
  "Afrik Commerce",
  "Yaoundé Conference",
  "Brand Studio CM",
  "Vital Media",
  "Sankofa Group",
] as const;

export const HERO_STATS = [
  ["120+", "projets livrés"],
  ["5 ans", "d'expertise"],
] as const;

export const INTRO_STATS = [
  ["+300%", "Engagement moyen"],
  ["48 h", "Devis garanti"],
  ["100%", "Made in Cameroun"],
] as const;

export const RESULT_STATS = [
  ["120+", "Projets livrés"],
  ["+300%", "Engagement moyen"],
  ["48 h", "Délai devis"],
  ["98%", "Clients satisfaits"],
] as const;
