import { Quote } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SmartImage } from "@/components/site/SmartImage";
import { ORG_DIRECTOR } from "@/data/about";
import speech from "@/assets/real/evenement-speech.jpg";

export const AboutDirectorMessage = () => (
  <section className="py-24 md:py-32">
    <div className="container-wide grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <Reveal>
          <div className="overflow-hidden rounded-sm">
            <SmartImage
              src={speech}
              alt="Direction K&C Services en intervention publique"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
      <div className="flex flex-col justify-center lg:col-span-7">
        <Reveal delay={0.1}>
          <Quote className="size-10 text-primary" />
          <blockquote className="mt-6 text-balance font-display text-3xl leading-snug md:text-4xl">
            "Chaque marque a une histoire puissante. Notre mission est de la rendre visible,
            impactante et inoubliable."
          </blockquote>
          <div className="mt-8">
            <p className="font-medium text-foreground">{ORG_DIRECTOR.name}</p>
            <p className="text-sm text-muted-foreground">{ORG_DIRECTOR.role}</p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
