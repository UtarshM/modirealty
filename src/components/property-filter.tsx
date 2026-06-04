"use client";

import { useMemo, useState } from "react";

import type { Property } from "@/data/properties";
import { PropertyCard } from "@/components/property-card";

type PropertyFilterProps = {
  properties: Property[];
  areas: string[];
  types: string[];
  budgets: string[];
};

export function PropertyFilter({ properties, areas, types, budgets }: PropertyFilterProps) {
  const [selectedArea, setSelectedArea] = useState("All areas");
  const [selectedType, setSelectedType] = useState("All types");
  const [selectedBudget, setSelectedBudget] = useState("All budgets");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesArea = selectedArea === "All areas" || property.area === selectedArea;
      const matchesType = selectedType === "All types" || property.propertyType === selectedType;
      const matchesBudget = selectedBudget === "All budgets" || property.budgetBand === selectedBudget;

      return matchesArea && matchesType && matchesBudget;
    });
  }, [properties, selectedArea, selectedBudget, selectedType]);

  return (
    <div className="space-y-8">
      <div className="glass-card grid gap-4 rounded-[2rem] p-5 md:grid-cols-3">
        <FilterSelect
          label="Area"
          value={selectedArea}
          onChange={setSelectedArea}
          options={["All areas", ...areas]}
        />
        <FilterSelect
          label="Property type"
          value={selectedType}
          onChange={setSelectedType}
          options={["All types", ...types]}
        />
        <FilterSelect
          label="Budget"
          value={selectedBudget}
          onChange={setSelectedBudget}
          options={["All budgets", ...budgets]}
        />
      </div>

      {filteredProperties.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-[2rem] px-6 py-10 text-center">
          <h3 className="font-display text-2xl text-[var(--primary-strong)]">No matching property found</h3>
          <p className="mt-3 text-[var(--muted)]">
            Share your exact requirement on WhatsApp and we will suggest nearby Ahmedabad options.
          </p>
        </div>
      )}
    </div>
  );
}

type FilterSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
};

function FilterSelect({ label, value, onChange, options }: FilterSelectProps) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-[var(--primary-strong)]">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-[rgba(31,29,26,0.1)] bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
