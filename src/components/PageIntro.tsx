type PageIntroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export function PageIntro({
  eyebrow,
  title,
  description,
  align = "center",
}: PageIntroProps) {
  const alignClass =
    align === "left" ? "text-left" : "mx-auto max-w-3xl text-center";

  return (
    <div className={`${alignClass} space-y-4`}>
      {eyebrow ? (
        <p className="text-sm tracking-[0.2em] text-brand-silver uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-3xl font-semibold tracking-tight text-brand-white sm:text-4xl md:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="text-lg leading-relaxed text-brand-silver">{description}</p>
      ) : null}
    </div>
  );
}
