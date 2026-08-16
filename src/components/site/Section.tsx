import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "surface" | "ink" | "primary";

const TONE_CLASS: Record<Tone, string> = {
  default: "bg-background text-foreground",
  surface: "bg-surface text-foreground",
  ink: "bg-ink text-white",
  primary: "bg-primary text-primary-foreground",
};

interface SectionProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  /** Pas de container intérieur — utile pour bandeaux d'image plein bord. */
  bare?: boolean;
  id?: string;
  ariaLabel?: string;
  as?: "section" | "div" | "article";
}

/**
 * Wrapper de section homogène.
 * - tone gère le fond + la couleur de texte par défaut.
 * - padding vertical standard (24/32 sur md+).
 * - container-wide injecté sauf si `bare`.
 */
export const Section = ({
  children,
  tone = "default",
  className,
  bare = false,
  id,
  ariaLabel,
  as: Tag = "section",
}: SectionProps) => (
  <Tag id={id} aria-label={ariaLabel} className={cn("py-24 md:py-32", TONE_CLASS[tone], className)}>
    {bare ? children : <div className="container-wide">{children}</div>}
  </Tag>
);
