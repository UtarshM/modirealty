import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-[var(--primary)] text-white shadow-[0_18px_45px_rgba(95,47,30,0.28)] hover:bg-[var(--primary-strong)]",
  secondary:
    "bg-white text-[var(--primary-strong)] border border-[rgba(31,29,26,0.12)] hover:bg-[var(--background-soft)]",
  ghost: "bg-transparent text-[var(--primary)] hover:bg-white/60",
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
