import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  ListChecks,
  Store,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand-icon";
import { BoxCard } from "@/components/box-card";
import { MarqueeBand } from "@/components/marquee-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { giftBoxes } from "@/data/catalog";
import { buildGeneralMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Nos coffrets de boissons traditionnelles",
  description:
    "Découvrez les coffrets WA FÀ-KÒ à Cotonou : Coffret Découverte, Héritage et Célébration. Consultez leur composition, choisissez livraison ou retrait et commandez sur WhatsApp.",
  alternates: { canonical: "/coffrets" },
  openGraph: {
    title: "Nos coffrets | WA FÀ-KÒ",
    description: "Des compositions de boissons traditionnelles et d’accessoires soigneusement sélectionnés.",
    url: "/coffrets",
    images: ["/images/coffret-heritage.jpg"],
  },
};

const steps = [
  {
    icon: Gift,
    title: "Choisissez un coffret",
    text: "Ouvrez sa fiche pour découvrir la composition détaillée et les quantités.",
  },
  {
    icon: ListChecks,
    title: "Précisez votre demande",
    text: "Quantité, nom, téléphone et informations complémentaires éventuelles.",
  },
  {
    icon: Truck,
    title: "Livraison ou retrait",
    text: "Indiquez votre quartier pour une livraison ou optez pour un retrait sur rendez-vous.",
  },
  {
    icon: WhatsAppIcon,
    title: "Confirmation par l’équipe",
    text: "Un message structuré part sur WhatsApp ; WA FÀ-KÒ confirme prix, frais et disponibilité.",
  },
];

export default function CoffretsPage() {
  return (
    <>
      <PageHero
        eyebrow="Compositions · Cotonou"
        title={
          <>
            Nos coffrets, <span className="gold-text display-italic">l’art d’offrir la tradition</span>
          </>
        }
        description="Boissons sélectionnées, accessoires de dégustation et présentations soignées : chaque coffret rassemble un univers à partager. Les compositions sont confirmées par WA FÀ-KÒ avant la commande."
        image="/images/coffret-heritage.jpg"
        imageAlt="Coffret Héritage WA FÀ-KÒ composé de boissons traditionnelles"
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Nos coffrets" }]}
        stats={[
          { value: "03", label: "Coffrets" },
          { value: "02", label: "Livraison / Retrait" },
          { value: "Cotonou", label: "Bénin" },
        ]}
        actions={
          <>
            <a href="#catalogue-coffrets" className="btn btn-gold">Voir les coffrets <ArrowRight size={16} /></a>
            <WhatsAppLink message={buildGeneralMessage("vos coffrets")} label="Demander conseil" className="btn btn-outline" />
          </>
        }
      />
      <MarqueeBand items={["Coffret Découverte", "Coffret Héritage", "Coffret Célébration", "Livraison Cotonou", "Retrait sur rendez-vous"]} />

      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center relative">
          <Reveal>
            <div className="panel-light p-8 lg:p-12">
              <span className="eyebrow eyebrow-dark">Une composition, une intention</span>
              <h2 className="font-display mt-6 text-[clamp(2.2rem,4.5vw,3.4rem)] leading-tight text-[#26160c]">
                Plus qu’un assortiment : une expérience à ouvrir ensemble.
              </h2>
              <p className="mt-6 text-sm leading-8 text-[#3a2416]/70 max-w-md">
                Les coffrets WA FÀ-KÒ associent les boissons emblématiques de la maison aux gestes et aux matières
                qui les accompagnent. Calebasses, terre cuite, raffia et tissu ocre créent un moment de découverte
                dès l’ouverture.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="image-frame relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-[#3a2416]/10 shadow-[0_30px_80px_rgba(58,36,22,0.18)]">
              <Image
                src="/images/coffret-celebration.jpg"
                alt="Composition du Coffret Célébration avec boissons et calebasses"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="catalogue-coffrets" className="section-space scroll-mt-24 border-y border-cream/10 bg-night/50">
        <div className="shell">
          <SectionHeading
            eyebrow="Catalogue des coffrets"
            title={<>Trois coffrets, <span className="text-gold">trois façons de partager</span></>}
            description="Sélectionnez un coffret pour consulter sa composition, sa galerie, son prix et finaliser une demande de commande."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {giftBoxes.map((giftBox, index) => (
              <BoxCard key={giftBox.slug} giftBox={giftBox} index={index} featured={index === 1} />
            ))}
          </div>
          <Reveal delay={0.15}>
            <p className="mt-10 text-center text-xs leading-6 text-cream/50">
              Les compositions et les prix affichés sont indicatifs et confirmés par WA FÀ-KÒ avant validation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-light relative overflow-hidden border-t border-[#3a2416]/10 pb-28">
        <div className="pattern-diamonds-dark pattern-fade absolute inset-0 opacity-50" />
        <div className="shell relative">
          <SectionHeading
            eyebrow="Parcours de commande"
            title={<>Simple, <span className="text-[#a3611f]">sans paiement en ligne</span></>}
            description="Votre message WhatsApp reprend automatiquement le nom du coffret, le prix affiché, la quantité, le mode de réception et vos informations."
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.07} className="h-full">
                  <div className="card-light card-light-hover relative h-full p-7">
                    <span className="absolute right-6 top-6 font-display text-3xl text-[#a3611f]/15">0{index + 1}</span>
                    <span className="grid h-12 w-12 place-items-center rounded-[2rem] border border-[#a3611f]/25 bg-[#a3611f]/8 text-[#a3611f]">
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display mt-8 text-xl font-semibold text-[#26160c]">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[#3a2416]/70">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="panel flex h-full gap-5 p-8">
                <Truck size={27} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">Livraison</h3>
                  <p className="mt-4 text-sm leading-7 text-cream/65">
                    Renseignez votre quartier ou votre adresse à Cotonou. Les frais de livraison sont calculés
                    selon la zone et communiqués par WA FÀ-KÒ avant confirmation de la commande.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="panel flex h-full gap-5 p-8">
                <Store size={27} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">Retrait</h3>
                  <p className="mt-4 text-sm leading-7 text-cream/65">
                    Récupérez votre coffret en personne à Cotonou. Le point de retrait et le créneau sont
                    définis avec l’équipe après réception de votre demande.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="notice mt-10 flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>
                Première version sans paiement en ligne : il s’agit d’une demande de commande transmise à
                WA FÀ-KÒ, sous réserve de confirmation de la disponibilité, du montant total et des modalités.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space-sm border-t border-cream/10 bg-cocoa/25">
        <div className="shell">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="eyebrow">Un événement à préparer ?</span>
              <h2 className="display-title mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] text-cream">
                Composez aussi l’ambiance
              </h2>
              <p className="lede mt-4 max-w-xl">Calebasses, verres en terre cuite et ensembles de présentation sont disponibles à la location.</p>
            </div>
            <Link href="/location" className="btn btn-gold">Voir les accessoires <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
