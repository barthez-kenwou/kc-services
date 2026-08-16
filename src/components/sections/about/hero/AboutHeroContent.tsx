import { motion } from "framer-motion";
import { Reveal } from "@/components/site/Reveal";
import { KEYWORDS } from "@/data/about";

export const AboutHeroContent = () => (
  <>
    <div className="lg:col-span-8">
      <Reveal>
        <p className="eyebrow">À propos — Notre histoire</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="display-1 mt-8 text-balance">
          Une agence née d'une <span className="italic text-primary">conviction</span> :
          <span className="block">l'Afrique mérite mieux que l'à-peu-près.</span>
        </h1>
      </Reveal>
      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          {KEYWORDS.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-base text-foreground/70"
            >
              {t}
              {i < KEYWORDS.length - 1 && (
                <span className="ml-8 inline-block h-1 w-1 rounded-full bg-primary/60 align-middle" />
              )}
            </motion.span>
          ))}
        </div>
      </Reveal>
    </div>

    <Reveal delay={0.2} className="lg:col-span-4">
      <div className="border-l-2 border-primary pl-6">
        <p className="lead">
          K&C Services est née de la conviction que chaque marque africaine mérite une communication
          à la hauteur de son ambition.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
          <div>
            <p className="font-display text-3xl text-foreground">2019</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
              Année fondation
            </p>
          </div>
          <div>
            <p className="font-display text-3xl text-foreground">12+</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">Talents</p>
          </div>
        </div>
      </div>
    </Reveal>
  </>
);
