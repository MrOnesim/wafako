import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  Gift,
  HandHeart,
  Leaf,
  MapPin,
  MessageCircle,
  PackageOpen,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { MarqueeBand } from "@/components/marquee-band";
import {
  CountUp,
  HorizontalRail,
  MarqueeLine,
  ParallaxImage,
  ScrollRevealText,
  StickyStory,
  TiltCard,
} from "@/components/motion-kit";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Testimonials } from "@/components/testimonials";
import { VideoPlayer } from "@/components/video-player";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { brand } from "@/data/catalog";
import { videoSources } from "@/data/gallery";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "WA FÀ-KÒ — Boissons traditionnelles à Cotonou" },
  description:
    "WA FÀ-KÒ valorise les boissons traditionnelles béninoises à Cotonou : Atan tchéké, Tchakpalo vivi, Tchoukoutou boss, coffrets XWÉ FÀ et prestations événementielles. Commandez en ligne.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description: brand.tagline,
    url: "/",
    images: [
      {
        url: "/images/hero-image.jpg",
        width: 1200,
        height: 630,
        alt: "Univers des boissons traditionnelles WA FÀ-KÒ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WA FÀ-KÒ — La tradition dans chaque dégustation",
    description: "Boissons traditionnelles, coffrets XWÉ FÀ et prestations événementielles à Cotonou, Bénin.",
    images: ["/images/hero-image.jpg"],
  },
};

const marqueeItems = [
  "Atan tchéké",
  "Tchakpalo vivi",
  "Tchoukoutou boss",
  "Coffrets XWÉ FÀ",
  "Prestations événementielles",
  "Location d’accessoires",
];

const railItems = [
  {
    id: "atan",
    eyebrow: "01 · Douceur",
    title: "Atan tchéké",
    text: "Une douceur végétale servie dans la tradition, pour les moments qui appellent la conversation.",
    image: "/images/Atan.jpeg",
    imageAlt: "Boisson traditionnelle Atan tchéké WA FÀ-KÒ",
    href: "/boissons/atan-tcheke",
    price: "Dès 2 000 F / litre",
  },
  {
    id: "tchakpalo",
    eyebrow: "02 · Fraîcheur",
    title: "Tchakpalo vivi",
    text: "Le caractère du grain, une fraîcheur assumée et le goût franc des recettes transmises.",
    image: "/images/Tchakpalo.jpeg",
    imageAlt: "Boisson traditionnelle Tchakpalo vivi WA FÀ-KÒ",
    href: "/boissons/tchakpalo-vivi",
    price: "Dès 2 000 F / litre",
  },
  {
    id: "tchoukoutou",
    eyebrow: "03 · Caractère",
    title: "Tchoukoutou boss",
    text: "La boisson des grandes tablées : authentique, généreuse, faite pour être partagée.",
    image: "/images/Tchoukoutou.jpeg",
    imageAlt: "Boisson traditionnelle Tchoukoutou boss WA FÀ-KÒ",
    href: "/boissons/tchoukoutou-boss",
    price: "Dès 2 000 F / litre",
  },
  {
    id: "xwe-fa-solo",
    eyebrow: "04 · XWÉ FÀ",
    title: "Coffret Solo",
    text: "Un geste pour soi ou pour un proche : la dégustation traditionnelle réunie dans un écrin.",
    image: "/images/coffret-decouverte.jpg",
    imageAlt: "Coffret Solo XWÉ FÀ WA FÀ-KÒ",
    href: "/xwe-fa/coffret-solo",
    price: "Sur devis",
  },
  {
    id: "xwe-fa-couple",
    eyebrow: "05 · XWÉ FÀ",
    title: "Coffret Couple",
    text: "Deux personnes, une même expérience : le cadeau qui transforme un partage en souvenir.",
    image: "/images/coffret-celebration.jpg",
    imageAlt: "Coffret Couple XWÉ FÀ WA FÀ-KÒ",
    href: "/xwe-fa/coffret-couple",
    price: "Sur devis",
  },
];

const storyChapters = [
  {
    id: "geste",
    eyebrow: "Chapitre 01 · Le geste",
    title: "Des recettes qui se transmettent",
    text: "Derrière chaque dégustation, il y a un geste appris, répété et transmis. WA FÀ-KÒ le porte avec fierté, à Cotonou et au-delà.",
    image: "/images/gallery-boisson-1.jpg",
    imageAlt: "Préparation d’une boisson traditionnelle WA FÀ-KÒ",
  },
  {
    id: "matiere",
    eyebrow: "Chapitre 02 · La matière",
    title: "L’artisanat au service du partage",
    text: "Calebasses, terre cuite et présentations soignées : les accessoires font partie intégrante de l’expérience, pas un simple décor.",
    image: "/images/accessoires-terre-cuite.jpg",
    imageAlt: "Accessoires en terre cuite WA FÀ-KÒ",
  },
  {
    id: "partage",
    eyebrow: "Chapitre 03 · Le partage",
    title: "Une table, une histoire, un souvenir",
    text: "Anniversaires, cérémonies, dîners entre amis : nos boissons et nos coffrets donnent une place à la tradition dans vos grands moments.",
    image: "/images/gallery-evenement-1.jpg",
    imageAlt: "Table de fête avec les boissons WA FÀ-KÒ",
  },
];

const moments = [
  { image: "/images/Atan.jpeg", label: "Douceur", title: "Atan tchéké" },
  { image: "/images/Tchakpalo.jpeg", label: "Fraîcheur", title: "Tchakpalo vivi" },
  { image: "/images/Tchoukoutou.jpeg", label: "Caractère", title: "Tchoukoutou boss" },
  { image: "/images/gallery-coffret-1.jpg", label: "À offrir", title: "Coffrets XWÉ FÀ" },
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

      {/* ═══════════ HERO IMMERSIF ═══════════ */}
      <section className="relative isolate flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden">
        <HeroSlideshow
          images={[
            "/images/hero-image.jpg",
            "/images/Atan.jpeg",
            "/images/Tchakpalo.jpeg",
            "/images/Tchoukoutou.jpeg",
            "/images/xwe-fa.jpeg",
            "/images/gallery-evenement-1.jpg",
          ]}
        />
        <div className="hero-vignette pointer-events-none absolute inset-0 z-[1]" />
        <div className="pointer-events-none absolute bottom-0 left-0 z-[1] h-40 w-full bg-gradient-to-t from-ink to-transparent" />

        <div className="shell relative z-10 grid items-center gap-14 py-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-3xl">
            <Reveal>
              <div className="glass inline-flex items-center gap-3 rounded-full py-2 pl-3 pr-5 backdrop-blur-md">
                <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-cream/85">
                  Cotonou · Bénin · Depuis toujours
                </span>
              </div>
            </Reveal>

            <h1 className="display-title mt-8 text-[clamp(2.9rem,7vw,6.4rem)] leading-[0.98] text-cream">
              <ScrollRevealText as="span" text="L’authenticité de nos" className="block" />
              <ScrollRevealText
                as="span"
                text="traditions,"
                className="shimmer-text gold-text display-italic block"
                delay={0.12}
              />
              <ScrollRevealText
                as="span"
                text="le plaisir de les partager."
                className="mt-2 block text-[0.58em] leading-[1.1]"
                delay={0.24}
              />
            </h1>

            <Reveal delay={0.28}>
              <p className="lede mt-8 max-w-xl leading-relaxed">
                Trois boissons traditionnelles, les coffrets XWÉ FÀ et des prestations sur mesure : une maison
                qui fait vivre le patrimoine béninois, une dégustation à la fois.
              </p>
            </Reveal>

            <Reveal delay={0.36}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/commande" className="btn btn-gold inline-flex items-center gap-2">
                  <ShoppingBag size={18} /> Commander en ligne
                </Link>
                <Link href="/boissons" className="btn btn-outline inline-flex items-center gap-2">
                  Découvrir nos boissons <ArrowRight size={18} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.44}>
              <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-cream/60">
                <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-gold" /> Paiement Fedapay sécurisé</span>
                <span className="inline-flex items-center gap-2"><Truck size={15} className="text-gold" /> Livraison Cotonou</span>
              </p>
            </Reveal>
          </div>

          {/* Carte flottante animée au survol */}
          <TiltCard className="hidden lg:block">
            <div className="glass relative mx-auto max-w-sm overflow-hidden rounded-[2.25rem] border border-cream/12 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[1.5rem] border border-gold/30 shadow-[0_0_40px_rgba(223,160,75,0.3)]">
                  <Image
                    src="/images/logo-compact.jpg"
                    alt="Logo officiel WA FÀ-KÒ"
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-cream">{brand.name}</p>
                  <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-gold">
                    La référence en boissons traditionnelles
                  </p>
                </div>
              </div>
              <div className="tribal-rule my-6" />
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl border border-cream/10 bg-night/60 p-4">
                  <p className="font-display text-2xl font-bold text-gold"><CountUp value={3} /></p>
                  <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-wider text-cream/60">Saveurs</p>
                </div>
                <div className="rounded-2xl border border-cream/10 bg-night/60 p-4">
                  <p className="font-display text-2xl font-bold text-gold"><CountUp value={4} /></p>
                  <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-wider text-cream/60">Coffrets XWÉ FÀ</p>
                </div>
                <div className="rounded-2xl border border-cream/10 bg-night/60 p-4">
                  <p className="font-display text-2xl font-bold text-gold"><CountUp value={1} /></p>
                  <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-wider text-cream/60">Maison</p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-gold/25 bg-gold/8 px-4 py-3">
                <CreditCard size={18} className="shrink-0 text-gold" />
                <span className="text-xs leading-5 text-cream/75">
                  Carte & mobile money sur la page Fedapay
                </span>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      <MarqueeBand items={marqueeItems} />

      {/* ═══════════ BANDE DE SIGNATURE ═══════════ */}
      <section className="relative overflow-hidden border-b border-cream/10 bg-ink">
        <div className="shell relative py-10">
          <div className="feature-strip">
            <div className="feature-card">
              <span className="feature-icon"><Leaf size={18} /></span>
              <div>
                <p className="feature-label">Tradition</p>
                <h2>Des recettes ancestrales</h2>
              </div>
            </div>
            <div className="feature-card">
              <span className="feature-icon"><Gift size={18} /></span>
              <div>
                <p className="feature-label">XWÉ FÀ</p>
                <h2>Des coffrets à vivre</h2>
              </div>
            </div>
            <div className="feature-card">
              <span className="feature-icon"><CalendarDays size={18} /></span>
              <div>
                <p className="feature-label">Événements</p>
                <h2>Une expérience sur mesure</h2>
              </div>
            </div>
            <div className="feature-card">
              <span className="feature-icon"><Truck size={18} /></span>
              <div>
                <p className="feature-label">Commande</p>
                <h2>Livraison ou retrait</h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ RAIL HORIZONTAL — PRODUITS ═══════════ */}
      <section className="relative border-y border-cream/10 bg-night/60">
        <div className="shell relative z-10 pt-20 text-center lg:pt-28">
          <span className="eyebrow eyebrow-center">Le catalogue en mouvement</span>
          <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.6rem)] text-cream text-balance">
            Cinq façons d’entrer dans <span className="gold-text shimmer-text display-italic">l’univers WA FÀ-KÒ</span>
          </h2>
          <p className="lede mx-auto mt-5 max-w-2xl">
            Faites défiler pour parcourir nos boissons et les coffrets XWÉ FÀ, pensés pour chaque occasion.
          </p>
        </div>
        <HorizontalRail
          items={railItems.map((item) => ({
            id: item.id,
            eyebrow: item.eyebrow,
            title: item.title,
            text: item.text,
            image: item.image,
            imageAlt: item.imageAlt,
            content: (
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-sm font-bold text-gold">{item.price}</span>
                <Link href={item.href} className="link-line">
                  Découvrir <ArrowRight size={15} />
                </Link>
              </div>
            ),
          }))}
        />
      </section>

      <MarqueeLine text="La tradition dans chaque dégustation" reverse />

      {/* ═══════════ RÉCIT EN SCROLL COLLANT ═══════════ */}
      <div className="bg-ink">
        <div className="shell pt-20 text-center lg:pt-28">
          <span className="eyebrow eyebrow-center">Notre maison</span>
          <h2 className="display-title mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,5.5vw,4.6rem)] text-cream text-balance">
            Un patrimoine vivant, <span className="display-italic text-gold">à transmettre</span>
          </h2>
        </div>
        <StickyStory chapters={storyChapters} className="mt-10" />
      </div>

      {/* ═══════════ XWÉ FÀ — IMAGE EN PARALLAXE ═══════════ */}
      <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden border-y border-gold/20">
        <div className="absolute inset-0">
          <ParallaxImage
            src="/images/xwe-fa.jpeg"
            alt="Univers XWÉ FÀ — coffrets WA FÀ-KÒ"
            className="h-full w-full"
            sizes="100vw"
            speed={0.24}
            overlayClassName="bg-gradient-to-r from-ink via-ink/85 to-ink/25"
          />
        </div>
        <div className="shell relative z-10 py-28">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow">La collection XWÉ FÀ</span>
            </Reveal>
            <h2 className="display-title mt-6 text-[clamp(3rem,8vw,7rem)] leading-[0.92] text-cream">
              <ScrollRevealText as="span" text="XWÉ FÀ," className="block" />
              <ScrollRevealText
                as="span"
                text="bien plus qu’un coffret."
                className="gold-text shimmer-text display-italic block"
                delay={0.15}
              />
            </h2>
            <Reveal delay={0.2}>
              <p className="lede mt-7 max-w-xl">
                Solo, Couple, Groupe, Groupe Prestige : quatre expériences composées pour recevoir, offrir et
                rassembler. Les coffrets sont réunis au même endroit, sur une seule page.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/xwe-fa" className="btn btn-gold inline-flex items-center gap-2">
                  Entrer dans XWÉ FÀ <ArrowUpRight size={18} />
                </Link>
                <Link href="/xwe-fa/coffret-couple" className="btn btn-outline">
                  Voir le Coffret Couple
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="big-number pointer-events-none absolute bottom-2 right-6 z-[1] hidden lg:block">04</div>
      </section>

      {/* ═══════════ GALERIE — CARTES INCLINÉES ═══════════ */}
      <section className="section-space relative overflow-hidden bg-ink">
        <div className="pattern-diamonds pattern-fade pointer-events-none absolute inset-0 opacity-25" />
        <div className="shell relative">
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
              <Reveal key={moment.title} delay={index * 0.08}>
                <TiltCard>
                  <figure className="image-frame image-shade card-hover group relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-cream/10">
                    <Image
                      src={moment.image}
                      alt={moment.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover object-center"
                    />
                    <figcaption className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-ink/92 via-ink/25 to-transparent p-6">
                      <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-gold">
                        {moment.label}
                      </p>
                      <p className="font-display mt-1.5 text-xl text-cream">{moment.title}</p>
                    </figcaption>
                  </figure>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ VIDÉO — LECTURE À LA DEMANDE ═══════════ */}
      <section className="relative overflow-hidden border-y border-cream/10 bg-night/70">
        <div className="shell relative z-10 py-24 lg:py-28">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <span className="eyebrow eyebrow-center">Présentation WA FÀ-KÒ</span>
              <h2 className="display-title mt-6 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
                Découvrez <span className="gold-text display-italic">WA FÀ-KÒ en mouvement</span>
              </h2>
              <p className="lede mx-auto mt-6 max-w-xl">
                Une vidéo de présentation, à lancer quand vous le souhaitez : notre maison, nos boissons, nos
                coffrets et l’art du partage à Cotonou.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="hero-frame relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
              <VideoPlayer
                sources={videoSources as Array<{ src: string; type: string }>}
                overlayClassName="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                muted={false}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ COMMANDE DIRECTE + MOYENS DE PAIEMENT ═══════════ */}
      <section className="section-space relative overflow-hidden bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="Commande directe"
            title={<>Votre commande, <span className="gold-text display-italic">en quelques gestes</span></>}
            description="Choisissez vos boissons et vos coffrets, remplissez vos coordonnées, puis réglez en ligne ou confirmez sur WhatsApp."
            align="center"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShoppingBag,
                step: "01",
                title: "Composez votre panier",
                text: "Ajoutez des boissons au litre ou un coffret XWÉ FÀ depuis sa fiche. Les quantités se gèrent en un clic.",
              },
              {
                icon: CreditCard,
                step: "02",
                title: "Choisissez votre paiement",
                text: "Réglez par carte bancaire ou mobile money avec Fedapay, ou demandez une confirmation WhatsApp.",
              },
              {
                icon: Truck,
                step: "03",
                title: "Recevez ou retirez",
                text: "Livraison à Cotonou et dans les environs, ou retrait sur rendez-vous. L’équipe confirme les modalités.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={index * 0.1}>
                  <article className="card-dark card-hover card-shine flex h-full flex-col p-8">
                    <div className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-[1.4rem] border border-gold/25 bg-gold/10 text-gold">
                        <Icon size={24} />
                      </span>
                      <span className="big-number text-5xl">{item.step}</span>
                    </div>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-cream">{item.title}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-cream/65">{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.12}>
            <div className="glass mt-8 flex flex-col gap-6 rounded-[1.75rem] border border-gold/20 p-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <span className="inline-flex items-center gap-2.5 text-sm text-cream/85">
                  <CreditCard size={20} className="text-gold" /> Carte bancaire · Fedapay
                </span>
                <span className="inline-flex items-center gap-2.5 text-sm text-cream/85">
                  <Smartphone size={20} className="text-gold" /> MTN Moov · Celtiis
                </span>
                <span className="inline-flex items-center gap-2.5 text-sm text-cream/85">
                  <MessageCircle size={20} className="text-gold" /> Confirmation WhatsApp
                </span>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/panier" className="btn btn-gold inline-flex items-center gap-2">
                  Voir mon panier <ArrowRight size={17} />
                </Link>
                <WhatsAppLink message={buildGeneralMessage("une commande directe")} label="Écrire sur WhatsApp" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════ PRESTATIONS ═══════════ */}
      <section className="relative overflow-hidden border-y border-cream/10 bg-night/60">
        <div className="pattern-diamonds pointer-events-none absolute inset-0 opacity-30" />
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
                icon: PackageOpen,
                title: "Location d’accessoires",
                text: "Calebasses, verres en terre cuite et éléments de présentation pour un service mémorable.",
                href: "/location",
                label: "Demander une location",
              },
              {
                icon: MapPin,
                title: "Livraison & retrait",
                text: "Recevez vos boissons et coffrets à Cotonou ou récupérez votre commande sur rendez-vous.",
                href: "/commande",
                label: "Composer ma commande",
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.title} delay={index * 0.08} className="h-full">
                  <article className="card-dark card-hover card-shine flex h-full flex-col p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-[1.5rem] border border-gold/25 bg-gold/10 text-gold">
                      <Icon size={24} />
                    </span>
                    <h3 className="font-display mt-7 text-2xl font-semibold text-cream">{service.title}</h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-cream/65">{service.text}</p>
                    <Link href={service.href} className="link-line mt-7">
                      {service.label} <ArrowRight size={15} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ═══════════ CTA FINAL ═══════════ */}
      <section className="relative isolate overflow-hidden bg-ink py-24 lg:py-32">
        <div className="shell">
          <div className="hero-frame relative overflow-hidden rounded-[2.25rem] border border-gold/30 shadow-[0_35px_90px_rgba(0,0,0,0.55)]">
            <div className="absolute inset-0">
              <ParallaxImage
                src="/images/coffret-celebration.jpg"
                alt="Coffret Célébration WA FÀ-KÒ pour vos événements"
                className="h-full w-full"
                sizes="100vw"
                speed={0.14}
                overlayClassName="bg-gradient-to-r from-ink/98 via-ink/88 to-ink/65"
              />
            </div>
            <div className="grain pointer-events-none absolute inset-0" />
            <div className="relative grid gap-12 p-10 md:p-16 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
              <div>
                <span className="eyebrow">Parlons de votre projet</span>
                <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-cream text-balance leading-[1.05]">
                  La tradition, <span className="gold-text shimmer-text display-italic">partagée avec vous</span>
                </h2>
                <p className="lede mt-7 max-w-xl leading-relaxed">
                  Une commande, un coffret XWÉ FÀ à offrir ou un événement à préparer ? Écrivez-nous, l’équipe
                  confirme disponibilités, tarifs et modalités.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <WhatsAppLink
                    message={buildGeneralMessage("vos boissons, coffrets XWÉ FÀ et prestations")}
                    label="Nous écrire sur WhatsApp"
                  />
                  <Link href="/a-propos#contact" className="btn btn-outline inline-flex items-center gap-2">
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
                  {brand.city} · livraison et retrait organisés avec l’équipe, selon vos besoins.
                </p>
                <div className="mt-6 space-y-2 text-sm text-cream/85">
                  <p className="flex items-center gap-2"><HandHeart size={16} className="text-gold" /> Retrait sur rendez-vous</p>
                  <p className="flex items-center gap-2"><ShieldCheck size={16} className="text-gold" /> Paiement sécurisé Fedapay</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
