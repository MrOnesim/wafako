import type { Metadata } from "next";
import { ArrowLeft, ChevronRight, Info, MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DrinkCard } from "@/components/drink-card";
import { Gallery } from "@/components/gallery";
import { OrderSectionDrink } from "@/components/order-section";
import { Reveal } from "@/components/reveal";
import { drinks, findDrink } from "@/data/catalog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return drinks.map((drink) => ({ slug: drink.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const drink = findDrink(slug);
  if (!drink) return { title: "Boisson introuvable" };

  return {
    title: `${drink.name} — Fiche détaillée`,
    description: `${drink.name} : ${drink.shortDescription} Découvrez ses caractéristiques et commandez auprès de WA FÀ-KÒ à Cotonou.`,
    alternates: { canonical: `/boissons/${drink.slug}` },
    openGraph: {
      title: `${drink.name} | WA FÀ-KÒ`,
      description: drink.shortDescription,
      url: `/boissons/${drink.slug}`,
      images: [drink.image],
    },
  };
}

export default async function DrinkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const drink = findDrink(slug);
  if (!drink) notFound();

  const others = drinks.filter((item) => item.slug !== drink.slug);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: drink.name,
    description: drink.description,
    image: drink.image,
    brand: { "@type": "Brand", name: "WA FÀ-KÒ" },
    category: "Boisson traditionnelle béninoise",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <section className="border-b border-cream/10 bg-night/40 py-8">
        <div className="shell flex flex-wrap items-center gap-2 text-xs text-cream/55">
          <Link href="/" className="hover:text-gold">Accueil</Link>
          <ChevronRight size={13} />
          <Link href="/boissons" className="hover:text-gold">Nos boissons</Link>
          <ChevronRight size={13} />
          <span className="text-gold">{drink.name}</span>
        </div>
      </section>

      <section className="section-space">
        <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <Gallery
              images={[drink.image, "/images/hero-image.jpg", "/images/coffret-decouverte.jpg"]}
              alt={drink.name}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <Link href="/boissons" className="link-line mb-7">
              <ArrowLeft size={14} /> Retour au catalogue
            </Link>
            <span className="eyebrow">{drink.subtitle}</span>
            <h1 className="display-title mt-5 text-[clamp(3rem,6vw,5.4rem)] text-cream">{drink.name}</h1>
            <p className="lede mt-6">{drink.description}</p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/25 bg-gold/8 p-5">
                <p className="field-label">Prix</p>
                <p className="font-display mt-1 text-xl text-cream">{drink.priceLabel}</p>
              </div>
              <div className="rounded-2xl border border-cream/12 bg-ink/35 p-5">
                <p className="field-label">Profil</p>
                <p className="font-display mt-1 text-xl text-cream">{drink.accent}</p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-cream">Caractéristiques</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {drink.characteristics.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-cream/70">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-2xl font-semibold text-cream">Formats disponibles</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {drink.formats.map((format) => <span key={format} className="badge normal-case tracking-normal">{format}</span>)}
              </div>
            </div>

            <a href="#commande" className="btn btn-gold mt-9">
              <MessageCircle size={17} /> Commander sur WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm border-y border-cream/10 bg-night/35">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <Reveal className="panel p-7 lg:p-9">
            <span className="eyebrow">Histoire & origine</span>
            <h2 className="font-display mt-5 text-3xl font-semibold text-cream">Une saveur transmise</h2>
            <p className="mt-4 text-sm leading-8 text-cream/68">{drink.story}</p>
          </Reveal>
          <Reveal delay={0.1} className="panel p-7 lg:p-9">
            <span className="eyebrow">Composition</span>
            <h2 className="font-display mt-5 text-3xl font-semibold text-cream">Informations validées</h2>
            <p className="mt-4 text-sm leading-8 text-cream/68">{drink.composition}</p>
            <div className="notice mt-6 flex items-start gap-3">
              <Info size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>{drink.validationNote}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="commande" className="section-space scroll-mt-24">
        <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <span className="eyebrow">Votre demande</span>
            <h2 className="display-title mt-5 text-[clamp(2.4rem,5vw,4rem)] text-cream text-balance">
              Une commande <span className="text-gold">simple et confirmée</span>
            </h2>
            <p className="lede mt-5">
              Indiquez la quantité, choisissez la livraison ou le retrait, puis transmettez votre demande structurée
              à WA FÀ-KÒ. Aucun paiement en ligne n’est nécessaire pour cette première version.
            </p>
            <div className="panel mt-8 p-6">
              <h3 className="font-display text-xl text-cream">Ce que confirme l’équipe</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-cream/65">
                <li>• Le prix et les formats définitifs</li>
                <li>• Les disponibilités de la boisson sélectionnée</li>
                <li>• Le montant de la livraison selon votre quartier</li>
                <li>• Le lieu et l’horaire en cas de retrait</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <OrderSectionDrink drink={drink} />
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm border-t border-cream/10">
        <div className="shell">
          <h2 className="font-display text-3xl font-semibold text-cream">Poursuivre la découverte</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((item, index) => <DrinkCard key={item.slug} drink={item} index={index} />)}
          </div>
        </div>
      </section>
    </>
  );
}
