type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display mt-5 text-4xl leading-tight text-[var(--primary-strong)] md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-[var(--muted)] md:text-lg">{description}</p>
    </div>
  );
}
