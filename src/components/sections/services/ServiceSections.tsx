import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { SERVICES, type ServiceEntry } from "@/data/services";
import { HoverBubbles } from "@/components/site/HoverBubbles";

export const ServicesHero = () => (
  <section className="relative isolate overflow-hidden bg-ink pb-24 pt-40 text-white md:pb-32 md:pt-52">
    <HoverBubbles zIndex={5} />
    <div className="absolute inset-0 -z-10" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,hsl(217_70%_30%/0.45),transparent_60%)]" />
      <div className="mask-fade-b absolute inset-0 bg-[linear-gradient(to_right,hsl(0_0%_100%/0.04)_1px,transparent_1px),linear-gradient(to_bottom,hsl(0_0%_100%/0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />
    </div>
    <div className="container-wide grid gap-16 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <Reveal>
          <p className="eyebrow !text-white/60 before:!bg-white/40">Services</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="display-1 mt-8 text-balance text-white">
            Trois pôles. <span className="italic text-white/60">Une seule</span> obsession :
            <span className="block">livrer ce qui performe.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl text-lg text-white/70">
            Stratégie, créativité et savoir-faire technique combinés pour transformer vos objectifs
            business en livrables mesurables.
          </p>
        </Reveal>
      </div>
      <Reveal delay={0.25} className="lg:col-span-4">
        <div className="space-y-px overflow-hidden border border-white/10 bg-white/[0.03]">
          {SERVICES.map((s, i) => (
            <motion.a
              key={s.eyebrow}
              href={`#service-${i}`}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.06]"
            >
              <div className="flex items-center gap-4">
                <span className="font-display text-sm text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-white">{s.title.split(".")[0]}</span>
              </div>
              <ArrowRight className="size-4 text-white/40" />
            </motion.a>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

interface ServiceBlockProps {
  service: ServiceEntry;
  index: number;
}

export const ServiceBlock = ({ service, index }: ServiceBlockProps) => {
  const Icon = service.icon;
  const reverse = index % 2 === 1;
  return (
    <section
      id={`service-${index}`}
      className={`scroll-mt-24 ${reverse ? "bg-surface py-24 md:py-32" : "py-24 md:py-32"}`}
    >
      <div className="container-wide grid gap-16 lg:grid-cols-12">
        <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          <Reveal>
            <div className="overflow-hidden rounded-sm">
              <SmartImage
                src={service.img}
                alt={service.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
        <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
          <Reveal delay={0.1}>
            <Icon className="size-7 text-primary" />
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {service.eyebrow}
            </p>
            <h2 className="display-2 mt-4 text-balance">{service.title}</h2>
            <p className="mt-6 text-muted-foreground">{service.pitch}</p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {service.items.map((it) => (
                <li key={it} className="flex items-start gap-3 text-sm text-foreground/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" /> {it}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
