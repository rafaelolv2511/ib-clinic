import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primario" | "secundario" | "claro";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 px-6 py-3";

const variants: Record<Variant, string> = {
  primario: "bg-gold text-brown hover:bg-gold-dark",
  secundario:
    "border border-gold/60 text-brown-soft hover:border-gold hover:text-brown",
  claro:
    "border border-cream/50 text-cream hover:bg-cream/10",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

export default function Button({
  href,
  children,
  variant = "primario",
  external = false,
  className = "",
  ariaLabel,
}: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
