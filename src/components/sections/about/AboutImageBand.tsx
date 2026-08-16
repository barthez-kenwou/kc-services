import { SmartImage } from "@/components/site/SmartImage";
import { Parallax } from "@/components/site/Parallax";
import reunion from "@/assets/real/reunion-lancement.jpg";
import pilotage from "@/assets/real/pilotage-projet.jpg";

export const AboutImageBand = () => (
  <section aria-hidden className="overflow-hidden">
    <div className="grid grid-cols-12 gap-px bg-border">
      <Parallax offset={40} className="col-span-7 overflow-hidden">
        <SmartImage
          src={reunion}
          alt="Réunion de lancement K&C Services"
          className="aspect-[16/10] w-full scale-110 object-cover"
        />
      </Parallax>
      <Parallax offset={-50} className="col-span-5 overflow-hidden">
        <SmartImage
          src={pilotage}
          alt="Pilotage de projet K&C Services"
          className="aspect-[16/10] w-full scale-110 object-cover"
        />
      </Parallax>
    </div>
  </section>
);
