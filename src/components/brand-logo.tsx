import Image from "next/image";
import Link from "next/link";
import { brand } from "@/data/catalog";

type BrandLogoProps = {
  size?: number;
  showText?: boolean;
  showTextOnMobile?: boolean;
  priority?: boolean;
  className?: string;
};

export function BrandLogo({
  size = 56,
  showText = true,
  showTextOnMobile = true,
  priority = false,
  className = "",
}: BrandLogoProps) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-3 ${className}`} aria-label="WA FÀ-KÒ — Accueil">
      <span className="overflow-hidden rounded-2xl border border-gold/25 bg-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        <Image
          src="/images/logo-compact.png"
          alt="Logo officiel WA FÀ-KÒ"
          width={size}
          height={size}
          priority={priority}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      {showText && (
        <span className={showTextOnMobile ? "flex flex-col" : "hidden sm:flex sm:flex-col"}>
          <span className="font-display text-lg font-semibold leading-none tracking-tight text-cream lg:text-xl">
            {brand.name}
          </span>
          <span className="mt-1.5 hidden text-[0.58rem] font-bold uppercase tracking-[0.18em] text-gold/80 sm:block">
            {brand.signature}
          </span>
        </span>
      )}
    </Link>
  );
}
