import { Seo } from "@/components/site/Seo";
import {
  RealisationsHero,
  RealisationsGrid,
  RealisationsResults,
  RealisationsCta,
} from "@/components/sections/realisations/RealisationsSections";

const Realisations = () => (
  <>
    <Seo
      title="Réalisations — Portfolio K&C Services"
      description="Découvrez nos projets : spots publicitaires TV, films corporate, couvertures d'événements et campagnes digitales pour des marques au Cameroun et en Afrique."
      path="/realisations"
    />
    <RealisationsHero />
    <RealisationsGrid />
    <RealisationsResults />
    <RealisationsCta />
  </>
);

export default Realisations;
