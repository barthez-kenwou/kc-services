import { SmartImage } from "@/components/site/SmartImage";
import { Parallax } from "@/components/site/Parallax";
import seminaire from "@/assets/real/seminaire.jpg";

export const AboutSecondaryImage = () => (
  <section aria-hidden className="overflow-hidden">
    <Parallax offset={60}>
      <SmartImage
        src={seminaire}
        alt="Couverture séminaire par K&C Services"
        className="aspect-[21/9] w-full scale-110 object-cover"
      />
    </Parallax>
  </section>
);
