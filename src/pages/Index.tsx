import { Seo } from "@/components/site/Seo";
import { ManifestoSection } from "@/components/site/ManifestoSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { TrustBar } from "@/components/sections/home/TrustBar";
import { IntroSection } from "@/components/sections/home/IntroSection";
import { ExpertisesSection } from "@/components/sections/home/ExpertisesSection";
import { WhyUsSection } from "@/components/sections/home/WhyUsSection";
import { HomePortfolio } from "@/components/sections/home/HomePortfolio";
import { ProcessSection } from "@/components/sections/home/ProcessSection";
import { SITE } from "@/data/site";

const Index = () => (
  <>
    <Seo
      title="K&C Services — Agence Marketing & Production Audiovisuelle à Yaoundé"
      description="Agence stratégique de marketing digital et de production audiovisuelle à Yaoundé, Cameroun. Stratégies, vidéos et campagnes à fort impact pour les entreprises africaines."
      path="/"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE.name,
        url: SITE.url,
        inLanguage: "fr-FR",
        publisher: { "@type": "Organization", name: SITE.name },
      }}
    />
    <HomeHero />
    <ManifestoSection />
    <TrustBar />
    <IntroSection />
    <ExpertisesSection />
    <WhyUsSection />
    <HomePortfolio />
    <ProcessSection />
    <CtaBanner
      title="Vous avez un projet ? Parlons-en dès aujourd'hui."
      subtitle="Réponse sous 24 h. Devis détaillé. Aucun engagement."
      cta={{ label: "Démarrer un projet", to: "/contact" }}
    />
  </>
);

export default Index;
