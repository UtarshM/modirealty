export type Property = {
  slug: string;
  title: string;
  area: string;
  propertyType: "Apartment" | "Villa" | "Plot" | "Penthouse";
  priceLabel: string;
  configuration: string;
  status: "Ready to Move" | "Under Construction" | "Investment Ready";
  description: string;
  highlights: string[];
  amenities: string[];
  image: string;
  featured: boolean;
  budgetBand: "Mid" | "Premium" | "Luxury";
};

export const properties: Property[] = [
  {
    slug: "science-city-signature-residences",
    title: "Signature Residences at Science City",
    area: "Science City",
    propertyType: "Apartment",
    priceLabel: "From Rs 98 Lakhs",
    configuration: "3 BHK",
    status: "Ready to Move",
    description:
      "A polished family apartment opportunity close to Science City and SG Highway, suited for buyers who want quick city access with a premium community feel.",
    highlights: [
      "Fast access to SG Highway and Thaltej",
      "Balanced for end-use families and investors",
      "Premium clubhouse and landscaped podium",
    ],
    amenities: ["Clubhouse", "Kids play area", "Parking", "Security", "Walking deck"],
    image:
      "https://images.pexels.com/photos/34360412/pexels-photo-34360412.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    budgetBand: "Premium",
  },
  {
    slug: "purple-patch-skyline-homes",
    title: "Skyline Homes at Purple Patch",
    area: "Science City Purple Patch",
    propertyType: "Penthouse",
    priceLabel: "From Rs 1.85 Crore",
    configuration: "4 BHK Penthouse",
    status: "Ready to Move",
    description:
      "A standout upper-floor option for buyers looking for larger decks, open views, and a premium address near the Science City growth corridor.",
    highlights: [
      "Private terrace lifestyle",
      "Premium pocket with fast appreciation appeal",
      "Ideal for upgraded family living",
    ],
    amenities: ["Terrace deck", "High-speed lifts", "Gym", "Lounge", "Power backup"],
    image:
      "https://images.pexels.com/photos/18527678/pexels-photo-18527678.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    budgetBand: "Luxury",
  },
  {
    slug: "shela-garden-villas",
    title: "Garden Villas in Shela",
    area: "Shela",
    propertyType: "Villa",
    priceLabel: "From Rs 2.4 Crore",
    configuration: "4 BHK Villa",
    status: "Under Construction",
    description:
      "A villa option for buyers who want larger footprints, quieter internal roads, and a residential environment connected to South Bopal and club infrastructure.",
    highlights: [
      "Low-density villa planning",
      "Large carpet spaces for joint families",
      "Well-positioned for future value growth",
    ],
    amenities: ["Private garden", "Club access", "Visitor parking", "Security", "Open lawns"],
    image:
      "https://images.pexels.com/photos/6414289/pexels-photo-6414289.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    budgetBand: "Luxury",
  },
  {
    slug: "south-bopal-family-address",
    title: "Family Address at South Bopal",
    area: "South Bopal",
    propertyType: "Apartment",
    priceLabel: "From Rs 72 Lakhs",
    configuration: "2 & 3 BHK",
    status: "Ready to Move",
    description:
      "A value-forward apartment option for families who want schools, daily convenience, and easy Ahmedabad access while staying within a practical budget.",
    highlights: [
      "Strong end-user demand pocket",
      "Well-connected to Shela and SP Ring Road",
      "Practical pricing for first serious homebuyers",
    ],
    amenities: ["Community hall", "Indoor games", "Children zone", "Parking", "Security"],
    image:
      "https://images.pexels.com/photos/32642370/pexels-photo-32642370.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    budgetBand: "Mid",
  },
  {
    slug: "gota-investor-square-plots",
    title: "Investor Square Plots in Gota",
    area: "Gota",
    propertyType: "Plot",
    priceLabel: "From Rs 58 Lakhs",
    configuration: "NA Residential Plot",
    status: "Investment Ready",
    description:
      "A plotted-development style investment choice for buyers who want flexibility to build later while staying close to fast-growing west Ahmedabad corridors.",
    highlights: [
      "Ideal for land-bank style buyers",
      "Well suited for phased investment plans",
      "Connectivity to Chandkheda and SG Highway",
    ],
    amenities: ["Internal roads", "Street lights", "Entry gate", "Drainage", "Marked plots"],
    image:
      "https://images.pexels.com/photos/31348040/pexels-photo-31348040.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    budgetBand: "Mid",
  },
  {
    slug: "bodakdev-executive-heights",
    title: "Executive Heights in Bodakdev",
    area: "Bodakdev",
    propertyType: "Apartment",
    priceLabel: "From Rs 1.35 Crore",
    configuration: "3 BHK",
    status: "Ready to Move",
    description:
      "A polished city-lifestyle address for professionals and established families who want a central premium zone close to commerce, dining, and top schools.",
    highlights: [
      "Premium central-west Ahmedabad positioning",
      "High demand for both own use and leasing",
      "Quick access to Satellite and SG Highway",
    ],
    amenities: ["Gym", "Reception lobby", "Reserved parking", "CCTV", "Terrace sit-outs"],
    image:
      "https://images.pexels.com/photos/27085225/pexels-photo-27085225.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    budgetBand: "Premium",
  },
];

export const propertyAreas = Array.from(new Set(properties.map((property) => property.area)));
export const propertyTypes = Array.from(new Set(properties.map((property) => property.propertyType)));
export const budgetBands = Array.from(new Set(properties.map((property) => property.budgetBand)));

export function getFeaturedProperties() {
  return properties.filter((property) => property.featured);
}

export function getPropertyBySlug(slug: string) {
  return properties.find((property) => property.slug === slug);
}
