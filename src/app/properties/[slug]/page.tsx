import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/button-link";
import { getPropertyBySlug, properties } from "@/data/properties";
import { createWhatsAppHref, siteConfig } from "@/lib/site";

type PropertyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: property.title,
    description: `${property.configuration} ${property.propertyType.toLowerCase()} in ${property.area}. ${property.description}`,
  };
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-card overflow-hidden rounded-[2.5rem]">
            <div className="relative h-[420px] bg-[var(--accent-soft)]">
              <Image
                src={property.image}
                alt={property.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-8 p-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
                  {property.area} | {property.propertyType}
                </p>
                <h1 className="font-display mt-4 text-5xl leading-tight text-[var(--primary-strong)]">
                  {property.title}
                </h1>
                <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--muted)]">
                  {property.description}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <InfoStat label="Configuration" value={property.configuration} />
                <InfoStat label="Status" value={property.status} />
                <InfoStat label="Price" value={property.priceLabel} />
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h2 className="text-xl font-semibold text-[var(--primary-strong)]">Project Highlights</h2>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--muted)]">
                    {property.highlights.map((highlight) => (
                      <li key={highlight} className="rounded-[1.25rem] bg-white/72 px-4 py-3">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-[var(--primary-strong)]">Amenities</h2>
                  <ul className="mt-4 grid gap-3 text-sm leading-7 text-[var(--muted)] sm:grid-cols-2">
                    {property.amenities.map((amenity) => (
                      <li key={amenity} className="rounded-[1.25rem] bg-white/72 px-4 py-3">
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <aside className="glass-card rounded-[2.5rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
              Speak to Modi Realty
            </p>
            <h2 className="font-display mt-4 text-4xl text-[var(--primary-strong)]">
              Get this property matched to your budget and timeline.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              We can also suggest nearby alternatives in Science City, Shela, South Bopal, Gota, or
              Bodakdev depending on your preferred layout and budget.
            </p>

            <div className="mt-8 space-y-4 rounded-[2rem] bg-white/72 p-5">
              <div>
                <p className="text-sm text-[var(--muted)]">Call now</p>
                <a href={siteConfig.phoneHref} className="mt-1 block text-xl font-semibold text-[var(--primary-strong)]">
                  {siteConfig.phoneNumber}
                </a>
              </div>
              <div>
                <p className="text-sm text-[var(--muted)]">Primary location</p>
                <p className="mt-1 font-medium text-[var(--primary-strong)]">{siteConfig.primaryLocation}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <ButtonLink
                href={createWhatsAppHref(
                  `Hello Modi Realty, I want details for ${property.title} in ${property.area}.`
                )}
              >
                WhatsApp for this property
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Book a consultation
              </ButtonLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function InfoStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] bg-white/72 p-5">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-2 text-lg font-semibold text-[var(--primary-strong)]">{value}</p>
    </div>
  );
}
