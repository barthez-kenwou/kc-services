import intelekPoster from "@/assets/real/intelek-poster.jpg";
import seminairePoster from "@/assets/real/seminaire.jpg";
import speechPoster from "@/assets/real/evenement-speech.jpg";
import reunionPoster from "@/assets/real/reunion-lancement.jpg";
import marketingPoster from "@/assets/real/frutas-poster.jpg";
import audiovisuelPoster from "@/assets/real/service-audiovisuel.jpg";

export interface ProjectEntry {
  img: string;
  /** Vidéo locale en /public — affichée à la place de l'image quand fournie. */
  video?: string;
  tag: string;
  client: string;
  title: string;
  res: string;
}

export const PROJECTS: readonly ProjectEntry[] = [
  {
    video: "/videos/project-frutas.mp4",
    img: marketingPoster,
    tag: "Spot publicitaire — Voix off & Meta Ads",
    client: "FRUTAS — Marque de jus naturels",
    title: "Lancement campagne FRUTAS",
    res: "Spot vidéo + voix off + diffusion Meta Ads — campagne de lancement multi-formats.",
  },
  {
    video: "/videos/project-intelek.mp4",
    img: intelekPoster,
    tag: "Film institutionnel — Suivi de chantier",
    client: "Intelek BTP",
    title: "Couverture chantier & film corporate",
    res: "Captation terrain, montage corporate et livrables prêts pour appels d'offres.",
  },
  {
    video: "/videos/project-voixoff.mp4",
    img: audiovisuelPoster,
    tag: "Voix off & habillage sonore",
    client: "Annonceur média",
    title: "Production voix off professionnelle",
    res: "Studio voix, direction artistique, mixage et livraison broadcast-ready.",
  },
  {
    img: reunionPoster,
    tag: "Pilotage & coordination",
    client: "Projet client confidentiel",
    title: "Réunion de lancement & pilotage",
    res: "Cadrage, planification, coordination des équipes — exécution maîtrisée.",
  },
  {
    img: speechPoster,
    tag: "Animation & présentation",
    client: "Marketing Digital — Conférence",
    title: "Animation d'événement professionnel",
    res: "Animation, prise de parole et captation — diffusion 360°.",
  },
  {
    img: seminairePoster,
    tag: "Couverture événementielle",
    client: "Séminaire d'entreprise",
    title: "Reportage photo & vidéo séminaire",
    res: "Reportage complet, livrables presse et contenus réseaux sociaux.",
  },
] as const;

// Sous-ensemble mis en avant sur la home
export interface HomeProject extends ProjectEntry {
  span: string;
}

export const HOME_PROJECTS: readonly HomeProject[] = [
  { ...PROJECTS[0], span: "md:col-span-7 md:row-span-2" },
  { ...PROJECTS[1], span: "md:col-span-5" },
  { ...PROJECTS[2], span: "md:col-span-5" },
  { ...PROJECTS[3], span: "md:col-span-6" },
  { ...PROJECTS[4], span: "md:col-span-6" },
] as const;
