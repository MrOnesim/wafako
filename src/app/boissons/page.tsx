import type { Metadata } from "next";
import { ArrowRight, Info, MessageCircle, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { DrinkCard } from "@/components/drink-card";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { drinks } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Nos boissons traditionnelles",
  description:
    "Catalogue des boissons traditionnelles WA FÀ-KÒ à Cotonou : Atan tchéké, Tchakpalo vivi et Tchoukoutou boss. Découvrez leurs fiches et commandez sur WhatsApp.",
  alternates: { canonical: "/boissons" },
  openGraph: {
    title: "Nos boissons traditionnelles | WA FÀ-KÒ",
    description: "Atan tchéké, Tchakpalo vivi et Tchoukoutou boss : trois expressions du patrimoine béninois.",
    url: "/boissons",
    images: ["/images/Tchoukoutou.jpeg"],
  },
};

export default function BoissonsPage() {
  return (
    <>
      <PageHero
        eyebrow="Catalogue · Cotonou"
        title={
          <>
            Nos boissons, <span className="gold-text display-italic">mémoire et plaisir</span>
          </>
        }
        description="Trois boissons emblématiques, trois personnalités. Chaque fiche présente l’histoire disponible, les caractéristiques, les formats et les informations en cours de validation par la marque."
        image="/images/Tchakpalo.jpeg"
        imageAlt="Boisson traditionnelle Tchakpalo vivi dans un récipient en terre cuite"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Nos boissons" }]}
        stats={[
          { value: "03", label: "Boissons" },
          { value: "100%", label: "Tradition" },
          { value: "BJ", label: "Cotonou" },
        ]}
        actions={
          <>
            <WhatsAppLink message={buildGeneralMessage("le catalogue des boissons")} label="Commander une boisson" />
            <Link href="/coffrets" className="btn btn-outline">Découvrir les coffrets <ArrowRight size={16} /></Link>
          </>
        }
      />
      <MarqueeBand items={["Atan tchéké", "Tchakpalo vivi", "Tchoukoutou boss", "Fiches détaillées", "Commande WhatsApp"]} />

      <section className="section-light relative overflow-hidden pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <span className="eyebrow eyebrow-dark">La sélection WA FÀ-KÒ</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-[#26160c] text-balance">
                Des saveurs qui <span className="text-[#a3611f]">se racontent</span>
              </h2>
              <p className="lede-dark mt-5 max-w-2xl">
                Sélectionnez une boisson pour consulter sa fiche détaillée et préparer une demande de commande via WhatsApp.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="shrink-0">
              <Link href="/coffrets" className="btn btn-outline-dark">
                Découvrir les coffrets <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {drinks.map((drink, index) => (
              <DrinkCard key={drink.slug} drink={drink} index={index} />
            ))}
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Reveal>
              <div className="panel-light flex h-full items-start gap-5 p-8 lg:p-10">
                <Info size={24} className="mt-0.5 shrink-0 text-[#a3611f]" />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#26160c]">Des informations fiables avant tout</h2>
                  <p className="mt-4 text-sm leading-7 text-[#3a2416]/70">
                    Les prix, volumes, compositions, caractère alcoolisé ou non et informations de traçabilité
                    sont en cours de collecte auprès de WA FÀ-KÒ. Le site affiche donc « tarif sur demande »
                    plutôt que des valeurs non validées ; l’entreprise confirme chaque détail avant la commande.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="panel-light flex h-full items-start gap-5 p-8 lg:p-10">
                <ShieldCheck size={24} className="mt-0.5 shrink-0 text-[#a3611f]" />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#26160c]">Commande accompagnée</h2>
                  <p className="mt-4 text-sm leading-7 text-[#3a2416]/70">
                    Chaque demande est une prise de contact, sans paiement en ligne. Disponibilités, formats,
                    livraison ou retrait sont confirmés directement par l’équipe.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-space-sm border-t border-cream/10 bg-cocoa/20">
        <div className="shell">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="eyebrow">Une envie de découverte ?</span>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-cream">
                Offrez l’expérience complète
              </h2>
              <p className="lede mt-4 max-w-xl">Nos coffrets réunissent plusieurs boissons et accessoires dans une composition soignée.</p>
            </div>
            <Link href="/coffrets" className="btn btn-gold">
              <MessageCircle size={18} /> Voir les coffrets
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
