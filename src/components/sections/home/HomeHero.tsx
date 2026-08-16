import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/site/SmartImage";
import { HoverBubbles } from "@/components/site/HoverBubbles";
import hero from "@/assets/real/hero-cover.jpg";
import { HERO_STATS } from "@/data/home";

const TRANSITION = { duration: 1.6, ease: [0.16, 1, 0.3, 1] as const };

export const HomeHero = () => (
  <section className="relative min-h-screen w-full overflow-hidden bg-ink text-white">
    <HoverBubbles zIndex={5} />
    <motion.div
      initial={{ scale: 1.08, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={TRANSITION}
      className="absolute inset-0"
    >
      <SmartImage
        src={hero}
        alt="Tournage commercial à Yaoundé par l'équipe K&C Services"
        className="h-full w-full object-cover"
        width={1920}
        height={1080}
        priority
        fadeIn={false}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
    </motion.div>

    <div className="container-wide relative flex min-h-screen flex-col justify-end pb-20 pt-32 md:justify-center md:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl"
      >
        <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
          <span className="h-px w-10 bg-white/60" />
          Agence stratégique — Yaoundé, Cameroun
        </p>
        <h1 className="display-1 text-balance text-white">
          Votre image mérite plus que de la visibilité.
          <span className="block italic text-white/80">Elle mérite de l'impact.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
          Nous transformons les idées des entreprises en stratégies marketing puissantes et en
          productions audiovisuelles qui marquent, engagent et convertissent.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link to="/contact">
              Demander un devis <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link to="/realisations">
              <Play className="size-4 fill-current" /> Voir nos réalisations
            </Link>
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 right-6 hidden items-center gap-4 lg:flex"
      >
        {HERO_STATS.map(([n, l], i) => (
          <div key={l} className="flex items-center gap-4">
            {i > 0 && <div className="h-10 w-px bg-white/20" />}
            <div className="text-right">
              <p className="font-display text-3xl text-white">{n}</p>
              <p className="text-xs uppercase tracking-widest text-white/50">{l}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);
