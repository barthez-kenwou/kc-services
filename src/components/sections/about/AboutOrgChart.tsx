import { Reveal } from "@/components/site/Reveal";
import { ORG_DIRECTOR, ORG_POLES, type OrgPole } from "@/data/about";
import { OrgAvatar } from "./OrgAvatar";

const PoleCard = ({ pole }: { pole: OrgPole }) => (
  <div className="flex h-full flex-col rounded-md border border-white/10 bg-white/[0.03] p-5 sm:p-6">
    <p className="text-[11px] uppercase tracking-[0.18em] text-white/50 sm:text-xs sm:tracking-[0.2em]">
      {pole.name}
    </p>
    <div className="mt-4 flex items-center gap-4 border-b border-white/10 pb-4 sm:mt-5 sm:pb-5">
      <OrgAvatar name={pole.lead.name} />
      <div>
        <p className="font-display text-base leading-tight text-white sm:text-lg">
          {pole.lead.name}
        </p>
        <p className="mt-1 text-xs text-white/60">{pole.lead.role}</p>
      </div>
    </div>
    {pole.members && (
      <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
        {pole.members.map((m) => (
          <li key={m.name} className="flex items-start gap-3">
            <OrgAvatar name={m.name} />
            <div>
              <p className="text-sm font-medium leading-snug text-white/90">{m.name}</p>
              <p className="mt-0.5 text-xs text-white/50">{m.role}</p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
);

/** Connecteur vertical décoratif — uniquement visible md+ pour l'effet "arbre". */
const TreeConnector = () => (
  <div
    className="pointer-events-none absolute inset-x-0 top-0 mx-auto hidden h-10 w-px bg-gradient-to-b from-white/30 to-transparent md:block"
    aria-hidden
  />
);

export const AboutOrgChart = () => (
  <section className="bg-ink py-20 text-white sm:py-24 md:py-32">
    <div className="container-wide">
      <Reveal>
        <p className="eyebrow !text-white/60 before:!bg-white/40">L'organigramme</p>
        <h2 className="display-2 mt-6 max-w-2xl text-white">
          Une équipe structurée pour livrer, du brief à la diffusion.
        </h2>
      </Reveal>

      {/* Directeur — tête de l'organigramme */}
      <div className="mt-12 flex flex-col items-center text-center sm:mt-16">
        <Reveal>
          <div className="flex flex-col items-center rounded-md border border-white/15 bg-white/5 px-8 py-6 sm:px-10 sm:py-8">
            <OrgAvatar name={ORG_DIRECTOR.name} large />
            <p className="mt-4 font-display text-lg text-white sm:mt-5 sm:text-xl">
              {ORG_DIRECTOR.name}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-primary sm:text-xs">
              {ORG_DIRECTOR.role}
            </p>
          </div>
        </Reveal>
        {/* Tronc vertical du DG vers les pôles — visible partout */}
        <div className="my-5 h-8 w-px bg-white/25 sm:my-6 sm:h-10" aria-hidden />
        {/* Branche horizontale uniquement desktop */}
        <div className="hidden h-px w-3/4 bg-white/15 md:block" aria-hidden />
      </div>

      {/* Pôles — empilés sur mobile avec connecteurs, grille en desktop */}
      <div className="mt-6 grid gap-6 sm:gap-8 md:mt-10 md:grid-cols-2 xl:grid-cols-4">
        {ORG_POLES.map((pole, i) => (
          <Reveal key={pole.name} delay={i * 0.06}>
            <div className="relative pt-4 md:pt-10">
              <TreeConnector />
              <PoleCard pole={pole} />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
