const words = [
  "Water-gilt by hand",
  "Provenance dossiers",
  "White-glove installation",
  "Murano silvering",
  "Private commissions",
  "Mayfair atelier",
  "Ten-year structure guarantee",
  "Antiqued mercury glass",
  "All prices in ₹ INR",
];

export default function Ticker() {
  const row = [...words, ...words];
  return (
    <div className="border-y border-ink/10 bg-parchment py-4">
      <div className="fade-mask-x flex overflow-hidden">
        <div className="flex w-max animate-marquee-slow items-center">
          {row.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="flex shrink-0 items-center gap-8 pr-8 text-[12px] font-medium tracking-[0.2em] whitespace-nowrap text-ink/70 uppercase"
            >
              {word}
              <span className="size-[3px] rotate-45 bg-gold/60" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
