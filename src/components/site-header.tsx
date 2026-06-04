import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { SiteLogo } from "@/components/site-logo";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-[rgba(252,248,243,0.78)] backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-4 py-4">
        <SiteLogo />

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
