import { ArrowRight, Gift } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { GiftBox } from "@/data/catalog";

export function BoxCard({
  giftBox,
  index = 0,
  featured = false,
  href,
}: {
  giftBox: GiftBox;
  index?: number;
  featured?: boolean;
  href?: string;
}) {
  return (
    <Reveal delay={index * 0.09} className="h-full">
      <Link
        href={href ?? `/xwe-fa/${giftBox.slug}`}
        className={`product-card group h-full ${featured ? "border-gold/50 shadow-[0_0_60px_rgba(199,123,39,0.16)]" : ""}`}
        aria-label={`Découvrir ${giftBox.name}`}
      >
        <div className="image-frame image-shade relative aspect-[4/3] w-full">
          <Image
            src={giftBox.image}
            alt={giftBox.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
            <span className="badge flex items-center gap-1.5 bg-ink/75 backdrop-blur-sm">
              <Gift size={13} /> {giftBox.accent}
            </span>
            {featured && <span className="badge badge-solid">Signature</span>}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-7 lg:p-8">
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-gold/90">
            {giftBox.subtitle}
          </p>
          <h3 className="font-display mt-3 text-[1.7rem] font-semibold leading-tight text-cream transition-colors group-hover:text-goldlight">
            {giftBox.name}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-cream/62">{giftBox.shortDescription}</p>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-cream/10 pt-5">
            <span className="text-xs font-bold uppercase tracking-wider text-cream/50">
              {giftBox.priceLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gold">
              Découvrir
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
