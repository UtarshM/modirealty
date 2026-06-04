import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Modi Realty website visitors and lead inquiries.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="glass-card max-w-4xl rounded-[2.5rem] p-8 md:p-10">
          <h1 className="font-display text-5xl text-[var(--primary-strong)]">Privacy Policy</h1>
          <div className="mt-6 space-y-5 text-sm leading-8 text-[var(--muted)]">
            <p>
              Modi Realty may collect the information you choose to share through calls, WhatsApp, or
              inquiry forms, including your name, phone number, property requirement, and preferred
              localities.
            </p>
            <p>
              This information is used only to respond to your inquiry, suggest suitable Ahmedabad
              property options, and improve the quality of our consultation.
            </p>
            <p>
              We do not promise public listing of your information or unrelated promotional use without
              reason. If you want your details removed from follow-up communication, contact us directly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
