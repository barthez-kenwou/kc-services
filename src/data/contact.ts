import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { SITE, whatsappLink } from "./site";

export interface ContactChannel {
  i: LucideIcon;
  t: string;
  v: string;
  href?: string;
  note?: string;
}

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    i: MessageCircle,
    t: "WhatsApp",
    v: SITE.phoneDisplay,
    href: whatsappLink(),
    note: "Le plus rapide",
  },
  { i: Phone, t: "Téléphone", v: SITE.phoneDisplay, href: `tel:${SITE.phoneE164}` },
  { i: Mail, t: "Email", v: SITE.email, href: `mailto:${SITE.email}` },
  { i: MapPin, t: "Bureau", v: SITE.city },
] as const;
