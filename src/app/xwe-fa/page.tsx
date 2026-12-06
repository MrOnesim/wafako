import type { Metadata } from "next";
import { ArrowRight, Gift, GlassWater, HeartHandshake, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BoxCard } from "@/components/box-card";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { VideoPlayer } from "@/components/video-player";
import { xweFaCoffrets } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "XWÉ FÀ — Collection d'expériences",
  description:
    "XWÉ FÀ est une invitation à redécouvrir la beauté de nos traditions et le plaisir de les faire vivre au quotidien.",
  alternates: { canonical: "/xwe-fa" },
  openGraph: {
    title: "XWÉ FÀ — Collection d'expériences | WA FÀ-KÒ",
    description: "Une autre façon de célébrer ce qui fait notre richesse.",
    url: "/xwe-fa",
    images: ["/images/Hero/gallery-coffret-1.jpg"],
  },
};

export default function XweFaPage() {
  return (
    <>
      <PageHero
        eyebrow="XWÉ FÀ"
        title={
          <>
            Des coffrets inspirés des <span className="gold-text display-italic">traditions béninoises</span>
          </>
        }
        description="XWÉ FÀ est une invitation à redécouvrir la beauté de nos traditions et le plaisir de les faire vivre au quotidien."
        image="/images/Hero/gallery-coffret-1.jpg"
        imageAlt="Collection XWÉ FÀ — coffrets d'expériences WA FÀ-KÒ"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "XWÉ FÀ" }]}
        stats={[
          { value: "04", label: "Formules XWÉ FÀ" },
          { value: "01 à 10", label: "Personnes" },
          { value: "Cotonou", label: "Bénin" },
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
      <MarqueeBand items={["XWÉ FÀ", "Dǒ ayi do", "Webɔ webɔ", "Vivo tín sá", "Jǒnɔyítɛn", "Nos traditions en mouvement", "Cotonou · Bénin"]} />

      {/* ═══════════ MANIFESTE — BANDE INVERSÉE ═══════════ */}
      <section className="manifesto-band relative overflow-hidden py-28 lg:py-36">
        <div className="shell relative">
          <Reveal>
            <div className="relative max-w-4xl">
              <span className="eyebrow eyebrow-dark">XWÉ FÀ, manifeste</span>
              <h2 className="display-title mt-8 text-[clamp(3rem,7vw,6rem)] text-balance">
                Une autre façon de <span className="display-italic">célébrer ce qui fait notre richesse.</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="panel-light p-8 lg:p-10">
                <p className="lede-dark leading-relaxed">
                  Quatre formules pour quatre façons de profiter des boissons traditionnelles WA FÀ-KÒ.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="panel-light p-8 lg:p-10">
                <p className="lede-dark leading-relaxed">
                  Elle fait dialoguer authenticité et modernité dans un univers où chaque détail a son importance.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-16 max-w-3xl">
              <p className="lede-dark leading-relaxed">
                XWÉ FÀ porte une vision : celle de traditions vivantes, qui continuent de nous rassembler et de nous ressembler.
              </p>
              <p className="lede-dark mt-6 leading-relaxed">
                Les meilleurs souvenirs naissent souvent autour des moments partagés.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ COLLECTION ═══════════ */}
      <section id="collection" className="section-space relative overflow-hidden bg-ink">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="big-number-architecture pointer-events-none absolute right-[6%] top-10 hidden lg:block" aria-hidden="true">04</div>
        <div className="shell relative">
          <SectionHeading
            eyebrow="La collection XWÉ FÀ"
            title={<>Parce que chaque moment mérite une expérience particulière, <span className="gold-text display-italic">XWÉ FÀ se décline en quatre formules :</span></>}
            description="XWÉ FÀ est une invitation à redécouvrir la beauté de nos traditions et le plaisir de les faire vivre au quotidien."
            action={
              <Link href="/xwe-fa/coffret-solo" className="btn btn-gold">
                <Gift size={18} /> Découvrir la collection
              </Link>
            }
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {xweFaCoffrets.map((coffret, index) => (
              <BoxCard key={coffret.slug} giftBox={coffret as any} index={index} featured={index === 3} />
            ))}
          </div>
          <Reveal delay={0.12}>
            <div className="mt-16">
              <SectionHeading
                eyebrow="Les quatre expériences"
                title={<>Découvrez les <span className="gold-text display-italic">coffrets XWÉ FÀ</span></>}
                description="Une présentation vidéo des quatre formules de la collection."
                align="center"
              />
              <div className="hero-frame relative mx-auto mt-9 max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
                <VideoPlayer
                  sources={[{ src: "/images/les-collection-XWÉ-FÀ/Presentation-des-04-cofrets.mp4", type: "video/mp4" }]}
                  poster="/images/Hero/gallery-coffret-1.jpg"
                  overlayClassName="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                  muted={false}
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <Gift size={15} className="text-gold" /> Coffrets à offrir
              </span>
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <GlassWater size={15} className="text-gold" /> Boissons traditionnelles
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
                Elle fait dialoguer <span className="gold-text display-italic">authenticité et modernité dans un univers où chaque détail a son importance.</span>
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Dǒ ayi do", text: "L'instant rien qu'à soi" },
              { title: "Webɔ webɔ", text: "Le plaisir d'être à deux" },
              { title: "Vivo tín sá", text: "Le bonheur d'être ensemble" },
              { title: "Jǒnɔyítɛn", text: "L'art de recevoir avec distinction" },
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
                XWÉ FÀ porte une vision : celle de traditions vivantes, qui continuent de nous rassembler et de nous ressembler.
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
                src="/images/Hero/gallery-coffret-1.jpg"
                alt="Collection XWÉ FÀ"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/98 via-ink/85 to-ink/60" />
              <div className="grain absolute inset-0" />
              <div className="relative grid gap-10 p-10 md:p-16 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
                <div>
                  <span className="eyebrow">Coffrets XWÉ FÀ</span>
                  <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-cream text-balance leading-[1.05]">
                    Une autre façon de <span className="gold-text display-italic">célébrer ce qui fait notre richesse.</span>
                  </h2>
                  <p className="lede mt-7 max-w-xl leading-relaxed">
                    Parce que chaque moment mérite une expérience particulière, XWÉ FÀ se décline en quatre formules :
                  </p>
                  <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <WhatsAppLink
                      message={buildGeneralMessage("la collection XWÉ FÀ")}
                      label="Demander un devis"
                    />
                    <Link href="#collection" className="btn btn-outline">
                      <Gift size={18} /> Voir nos coffrets
                    </Link>
                  </div>
                </div>
                <div className="glass rounded-[2rem] border border-cream/15 p-7 backdrop-blur-lg">
                  <p className="field-label mb-3">Les quatre coffrets</p>
                  <ul className="space-y-4 text-sm leading-7 text-cream/75">
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span><strong className="text-cream">Dǒ ayi do — Solo</strong>, L&apos;instant rien qu&apos;à soi</span>
                      <span className="ml-1 text-gold">10 500 FCFA</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span><strong className="text-cream">Webɔ webɔ — Duo</strong>, Le plaisir d&apos;être à deux</span>
                      <span className="ml-1 text-gold">18 000 FCFA</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span><strong className="text-cream">Vivo tín sá — Groupe</strong>, Le bonheur d&apos;être ensemble</span>
                      <span className="ml-1 text-gold">30 000 FCFA</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span><strong className="text-cream">Jǒnɔyítɛn — Prestige</strong>, L&apos;art de recevoir avec distinction</span>
                      <span className="ml-1 text-gold">50 000 FCFA</span>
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
