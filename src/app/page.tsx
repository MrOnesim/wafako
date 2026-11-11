import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Gift,
  HandHeart,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BoxCard } from "@/components/box-card";
import { DrinkCard } from "@/components/drink-card";
import { Testimonials } from "@/components/testimonials";
import { MarqueeBand } from "@/components/marquee-band";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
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
    image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://wafako.bj"}/images/logo-officiel.png`,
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
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Boissons traditionnelles et coffrets WA FÀ-KÒ",
      itemListElement: drinks.map((drink) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Product", name: drink.name, image: drink.image },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative isolate flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden">
        <HeroSlideshow />

        <div className="shell relative z-10 grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div className="max-w-2xl">
            <Reveal>
              <div className="glass inline-flex items-center gap-3 rounded-full py-2 pl-3 pr-5 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
                </span>
                <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-cream/85">
                  Cotonou · Bénin
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="display-title mt-8 text-[clamp(3rem,7vw,6.4rem)] text-cream text-balance leading-[1.02]">
                L’authenticité de nos <span className="display-italic">traditions</span>,{" "}
                <span className="gold-text">le plaisir de les partager.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="lede mt-7 max-w-xl leading-relaxed">
                Boissons traditionnelles béninoises, coffrets signatures et prestations événementielles —
                une invitation au partage, à Cotonou et partout ailleurs.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/boissons" className="btn btn-gold">
                  Découvrir nos boissons <ArrowRight size={18} />
                </Link>
                <Link href="/coffrets" className="btn btn-outline">
                  <Gift size={18} /> Explorer nos coffrets
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Carte flottante */}
          <Reveal delay={0.2} className="hidden lg:block">
            <div className="relative mx-auto max-w-sm">
              <div className="pointer-events-none absolute -inset-8 rounded-full bg-gold/12 blur-[90px]" />
              <div className="float-slow glass relative overflow-hidden rounded-[2.25rem] border border-cream/12 p-7 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
                <div className="mb-6 flex items-center gap-4">
                  <Image
                    src="/images/logo-compact.jpg"
                    alt="Logo officiel WA FÀ-KÒ"
                    width={630}
                    height={630}
                    priority
                    className="h-20 w-20 rounded-[1.5rem] border border-gold/30 object-cover shadow-[0_0_40px_rgba(223,160,75,0.35)]"
                  />
                  <div>
                    <p className="font-display text-2xl font-bold tracking-tight text-cream">{brand.name}</p>
                  </div>
                </div>
                <div className="tribal-rule my-6" />
                <div className="mb-5 flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} className="fill-gold text-gold" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-cream/70">L’expérience signature</span>
                </div>
                <p className="font-display text-xl italic leading-snug text-cream/90">
                  « {brand.baseline} »
                </p>
                <div className="mt-7 grid grid-cols-2 gap-2.5 text-center">
                  <div className="rounded-2xl border border-cream/10 bg-night/60 p-4">
                    <Truck size={18} className="mx-auto mb-3 text-gold" />
                    <p className="text-[0.65rem] font-bold uppercase tracking-wider text-cream/65">
                      Livraison Cotonou
                    </p>
                  </div>
                  <div className="rounded-2xl border border-cream/10 bg-night/60 p-4">
                    <HandHeart size={18} className="mx-auto mb-3 text-gold" />
                    <p className="text-[0.65rem] font-bold uppercase tracking-wider text-cream/65">
                      Retrait sur RDV
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
          <div className="scroll-hint"><span /></div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.25em] text-cream/45">Défiler</p>
        </div>
      </section>

      <MarqueeBand items={marqueeItems} />

      {/* ═══════════ 01 · NOTRE MAISON ═══════════ */}
      <section className="section-light relative overflow-hidden">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative grid items-center gap-16 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-32">
          <Reveal className="order-2 lg:order-1">
            <div className="relative">
              <div className="image-frame overflow-hidden rounded-[2.25rem] border border-[#3a2416]/10 shadow-[0_35px_90px_rgba(58,36,22,0.18)]">
                <Image
                  src="/images/accessoires-calebasses.jpg"
                  alt="Calebasses artisanales de la maison WA FÀ-KÒ"
                  width={1200}
                  height={1300}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[5/6] w-full object-cover object-center"
                />
              </div>
              <div className="float-slow absolute -bottom-8 -right-4 max-w-[16rem] rounded-[1.75rem] border border-[#3a2416]/10 bg-white p-6 shadow-[0_25px_60px_rgba(58,36,22,0.18)] sm:-right-8">
                <span className="font-display block text-5xl leading-none text-[#a3611f]/30">“</span>
                <p className="font-display -mt-4 text-lg italic leading-snug text-[#26160c]">
                  La tradition n’est pas un décor. C’est un geste que l’on partage.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2">
            <span className="eyebrow eyebrow-dark">01 — Notre maison</span>
            <h2 className="display-title mt-6 text-[clamp(2.6rem,5.5vw,4.6rem)] text-[#26160c] text-balance">
              Un patrimoine vivant,{" "}
              <span className="display-italic text-[#a3611f]">à transmettre</span>
            </h2>
            <div className="lede-dark mt-8 max-w-xl space-y-6">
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
              <Link href="/a-propos" className="btn btn-dark">
                Découvrir notre histoire <ArrowUpRight size={16} />
              </Link>
              <Link href="/prestations" className="btn btn-outline-dark">
                <CalendarDays size={16} /> Nos prestations
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="rounded-[1.5rem] border border-[#3a2416]/10 bg-white p-6">
                <Sparkles size={22} className="text-[#a3611f]" />
                <p className="mt-4 text-sm font-bold text-[#26160c]">Mission</p>
                <p className="mt-2 text-xs leading-6 muted-dark">
                  Valoriser les boissons traditionnelles béninoises.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-[#3a2416]/10 bg-white p-6">
                <MapPin size={22} className="text-[#a3611f]" />
                <p className="mt-4 text-sm font-bold text-[#26160c]">Ancrage</p>
                <p className="mt-2 text-xs leading-6 muted-dark">
                  Cotonou, Bénin, au cœur de la convivialité.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ 02 · BOISSONS ═══════════ */}
      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="shell">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <span className="eyebrow eyebrow-dark">02 — Le catalogue</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-[#26160c] text-balance">
                Trois expressions de la{" "}
                <span className="display-italic text-[#a3611f]">tradition</span>
              </h2>
              <p className="lede-dark mt-5 max-w-2xl">
                Atan tchéké, Tchakpalo vivi et Tchoukoutou boss : une invitation à découvrir des saveurs
                qui racontent le Bénin.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="shrink-0">
              <Link href="/boissons" className="btn btn-outline-dark">
                Tout le catalogue <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {drinks.map((drink, index) => (
              <DrinkCard key={drink.slug} drink={drink} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ XWÉ FÀ — COLLECTION D'EXPÉRIENCES ═══════════ */}
      <section className="relative overflow-hidden border-t border-cream/10 bg-gradient-to-b from-ink via-cocoa/20 to-ink">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[52rem] -translate-x-1/2 rounded-full bg-gold/8 blur-[140px]" />
        <div className="shell relative py-20 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow">Nouvelle collection</span>
                <h2 className="display-title mt-5 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance leading-[1.05]">
                  XWÉ FÀ — Bien plus qu’un coffret, <span className="gold-text display-italic">une expérience à vivre</span>
                </h2>
                <p className="lede mt-6 max-w-xl leading-relaxed">
                  Des coffrets pensés pour les moments en solo, en couple, entre amis ou en groupe.
                  Coffret Solo, Coffret Groupe et Coffret Groupe Prestige.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/xwe-fa" className="btn btn-gold">
                  Découvrir XWÉ FÀ <ArrowRight size={17} />
                </Link>
                <Link href="/xwe-fa/coffret-solo" className="btn btn-outline">
                  Coffret Solo
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ 03 · COFFRETS ═══════════ */}
      <section className="relative overflow-hidden bg-ink">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[32rem] w-[56rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[140px]" />
        <div className="shell relative py-24 lg:py-32">
          <SectionHeading
            eyebrow="03 — La sélection signature"
            title={<>Nos coffrets <span className="gold-text display-italic">à offrir</span></>}
            description="Des compositions soigneusement imaginées pour offrir, recevoir et faire découvrir l’univers WA FÀ-KÒ."
            action={
              <Link href="/coffrets" className="btn btn-gold">
                <Gift size={18} /> Tous les coffrets
              </Link>
            }
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {giftBoxes.map((giftBox, index) => (
              <BoxCard key={giftBox.slug} giftBox={giftBox} index={index} featured={index === 1} />
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <Truck size={15} className="text-gold" /> Livraison à Cotonou
              </span>
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <HandHeart size={15} className="text-gold" /> Retrait sur rendez-vous
              </span>
              <span className="glass inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-5 py-2.5 backdrop-blur-md">
                <MessageCircle size={15} className="text-gold" /> Confirmation WhatsApp
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ VIDÉO DE PRÉSENTATION ═══════════ */}
      <section className="relative overflow-hidden border-t border-cream/10 bg-night/70">
        <div className="pattern-diamonds pattern-fade absolute inset-0 opacity-30" />
        <div className="shell relative z-10 py-24 lg:py-28">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <span className="eyebrow eyebrow-center">Présentation WA FÀ-KÒ</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
                Découvrez <span className="gold-text display-italic">WA FÀ-KÒ en mouvement</span>
              </h2>
              <p className="lede mx-auto mt-6 max-w-xl">
                Notre maison, nos boissons traditionnelles, nos coffrets et l’art du partage à Cotonou.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="hero-frame relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
              <VideoPlayer
                sources={videoSources as Array<{ src: string; type: string }>}
                overlayClassName="absolute inset-0 bg-gradient-to-t from-[#0e0a07]/70 via-transparent to-transparent"
                muted={false}
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <WhatsAppLink
                message={buildGeneralMessage("la vidéo de présentation WA FÀ-KÒ")}
                label="Partager cette vidéo"
              />
              <Link href="/a-propos" className="btn btn-outline">
                En savoir plus <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ GALERIE ═══════════ */}
      <section className="relative overflow-hidden border-t border-cream/10 bg-ink">
        <div className="shell py-24 lg:py-28">
          <SectionHeading
            eyebrow="En images"
            title={<>Des moments qui <span className="gold-text display-italic">se partagent</span></>}
            description="Calebasses, terre cuite, coffrets et tables de fête : un aperçu de l’univers WA FÀ-KÒ."
            action={
              <Link href="/galerie" className="btn btn-outline">
                Toute la galerie <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {moments.map((moment, index) => (
              <Reveal key={moment.title} delay={index * 0.07}>
                <figure className="image-frame image-shade card-hover group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-cream/10">
                  <Image
                    src={moment.image}
                    alt={moment.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                  <figcaption className="absolute inset-0 z-20 flex flex-col justify-end p-6 bg-gradient-to-t from-[#0e0a07]/90 via-[#0e0a07]/30 to-transparent">
                    <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-gold">
                      {moment.label}
                    </p>
                    <p className="font-display mt-1.5 text-xl text-cream">{moment.title}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRESTATIONS ═══════════ */}
      <section className="relative overflow-hidden border-t border-cream/10 bg-night/60">
        <div className="pattern-diamonds absolute inset-0 opacity-40" />
        <div className="shell relative py-24 lg:py-28">
          <SectionHeading
            eyebrow="Au-delà de la dégustation"
            title={<>Des prestations qui <span className="gold-text display-italic">rassemblent</span></>}
            description="Buffets, baptêmes, communions, anniversaires et cérémonies : WA FÀ-KÒ accompagne vos événements avec ses boissons et ses accessoires traditionnels."
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: CalendarDays,
                title: "Prestations événementielles",
                text: "Un accompagnement adapté à la nature de votre manifestation et au nombre de convives.",
                href: "/prestations",
                label: "Voir les prestations",
              },
              {
                icon: Sparkles,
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
                  <article className="card-dark card-hover card-shine flex h-full flex-col p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-[1.5rem] border border-gold/25 bg-gold/10 text-gold">
                      <Icon size={24} />
                    </span>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-cream">{service.title}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-cream/65">{service.text}</p>
                    <Link href={service.href} className="link-line mt-auto">
                      {service.label} <ArrowRight size={15} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ TÉMOIGNAGES ═══════════ */}
      <Testimonials />

      {/* ═══════════ CTA IMMERSIF ═══════════ */}
      <section className="relative overflow-hidden bg-ink py-24 lg:py-28">
        <div className="shell">
          <Reveal>
            <div className="hero-frame relative overflow-hidden rounded-[2.25rem] border border-gold/30 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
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
                  <span className="eyebrow">Parlons de votre projet</span>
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
                <div className="glass rounded-[2rem] border border-cream/15 p-7 backdrop-blur-lg">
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
                    {brand.city} — livraison et retrait organisés avec l’équipe, selon vos besoins.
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
