import type { Metadata } from "next";
import { ArrowRight, Gift, Info, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { DrinkCard } from "@/components/drink-card";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { drinks, drinkPricing, drinkPricingNote, wholesalePricing } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Nos boissons traditionnelles",
  description:
    "Catalogue et tarifs des boissons traditionnelles WA FÀ-KÒ à Cotonou : Atan tchéké, Tchakpalo vivi et Tchoukoutou boss, dès 2 000 F le litre. Tarifs grossistes dès 15 litres. Commande sur WhatsApp.",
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
        description="Découvrez les profils des trois boissons WA FÀ-KÒ et demandez à l’équipe les informations nécessaires avant votre commande."
        image="/images/Tchakpalo.jpeg"
        imageAlt="Boisson traditionnelle Tchakpalo vivi dans un récipient en terre cuite"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Nos boissons" }]}
        stats={[
          { value: "03", label: "Boissons" },
          { value: "100%", label: "Tradition" },
          { value: "Cotonou", label: "Bénin" },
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
                    Les tarifs détaillés figurent ci-dessous, au détail comme en gros. Pour toute information produit
                    qui n’apparaît pas sur une fiche, contactez WA FÀ-KÒ ; l’équipe confirme les détails et la
                    disponibilité avant la commande.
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

      {/* ═══════════ TARIFS — LE DOSSIER ═══════════ */}
      <section className="dossier relative overflow-hidden border-t border-[#1f1a14]/15 py-20 lg:py-28">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-end">
            <Reveal>
              <div className="flex items-end gap-6">
                <span className="chapter-number">₣</span>
                <div>
                  <span className="eyebrow eyebrow-indigo">Tarifs officiels</span>
                  <h2 className="display-title mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] text-[#1f1a14] text-balance">
                    Nos tarifs, <span className="display-italic text-[#2b3a67]">en toute transparence</span>
                  </h2>
                </div>
              </div>
              <p className="lede-dark mt-6 max-w-2xl leading-[1.9]">
                Atan Tchéké, Tchakpalo Vîvî et Tchoukoutou BOSS : mêmes tarifs pour les trois boissons,
                au détail comme en gros.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="margin-note">
                WA FÀ-KÒ, la référence en boissons traditionnelles. Les bidons vides ne sont pas inclus
                dans les tarifs grossistes.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal className="h-full">
              <div className="archive-card h-full p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="tag">Au détail</span>
                  <span className="stamp">Tarifs 2026</span>
                </div>
                <h3 className="font-display mt-6 text-2xl font-semibold text-[#1f1a14]">
                  Toutes nos boissons
                </h3>
                <div className="mt-6">
                  {drinkPricing.map((row, index) => (
                    <div key={row.format}>
                      {index > 0 && <div className="dossier-rule" />}
                      <div className="flex items-baseline justify-between gap-4 py-4">
                        <span className="text-sm font-semibold text-[#1f1a14]/80">{row.format}</span>
                        <span className="font-display text-xl font-bold text-[#2b3a67]">{row.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="margin-note mt-4">{drinkPricingNote}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <div className="archive-card h-full p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="tag">Grossistes</span>
                  <span className="stamp stamp-solid">Volumes</span>
                </div>
                <h3 className="font-display mt-6 text-2xl font-semibold text-[#1f1a14]">
                  Tarifs grossistes
                </h3>
                <div className="mt-6">
                  {wholesalePricing.map((row, index) => (
                    <div key={row.format}>
                      {index > 0 && <div className="dossier-rule" />}
                      <div className="flex items-baseline justify-between gap-4 py-4">
                        <span className="text-sm font-semibold text-[#1f1a14]/80">
                          {row.format}
                          {row.note && (
                            <span className="mono mt-1 block text-[0.62rem] uppercase tracking-[0.12em] text-[#1f1a14]/45">
                              {row.note}
                            </span>
                          )}
                        </span>
                        <span className="font-display text-xl font-bold text-[#a24936]">{row.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="margin-note mt-4">
                  Idéal pour les revendeurs, bars, restaurants et organisateurs d’événements.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <WhatsAppLink
                message={buildGeneralMessage("les tarifs des boissons (détail ou grossiste)")}
                label="Commander au meilleur tarif"
                className="btn btn-indigo"
              />
              <p className="margin-note max-w-md">
                Livraison à Cotonou et environs, retrait sur rendez-vous. Disponibilités confirmées par l’équipe.
              </p>
            </div>
          </Reveal>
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
              <Gift size={18} /> Voir les coffrets
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
