import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { EXPERTISES, type ExpertiseCard } from "@/data/home";

const Card = ({ card }: { card: ExpertiseCard }) => {
  const Icon = card.icon;
  return (
    <article className="group relative h-full bg-background p-8 md:p-12">
      <div className="mb-10 aspect-[5/3] w-full overflow-hidden rounded-sm">
        <SmartImage
          src={card.img}
          alt={card.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <Icon className="size-6 text-primary" />
      <h3 className="display-3 mt-5">{card.title}</h3>
      <p className="mt-4 text-muted-foreground">{card.desc}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        {card.items.map((it) => (
          <li key={it} className="flex items-center gap-2 text-foreground/80">
            <span className="h-px w-3 bg-primary" /> {it}
          </li>
        ))}
      </ul>
    </article>
  );
};

export const ExpertisesSection = () => (
  <section className="bg-surface py-24 md:py-32">
    <div className="container-wide">
      <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <p className="eyebrow">Nos expertises</p>
          <h2 className="display-2 mt-6 max-w-2xl text-balance">
            Deux pôles. Une seule obsession : votre croissance.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="/services" className="link-underline">
            Tous nos services <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
      <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2">
        {EXPERTISES.map((card, i) => (
          <Reveal key={card.title} delay={i * 0.1}>
            <Card card={card} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
