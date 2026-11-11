import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { brand } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité du site WA FÀ-KÒ : données transmises par les formulaires, finalités, conservation et droits des visiteurs.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: true, follow: true },
};

export default function ConfidentialitePage() {
  return (
    <section className="section-space">
      <div className="shell max-w-4xl">
        <Reveal>
          <span className="eyebrow">Données personnelles</span>
          <h1 className="display-title mt-6 text-[clamp(2.8rem,6vw,5rem)] text-cream">Politique de confidentialité</h1>
          <p className="lede mt-5">
            {brand.name} utilise les informations que vous transmettez uniquement pour répondre à vos demandes
            et assurer le suivi commercial de vos commandes, locations et prestations.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {[
            {
              title: "Données collectées",
              content: "Formulaire de contact : nom, numéro de téléphone, adresse e-mail, sujet et message. Formulaire de commande : nom, téléphone, quantité, mode de réception, adresse de livraison le cas échéant et informations complémentaires. Formulaire de location : accessoire, quantité, date, type d’événement, nom, téléphone et précisions.",
            },
            {
              title: "Finalités",
              content: "Répondre à une demande, préparer un devis, confirmer une disponibilité, organiser une livraison ou un retrait et conserver une trace des échanges commerciaux. Les données ne sont ni revendues ni utilisées pour du profilage publicitaire.",
            },
            {
              title: "Base de traitement",
              content: "Le traitement repose sur votre démarche commerciale et sur l’intérêt légitime de WA FÀ-KÒ à vous recontacter. L’envoi d’un message via WhatsApp implique également l’ouverture d’un échange sur cette plateforme.",
            },
            {
              title: "Conservation et stockage",
              content: "Les demandes sont enregistrées dans la base de données du site afin de permettre leur suivi. Elles sont conservées pour la durée nécessaire au traitement de la relation commerciale, puis supprimées ou anonymisées. Les modalités de conservation définitives seront précisées avec les procédures internes de l’entreprise.",
            },
            {
              title: "Destinataires et services tiers",
              content: "Seules les personnes habilitées de WA FÀ-KÒ traitent vos demandes. Lorsque vous cliquez sur un bouton WhatsApp, le message prérempli est transmis via le service WhatsApp / Meta, soumis à ses propres conditions d’utilisation.",
            },
            {
              title: "Cookies et mesure d’audience",
              content: "Ce site vitrine ne dépose pas de cookie publicitaire et ne met pas en place de profilage. Les polices d’écriture peuvent être servies par un fournisseur externe ; les ressources techniques nécessaires au fonctionnement du site peuvent être journalisées par l’hébergeur.",
            },
            {
              title: "Vos droits",
              content: `Pour consulter, rectifier ou demander la suppression de vos données, écrivez à ${brand.email} ou appelez le ${brand.phoneDisplay}. Une réponse vous sera apportée après vérification de votre identité.`,
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <article className="panel p-7">
                <h2 className="font-display text-2xl font-semibold text-cream">{item.title}</h2>
                <p className="mt-3 text-sm leading-8 text-cream/68">{item.content}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 text-sm leading-7 text-cream/50">
            Cette politique sera mise à jour avec les mentions juridiques définitives fournies par {brand.name}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
