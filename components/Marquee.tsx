export default function Marquee({ lang }: { lang: "en" | "hr" }) {
  const items =
    lang === "hr"
      ? ["SVJEŽI BURGERI", "JALAPEÑO POMFRIT", "HLADNA PIVA", "DOMAĆI UMACI", "PILE GATE", "OD 2019."]
      : ["FRESH BURGERS", "JALAPEÑO FRIES", "COLD BEERS", "HOUSE SAUCES", "PILE GATE", "SINCE 2019"];

  const separator = (
    <span className="mx-4 inline-block h-[6px] w-[6px] rotate-45 bg-accent opacity-60 md:mx-6" />
  );

  const content = items.map((item, i) => (
    <span key={i} className="flex items-center">
      <span className="whitespace-nowrap font-display text-title uppercase tracking-wide text-text-primary md:text-headline">
        {item}
      </span>
      {separator}
    </span>
  ));

  return (
    <div className="overflow-hidden border-y border-border bg-bg py-4 md:py-5">
      <div className="animate-marquee flex w-max">
        {content}
        {content}
      </div>
    </div>
  );
}
