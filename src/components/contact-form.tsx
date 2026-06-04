"use client";

import { useMemo, useState } from "react";

import { createWhatsAppHref } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requirement, setRequirement] = useState("");

  const whatsAppHref = useMemo(() => {
    const summary = [
      "Hello Modi Realty, I want property assistance in Ahmedabad.",
      name ? `My name is ${name}.` : "",
      phone ? `You can call me on ${phone}.` : "",
      requirement ? `Requirement: ${requirement}` : "",
    ]
      .filter(Boolean)
      .join(" ");

    return createWhatsAppHref(summary);
  }, [name, phone, requirement]);

  return (
    <div className="glass-card rounded-[2rem] p-6 md:p-8">
      <div className="space-y-2">
        <h3 className="font-display text-3xl text-[var(--primary-strong)]">Tell us your requirement</h3>
        <p className="text-sm leading-7 text-[var(--muted)]">
          This form prepares a WhatsApp-ready inquiry so you can share your requirement in one tap.
        </p>
      </div>
      <div className="mt-6 grid gap-4">
        <FormInput label="Name" value={name} onChange={setName} placeholder="Your name" />
        <FormInput label="Phone" value={phone} onChange={setPhone} placeholder="Your number" />
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--primary-strong)]">Property requirement</span>
          <textarea
            value={requirement}
            onChange={(event) => setRequirement(event.target.value)}
            placeholder="Example: 3 BHK near Science City around Rs 1 Cr"
            rows={5}
            className="w-full rounded-3xl border border-[rgba(31,29,26,0.1)] bg-white px-4 py-3 text-sm outline-none"
          />
        </label>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)]"
        >
          Send via WhatsApp
        </a>
        <a
          href="mailto:hello@modirealty.in?subject=Ahmedabad%20Property%20Inquiry"
          className="inline-flex flex-1 items-center justify-center rounded-full border border-[rgba(31,29,26,0.12)] px-6 py-3 text-sm font-semibold text-[var(--primary-strong)] transition hover:bg-white"
        >
          Email instead
        </a>
      </div>
    </div>
  );
}

type FormInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

function FormInput({ label, value, onChange, placeholder }: FormInputProps) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-[var(--primary-strong)]">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-[rgba(31,29,26,0.1)] bg-white px-4 py-3 text-sm outline-none"
      />
    </label>
  );
}
