import { Seo } from "@/components/site/Seo";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ServicesHero, ServiceBlock } from "@/components/sections/services/ServiceSections";
import { SmartImage } from "@/components/site/SmartImage";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import community from "@/assets/real/reunion-lancement.jpg";

const SERVICE_JSONLD = SERVICES.map((s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  provider: { "@type": "Organization", name: SITE.name },
  areaServed: "Cameroun",
}));

const Services = () => (
  <>
    <Seo
      title="Services — Production audiovisuelle, Diffusion & Communication"
      description="Production audiovisuelle, diffusion publicitaire, voix off, podcasts, brand content et communication événementielle. K&C Services à Yaoundé."
      path="/services"
      jsonLd={SERVICE_JSONLD}
    />
    <ServicesHero />
    {SERVICES.map((service, index) => (
      <ServiceBlock key={service.eyebrow} service={service} index={index} />
    ))}
    <section className="relative overflow-hidden" aria-hidden>
      <SmartImage
        src={community}
        alt="Community management K&C"
        className="aspect-[21/8] w-full object-cover"
      />
    </section>
    <CtaBanner
      title="Recevez un devis détaillé sous 24 h."
      subtitle="Décrivez-nous votre projet — nous vous répondrons avec une proposition claire, un planning et un budget transparent."
      cta={{ label: "Demander un devis", to: "/contact" }}
    />
  </>
);

export default Services;
