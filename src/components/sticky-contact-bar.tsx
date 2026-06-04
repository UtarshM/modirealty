import { createWhatsAppHref, siteConfig } from "@/lib/site";

export function StickyContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-4 z-50 px-4 lg:hidden">
      <div className="mx-auto flex max-w-md items-center gap-3 rounded-full bg-[var(--primary-strong)] px-4 py-3 text-sm font-semibold text-white shadow-[0_22px_55px_rgba(31,29,26,0.35)]">
        <a
          href={siteConfig.phoneHref}
          className="flex-1 rounded-full bg-white/12 px-4 py-3 text-center transition hover:bg-white/18"
        >
          Call now
        </a>
        <a
          href={createWhatsAppHref()}
          target="_blank"
          rel="noreferrer"
          className="flex-1 rounded-full bg-[var(--accent)] px-4 py-3 text-center text-[var(--primary-strong)] transition hover:brightness-105"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
