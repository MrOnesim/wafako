import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { brand, socialLinks } from "@/data/catalog";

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
            Ce site présente les boissons, coffrets et services proposés par {brand.name} à {brand.city}.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {[
            {
              title: "Éditeur du site",
              content: `${brand.name}. Activités : boissons traditionnelles, coffrets, prestations événementielles, livraison et location d’accessoires. Zone d’activité : ${brand.city}. Numéros IFU/RCCM : non applicables.`,
            },
            {
              title: "Contact",
              content: `Téléphone : ${brand.phoneDisplay}. E-mail : ${brand.email}. WhatsApp : ${brand.phoneDisplay}.`,
            },
            {
              title: "Hébergement et réalisation",
              content: "Site : https://wa-fa-ko-website.vercel.app. Hébergement et publication via Vercel (vercel.com).",
            },
            {
              title: "Propriété intellectuelle",
              content: "Les signes distinctifs et contenus du site sont protégés par les droits applicables. Toute reproduction ou diffusion nécessite l’autorisation du titulaire des droits. Les contenus appartenant à des tiers restent la propriété de leurs auteurs respectifs.",
            },
            {
              title: "Informations sur les produits",
              content: "Les prix et modalités applicables sont confirmés par WA FÀ-KÒ avant la commande. Pour toute caractéristique qui n’est pas précisée sur une fiche (composition, volume ou caractère alcoolisé), contactez WA FÀ-KÒ. Toute commande est soumise à confirmation.",
            },
            {
              title: "Profils officiels",
              content: (
                <>
                  Les comptes officiels de {brand.name} sont :
                  <span className="mt-2 block">
                    {socialLinks.map((link, index) => (
                      <span key={link.label}>
                        {index > 0 && " · "}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cream underline underline-offset-4 hover:text-gold"
                        >
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </span>
                  {" "}Ces plateformes sont des services tiers soumis à leurs propres conditions.
                </>
              ),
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

      </div>
    </section>
  );
}
