"use client";

import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const gallery = images.length > 0 ? images : ["/images/Hero/hero-image.jpg"];

  return (
    <div className="space-y-3">
      <div className="image-frame relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-cream/12 lg:aspect-[5/4]">
        <Image
          key={gallery[active]}
          src={gallery[active]}
          alt={`${alt} — vue ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
      </div>
      {gallery.length > 1 && (
        <div className="grid grid-cols-3 gap-3">
          {gallery.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Voir l’image ${index + 1}`}
              aria-pressed={active === index}
              className={`image-frame relative aspect-[4/3] overflow-hidden rounded-xl border transition-all ${
                active === index ? "border-gold ring-2 ring-gold/25" : "border-cream/10 opacity-65 hover:opacity-100"
              }`}
            >
              <Image src={image} alt="" fill sizes="20vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
