import type { Metadata } from "next";

import "@/app/globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyContactBar } from "@/components/sticky-contact-bar";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://modirealty.in"),
  title: {
    default: "Modi Realty | Real Estate Broker in Ahmedabad",
    template: "%s | Modi Realty",
  },
  description:
    "Modi Realty helps buyers and investors discover apartments, villas, and plotted opportunities in Science City, Purple Patch, Shela, South Bopal, Gota, and premium Ahmedabad localities.",
  keywords: [
    "real estate broker in Ahmedabad",
    "Science City property dealer",
    "Ahmedabad investment property",
    "flats near Science City Ahmedabad",
    "Modi Realty",
  ],
  openGraph: {
    title: "Modi Realty",
    description: siteConfig.tagline,
    url: "https://modirealty.in",
    siteName: "Modi Realty",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="pb-24 lg:pb-0">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <StickyContactBar />
      </body>
    </html>
  );
}
