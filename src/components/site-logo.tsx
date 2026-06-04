import Image from "next/image";
import Link from "next/link";

type SiteLogoProps = {
  compact?: boolean;
};

export function SiteLogo({ compact = false }: SiteLogoProps) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image src="/logo.svg" alt="Modi Realty logo" width={compact ? 42 : 48} height={compact ? 42 : 48} />
      <div>
        <p className="font-display text-2xl leading-none text-[var(--primary-strong)]">Modi Realty</p>
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">Science City Ahmedabad</p>
      </div>
    </Link>
  );
}
