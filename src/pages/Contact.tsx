import { Seo } from "@/components/site/Seo";
import { Reveal } from "@/components/site/Reveal";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";

const Contact = () => (
  <>
    <Seo
      title="Contact — Démarrer un projet avec K&C Services"
      description="Contactez K&C Services à Yaoundé pour vos projets marketing, branding et production audiovisuelle. Réponse sous 24 h, devis gratuit, sans engagement."
      path="/contact"
    />
    <ContactHero />
    <section className="py-20 md:py-28">
      <div className="container-wide grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ContactForm />
        </Reveal>
        <ContactInfo />
      </div>
    </section>
  </>
);

export default Contact;
