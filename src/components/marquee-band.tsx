type MarqueeBandProps = {
  items: string[];
};

export function MarqueeBand({ items }: MarqueeBandProps) {
  const row = [...items, ...items];
  return (
    <div className="marquee border-y border-gold/20 bg-gradient-to-r from-[#17100b] via-[#241610] to-[#17100b] py-4">
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-11" aria-hidden={half === 1}>
            {row.map((item, index) => (
              <span key={`${half}-${index}`} className="flex items-center gap-11">
                <span className="font-display text-lg italic tracking-wide text-cream/85 md:text-xl">
                  {item}
                </span>
                <span className="diamond" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
