import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { brand } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site officiel WA FÀ-KÒ à Cotonou, Bénin : éditeur, contact, contenus et informations commerciales.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <section className="section-space">
      <div className="shell max-w-4xl">
        <Reveal>
          <span className="eyebrow">Informations légales</span>
          <h1 className="display-title mt-6 text-[clamp(2.8rem,6vw,5rem)] text-cream">Mentions légales</h1>
          <p className="lede mt-5">
            Les présentes informations concernent le site vitrine de {brand.name}. Les éléments réglementaires
            propres à l’entreprise sont complétés après communication et validation par la cliente.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {[
            {
              title: "Éditeur du site",
              content: `${brand.name} — ${brand.signature}. Activités : boissons traditionnelles, coffrets, prestations événementielles, livraison et location d’accessoires. Siège / zone d’activité : ${brand.city}. Raison sociale, statut juridique et numéros d’immatriculation : à compléter avec les documents officiels.`,
            },
            {
              title: "Contact",
              content: `Téléphone : ${brand.phoneDisplay}. E-mail : ${brand.email}. WhatsApp de commande : +229 01 44 68 97 23. Adresse précise et horaires : à confirmer par ${brand.name}.`,
            },
            {
              title: "Hébergement et réalisation",
              content: "Les informations relatives à l’hébergeur, au nom de domaine définitif et à la publication sont à compléter lors de la mise en production.",
            },
            {
              title: "Propriété intellectuelle",
              content: "Le logo officiel fourni par WA FÀ-KÒ est intégré à l’identité du site. La dénomination WA FÀ-KÒ, les textes, les photographies et les éléments graphiques sont protégés et ne peuvent être reproduits sans autorisation préalable. Les visuels photographiques ont été réalisés pour présenter l’univers de la marque.",
            },
            {
              title: "Informations sur les produits",
              content: "Les prix, volumes, compositions, caractère alcoolisé ou non, autorisations, traçabilité et étiquetage sont en cours de validation par la cliente. Les fiches affichent volontairement des mentions « sur demande » ou « à confirmer » plutôt que des données non validées. La commande est une demande transmise à WA FÀ-KÒ, sous réserve de confirmation.",
            },
            {
              title: "Liens externes",
              content: "Les liens vers les plateformes sociales et WhatsApp renvoient vers des services tiers. Les profils officiels définitifs de la marque seront renseignés après confirmation.",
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
            Dernière mise à jour : contenu de première version, en attente des informations officielles définitives.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
