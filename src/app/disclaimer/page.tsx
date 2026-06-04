import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important property and listing disclaimer for Modi Realty.",
};

export default function DisclaimerPage() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="glass-card max-w-4xl rounded-[2.5rem] p-8 md:p-10">
          <h1 className="font-display text-5xl text-[var(--primary-strong)]">Disclaimer</h1>
          <div className="mt-6 space-y-5 text-sm leading-8 text-[var(--muted)]">
            <p>
              Property descriptions, pricing labels, availability, specifications, and locality notes on
              this website are indicative and subject to change based on seller, developer, and market
              conditions.
            </p>
            <p>
              Modi Realty aims to present practical guidance, but buyers should verify all legal,
              financial, and technical aspects independently before making a final decision.
            </p>
            <p>
              Any references to value-oriented or no-hassle deal positioning should be understood as
              service messaging and not as a blanket guarantee for every transaction scenario.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
