import type { Metadata } from "next";
import { ArrowRight, Gift, HeartHandshake, Sparkles, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BoxCard } from "@/components/box-card";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { xweFaCoffrets } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "XWÉ FÀ — Collection d'expériences",
  description:
    "XWÉ FÀ est une collection d'expériences imaginée par WA FÀ-KÒ pour faire vivre notre patrimoine autrement. Coffrets Solo, Groupe et Groupe Prestige.",
  alternates: { canonical: "/xwe-fa" },
  openGraph: {
    title: "XWÉ FÀ — Collection d'expériences | WA FÀ-KÒ",
    description: "Bien plus qu'un coffret, une expérience à vivre. Nos traditions au cœur de vos plus beaux moments.",
    url: "/xwe-fa",
    images: ["/images/coffret-heritage.jpg"],
  },
};

export default function XweFaPage() {
  return (
    <>
      <PageHero
        eyebrow="XWÉ FÀ · Collection d'expériences"
        title={
          <>
            Bien plus qu’un coffret, <span className="gold-text display-italic">une expérience à vivre</span>
          </>
        }
        description="WA FÀ-KÒ présente XWÉ FÀ, une collection d’expériences imaginée pour faire vivre notre patrimoine autrement. Des coffrets qui associent boissons traditionnelles, objets artisanaux et accessoires soigneusement sélectionnés."
        image="/images/xwe-fa.jpeg"
        imageAlt="Collection XWÉ FÀ — coffrets d'expériences WA FÀ-KÒ"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "XWÉ FÀ" }]}
        stats={[
          { value: "03", label: "Coffrets d'expérience" },
          { value: "01 à 10", label: "Personnes" },
          { value: "BJ", label: "Cotonou" },
        ]}
        actions={
          <>
            <Link href="#collection" className="btn btn-gold">
              Découvrir la collection <ArrowRight size={16} />
            </Link>
            <WhatsAppLink message={buildGeneralMessage("la collection XWÉ FÀ")} label="Demander conseil" className="btn btn-outline" />
          </>
        }
      />
      <MarqueeBand items={["XWÉ FÀ", "Coffret Solo", "Coffret Groupe", "Coffret Groupe Prestige", "Nos traditions en mouvement", "Cotonou · Bénin"]} />

      {/* ═══════════ MANIFESTE ═══════════ */}
      <section className="section-space relative overflow-hidden">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="shell relative">
          <Reveal>
            <div className="max-w-3xl">
              <span className="eyebrow">XWÉ FÀ — Manifeste</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance leading-[1.05]">
                Et si nous faisions de nos traditions une <span className="gold-text display-italic">expérience inoubliable</span> ?
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="panel p-8 lg:p-10">
                <p className="lede leading-relaxed">
                  Il y a des moments qui méritent mieux que l’ordinaire. Un dîner que l’on prépare avec amour.
                  Une escapade à deux que l’on attend avec impatience. Des amis que l’on réunit pour rire, échanger
                  et refaire le monde. Des personnes qui comptent, à qui l’on souhaite offrir bien plus qu’un cadeau.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="panel p-8 lg:p-10">
                <p className="lede leading-relaxed">
                  Et si, au cœur de ces moments, nous redonnions à nos traditions la place qu’elles méritent ?
                  C’est de cette envie qu’est née XWÉ FÀ, une collection d’expériences imaginée par WA FÀ-KÒ pour
                  faire vivre notre patrimoine autrement.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-12 max-w-3xl">
              <p className="lede leading-relaxed">
                Imaginez un coffret soigneusement présenté, que l’on découvre avec curiosité. Des boissons traditionnelles
                qui éveillent les souvenirs et invitent à la découverte. Des calebasses et des objets qui portent une
                part de notre savoir-faire. Des détails pensés pour transformer une simple occasion en un moment qui a du sens.
              </p>
              <p className="lede mt-6 leading-relaxed">
                XWÉ FÀ, c’est le plaisir de se préparer un instant rien qu’à soi, de surprendre la personne que l’on aime,
                de retrouver ses amis autour d’une belle expérience ou de recevoir ses invités avec distinction.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ COLLECTION ═══════════ */}
      <section id="collection" className="section-space relative overflow-hidden bg-gradient-to-b from-ink via-cocoa/30 to-ink">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[32rem] w-[56rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="La collection XWÉ FÀ"
            title={<>Trois coffrets, <span className="gold-text display-italic">trois expériences</span></>}
            description="Pensés pour les moments en solo, en couple, entre amis ou en groupe. Chaque expérience apporte une touche d’authenticité et d’élégance à l’occasion."
            action={
              <Link href="/xwe-fa/coffret-solo" className="btn btn-gold">
                <Gift size={18} /> Découvrir la collection
              </Link>
            }
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {xweFaCoffrets.map((coffret, index) => (
              <BoxCard key={coffret.slug} giftBox={coffret as any} index={index} featured={index === 2} />
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <Gift size={15} className="text-gold" /> Offrez plus qu’un coffret
              </span>
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <Sparkles size={15} className="text-gold" /> Une expérience à découvrir
              </span>
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <HeartHandshake size={15} className="text-gold" /> Un moment à partager
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ RÉSUMÉ MANIFESTE ═══════════ */}
      <section className="section-space relative overflow-hidden border-t border-cream/10">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="shell relative">
          <Reveal>
            <div className="max-w-3xl">
              <span className="eyebrow">Au-delà des produits</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
                Ce n’est pas seulement ce que l’on trouve dans le coffret. C’est <span className="gold-text display-italic">ce que l’on en fait</span>.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Les conversations", text: "Qui commencent autour de la dégustation." },
              { title: "Les sourires", text: "Qui se partagent en découvrant nos traditions." },
              { title: "Les souvenirs", text: "Qui se créent et se transmettent." },
              { title: "La fierté", text: "De faire découvrir notre patrimoine autrement." },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <div className="card-dark card-hover card-shine flex h-full flex-col p-7">
                  <span className="font-display text-2xl font-bold text-gold/40">0{index + 1}</span>
                  <h3 className="font-display mt-4 text-xl font-semibold text-cream">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-cream/60">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-12 max-w-3xl">
              <p className="lede leading-relaxed">
                Parce que nos traditions ne sont pas seulement des souvenirs du passé. Elles ont aussi leur place
                dans nos plus beaux moments d’aujourd’hui. Avec XWÉ FÀ, offrez plus qu’un coffret. Offrez une
                expérience à découvrir, un moment à partager et un patrimoine à faire vivre.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="section-space-sm relative overflow-hidden">
        <div className="shell">
          <Reveal>
            <div className="hero-frame relative overflow-hidden rounded-[2.25rem] border border-gold/30 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
              <Image
                src="/images/xwe-fa.jpeg"
                alt="Collection XWÉ FÀ"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0e0a07]/98 via-[#0e0a07]/85 to-[#0e0a07]/60" />
              <div className="grain absolute inset-0" />
              <div className="relative grid gap-10 p-10 md:p-16 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
                <div>
                  <span className="eyebrow">XWÉ FÀ — Collection d'expériences</span>
                  <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-cream text-balance leading-[1.05]">
                    Offrez une expérience, <span className="gold-text display-italic">créez des souvenirs</span>
                  </h2>
                  <p className="lede mt-7 max-w-xl leading-relaxed">
                    Un dîner traditionnel chic, une réception privée ou un moment spécial avec vos partenaires :
                    XWÉ FÀ vous aide à créer une ambiance distinctive.
                  </p>
                  <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <WhatsAppLink
                      message={buildGeneralMessage("la collection XWÉ FÀ")}
                      label="Demander un devis"
                    />
                    <Link href="/coffrets" className="btn btn-outline">
                      <Gift size={18} /> Voir nos coffrets
                    </Link>
                  </div>
                </div>
                <div className="glass rounded-[2rem] border border-cream/15 p-7 backdrop-blur-lg">
                  <p className="field-label mb-3">Les trois coffrets</p>
                  <ul className="space-y-4 text-sm leading-7 text-cream/75">
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span><strong className="text-cream">Coffret Solo</strong> — Votre instant à vous</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span><strong className="text-cream">Coffret Groupe</strong> — Le plaisir de partager</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span><strong className="text-cream">Coffret Groupe Prestige</strong> — Recevoir avec distinction</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
