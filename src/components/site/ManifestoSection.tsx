import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ManifestoCopy } from "./manifesto/ManifestoCopy";
import { ManifestoCanvas } from "./manifesto/ManifestoCanvas";
import { ManifestoTicker } from "./manifesto/ManifestoTicker";

export const ManifestoSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-28 text-white md:py-40">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="pointer-events-none absolute -top-1/3 left-1/2 h-[120%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(217_70%_30%/0.45),transparent)]" />

      <div className="container-wide relative">
        <motion.p
          style={{ y, rotate }}
          className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[18rem] leading-none text-white/[0.04] md:text-[22rem]"
        >
          01
        </motion.p>

        <div className="grid items-center gap-16 lg:grid-cols-12">
          <ManifestoCopy />
          <ManifestoCanvas />
        </div>
      </div>

      <ManifestoTicker />
    </section>
  );
};
