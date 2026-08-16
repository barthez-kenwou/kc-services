import { motion } from "framer-motion";
import { useHeroParallax } from "./hero/useHeroParallax";
import { AboutHeroBackdrop } from "./hero/AboutHeroBackdrop";
import { AboutHeroContent } from "./hero/AboutHeroContent";
import { AboutHeroScrollHint } from "./hero/AboutHeroScrollHint";

/**
 * Hero "À propos" — composition: parallax (souris + scroll) + contenu + indicateur.
 * Respecte prefers-reduced-motion (via le hook).
 */
export const AboutHero = () => {
  const px = useHeroParallax();

  return (
    <section
      ref={px.ref}
      className="relative min-h-[92vh] overflow-hidden bg-surface pb-24 pt-36 md:pb-32 md:pt-48"
      style={{ perspective: 1200 }}
    >
      <AboutHeroBackdrop {...px} />

      <motion.div
        style={px.ms({
          y: px.scroll.yContent,
          opacity: px.scroll.opacityContent,
          scale: px.scroll.scaleContent,
          rotateX: px.mouse.tiltX,
          rotateY: px.mouse.tiltY,
          transformPerspective: 1200,
        })}
        className="container-wide relative grid gap-16 lg:grid-cols-12 lg:items-end"
      >
        <AboutHeroContent />
      </motion.div>

      <AboutHeroScrollHint reduce={px.reduce} />
    </section>
  );
};
