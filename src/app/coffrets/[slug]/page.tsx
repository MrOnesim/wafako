import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Info,
  PackageCheck,
  Store,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BoxCard } from "@/components/box-card";
import { Gallery } from "@/components/gallery";
import { OrderSectionBox } from "@/components/order-section";
import { Reveal } from "@/components/reveal";
import { findGiftBox, giftBoxes } from "@/data/catalog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return giftBoxes.map((giftBox) => ({ slug: giftBox.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const giftBox = findGiftBox(slug);
  if (!giftBox) return { title: "Coffret introuvable" };

  return {
    title: `${giftBox.name} — Composition et commande`,
    description: `${giftBox.name} : ${giftBox.shortDescription} Découvrez sa composition détaillée et commandez par livraison ou retrait à Cotonou.`,
    alternates: { canonical: `/coffrets/${giftBox.slug}` },
    openGraph: {
      title: `${giftBox.name} | WA FÀ-KÒ`,
      description: giftBox.shortDescription,
      url: `/coffrets/${giftBox.slug}`,
      images: [giftBox.image],
    },
  };
}

export default async function GiftBoxDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const giftBox = findGiftBox(slug);
  if (!giftBox) notFound();

  const others = giftBoxes.filter((item) => item.slug !== giftBox.slug);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: giftBox.name,
    description: giftBox.description,
    image: giftBox.gallery,
    brand: { "@type": "Brand", name: "WA FÀ-KÒ" },
    category: "Coffret de boissons traditionnelles",
    additionalProperty: giftBox.contents.map((item) => ({
      "@type": "PropertyValue",
      name: item.name,
      value: `${item.quantity} — ${item.detail}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <section className="border-b border-cream/10 bg-night/40 py-8">
        <div className="shell flex flex-wrap items-center gap-2 text-xs text-cream/55">
          <Link href="/" className="hover:text-gold">Accueil</Link>
          <ChevronRight size={13} />
          <Link href="/coffrets" className="hover:text-gold">Nos coffrets</Link>
          <ChevronRight size={13} />
          <span className="text-gold">{giftBox.name}</span>
        </div>
      </section>

      <section className="section-space">
        <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <Gallery images={giftBox.gallery} alt={giftBox.name} />
          </Reveal>

          <Reveal delay={0.1}>
            <Link href="/coffrets" className="link-line mb-7">
              <ArrowLeft size={14} /> Tous les coffrets
            </Link>
            <span className="eyebrow">{giftBox.subtitle}</span>
            <h1 className="display-title mt-5 text-[clamp(3rem,6vw,5.4rem)] text-cream text-balance">
              {giftBox.name}
            </h1>
            <p className="lede mt-6">{giftBox.description}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/25 bg-gold/8 p-5">
                <p className="field-label">Prix total affiché</p>
                <p className="font-display mt-1 text-xl text-cream">{giftBox.priceLabel}</p>
              </div>
              <div className="rounded-2xl border border-cream/12 bg-ink/35 p-5">
                <p className="field-label">Signature</p>
                <p className="font-display mt-1 text-xl text-cream">{giftBox.accent}</p>
              </div>
            </div>

            <div className="panel mt-7 p-6">
              <h2 className="font-display text-2xl font-semibold text-cream">L’intention du coffret</h2>
              <p className="mt-3 text-sm leading-8 text-cream/65">{giftBox.story}</p>
            </div>

            <div className="mt-7">
              <p className="field-label">Idéal pour</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {giftBox.occasions.map((occasion) => (
                  <span key={occasion} className="badge normal-case tracking-normal">{occasion}</span>
                ))}
              </div>
            </div>

            <a href="#commande" className="btn btn-gold mt-9">Découvrir et commander</a>
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm border-y border-cream/10 bg-night/35">
        <div className="shell">
          <Reveal>
            <span className="eyebrow">Composition détaillée</span>
            <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.8rem)] text-cream">
              Ce que contient <span className="text-gold">{giftBox.name}</span>
            </h2>
            <p className="lede mt-4 max-w-2xl">
              Boissons, accessoires et quantités sont présentés ci-dessous. La sélection définitive est confirmée
              par WA FÀ-KÒ selon les disponibilités.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {giftBox.contents.map((item, index) => (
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
                les volumes, le prix total et les informations produits sont validés par WA FÀ-KÒ avant confirmation.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm">
        <div className="shell">
          <Reveal className="text-center">
            <span className="eyebrow justify-center">À votre rythme</span>
            <h2 className="display-title mt-5 text-[clamp(2rem,4vw,3.5rem)] text-cream">Choisissez votre mode de réception</h2>
          </Reveal>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="panel flex h-full gap-4 p-6">
                <Truck size={23} className="mt-1 shrink-0 text-gold" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">Livraison</h3>
                  <p className="mt-2 text-sm leading-7 text-cream/65">{giftBox.deliveryNote}</p>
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
              <h3 className="font-display text-xl text-cream">Exemple de parcours</h3>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-cream/65">
                <li>1. Vous consultez la composition et le prix affiché.</li>
                <li>2. Vous choisissez livraison ou retrait.</li>
                <li>3. Vous renseignez vos coordonnées et précisions.</li>
                <li>4. Vous envoyez la demande structurée sur WhatsApp.</li>
                <li>5. WA FÀ-KÒ confirme disponibilité et modalités.</li>
              </ol>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <OrderSectionBox giftBox={giftBox} />
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm">
        <div className="shell">
          <h2 className="font-display text-3xl font-semibold text-cream">Explorer les autres coffrets</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((item, index) => <BoxCard key={item.slug} giftBox={item} index={index} />)}
          </div>
        </div>
      </section>
    </>
  );
}
