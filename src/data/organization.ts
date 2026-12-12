// Business details already published on the site. Rendered sitewide as JSON-LD.
// sameAs lists only profiles confirmed live (the Clutch listing recorded in seo.md).
// Add Google Business Profile, LinkedIn, or Instagram URLs here once verified. Never invent them.
export const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.proudlysites.com/#business",
  name: "Proudly Sites",
  url: "https://www.proudlysites.com/",
  logo: "https://www.proudlysites.com/images/proudly-logo.png",
  image: "https://www.proudlysites.com/images/proudly-logo.png",
  description: "Dedicated Raleigh web partner for established Triangle businesses. Custom websites, complex builds, and ongoing website care with local SEO.",
  telephone: "+1-919-634-8169",
  email: "alex@proudlysites.com",
  priceRange: "$$$",
  founder: {
    "@type": "Person",
    name: "Alex Whitley",
    url: "https://www.proudlysites.com/about/",
  },
  areaServed: [
    { "@type": "City", name: "Raleigh" },
    { "@type": "City", name: "Cary" },
    { "@type": "City", name: "Durham" },
    { "@type": "City", name: "Chapel Hill" },
    { "@type": "City", name: "Wake Forest" },
    { "@type": "AdministrativeArea", name: "Wake County" },
    { "@type": "State", name: "North Carolina" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Raleigh", addressRegion: "NC", addressCountry: "US" },
  sameAs: ["https://clutch.co/profile/proudly-sites"],
};

const crumbNames: Record<string, string> = {
  services: "Services",
  "custom-websites": "Custom Websites",
  "complex-websites": "Complex Websites",
  "web-partner": "Web Partner",
  pricing: "Pricing",
  work: "Work",
  about: "About",
  contact: "Contact",
  guides: "Guides",
};

const titleCase = (slug: string) => slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/** BreadcrumbList derived from the route path. Home returns null. */
export function breadcrumbList(pathname: string, lastName?: string) {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return null;
  const items = [{ name: "Home", url: "https://www.proudlysites.com/" }];
  let path = "";
  parts.forEach((part, index) => {
    path += `/${part}`;
    items.push({ name: (index === parts.length - 1 && lastName) || crumbNames[part] || titleCase(part), url: `https://www.proudlysites.com${path}/` });
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}
