import Image from "next/image";
import Link from "next/link";

import type { Property } from "@/data/properties";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="glass-card overflow-hidden rounded-[2rem]">
      <div className="relative h-56 overflow-hidden bg-[var(--accent-soft)]">
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div className="space-y-5 p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
          <span>{property.area}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
          <span>{property.propertyType}</span>
        </div>
        <div>
          <h3 className="font-display text-2xl text-[var(--primary-strong)]">{property.title}</h3>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{property.description}</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--muted)]">{property.configuration}</p>
            <p className="mt-1 text-lg font-semibold text-[var(--primary)]">{property.priceLabel}</p>
          </div>
          <Link
            href={`/properties/${property.slug}`}
            className="rounded-full border border-[rgba(31,29,26,0.12)] px-4 py-2 text-sm font-semibold text-[var(--primary-strong)] transition hover:bg-white"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
