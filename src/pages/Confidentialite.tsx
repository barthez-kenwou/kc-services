import { Seo } from "@/components/site/Seo";
import { SITE } from "@/data/site";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-12 first:mt-0">
    <h2 className="font-display text-2xl text-foreground md:text-3xl">{title}</h2>
    <div className="mt-4 space-y-3 text-foreground/80">{children}</div>
  </section>
);

const Confidentialite = () => (
  <>
    <Seo
      title="Politique de confidentialité — K&C Services"
      description="Politique de confidentialité de K&C Services conforme au RGPD : données collectées, finalités, durée, vos droits."
      path="/politique-confidentialite"
    />
    <section className="bg-ink py-32 text-white">
      <div className="container-wide max-w-4xl">
        <p className="eyebrow !text-white/60 before:!bg-white/40">RGPD — Vie privée</p>
        <h1 className="display-2 mt-6 text-white">Politique de confidentialité</h1>
        <p className="mt-6 text-white/70">Dernière mise à jour : 01/01/2019</p>
      </div>
    </section>

    <article className="container-wide max-w-4xl py-20 md:py-28">
      <Section title="1. Responsable du traitement">
        <p>
          Le responsable du traitement des données est {SITE.legal.company}, dont le siège est à{" "}
          {SITE.legal.address}.
        </p>
        <p>
          Contact :{" "}
          <a className="underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </p>
      </Section>

      <Section title="2. Données collectées">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Données d'identification : nom, prénom, email, téléphone (via le formulaire de contact)
          </li>
          <li>
            Données de navigation : pages consultées, durée de visite, type d'appareil (via cookies
            analytiques)
          </li>
          <li>Données techniques : adresse IP, navigateur, système d'exploitation</li>
        </ul>
      </Section>

      <Section title="3. Finalités du traitement">
        <ul className="list-disc space-y-2 pl-5">
          <li>Répondre aux demandes de devis et de contact</li>
          <li>Améliorer l'expérience utilisateur du site</li>
          <li>Mesurer l'audience et optimiser nos contenus</li>
          <li>Respecter nos obligations légales</li>
        </ul>
      </Section>

      <Section title="4. Base légale">
        <p>
          Les traitements reposent sur votre consentement (formulaires, cookies non essentiels) et
          sur notre intérêt légitime (sécurité, fonctionnement du site).
        </p>
      </Section>

      <Section title="5. Durée de conservation">
        <ul className="list-disc space-y-2 pl-5">
          <li>Demandes de contact : 3 ans à compter du dernier échange</li>
          <li>Cookies analytiques : 13 mois maximum</li>
          <li>Données comptables : 10 ans (obligation légale)</li>
        </ul>
      </Section>

      <Section title="6. Destinataires">
        <p>
          Vos données sont traitées uniquement par les équipes habilitées de {SITE.name}. Elles ne
          sont jamais vendues à des tiers. Elles peuvent être partagées avec nos sous-traitants
          techniques (hébergeur, outils d'emailing) dans le cadre strict de l'exécution de notre
          service.
        </p>
      </Section>

      <Section title="7. Vos droits (RGPD)">
        <p>Conformément au RGPD, vous disposez des droits suivants :</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Droit d'accès à vos données</li>
          <li>Droit de rectification</li>
          <li>Droit à l'effacement (« droit à l'oubli »)</li>
          <li>Droit à la limitation du traitement</li>
          <li>Droit à la portabilité</li>
          <li>Droit d'opposition</li>
          <li>Droit de retirer votre consentement à tout moment</li>
        </ul>
        <p>
          Pour exercer ces droits, contactez-nous à{" "}
          <a className="underline" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          . Vous pouvez également introduire une réclamation auprès de l'autorité de protection des
          données compétente.
        </p>
      </Section>

      <Section title="8. Cookies">
        <p>
          Notre site utilise deux types de cookies : des cookies strictement nécessaires
          (fonctionnement) et des cookies de mesure d'audience soumis à votre consentement. Vous
          pouvez accepter ou refuser ces derniers via notre bandeau de consentement, et modifier
          votre choix à tout moment.
        </p>
      </Section>

      <Section title="9. Sécurité">
        <p>
          Nous mettons en œuvre les mesures techniques et organisationnelles appropriées pour
          protéger vos données contre tout accès non autorisé, perte ou altération (HTTPS,
          sauvegardes, accès restreint).
        </p>
      </Section>

      <Section title="10. Modifications">
        <p>
          La présente politique peut être modifiée à tout moment. Toute modification sera publiée
          sur cette page avec mise à jour de la date.
        </p>
      </Section>
    </article>
  </>
);

export default Confidentialite;
