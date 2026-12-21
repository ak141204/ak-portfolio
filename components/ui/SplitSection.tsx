import type { ReactNode } from "react";

type SplitSectionProps = {
  id?: string;
  index?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function SplitSection({
  id,
  index,
  title,
  children,
  className = "",
}: SplitSectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-32 border-t border-line py-10 first:border-t-0 first:pt-0 ${className}`}
    >
      <div className="grid gap-5 md:grid-cols-[190px_minmax(0,1fr)] md:gap-10">
        <div>
          {index ? (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {index}
            </p>
          ) : null}
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-navy">
            {title}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
