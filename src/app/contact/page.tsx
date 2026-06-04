import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { createWhatsAppHref, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Modi Realty",
  description:
    "Call or WhatsApp Modi Realty for Science City, Purple Patch, Shela, South Bopal, Gota, and Ahmedabad property assistance.",
};

export default function ContactPage() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Contact Us"
            title="Talk directly with Modi Realty about your Ahmedabad requirement."
            description="If you already know your budget, preferred area, or property type, share it on WhatsApp and we will help with a focused response."
          />
          <div className="glass-card rounded-[2rem] p-6 md:p-8">
            <div className="space-y-5 text-sm leading-7 text-[var(--muted)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Call</p>
                <a href={siteConfig.phoneHref} className="mt-2 block text-2xl font-semibold text-[var(--primary-strong)]">
                  {siteConfig.phoneNumber}
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">WhatsApp</p>
                <a href={createWhatsAppHref()} target="_blank" rel="noreferrer" className="mt-2 block text-lg font-semibold text-[var(--primary-strong)]">
                  Start property inquiry
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Location focus</p>
                <p className="mt-2 text-base font-medium text-[var(--primary-strong)]">
                  {siteConfig.primaryLocation}
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-white/72 p-4">
                We primarily help with apartments, villas, plots, and premium residential options
                around Science City and well-known west Ahmedabad localities.
              </div>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
