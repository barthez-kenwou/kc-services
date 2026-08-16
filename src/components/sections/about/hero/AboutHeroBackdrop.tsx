import { motion } from "framer-motion";
import type { HeroParallax } from "./useHeroParallax";

/** Calques visuels du hero — grille, halos, mots géants, point souris. */
export const AboutHeroBackdrop = ({ ms, scroll, mouse }: HeroParallax) => (
  <>
    <motion.div
      style={ms({ y: scroll.yGrid })}
      className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-[0.35]"
      aria-hidden
    />

    <div
      className="pointer-events-none absolute inset-y-0 left-1/4 hidden w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent md:block"
      aria-hidden
    />
    <div
      className="pointer-events-none absolute inset-y-0 right-1/4 hidden w-px bg-gradient-to-b from-transparent via-foreground/10 to-transparent md:block"
      aria-hidden
    />

    <motion.div
      style={ms({ y: scroll.yHaloLeft, x: mouse.haloLX, translateY: mouse.haloLY })}
      className="pointer-events-none absolute -left-[15%] top-[8%] h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.28),transparent)] blur-3xl"
      aria-hidden
    />
    <motion.div
      style={ms({ y: scroll.yHaloRight, x: mouse.haloRX, translateY: mouse.haloRY })}
      className="pointer-events-none absolute -right-[10%] bottom-[5%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent)/0.22),transparent)] blur-3xl"
      aria-hidden
    />

    <motion.div
      style={ms({ x: mouse.pointerX, y: mouse.pointerY })}
      className="pointer-events-none absolute left-1/2 top-1/2 h-[30vh] w-[30vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.12),transparent)] blur-2xl"
      aria-hidden
    />

    <motion.p
      style={ms({ y: scroll.yWordA, x: scroll.xWordA })}
      aria-hidden
      className="pointer-events-none absolute -left-4 top-24 select-none font-display text-[18vw] font-bold leading-none tracking-tight md:text-[14vw]"
    >
      <span style={{ WebkitTextStroke: "1px hsl(var(--primary) / 0.22)", color: "transparent" }}>
        IMPACT
      </span>
    </motion.p>
    <motion.p
      style={ms({ y: scroll.yWordB, x: scroll.xWordB })}
      aria-hidden
      className="pointer-events-none absolute bottom-0 right-0 select-none font-display text-[16vw] font-bold leading-none tracking-tight md:text-[12vw]"
    >
      <span style={{ WebkitTextStroke: "1px hsl(var(--foreground) / 0.10)", color: "transparent" }}>
        STUDIO
      </span>
    </motion.p>

    <div
      className="pointer-events-none absolute right-6 top-28 hidden text-[10px] uppercase tracking-[0.4em] text-muted-foreground md:block"
      aria-hidden
    >
      01 — À propos
    </div>
  </>
);
