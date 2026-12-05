import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Gift,
  Info,
  PackageCheck,
  Store,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { BoxCard } from "@/components/box-card";
import { OrderForm } from "@/components/order-form";
import { Reveal } from "@/components/reveal";
import { VideoPlayer } from "@/components/video-player";
import { findXweFaCoffret, xweFaCoffrets } from "@/data/catalog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return xweFaCoffrets.map((coffret) => ({ slug: coffret.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const coffret = findXweFaCoffret(slug);
  if (!coffret) return { title: "Coffret introuvable" };

  return {
    title: `${coffret.name} — Composition et commande`,
    description: `${coffret.name} : ${coffret.shortDescription} Découvrez sa composition détaillée et commandez par livraison ou retrait à Cotonou.`,
    alternates: { canonical: `/xwe-fa/${coffret.slug}` },
    openGraph: {
      title: `${coffret.name} | WA FÀ-KÒ`,
      description: coffret.shortDescription,
      url: `/xwe-fa/${coffret.slug}`,
      images: [coffret.image],
    },
  };
}

export default async function XweFaDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const coffret = findXweFaCoffret(slug);
  if (!coffret) notFound();

  const others = xweFaCoffrets.filter((item) => item.slug !== coffret.slug);

  return (
    <>
      <section className="border-b border-cream/10 bg-night/40 py-8">
        <div className="shell flex flex-wrap items-center gap-2 text-xs text-cream/55">
          <Link href="/" className="hover:text-gold">Accueil</Link>
          <ChevronRight size={13} />
          <Link href="/xwe-fa" className="hover:text-gold">XWÉ FÀ</Link>
          <ChevronRight size={13} />
          <span className="text-gold">{coffret.name}</span>
        </div>
      </section>

      <section className="section-space relative">
        {coffret.slug === "coffret-groupe-prestige" && (
          <div
            className="big-number-architecture big-number-architecture-wide pointer-events-none absolute right-[5%] top-6 hidden lg:block"
            aria-hidden="true"
          >
            01 à 10
          </div>
        )}
        <div className="shell relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <div className="hero-frame overflow-hidden rounded-[1.6rem] border border-gold/25 shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
              <VideoPlayer
                sources={[{ src: coffret.video, type: "video/mp4" }]}
                poster={coffret.image}
                overlayClassName="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                muted={false}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Link href="/xwe-fa" className="link-line mb-7">
              <ArrowLeft size={14} /> Tous les coffrets XWÉ FÀ
            </Link>
            <span className="eyebrow">{coffret.subtitle}</span>
            <h1 className="display-title mt-5 text-[clamp(3rem,6vw,5.4rem)] text-cream text-balance">
              {coffret.name}
            </h1>
            <p className="lede mt-6">{coffret.description}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/25 bg-gold/8 p-5">
                <p className="field-label">Prix total affiché</p>
                <p className="font-display mt-1 text-xl text-cream">{coffret.priceLabel}</p>
              </div>
              <div className="rounded-2xl border border-cream/12 bg-ink/35 p-5">
                <p className="field-label">Signature</p>
                <p className="font-display mt-1 text-xl text-cream">{coffret.accent}</p>
              </div>
            </div>

            <div className="panel mt-7 p-6">
              <h2 className="font-display text-2xl font-semibold text-cream">L’expérience XWÉ FÀ</h2>
              <p className="mt-3 text-sm leading-8 text-cream/65">{coffret.story}</p>
            </div>

            <div className="mt-7">
              <p className="field-label">Idéal pour</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {coffret.occasions.map((occasion) => (
                  <span key={occasion} className="badge normal-case tracking-normal">{occasion}</span>
                ))}
              </div>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <a href="#commande" className="btn btn-gold">Découvrir et commander</a>
              <AddToCart itemType="coffret" item={coffret} label="Ajouter au panier" />
            </div>
            <p className="mt-3 text-xs leading-6 text-cream/55">
              Le prix affiché est le prix appliqué à votre coffret. Le panier regroupe vos coffrets
              avec vos boissons pour une commande unique.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm border-y border-cream/10 bg-night/35">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Composition détaillée</span>
            <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.8rem)] text-cream">
              Ce que contient <span className="text-gold">{coffret.name}</span>
            </h2>
            <p className="lede mt-4 max-w-2xl">
              Boissons, accessoires et quantités sont présentés ci-dessous. La sélection définitive est confirmée
              par WA FÀ-KÒ selon les disponibilités.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {coffret.contents.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.06}>
                <div className="card-dark flex h-full gap-4 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/25 bg-gold/8 text-gold">
                    <PackageCheck size={19} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-cream">{item.name}</h3>
                      <span className="text-xs font-extrabold text-gold">{item.quantity}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-cream/60">{item.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="notice mt-7 flex items-start gap-3">
              <Info size={19} className="mt-0.5 shrink-0 text-gold" />
              <span>
                Composition indicative transmise à titre de présentation. Les références exactes, les quantités,
                les volumes et les informations produits sont confirmés par WA FÀ-KÒ avant validation de la commande.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm">
        <div className="shell">
          <Reveal className="text-center">
            <span className="eyebrow eyebrow-center">Livraison ou retrait</span>
            <h2 className="display-title mt-5 text-[clamp(2rem,4vw,3.5rem)] text-cream">Choisissez votre mode de réception</h2>
          </Reveal>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="panel flex h-full gap-4 p-6">
                <Truck size={23} className="mt-1 shrink-0 text-gold" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">Livraison</h3>
                  <p className="mt-2 text-sm leading-7 text-cream/65">{coffret.deliveryNote}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="panel flex h-full gap-4 p-6">
                <Store size={23} className="mt-1 shrink-0 text-gold" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">Retrait</h3>
                  <p className="mt-2 text-sm leading-7 text-cream/65">
                    Récupération personnelle à Cotonou, sans frais de livraison. Le lieu et l’horaire sont convenus
                    avec WA FÀ-KÒ après réception de votre demande.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="notice mt-6 flex items-start gap-3">
              <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-gold" />
              <span>Le message WhatsApp reprendra automatiquement le coffret, le prix affiché, le mode choisi, l’adresse de livraison si nécessaire et vos informations complémentaires.</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="commande" className="section-space scroll-mt-24 border-t border-cream/10 bg-cocoa/15">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <span className="eyebrow">Prise de commande</span>
            <h2 className="display-title mt-5 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
              Votre demande, <span className="text-gold">prête à envoyer</span>
            </h2>
            <p className="lede mt-5">
              Renseignez vos informations puis cliquez sur « Commander sur WhatsApp ». Une conversation préremplie
              s’ouvre avec tous les éléments nécessaires à WA FÀ-KÒ pour confirmer votre commande.
            </p>
            <div className="panel mt-8 p-6">
              <h3 className="font-display text-xl text-cream">Comment envoyer votre demande</h3>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-cream/65">
                <li>Vous consultez la composition du coffret.</li>
                <li>Vous choisissez livraison ou retrait.</li>
                <li>Vous renseignez vos coordonnées et précisions.</li>
                <li>Vous envoyez la demande structurée sur WhatsApp.</li>
                <li>WA FÀ-KÒ confirme disponibilité et modalités.</li>
              </ol>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <OrderForm
              itemType="coffret"
              itemSlug={coffret.slug}
              itemName={coffret.name}
              priceLabel={coffret.priceLabel}
              deliveryNote={coffret.deliveryNote}
            />
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm">
        <div className="shell">
          <h2 className="font-display text-3xl font-semibold text-cream">Explorer les autres coffrets XWÉ FÀ</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((item, index) => <BoxCard key={item.slug} giftBox={item} index={index} />)}
          </div>
        </div>
      </section>
    </>
  );
}
