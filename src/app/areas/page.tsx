import type { Metadata } from "next";

import { SectionHeading } from "@/components/section-heading";
import { areas } from "@/data/areas";

export const metadata: Metadata = {
  title: "Ahmedabad Areas We Cover",
  description:
    "Discover how Modi Realty approaches Science City, Purple Patch, Shela, South Bopal, Gota, Thaltej, Bodakdev, Satellite, SG Highway, and Vaishnodevi Circle.",
};

export default function AreasPage() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Ahmedabad Localities"
          title="Area understanding matters as much as the property itself."
          description="A good property decision comes from matching your budget and lifestyle to the right micro-market. Here are the key Ahmedabad localities Modi Realty focuses on."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {areas.map((area) => (
            <article key={area.name} className="glass-card rounded-[2rem] p-6 md:p-7">
              <h2 className="font-display text-3xl text-[var(--primary-strong)]">{area.name}</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{area.summary}</p>
              <div className="mt-6 space-y-4">
                <div className="rounded-[1.5rem] bg-white/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
                    Best fit
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--foreground)]">{area.buyerProfile}</p>
                </div>
                <div className="rounded-[1.5rem] bg-white/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">
                    Connectivity
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[var(--foreground)]">{area.connectivity}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
