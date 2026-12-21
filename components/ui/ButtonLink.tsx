import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "inverse"
  | "link"
  | "link-light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md";
  className?: string;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white hover:bg-accent",
  secondary: "border border-line bg-white text-navy hover:border-navy",
  inverse: "bg-white text-navy hover:bg-blue-50",
  link: "text-accent hover:text-accent-dark",
  "link-light": "text-blue-300 hover:text-white",
};

const sizeStyles: Record<"sm" | "md", string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonLinkProps) {
  const isTextLink = variant === "link" || variant === "link-light";
  const classes = [
    "inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-colors duration-200",
    isTextLink ? "text-sm" : `rounded-md ${sizeStyles[size]}`,
    variantStyles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const isHttp = /^https?:\/\//.test(href);
  const isProtocolLink = isHttp || /^(mailto:|tel:)/.test(href);

  if (isProtocolLink) {
    return (
      <a
        href={href}
        className={classes}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {isHttp ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
