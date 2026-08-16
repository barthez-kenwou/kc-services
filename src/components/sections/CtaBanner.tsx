import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";

interface CtaBannerProps {
  title: string;
  subtitle?: string;
  cta?: { label: string; to: string };
}

/**
 * CTA fin de page réutilisable. Une seule source visuelle pour tous les CTA primaires.
 */
export const CtaBanner = ({
  title,
  subtitle,
  cta = { label: "Démarrer un projet", to: "/contact" },
}: CtaBannerProps) => (
  <section className="relative overflow-hidden bg-primary text-primary-foreground">
    <div className="container-wide grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
      <div className="lg:col-span-8">
        <Reveal>
          <h2 className="display-2 max-w-3xl text-balance text-white">{title}</h2>
          {subtitle && <p className="mt-6 max-w-xl text-white/80">{subtitle}</p>}
        </Reveal>
      </div>
      <div className="flex items-end lg:col-span-4 lg:justify-end">
        <Reveal delay={0.1}>
          <Button asChild size="xl" className="bg-white text-primary hover:bg-white/90">
            <Link to={cta.to}>
              {cta.label} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </div>
    <Layers
      className="pointer-events-none absolute -bottom-10 -right-10 size-72 text-white/5"
      aria-hidden
    />
  </section>
);
