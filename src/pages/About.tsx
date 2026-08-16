import { Seo } from "@/components/site/Seo";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { AboutHero } from "@/components/sections/about/AboutHero";
import {
  AboutImageBand,
  AboutPillars,
  AboutValues,
  AboutDirectorMessage,
  AboutOrgChart,
  AboutSecondaryImage,
} from "@/components/sections/about/AboutSections";

const About = () => (
  <>
    <Seo
      title="À propos de K&C Services — Agence stratégique à Yaoundé"
      description="Découvrez K&C Services : une agence camerounaise dédiée à la communication stratégique, à la production audiovisuelle et à la croissance des marques africaines."
      path="/a-propos"
    />
    <AboutHero />
    <AboutImageBand />
    <AboutPillars />
    <AboutValues />
    <AboutDirectorMessage />
    <AboutOrgChart />
    <AboutSecondaryImage />
    <CtaBanner
      title="Travaillons ensemble sur votre prochain projet."
      cta={{ label: "Nous contacter", to: "/contact" }}
    />
  </>
);

export default About;
