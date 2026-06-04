export const siteConfig = {
  brandName: "Modi Realty",
  tagline: "Ahmedabad Property Guidance Near Science City",
  phoneNumber: "+91 87358 83684",
  phoneHref: "tel:+918735883684",
  whatsAppNumber: "918735883684",
  primaryLocation: "Science City, Purple Patch, Ahmedabad",
  defaultWhatsAppMessage:
    "Hello Modi Realty, I want help with a property in Ahmedabad near Science City.",
  email: "hello@modirealty.in",
  navItems: [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/areas", label: "Areas" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export function createWhatsAppHref(message: string = siteConfig.defaultWhatsAppMessage) {
  return `https://wa.me/${siteConfig.whatsAppNumber}?text=${encodeURIComponent(message)}`;
}
