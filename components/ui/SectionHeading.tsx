type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? (
        <p
          className={`flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] ${
            isDark ? "text-blue-300" : "text-accent"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-px w-6 ${isDark ? "bg-blue-300" : "bg-accent"}`}
          />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-7 sm:text-lg sm:leading-8 ${
            isDark ? "text-slate-300" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
