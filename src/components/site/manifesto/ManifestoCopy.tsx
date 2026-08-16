import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { MANIFESTO_PILLARS, MANIFESTO_WORDS } from "./manifesto-data";

const FADE_IN_VIEW = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
};

export const ManifestoCopy = () => (
  <div className="relative lg:col-span-7">
    <motion.p
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-accent"
    >
      <span className="h-px w-12 bg-accent" />
      Manifeste — 01
    </motion.p>

    <h2 className="mt-8 font-display text-5xl leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]">
      {MANIFESTO_WORDS.map((w, i) => (
        <motion.span
          key={w}
          initial={{ opacity: 0, y: 40, rotateX: -45 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mr-4 inline-block"
          style={{
            color: i === 1 ? "hsl(var(--accent))" : "white",
            fontStyle: i === 1 ? "italic" : "normal",
          }}
        >
          {w}
        </motion.span>
      ))}
    </h2>

    <motion.div
      {...FADE_IN_VIEW}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="mt-12 grid max-w-2xl gap-10 md:grid-cols-2"
    >
      {MANIFESTO_PILLARS.map((p) => (
        <div key={p.n} className="border-l border-white/15 pl-6">
          <p className="font-display text-3xl text-accent">{p.n}</p>
          <p className="mt-3 text-sm uppercase tracking-widest text-white/50">{p.label}</p>
          <p className="mt-3 text-white/75">{p.body}</p>
        </div>
      ))}
    </motion.div>

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 1 }}
      className="mt-12"
    >
      <Link
        to="/a-propos"
        className="inline-flex items-center gap-3 border-b border-accent/60 pb-1 text-sm font-medium uppercase tracking-[0.2em] text-accent transition-all hover:gap-4 hover:border-accent"
      >
        Découvrir notre méthode <ArrowUpRight className="size-4" />
      </Link>
    </motion.div>
  </div>
);
