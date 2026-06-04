import Image from "next/image";

import { ButtonLink } from "@/components/button-link";
import { PropertyCard } from "@/components/property-card";
import { SectionHeading } from "@/components/section-heading";
import { areas } from "@/data/areas";
import { getFeaturedProperties } from "@/data/properties";
import { createWhatsAppHref, siteConfig } from "@/lib/site";

const featuredProperties = getFeaturedProperties();
const focusAreas = areas.slice(0, 6);

const services = [
  "Primary home search support",
  "Investor-oriented shortlisting",
  "Site visits and project comparison",
  "Area guidance near Science City and west Ahmedabad",
];

const processSteps = [
  {
    title: "Understand your brief",
    text: "We start with budget, preferred area, property type, and urgency so your shortlist stays practical.",
  },
  {
    title: "Curate the right matches",
    text: "You get focused options around Science City and nearby localities instead of random listing spam.",
  },
  {
    title: "Visit, compare, decide",
    text: "We help with visits, tradeoff conversations, and next-step guidance through the closing process.",
  },
];

const testimonials = [
  {
    quote:
      "We wanted a serious 3 BHK option near Science City and got practical guidance without wasting weekends on mismatched properties.",
    name: "Family Buyer",
  },
  {
    quote:
      "The area understanding around Shela and South Bopal made it easier to compare real end-use value against just marketing talk.",
    name: "Homebuyer",
  },
  {
    quote:
      "For an investor, shortlisting with local insight matters. The conversation felt grounded and not overpromised.",
    name: "Investor Client",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="grid-ambient section-space pt-8 md:pt-12">
        <div className="container-shell">
          <div className="hero-ring glass-card relative overflow-hidden rounded-[2.5rem] px-6 py-10 md:px-10 md:py-14">
            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <span className="eyebrow">Science City | Purple Patch | Ahmedabad</span>
                <h1 className="font-display mt-6 max-w-4xl text-5xl leading-[1.04] text-[var(--primary-strong)] md:text-7xl">
                  Local Ahmedabad property guidance with faster shortlisting and stronger site visit support.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                  Modi Realty helps buyers and investors discover the right apartments, villas, and
                  plotted opportunities around Science City, Shela, South Bopal, Gota, Bodakdev, and
                  other recognized Ahmedabad addresses.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <ButtonLink href={createWhatsAppHref()}>WhatsApp now</ButtonLink>
                  <ButtonLink href="/properties" variant="secondary">
                    Explore properties
                  </ButtonLink>
                </div>
                <div className="mt-8 flex flex-wrap gap-6 text-sm text-[var(--muted)]">
                  <span>Direct broker support</span>
                  <span>Focused Ahmedabad localities</span>
                  <span>Site visit coordination</span>
                </div>
              </div>

              <div className="space-y-5">
                <div className="hero-glow relative overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(13,45,82,0.22)]">
                  <div className="relative z-10 grid min-h-[370px] content-between p-6 text-white">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/80">
                          Real Ahmedabad city visual
                        </p>
                        <h2 className="font-display mt-3 text-3xl leading-tight">
                          Real city imagery paired with curated flats, villas, and plots.
                        </h2>
                      </div>
                      <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
                        New visual
                      </div>
                    </div>

                    <div className="relative overflow-hidden rounded-[1.6rem] border border-white/12 bg-white/8">
                      <Image
                        src="https://images.pexels.com/photos/17391303/pexels-photo-17391303.jpeg?auto=compress&cs=tinysrgb&w=1400"
                        alt="Ahmedabad city district view with modern buildings and roadways"
                        width={720}
                        height={480}
                        className="h-auto w-full object-cover"
                        priority
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-[2rem] border border-[rgba(18,38,63,0.08)] bg-white/86 p-6 shadow-[0_24px_60px_rgba(13,45,82,0.1)]">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
                    Quick contact
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.5rem] bg-[var(--background)] p-4">
                      <p className="text-sm text-[var(--muted)]">Call or WhatsApp</p>
                      <a href={siteConfig.phoneHref} className="font-display mt-2 block text-2xl text-[var(--primary-strong)]">
                        {siteConfig.phoneNumber}
                      </a>
                    </div>
                    <div className="rounded-[1.5rem] bg-[var(--background)] p-4">
                      <p className="text-sm text-[var(--muted)]">Primary focus area</p>
                      <p className="mt-2 text-lg font-semibold text-[var(--primary-strong)]">
                        {siteConfig.primaryLocation}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-[1.5rem] bg-[var(--accent-soft)] p-4">
                    <p className="text-sm leading-7 text-[var(--primary-strong)]">
                      The site now uses real property-style and Ahmedabad city imagery to make the
                      browsing experience feel more grounded and location-connected.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Featured Inventory"
            title="Curated Ahmedabad opportunities with real location context."
            description="The first release highlights six practical opportunities across Science City, Purple Patch, Shela, South Bopal, Gota, and Bodakdev."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.slug} property={property} />
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/properties" variant="secondary">
              Browse all featured properties
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Area Expertise"
            title="Recognized Ahmedabad localities buyers keep asking about."
            description="Each area behaves differently on pricing, convenience, rental appeal, and long-term appreciation. The right decision usually starts with the right micro-market."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {focusAreas.map((area) => (
              <article key={area.name} className="glass-card rounded-[2rem] p-6">
                <h3 className="font-display text-2xl text-[var(--primary-strong)]">{area.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{area.summary}</p>
                <p className="mt-4 text-sm font-medium text-[var(--primary)]">{area.buyerProfile}</p>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/areas" variant="secondary">
              Explore Ahmedabad areas
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="glass-card rounded-[2rem] p-8">
            <SectionHeading
              eyebrow="Why Modi Realty"
              title="Broker support built around clarity, not pressure."
              description="The aim is to reduce wasted visits and help you compare localities with better context before you commit."
            />
            <div className="mt-8 grid gap-4">
              {services.map((service) => (
                <div
                  key={service}
                  className="rounded-[1.5rem] border border-[rgba(31,29,26,0.08)] bg-white/72 px-5 py-4 text-sm font-medium text-[var(--foreground)]"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card rounded-[2rem] p-8">
            <SectionHeading
              eyebrow="Our Process"
              title="A simple route from requirement to shortlist."
              description="Good real estate guidance should feel focused, local, and easy to act on."
            />
            <div className="mt-8 space-y-6">
              {processSteps.map((step, index) => (
                <div key={step.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-semibold text-[var(--primary)]">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--primary-strong)]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Client Confidence"
            title="Words that reflect the kind of support buyers usually want."
            description="The strongest differentiator for a local broker is not volume. It is judgment, area knowledge, and time saved."
            align="center"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="glass-card rounded-[2rem] p-6">
                <p className="text-base leading-8 text-[var(--foreground)]">“{testimonial.quote}”</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
                  {testimonial.name}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pb-20">
        <div className="container-shell">
          <div className="rounded-[2.5rem] bg-[var(--primary-strong)] px-6 py-10 text-white md:px-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <span className="eyebrow bg-white/10 text-white">Ready to Talk</span>
                <h2 className="font-display mt-6 text-4xl md:text-5xl">
                  Looking for the right Ahmedabad property near Science City?
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-white/78">
                  Share your budget and preferred area. We will help you move faster with a focused
                  shortlist and direct consultation.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <ButtonLink href={createWhatsAppHref()}>Start on WhatsApp</ButtonLink>
                <ButtonLink href="/contact" variant="secondary">
                  Contact Modi Realty
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
