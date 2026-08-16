import { Reveal } from "@/components/site/Reveal";
import { VALUES } from "@/data/about";

export const AboutValues = () => (
  <section className="bg-surface py-24 md:py-32">
    <div className="container-wide">
      <Reveal>
        <p className="eyebrow">Nos valeurs</p>
        <h2 className="display-2 mt-6 max-w-2xl">Ce qui guide chacune de nos décisions.</h2>
      </Reveal>
      <div className="mt-16 grid gap-px bg-border md:grid-cols-5">
        {VALUES.map((v, i) => (
          <div key={v} className="bg-surface p-8">
            <p className="font-display text-4xl text-primary/20">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-6 font-display text-xl">{v}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);
