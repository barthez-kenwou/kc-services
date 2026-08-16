import { Reveal } from "@/components/site/Reveal";
import { WHY_US } from "@/data/home";

export const WhyUsSection = () => (
  <section className="py-24 md:py-32">
    <div className="container-wide">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Pourquoi nous</p>
            <h2 className="display-2 mt-6 text-balance">
              Nous ne livrons pas des fichiers. Nous livrons des résultats.
            </h2>
            <p className="mt-6 text-muted-foreground">
              Chaque projet K&C est pensé comme un investissement business : stratégie en amont,
              exécution professionnelle, mesure des résultats en aval.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-px bg-border sm:grid-cols-2">
            {WHY_US.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.05}>
                <div className="h-full bg-background p-8">
                  <b.i className="size-5 text-primary" />
                  <h3 className="mt-4 text-lg font-medium text-foreground">{b.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
