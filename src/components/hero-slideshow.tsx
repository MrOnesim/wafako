"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const DEFAULT_IMAGES = [
  "/images/Hero/hero-image.jpg",
  "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.52 (2).jpeg",
  "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.53 (1).jpeg",
  "/images/Hero/WhatsApp Image 2026-11-08 at 09.43.54.jpeg",
  "/images/Hero/gallery-accessoire-2.jpg",
  "/images/Hero/gallery-coffret-1.jpg",
];

function SlideImage({
  src,
  priority,
  imageClassName,
}: {
  src: string;
  priority: boolean;
  imageClassName: string;
}) {
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none scale-110 object-cover opacity-65 blur-2xl"
      />
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className={`object-contain object-center ${imageClassName}`}
      />
    </>
  );
}

export function HeroSlideshow({
  images = DEFAULT_IMAGES,
  interval = 5000,
  overlayClassName = "bg-ink/72",
  imageClassName = "",
}: {
  images?: string[];
  interval?: number;
  overlayClassName?: string;
  imageClassName?: string;
}) {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    queueMicrotask(() => {
      if (!cancelled) setReduceMotion(mq.matches);
    });
    mq.addEventListener("change", handler);
    return () => {
      cancelled = true;
      mq.removeEventListener("change", handler);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion || images.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [images.length, interval, reduceMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence mode="sync">
        {!reduceMotion && (
          <motion.div
            key={images[index]}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <SlideImage src={images[index]} priority={index === 0} imageClassName={imageClassName} />
          </motion.div>
        )}
      </AnimatePresence>
      {reduceMotion && (
        <SlideImage src={images[0]} priority imageClassName={imageClassName} />
      )}
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
}
