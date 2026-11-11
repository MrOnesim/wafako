"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const DEFAULT_IMAGES = [
  "/images/hero-image.jpg",
  "/images/Atan.jpeg",
  "/images/Tchakpalo.jpeg",
  "/images/Tchoukoutou.jpeg",
  "/images/coffret-heritage.jpg",
  "/images/accessoires-calebasses.jpg",
  "/images/gallery-evenement-1.jpg",
  "/images/gallery-boisson-1.jpg",
];

export function HeroSlideshow({
  images = DEFAULT_IMAGES,
  interval = 5000,
}: {
  images?: string[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={images[index]}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-[#0e0a07]/72" />
    </div>
  );
}
