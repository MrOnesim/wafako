import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`section-heading flex flex-col gap-7 ${align === "center" ? "items-center text-center" : "md:flex md:items-end md:justify-between gap-8"}`}
    >
      <div className={align === "center" ? "max-w-3xl" : "max-w-2xl"}>
        {eyebrow && (
          <span className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</span>
        )}
        <h2 className="display-title mt-6 text-[clamp(2.4rem,5.5vw,4.4rem)] text-cream text-balance leading-[1.05]">
          {title}
        </h2>
        {description && <p className="lede mt-5 max-w-2xl leading-relaxed">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
