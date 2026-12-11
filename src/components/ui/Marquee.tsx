interface MarqueeProps {
  items: string[];
  className?: string;
}

/** Infinite horizontal strip. Pauses on hover; stops for reduced-motion users (see index.css). */
const Marquee = ({ items, className = "" }: MarqueeProps) => {
  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center gap-10 pr-10 animate-marquee"
      aria-hidden={hidden || undefined}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-10 whitespace-nowrap font-display text-lg sm:text-xl font-medium text-muted-foreground/70"
        >
          {item}
          <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      <div className="flex">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};

export default Marquee;
