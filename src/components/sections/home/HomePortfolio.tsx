import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { HOME_PROJECTS, type HomeProject } from "@/data/projects";

const ProjectCard = ({ p }: { p: HomeProject }) => (
  <article className="group relative h-full overflow-hidden rounded-sm">
    <SmartImage
      src={p.img}
      alt={p.title}
      className="duration-[1200ms] aspect-[4/3] h-full w-full object-cover transition-transform group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-90" />
    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-white/70">{p.tag}</p>
      <h3 className="mt-2 font-display text-xl text-white md:text-2xl">{p.title}</h3>
      <p className="mt-2 text-sm text-white/70">{p.res}</p>
    </div>
  </article>
);

export const HomePortfolio = () => (
  <section className="bg-ink py-24 text-white md:py-32">
    <div className="container-wide">
      <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <p className="eyebrow !text-white/60 before:!bg-white/40">Réalisations</p>
          <h2 className="display-2 mt-6 max-w-2xl text-balance text-white">
            Chaque projet est une signature.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            to="/realisations"
            className="inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm font-medium text-white transition-all hover:border-white"
          >
            Tout le portfolio <ArrowUpRight className="size-4" />
          </Link>
        </Reveal>
      </div>
      <div className="grid gap-6 md:grid-cols-12">
        {HOME_PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06} className={p.span}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
