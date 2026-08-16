import { Reveal } from "@/components/site/Reveal";
import { Section } from "@/components/site/Section";
import { INTRO_STATS } from "@/data/home";

export const IntroSection = () => (
  <Section>
    <div className="grid gap-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Reveal>
          <p className="eyebrow">L'agence</p>
          <h2 className="display-2 mt-6 text-balance">
            Une approche orientée <span className="italic">performance</span>, pas seulement
            esthétique.
          </h2>
        </Reveal>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <Reveal delay={0.1}>
          <p className="lead">
            K&C Services est une agence stratégique spécialisée dans la création de contenus à fort
            impact, conçus pour attirer, engager et convertir. Nous combinons stratégie marketing,
            créativité et production audiovisuelle professionnelle.
          </p>
          <div className="mt-10 grid grid-cols-3 divide-x divide-border border-y border-border py-6">
            {INTRO_STATS.map(([n, l]) => (
              <div key={l} className="px-4 first:pl-0">
                <p className="font-display text-3xl text-foreground">{n}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </Section>
);
