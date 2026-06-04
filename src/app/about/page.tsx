import type { Metadata } from "next";

import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";
import { createWhatsAppHref, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Modi Realty",
  description:
    "Learn how Modi Realty supports property buyers and investors with Science City-first Ahmedabad market guidance.",
};

const pillars = [
  {
    title: "Local market context",
    text: "Advice is shaped around how Ahmedabad buyers actually compare Science City, Shela, South Bopal, Thaltej, and nearby markets.",
  },
  {
    title: "Focused shortlisting",
    text: "Instead of overwhelming buyers with random supply, the process stays centered on budget, locality, and end use.",
  },
  {
    title: "Consultation-led service",
    text: "The experience is designed to feel approachable, direct, and action-oriented across calls, visits, and next steps.",
  },
];

export default function AboutPage() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card rounded-[2.5rem] p-8 md:p-10">
          <span className="eyebrow">About Modi Realty</span>
          <h1 className="font-display mt-6 text-5xl leading-tight text-[var(--primary-strong)]">
            An Ahmedabad-focused broker brand built around clarity and locality expertise.
          </h1>
          <p className="mt-6 text-base leading-8 text-[var(--muted)]">
            Modi Realty is positioned as a practical real estate partner for homebuyers and investors
            who want better guidance around Science City and the surrounding west Ahmedabad growth belt.
          </p>
          <p className="mt-4 text-base leading-8 text-[var(--muted)]">
            The goal is simple: reduce wasted site visits, surface better-fit options faster, and make
            property conversations easier to act on.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={createWhatsAppHref()}>Start on WhatsApp</ButtonLink>
            <ButtonLink href={siteConfig.phoneHref} variant="secondary">
              Call Modi Realty
            </ButtonLink>
          </div>
        </div>

        <div className="space-y-6">
          <SectionHeading
            eyebrow="Service Angle"
            title="What the first version of the brand stands for."
            description="This site is built to communicate a premium local feel while keeping the real business outcome clear: better quality property leads and more confident buyers."
          />
          <div className="grid gap-5">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="glass-card rounded-[2rem] p-6">
                <h2 className="text-xl font-semibold text-[var(--primary-strong)]">{pillar.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
