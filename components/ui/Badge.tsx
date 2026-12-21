import type { ReactNode } from "react";

type BadgeTone = "neutral" | "accent" | "inverse" | "outline-light";

const toneStyles: Record<BadgeTone, string> = {
  neutral: "border-line bg-offwhite text-navy",
  accent: "border-blue-200 bg-blue-50 text-accent-dark",
  inverse: "border-white/15 bg-white/10 text-white",
  "outline-light": "border-white/20 bg-transparent text-slate-200",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium leading-none ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
