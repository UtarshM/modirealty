import type { Metadata } from "next";

import { PropertyFilter } from "@/components/property-filter";
import { SectionHeading } from "@/components/section-heading";
import { budgetBands, properties, propertyAreas, propertyTypes } from "@/data/properties";

export const metadata: Metadata = {
  title: "Ahmedabad Properties",
  description:
    "Explore curated apartments, villas, penthouses, and plots across Science City, Purple Patch, Shela, South Bopal, Gota, and Bodakdev.",
};

export default function PropertiesPage() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Featured Listings"
          title="Curated Ahmedabad properties with buyer-ready detail."
          description="Browse six starting opportunities and filter by area, type, or budget band. For off-market or more specific requirements, WhatsApp Modi Realty directly."
        />
        <div className="mt-10">
          <PropertyFilter
            properties={properties}
            areas={propertyAreas}
            types={propertyTypes}
            budgets={budgetBands}
          />
        </div>
      </div>
    </section>
  );
}
