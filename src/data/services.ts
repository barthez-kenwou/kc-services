import { Megaphone, Mic2, Video, type LucideIcon } from "lucide-react";
import audiovisuel from "@/assets/real/service-audiovisuel.jpg";
import marketing from "@/assets/real/service-marketing.jpg";
import speech from "@/assets/real/evenement-speech.jpg";

export interface ServiceEntry {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  img: string;
  pitch: string;
  items: readonly string[];
}

export const SERVICES: readonly ServiceEntry[] = [
  {
    icon: Video,
    eyebrow: "Pôle 01 — Production audiovisuelle",
    title: "Des contenus audiovisuels pensés pour avoir de l'impact.",
    img: audiovisuel,
    pitch:
      "Nous concevons et réalisons des contenus audiovisuels professionnels pour permettre aux entreprises de communiquer avec impact sur tous les supports de diffusion.",
    items: [
      "Spots publicitaires radio, TV et web",
      "Vidéos institutionnelles & corporate",
      "Reportages & documentaires d'entreprise",
      "Motion design, animation & génériques",
      "Captation & live streaming d'événements",
      "Montage, étalonnage & post-production",
      "Contenus YouTube, réseaux sociaux & plateformes",
    ],
  },
  {
    icon: Megaphone,
    eyebrow: "Pôle 02 — Diffusion & annonce publicitaire",
    title: "Vos messages publicitaires, produits et diffusés avec rigueur.",
    img: marketing,
    pitch:
      "Nous produisons et diffusons des messages publicitaires professionnels sur l'ensemble des canaux de communication, garantissant visibilité et impact pour nos clients.",
    items: [
      "Rédaction & production de messages (radio, TV, digital)",
      "Voix off & annonces professionnelles",
      "Jingles, slogans audio & habillages sonores",
      "Podcasts d'entreprise",
      "Bulletins d'information audio & vidéo",
      "Diffusion YouTube Ads, Meta Ads & médias digitaux",
      "Planification & coordination de campagnes",
    ],
  },
  {
    icon: Mic2,
    eyebrow: "Pôle 03 — Communication sonore & visuelle",
    title: "Stratégie, conseil et accompagnement de bout en bout.",
    img: speech,
    pitch:
      "Nous accompagnons les entreprises dans leur stratégie de communication audiovisuelle, de la conception à la diffusion, en passant par la formation et le conseil.",
    items: [
      "Conseil en stratégie de contenu audiovisuel",
      "Animation & présentation événementielle",
      "Formation prise de parole & présence médiatique",
      "Newsletters audio & vidéo (communication interne)",
      "Brand content & storytelling audiovisuel",
      "Accompagnement éditorial & calendrier de diffusion",
      "Audit de présence audiovisuelle & recommandations",
    ],
  },
] as const;

export const SERVICE_FORM_OPTIONS = [
  "Production audiovisuelle",
  "Diffusion & publicité",
  "Voix off & podcast",
  "Communication événementielle",
  "Brand content & storytelling",
  "Autre",
] as const;
