type MarqueeProps = {
  items: string[];
  className?: string;
};

export default function Marquee({ items, className }: MarqueeProps) {
  const group = (
    <div className="ticker-group" aria-hidden="true">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className={`ticker-item ${index % 2 === 1 ? "ticker-item--fill" : ""}`}
        >
          {item}
          <span className="ticker-star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`ticker-band ${className ?? ""}`} aria-label={items.join(", ")}>
      <div className="ticker-track">
        {group}
        {group}
      </div>
    </div>
  );
}
