import { Seo } from "@/components/site/Seo";
import { SITE } from "@/data/site";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12 first:mt-0">
    <h2 className="font-display text-2xl text-foreground md:text-3xl">{title}</h2>
    <div className="prose-invert mt-4 max-w-none space-y-3 text-foreground/80">{children}</div>
  </section>
);

const MentionsLegales = () => (
  <>
    <Seo
      title="Mentions légales — K&C Services"
      description="Mentions légales du site K&C Services : éditeur, hébergeur, propriété intellectuelle et conditions d'utilisation."
      path="/mentions-legales"
    />
    <section className="bg-ink py-32 text-white">
      <div className="container-wide max-w-4xl">
        <p className="eyebrow !text-white/60 before:!bg-white/40">Informations légales</p>
        <h1 className="display-2 mt-6 text-white">Mentions légales</h1>
        <p className="mt-6 text-white/70">Dernière mise à jour : 01/01/2019</p>
      </div>
    </section>

    <article className="container-wide max-w-4xl py-20 md:py-28">
      <Section title="1. Éditeur du site">
        <p>
          <strong>Raison sociale :</strong> {SITE.legal.company}
        </p>
        <p>
          <strong>Siège social :</strong> {SITE.legal.address}
        </p>
        <p>
          <strong>Capital social :</strong> {SITE.legal.capital}
        </p>
        <p>
          <strong>Numéro RCCM :</strong> {SITE.legal.rcs}
        </p>
        <p>
          <strong>NIU :</strong> {SITE.legal.niu}
        </p>
        <p>
          <strong>Directeur de la publication :</strong> {SITE.legal.director}
        </p>
        <p>
          <strong>Téléphone :</strong> {SITE.phoneDisplay}
        </p>
        <p>
          <strong>Email :</strong> {SITE.email}
        </p>
      </Section>

      <Section title="2. Hébergeur">
        <p>
          <strong>{SITE.legal.host.name}</strong>
        </p>
        <p>{SITE.legal.host.address}</p>
        <p>
          Site web :{" "}
          <a
            className="underline"
            href={SITE.legal.host.site}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SITE.legal.host.site}
          </a>
        </p>
      </Section>

      <Section title="3. Propriété intellectuelle">
        <p>
          L'ensemble du contenu de ce site (textes, images, vidéos, logos, marques, chartes
          graphiques, code source) est la propriété exclusive de {SITE.name} ou de ses partenaires,
          et est protégé par les lois en vigueur relatives à la propriété intellectuelle.
        </p>
        <p>
          Toute reproduction, représentation, modification, publication ou adaptation, partielle ou
          totale, des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite
          sans autorisation écrite préalable.
        </p>
      </Section>

      <Section title="4. Données personnelles">
        <p>
          Les informations collectées via les formulaires sont destinées exclusivement à {SITE.name}{" "}
          et ne sont en aucun cas cédées à des tiers. Pour en savoir plus, consultez notre{" "}
          <a className="underline" href="/politique-confidentialite">
            Politique de confidentialité
          </a>
          .
        </p>
      </Section>

      <Section title="5. Cookies">
        <p>
          Le site utilise des cookies techniques nécessaires à son fonctionnement, ainsi que des
          cookies de mesure d'audience soumis à votre consentement. Vous pouvez à tout moment
          modifier vos préférences.
        </p>
      </Section>

      <Section title="6. Responsabilité">
        <p>
          {SITE.name} s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées
          sur ce site. Toutefois, {SITE.name} ne peut garantir l'exactitude, la précision ou
          l'exhaustivité des informations mises à disposition.
        </p>
      </Section>

      <Section title="7. Loi applicable">
        <p>
          Les présentes mentions légales sont régies par la loi camerounaise. En cas de litige, les
          tribunaux de Yaoundé seront seuls compétents.
        </p>
      </Section>
    </article>
  </>
);

export default MentionsLegales;
