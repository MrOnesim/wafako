import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import type { Drink } from "@/data/catalog";

export function DrinkCard({ drink, index = 0 }: { drink: Drink; index?: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Link
        href={`/boissons/${drink.slug}`}
        className="product-card group h-full"
        aria-label={`Découvrir ${drink.name}`}
      >
        <div className="image-frame image-shade relative aspect-[4/5] w-full">
          <Image
            src={drink.image}
            alt={drink.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
            <span className="badge bg-ink/75 backdrop-blur-sm">{drink.accent}</span>
            <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-ink/75 text-gold backdrop-blur-sm transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-7 lg:p-8">
          <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-gold/90">
            {drink.subtitle}
          </p>
          <h3 className="font-display mt-3 text-[1.75rem] font-semibold leading-tight text-cream transition-colors group-hover:text-goldlight">
            {drink.name}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-cream/62">{drink.shortDescription}</p>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-cream/10 pt-5">
            <span className="text-xs font-bold uppercase tracking-wider text-cream/50">
              {drink.priceLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-gold">
              Voir la fiche
              <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
