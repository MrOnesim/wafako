"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // Only show on desktop
    queueMicrotask(() => {
      if (!cancelled && window.matchMedia("(pointer: fine)").matches) {
        setIsVisible(true);
      }
    });

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("btn") ||
        target.classList.contains("card-hover");
      setIsHovering(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      cancelled = true;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] transition-[width,height] duration-200 ease-out"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div
          className={`rounded-full border border-gold/60 bg-gold/10 backdrop-blur-sm transition-all duration-200 ${
            isHovering ? "h-12 w-12" : "h-4 w-4"
          }`}
        />
      </div>
      <div
        className="pointer-events-none fixed z-[9999] transition-transform duration-75 ease-out"
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-gold" />
      </div>
    </>
  );
}
