import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-[rgba(252,248,243,0.78)] backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
            MR
          </div>
          <div>
            <p className="font-display text-2xl leading-none text-[var(--primary-strong)]">
              {siteConfig.brandName}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Ahmedabad Realty</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--muted)] lg:flex">
          {siteConfig.navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[var(--primary)]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="/contact">Book a site visit</ButtonLink>
        </div>
      </div>
    </header>
  );
}
