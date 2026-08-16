import { Reveal } from "@/components/site/Reveal";
import { PROCESS_STEPS } from "@/data/home";

export const ProcessSection = () => (
  <section className="py-24 md:py-32">
    <div className="container-wide">
      <Reveal>
        <p className="eyebrow">Notre processus</p>
        <h2 className="display-2 mt-6 max-w-3xl text-balance">
          Une méthode claire. Un livrable qui performe.
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-4">
        {PROCESS_STEPS.map((s) => (
          <div key={s.n} className="bg-background p-8">
            <p className="font-display text-4xl text-primary">{s.n}</p>
            <h3 className="mt-6 text-lg font-medium">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
