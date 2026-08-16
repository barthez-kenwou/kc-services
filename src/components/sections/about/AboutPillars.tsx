import { Reveal } from "@/components/site/Reveal";
import { PILLARS } from "@/data/about";

export const AboutPillars = () => (
  <section className="py-24 md:py-32">
    <div className="container-wide grid gap-12 lg:grid-cols-3">
      {PILLARS.map((b, i) => (
        <Reveal key={b.k} delay={i * 0.08}>
          <div className="border-t border-foreground pt-8">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">{b.k}</p>
            <p className="mt-6 font-display text-2xl leading-snug text-foreground">{b.t}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);
