import Link from "next/link";

import { createWhatsAppHref, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(31,29,26,0.08)] bg-[rgba(255,255,255,0.58)]">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="space-y-4">
          <p className="font-display text-3xl text-[var(--primary-strong)]">{siteConfig.brandName}</p>
          <p className="max-w-md text-sm leading-7 text-[var(--muted)]">
            Trusted Ahmedabad property assistance focused on Science City, Purple Patch, and nearby
            premium localities for buyers, investors, and families.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Explore</p>
          <div className="mt-4 space-y-3 text-sm text-[var(--muted)]">
            <Link href="/properties" className="block hover:text-[var(--primary)]">
              Properties
            </Link>
            <Link href="/areas" className="block hover:text-[var(--primary)]">
              Ahmedabad Areas
            </Link>
            <Link href="/about" className="block hover:text-[var(--primary)]">
              About Modi Realty
            </Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-[var(--muted)]">
            <a href={siteConfig.phoneHref} className="block hover:text-[var(--primary)]">
              {siteConfig.phoneNumber}
            </a>
            <a href={createWhatsAppHref()} target="_blank" rel="noreferrer" className="block hover:text-[var(--primary)]">
              WhatsApp inquiry
            </a>
            <p>{siteConfig.primaryLocation}</p>
          </div>
        </div>
      </div>
      <div className="container-shell flex flex-col gap-3 border-t border-[rgba(31,29,26,0.08)] py-5 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
        <p>Copyright {new Date().getFullYear()} Modi Realty. All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/privacy-policy" className="hover:text-[var(--primary)]">
            Privacy Policy
          </Link>
          <Link href="/disclaimer" className="hover:text-[var(--primary)]">
            Disclaimer
          </Link>
        </div>
      </div>
    </footer>
  );
}
