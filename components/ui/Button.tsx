import Link from "next/link";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "bg-maroon-600 text-ivory hover:bg-maroon-700",
  gold: "bg-gold-500 text-maroon-900 hover:bg-gold-600",
  outline: "border border-maroon-600 text-maroon-600 hover:bg-maroon-50",
  outlineLight: "border border-ivory text-ivory hover:bg-ivory/10",
  ghost: "text-maroon-600 hover:bg-maroon-50",
};

type Variant = keyof typeof variants;

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  children,
  href,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
