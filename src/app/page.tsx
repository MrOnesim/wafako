import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Gift,
  HandHeart,
  MapPin,
  MessageCircle,
  PackageOpen,
  Phone,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandIcon } from "@/components/brand-icon";
import { Testimonials } from "@/components/testimonials";
import { MarqueeBand } from "@/components/marquee-band";
import { Reveal } from "@/components/reveal";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand, drinks, giftBoxes } from "@/data/catalog";
import { videoSources } from "@/data/gallery";
import { buildGeneralMessage } from "@/lib/whatsapp";
import { VideoPlayer } from "@/components/video-player";

export const metadata: Metadata = {
  title: { absolute: "WA FÀ-KÒ — Boissons traditionnelles à Cotonou" },
  description:
    "WA FÀ-KÒ valorise les boissons traditionnelles béninoises à Cotonou : Atan tchéké, Tchakpalo vivi, Tchoukoutou boss, coffrets et prestations événementielles.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description: brand.tagline,
    url: "/",
    images: [{ url: "/images/hero-image.jpg", width: 1200, height: 630, alt: "Univers des boissons traditionnelles WA FÀ-KÒ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description: "Boissons traditionnelles, coffrets et prestations événementielles à Cotonou, Bénin.",
    images: ["/images/hero-image.jpg"],
  },
};

const marqueeItems = [
  "Atan tchéké",
  "Tchakpalo vivi",
  "Tchoukoutou boss",
  "Coffrets signatures",
  "Prestations événementielles",
  "Location d’accessoires",
];

const drinkLots: Record<string, { lot: string; fig: string }> = {
  "atan-tcheke": { lot: "Lot N°001 — Cotonou", fig: "Fig. 01" },
  "tchakpalo-vivi": { lot: "Lot N°002 — Cotonou", fig: "Fig. 02" },
  "tchoukoutou-boss": { lot: "Lot N°003 — Cotonou", fig: "Fig. 03" },
};

const coffretLots: Record<string, { lot: string; fig: string; featured?: boolean }> = {
  "coffret-decouverte": { lot: "Lot N°101 — Cotonou", fig: "Fig. 04" },
  "coffret-heritage": { lot: "Lot N°102 — Cotonou", fig: "Fig. 05", featured: true },
  "coffret-celebration": { lot: "Lot N°103 — Cotonou", fig: "Fig. 06" },
};

const moments = [
  { image: "/images/Atan.jpeg", label: "Douceur", title: "Atan tchéké" },
  { image: "/images/Tchakpalo.jpeg", label: "Fraîcheur", title: "Tchakpalo vivi" },
  { image: "/images/Tchoukoutou.jpeg", label: "Caractère", title: "Tchoukoutou boss" },
  { image: "/images/coffret-heritage.jpg", label: "À offrir", title: "Coffret Héritage" },
];

export default function HomePage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: brand.name,
    image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://wa-fa-ko-website.vercel.app"}/images/logo-officiel.png`,
    telephone: brand.phoneDisplay,
    email: brand.email,
    slogan: brand.signature,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Cotonou",
      addressCountry: "BJ",
    },
    areaServed: "Cotonou, Bénin",
    priceRange: "Sur devis",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* ═══════════ HERO — LE DOSSIER ═══════════ */}
      <section className="dossier relative overflow-hidden">
        <div className="shell grid items-center gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-24">
          <div>
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="eyebrow eyebrow-indigo">Cotonou · Bénin</span>
                <span className="dossier-rule hidden w-24 sm:block" />
                <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[#1f1a14]/50">
                  Dossier N°2026-01
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="display-title mt-8 text-[clamp(3.2rem,7vw,6.6rem)] text-[#1f1a14] text-balance leading-[0.98]">
                L’authenticité de nos <span className="display-italic text-[#2b3a67]">traditions</span>,{" "}
                <span className="display-italic text-[#a24936]">le plaisir de les partager.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="lede-dark mt-8 max-w-xl leading-[1.9]">
                Boissons traditionnelles béninoises, coffrets signatures et prestations événementielles —
                une invitation au partage, à Cotonou et partout ailleurs.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/boissons" className="btn btn-indigo">
                  Découvrir nos boissons <ArrowRight size={18} />
                </Link>
                <Link href="/coffrets" className="btn btn-outline-dark">
                  <Gift size={18} /> Explorer nos coffrets
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-12 grid max-w-lg gap-5 sm:grid-cols-2">
                <p className="margin-note flex items-start gap-2.5">
                  <Truck size={15} className="mt-0.5 shrink-0 text-[#a24936]" />
                  <span>Livraison à Cotonou et environs, confirmée avec l’équipe.</span>
                </p>
                <p className="margin-note flex items-start gap-2.5">
                  <HandHeart size={15} className="mt-0.5 shrink-0 text-[#a24936]" />
                  <span>Retrait sur rendez-vous au siège de la maison.</span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* Planche d'archives */}
          <Reveal delay={0.2}>
            <figure className="group relative">
              <div className="duotone relative aspect-[4/5] overflow-hidden rounded-[4px] border border-[#1f1a14]/20 shadow-[0_30px_70px_rgba(31,26,20,0.25)]">
                <HeroSlideshow
                  overlayClassName="bg-transparent"
                  imageClassName=""
                />
                <span className="stamp absolute bottom-4 left-4 z-10 bg-[#f5efe2]/90">
                  Archives WA FÀ-KÒ — 2026
                </span>
              </div>
              <figcaption className="mt-4 flex items-center justify-between">
                <span className="mono text-[0.66rem] uppercase tracking-[0.16em] text-[#1f1a14]/55">
                  Fig. 00 — Service en calebasse, Cotonou
                </span>
                <span className="mono text-[0.66rem] text-[#1f1a14]/40">Survolez pour révéler</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <MarqueeBand items={marqueeItems} />

      {/* ═══════════ 01 · LE CATALOGUE ═══════════ */}
      <section className="dossier relative overflow-hidden py-20 lg:py-28">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-end">
            <Reveal>
              <div className="flex items-end gap-6">
                <span className="chapter-number">01</span>
                <div>
                  <span className="eyebrow eyebrow-indigo">Le catalogue</span>
                  <h2 className="display-title mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] text-[#1f1a14] text-balance">
                    Trois expressions de la{" "}
                    <span className="display-italic text-[#2b3a67]">tradition</span>
                  </h2>
                </div>
              </div>
              <p className="lede-dark mt-6 max-w-2xl leading-[1.9]">
                Atan tchéké, Tchakpalo vivi et Tchoukoutou boss : une invitation à découvrir des saveurs
                qui racontent le Bénin.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="space-y-5">
              <p className="margin-note">
                Notes de la maison — chaque lot est préparé en petite quantité, selon la saison et la
                récolte de sorgho.
              </p>
              <Link href="/boissons" className="btn btn-outline-dark w-fit">
                Tout le catalogue <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {drinks.map((drink, index) => {
              const meta = drinkLots[drink.slug] ?? { lot: "Lot N°000 — Cotonou", fig: `Fig. 0${index + 1}` };
              return (
                <Reveal key={drink.slug} delay={index * 0.08} className="h-full">
                  <Link
                    href={`/boissons/${drink.slug}`}
                    className="archive-card group h-full"
                    aria-label={`Découvrir ${drink.name}`}
                  >
                    <div className="duotone relative aspect-[4/5] overflow-hidden">
                      <Image
                        src={drink.image}
                        alt={drink.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center"
                      />
                      <span className="tag absolute left-3 top-3">{drink.accent}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="stamp">{meta.lot}</span>
                        <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-[#1f1a14]/45">
                          {meta.fig}
                        </span>
                      </div>
                      <p className="mono mt-5 text-[0.62rem] uppercase tracking-[0.18em] text-[#a24936]">
                        {drink.subtitle}
                      </p>
                      <h3 className="font-display mt-2 text-[1.9rem] font-semibold leading-tight text-[#1f1a14]">
                        {drink.name}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-7 text-[#1f1a14]/70">{drink.shortDescription}</p>
                      <div className="dossier-rule mt-6" />
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <span className="mono text-[0.66rem] uppercase tracking-[0.12em] text-[#1f1a14]/55">
                          {drink.priceLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2b3a67]">
                          Voir la fiche
                          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ 02 · NOTRE MAISON ═══════════ */}
      <section className="dossier dossier-deep relative overflow-hidden border-t border-[#1f1a14]/15">
        <div className="shell grid items-center gap-16 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:py-28">
          <Reveal className="order-2 lg:order-1">
            <figure className="relative">
              <div className="duotone relative aspect-[5/6] overflow-hidden rounded-[4px] border border-[#1f1a14]/20 shadow-[0_30px_70px_rgba(31,26,20,0.22)]">
                <Image
                  src="/images/accessoires-calebasses.jpg"
                  alt="Calebasses artisanales de la maison WA FÀ-KÒ"
                  width={1200}
                  height={1300}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between">
                <span className="mono text-[0.66rem] uppercase tracking-[0.16em] text-[#1f1a14]/55">
                  Fig. 07 — Calebasses de la maison
                </span>
                <span className="stamp">Pièce unique</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="order-1 lg:order-2">
            <div className="flex items-end gap-6">
              <span className="chapter-number">02</span>
              <span className="eyebrow eyebrow-indigo">Notre maison</span>
            </div>
            <h2 className="display-title mt-6 text-[clamp(2.6rem,5.5vw,4.6rem)] text-[#1f1a14] text-balance">
              Un patrimoine vivant,{" "}
              <span className="display-italic text-[#2b3a67]">à transmettre</span>
            </h2>
            <div className="lede-dark mt-8 max-w-xl space-y-6 leading-[1.9]">
              <p>
                WA FÀ-KÒ œuvre à la valorisation du patrimoine culturel béninois à travers les boissons
                traditionnelles. La marque réunit dégustation, partage et savoir-faire dans une expérience
                à la fois authentique et contemporaine.
              </p>
              <p>
                Basée à Cotonou, elle propose ses boissons, des coffrets composés, des prestations pour
                événements, la livraison et la location d’accessoires traditionnels.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/a-propos" className="btn btn-indigo">
                Découvrir notre histoire <ArrowUpRight size={16} />
              </Link>
              <Link href="/prestations" className="btn btn-outline-dark">
                <CalendarDays size={16} /> Nos prestations
              </Link>
            </div>
            <div className="mt-12 grid max-w-xl gap-5 sm:grid-cols-2">
              <p className="margin-note flex items-start gap-2.5">
                <BookOpen size={15} className="mt-0.5 shrink-0 text-[#a24936]" />
                <span>
                  <strong className="text-[#1f1a14]">Mission.</strong> Valoriser les boissons
                  traditionnelles béninoises.
                </span>
              </p>
              <p className="margin-note flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#a24936]" />
                <span>
                  <strong className="text-[#1f1a14]">Ancrage.</strong> Cotonou, Bénin, au cœur de la
                  convivialité.
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ XWÉ FÀ — INSERT INDIGO ═══════════ */}
      <section className="relative overflow-hidden bg-[#2b3a67] text-[#f5efe2]">
        <div className="shell relative py-20 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4">
                  <span className="stamp border-[#f5efe2]/70 bg-transparent text-[#f5efe2]">
                    Collection 2026
                  </span>
                  <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[#f5efe2]/60">
                    Hors-série
                  </span>
                </div>
                <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4.2rem)] text-[#f5efe2] text-balance leading-[1.02]">
                  XWÉ FÀ, bien plus qu’un coffret,{" "}
                  <span className="display-italic">une expérience à vivre</span>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-[1.9] text-[#f5efe2]/80">
                  Des coffrets pensés pour les moments en solo, en couple, entre amis ou en groupe.
                  Coffret Solo, Coffret Couple, Coffret Groupe et Coffret Groupe Prestige.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/xwe-fa" className="btn btn-paper">
                  Découvrir XWÉ FÀ <ArrowRight size={17} />
                </Link>
                <Link href="/xwe-fa/coffret-solo" className="btn btn-outline-paper">
                  Coffret Solo
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ 03 · COFFRETS ═══════════ */}
      <section className="dossier relative overflow-hidden py-20 lg:py-28">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-end">
            <Reveal>
              <div className="flex items-end gap-6">
                <span className="chapter-number">03</span>
                <div>
                  <span className="eyebrow eyebrow-indigo">La sélection signature</span>
                  <h2 className="display-title mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] text-[#1f1a14] text-balance">
                    Nos coffrets <span className="display-italic text-[#2b3a67]">à offrir</span>
                  </h2>
                </div>
              </div>
              <p className="lede-dark mt-6 max-w-2xl leading-[1.9]">
                Des compositions soigneusement imaginées pour offrir, recevoir et faire découvrir
                l’univers WA FÀ-KÒ.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="space-y-5">
              <p className="margin-note">
                Chaque coffret est composé à la main et accompagné d’une carte expliquant l’origine des
                boissons.
              </p>
              <Link href="/coffrets" className="btn btn-indigo w-fit">
                <Gift size={18} /> Tous les coffrets
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {giftBoxes.map((giftBox, index) => {
              const meta = coffretLots[giftBox.slug] ?? {
                lot: `Lot N°1${index}0 — Cotonou`,
                fig: `Fig. 0${index + 4}`,
              };
              return (
                <Reveal key={giftBox.slug} delay={index * 0.08} className="h-full">
                  <Link
                    href={`/coffrets/${giftBox.slug}`}
                    className="archive-card group h-full"
                    aria-label={`Découvrir ${giftBox.name}`}
                  >
                    <div className="duotone relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={giftBox.image}
                        alt={giftBox.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center"
                      />
                      <span className="tag absolute left-3 top-3">
                        <Gift size={11} /> {giftBox.accent}
                      </span>
                      {meta.featured && (
                        <span className="stamp stamp-solid absolute right-3 top-3">Signature</span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="stamp">{meta.lot}</span>
                        <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-[#1f1a14]/45">
                          {meta.fig}
                        </span>
                      </div>
                      <p className="mono mt-5 text-[0.62rem] uppercase tracking-[0.18em] text-[#a24936]">
                        {giftBox.subtitle}
                      </p>
                      <h3 className="font-display mt-2 text-[1.85rem] font-semibold leading-tight text-[#1f1a14]">
                        {giftBox.name}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-7 text-[#1f1a14]/70">
                        {giftBox.shortDescription}
                      </p>
                      <div className="dossier-rule mt-6" />
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <span className="mono text-[0.66rem] uppercase tracking-[0.12em] text-[#1f1a14]/55">
                          {giftBox.priceLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2b3a67]">
                          Découvrir
                          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-12 grid max-w-3xl gap-5 sm:grid-cols-3">
              <p className="margin-note flex items-start gap-2.5">
                <Truck size={15} className="mt-0.5 shrink-0 text-[#a24936]" />
                <span>Livraison à Cotonou</span>
              </p>
              <p className="margin-note flex items-start gap-2.5">
                <HandHeart size={15} className="mt-0.5 shrink-0 text-[#a24936]" />
                <span>Retrait sur rendez-vous</span>
              </p>
              <p className="margin-note flex items-start gap-2.5">
                <BrandIcon name="whatsapp" size={15} className="mt-0.5 shrink-0 text-[#a24936]" />
                <span>Confirmation WhatsApp</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ 04 · EN MOUVEMENT ═══════════ */}
      <section className="dossier dossier-deep relative overflow-hidden border-t border-[#1f1a14]/15 py-20 lg:py-28">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <div className="flex items-end justify-center gap-6">
                <span className="chapter-number">04</span>
                <span className="eyebrow eyebrow-indigo">Présentation officielle</span>
              </div>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4rem)] text-[#1f1a14] text-balance">
                Découvrez <span className="display-italic text-[#2b3a67]">WA FÀ-KÒ en mouvement</span>
              </h2>
              <p className="lede-dark mx-auto mt-6 max-w-xl leading-[1.9]">
                Notre maison, nos boissons traditionnelles, nos coffrets et l’art du partage à Cotonou.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="mx-auto mt-14 max-w-4xl">
              <div className="overflow-hidden rounded-[4px] border border-[#1f1a14]/20 shadow-[0_30px_70px_rgba(31,26,20,0.22)]">
                <VideoPlayer
                  sources={videoSources as Array<{ src: string; type: string }>}
                  overlayClassName="absolute inset-0 bg-gradient-to-t from-[#0e0a07]/70 via-transparent to-transparent"
                  muted={false}
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between">
                <span className="mono text-[0.66rem] uppercase tracking-[0.16em] text-[#1f1a14]/55">
                  Fig. 08 — Film de présentation, 2 min
                </span>
                <span className="stamp">Archives 2026</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <WhatsAppLink
                message={buildGeneralMessage("la vidéo de présentation WA FÀ-KÒ")}
                label="Partager cette vidéo"
                className="btn btn-indigo"
              />
              <Link href="/a-propos" className="btn btn-outline-dark">
                En savoir plus <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ 05 · GALERIE ═══════════ */}
      <section className="dossier relative overflow-hidden py-20 lg:py-28">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-end">
            <Reveal>
              <div className="flex items-end gap-6">
                <span className="chapter-number">05</span>
                <div>
                  <span className="eyebrow eyebrow-indigo">En images</span>
                  <h2 className="display-title mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] text-[#1f1a14] text-balance">
                    Des moments qui{" "}
                    <span className="display-italic text-[#2b3a67]">se partagent</span>
                  </h2>
                </div>
              </div>
              <p className="lede-dark mt-6 max-w-2xl leading-[1.9]">
                Calebasses, terre cuite, coffrets et tables de fête : un aperçu de l’univers WA FÀ-KÒ.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <Link href="/galerie" className="btn btn-outline-dark w-fit">
                Toute la galerie <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {moments.map((moment, index) => (
              <Reveal key={moment.title} delay={index * 0.07}>
                <figure className="group">
                  <div className="duotone relative aspect-[4/5] overflow-hidden rounded-[4px] border border-[#1f1a14]/20">
                    <Image
                      src={moment.image}
                      alt={moment.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover object-center"
                    />
                    <span className="tag absolute left-3 top-3">{moment.label}</span>
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between">
                    <span className="font-display text-lg text-[#1f1a14]">{moment.title}</span>
                    <span className="mono text-[0.62rem] text-[#1f1a14]/45">Fig. 0{index + 9}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ 06 · PRESTATIONS ═══════════ */}
      <section className="dossier dossier-deep relative overflow-hidden border-t border-[#1f1a14]/15 py-20 lg:py-28">
        <div className="shell">
          <Reveal>
            <div className="flex items-end gap-6">
              <span className="chapter-number">06</span>
              <div>
                <span className="eyebrow eyebrow-indigo">Au-delà de la dégustation</span>
                <h2 className="display-title mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] text-[#1f1a14] text-balance">
                  Des prestations qui{" "}
                  <span className="display-italic text-[#2b3a67]">rassemblent</span>
                </h2>
              </div>
            </div>
            <p className="lede-dark mt-6 max-w-2xl leading-[1.9]">
              Buffets, baptêmes, communions, anniversaires et cérémonies : WA FÀ-KÒ accompagne vos
              événements avec ses boissons et ses accessoires traditionnels.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: CalendarDays,
                title: "Prestations événementielles",
                text: "Un accompagnement adapté à la nature de votre manifestation et au nombre de convives.",
                href: "/prestations",
                label: "Voir les prestations",
              },
              {
                icon: PackageOpen,
                title: "Location d’accessoires",
                text: "Calebasses, verres en terre cuite et éléments de présentation pour un service mémorable.",
                href: "/location",
                label: "Demander une location",
              },
              {
                icon: Truck,
                title: "Livraison & retrait",
                text: "Recevez vos boissons et coffrets à Cotonou ou récupérez votre commande sur rendez-vous.",
                href: "/coffrets",
                label: "Composer ma commande",
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 0.07} className="h-full">
                  <article className="archive-card flex h-full flex-col p-8">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-[4px] border border-[#2b3a67]/30 bg-[#2b3a67]/8 text-[#2b3a67]">
                        <Icon size={22} />
                      </span>
                      <span className="mono text-[0.62rem] uppercase tracking-[0.14em] text-[#1f1a14]/45">
                        § 0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-[#1f1a14]">
                      {service.title}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-[#1f1a14]/70">{service.text}</p>
                    <Link
                      href={service.href}
                      className="link-line link-line-dark mt-6"
                    >
                      {service.label} <ArrowRight size={15} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ TÉMOIGNAGES — insert sombre ═══════════ */}
      <Testimonials />

      {/* ═══════════ CTA FINAL — insert sombre ═══════════ */}
      <section className="relative overflow-hidden bg-[#120d09] py-24 lg:py-28">
        <div className="shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[4px] border border-gold/30 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
              <Image
                src="/images/coffret-celebration.jpg"
                alt="Coffret Célébration WA FÀ-KÒ pour vos événements"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0e0a07]/98 via-[#0e0a07]/85 to-[#0e0a07]/60" />
              <div className="grain absolute inset-0" />
              <div className="relative grid gap-12 p-10 md:p-16 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="eyebrow">Parlons de votre projet</span>
                    <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-cream/50">
                      Contact — {brand.city}
                    </span>
                  </div>
                  <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-cream text-balance leading-[1.05]">
                    La tradition, <span className="gold-text display-italic">partagée avec vous</span>
                  </h2>
                  <p className="lede mt-7 max-w-xl leading-relaxed">
                    Une commande, un coffret à offrir ou un événement à préparer ? WA FÀ-KÒ confirme
                    disponibilités, tarifs et modalités avec vous.
                  </p>
                  <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <WhatsAppLink
                      message={buildGeneralMessage("vos boissons, coffrets et prestations")}
                      label="Nous écrire sur WhatsApp"
                    />
                    <Link href="/a-propos#contact" className="btn btn-outline">
                      <MessageCircle size={18} /> Utiliser le formulaire
                    </Link>
                  </div>
                </div>
                <div className="glass rounded-[4px] border border-cream/15 p-7 backdrop-blur-lg">
                  <p className="field-label mb-3">Contact direct</p>
                  <a
                    href={brand.phoneHref}
                    className="mb-6 flex items-center gap-3 text-cream transition-colors hover:text-gold"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                      <Phone size={18} />
                    </span>
                    <span className="font-display text-2xl">{brand.phoneDisplay}</span>
                  </a>
                  <div className="tribal-rule my-6" />
                  <p className="text-sm leading-7 text-cream/70">
                    {brand.city}, livraison et retrait organisés avec l’équipe, selon vos besoins.
                  </p>
                  <Link href="/location" className="link-line mt-6">
                    Louer des accessoires <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
