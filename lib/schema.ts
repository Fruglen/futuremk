// Structured data (schema.org JSON-LD) for search engines and AI answer engines.
// Every fact here is also shown on the visible pages; keep the two in step.

import { STUDIO, HEADSHOT_SESSION_FEE, HEADSHOT_TIERS, EVENT_VIDEO } from "@/lib/site";

export const BUSINESS_ID = `${STUDIO.url}/#business`;
export const WEBSITE_ID = `${STUDIO.url}/#website`;

const DFW_AREA = [
  { "@type": "AdministrativeArea", name: "Dallas-Fort Worth metroplex" },
  { "@type": "City", name: "Dallas" },
  { "@type": "City", name: "Fort Worth" },
  { "@type": "City", name: "Richardson" },
  { "@type": "City", name: "Plano" },
  { "@type": "City", name: "Garland" },
  { "@type": "City", name: "Irving" },
];

const lowestHeadshotRate = Math.min(...HEADSHOT_TIERS.map((t) => t.per));

function offer(name: string, path: string, price: number, description?: string) {
  return {
    "@type": "Offer",
    url: `${STUDIO.url}${path}`,
    priceCurrency: "USD",
    price,
    ...(description ? { description } : {}),
    itemOffered: { "@type": "Service", name },
  };
}

/** The business itself, rendered on every page. */
export const businessLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: STUDIO.name,
  alternateName: ["Future MK", "FutureMK"],
  description:
    "Photography and video studio in Richardson, Texas. Corporate team headshots at your office, corporate event photo and video, brand content, weddings and portraits across Dallas-Fort Worth.",
  url: STUDIO.url,
  email: STUDIO.email,
  telephone: "+1-469-974-7444",
  image: `${STUDIO.url}/img/og.jpg`,
  logo: `${STUDIO.url}/apple-icon.png`,
  priceRange: "$$",
  currenciesAccepted: "USD",
  founder: { "@type": "Person", name: STUDIO.lead, jobTitle: "Photographer and filmmaker" },
  foundingDate: String(STUDIO.since),
  address: { "@type": "PostalAddress", addressLocality: "Richardson", addressRegion: "TX", addressCountry: "US" },
  areaServed: DFW_AREA,
  knowsAbout: [
    "Corporate headshots",
    "Team headshots",
    "Corporate event photography",
    "Event videography",
    "Brand content video",
    "Wedding photography",
    "Wedding videography",
    "Portrait photography",
    "Family photography",
    "Maternity photography",
    "Graduation photography",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "bookings",
    telephone: "+1-469-974-7444",
    email: STUDIO.email,
    areaServed: "US-TX",
    availableLanguage: "English",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Photography and video services",
    itemListElement: [
      offer("Team headshots session", "/headshots", HEADSHOT_SESSION_FEE, `Session fee, plus from $${lowestHeadshotRate} per person`),
      offer("Corporate event video, 4 hours", "/events", EVENT_VIDEO[0].price),
      offer("Brand content, 5 finished videos", "/events#content", 500),
      offer("Wedding photography", "/weddings", 1500, "Starting price"),
      offer("Wedding film", "/weddings", 2000, "Starting price"),
      offer("Portrait or family session", "/portraits", 350),
    ],
  },
  sameAs: [STUDIO.instagram, STUDIO.galleries],
};

/** Tells Google the site's name (shown above results). */
export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: STUDIO.name,
  alternateName: ["Future MK", "FutureMK"],
  url: STUDIO.url,
  inLanguage: "en-US",
  publisher: { "@id": BUSINESS_ID },
};

type ServiceInput = {
  name: string;
  serviceType: string;
  path: string;
  description: string;
  offers: { name: string; price: number; description?: string }[];
};

/** One service page: the Service it sells plus a breadcrumb trail. */
export function servicePageLd(s: ServiceInput, crumb: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${STUDIO.url}${s.path}#service`,
      name: s.name,
      serviceType: s.serviceType,
      description: s.description,
      url: `${STUDIO.url}${s.path}`,
      provider: { "@id": BUSINESS_ID },
      areaServed: DFW_AREA,
      offers: s.offers.map((o) => offer(o.name, s.path, o.price, o.description)),
    },
    breadcrumbLd(crumb, s.path),
  ];
}

export function breadcrumbLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${STUDIO.url}/` },
      { "@type": "ListItem", position: 2, name, item: `${STUDIO.url}${path}` },
    ],
  };
}

export const HEADSHOTS_LD = servicePageLd(
  {
    name: "Corporate team headshots at your office",
    serviceType: "Corporate headshot photography",
    path: "/headshots",
    description: `On-site team headshots anywhere in Dallas-Fort Worth. $${HEADSHOT_SESSION_FEE} session fee covers setup, lighting, one backdrop and the online gallery, then from $${lowestHeadshotRate} per person with one retouched headshot each, free.`,
    offers: [
      { name: "Headshot session fee", price: HEADSHOT_SESSION_FEE },
      ...HEADSHOT_TIERS.map((t) => ({ name: `Per person, ${t.people}+ people`, price: t.per })),
    ],
  },
  "Headshots",
);

export const EVENTS_LD = servicePageLd(
  {
    name: "Corporate event photography, event video and brand content",
    serviceType: "Event photography and videography",
    path: "/events",
    description:
      "Photo and video coverage of conferences, conventions, galas, launches and celebrations across Dallas-Fort Worth, plus brand content shoots with five finished videos.",
    offers: [
      ...EVENT_VIDEO.map((v) => ({ name: `Event video, ${v.hours} hours`, price: v.price })),
      { name: "Brand content, 5 finished videos", price: 500, description: "Additional videos $100 each" },
    ],
  },
  "Events and Content",
);

export const WEDDINGS_LD = servicePageLd(
  {
    name: "Wedding photography and wedding film",
    serviceType: "Wedding photography and videography",
    path: "/weddings",
    description:
      "Wedding photography and films across Dallas-Fort Worth, for white weddings and traditional marriages. Full gallery edited and 40 retouched signature images included free.",
    offers: [
      { name: "Wedding photography", price: 1500, description: "Starting price" },
      { name: "Wedding film", price: 2000, description: "Starting price" },
    ],
  },
  "Weddings",
);

export const PORTRAITS_LD = servicePageLd(
  {
    name: "Portrait and family photography",
    serviceType: "Portrait photography",
    path: "/portraits",
    description:
      "One-hour portrait and family sessions in Dallas-Fort Worth: maternity, graduation, birthdays and families. One location, 10 retouched images of your choice included free.",
    offers: [{ name: "Portrait or family session", price: 350 }],
  },
  "Portraits",
);

/** Render one or more JSON-LD blocks; `<` is escaped so text can't close the tag. */
export function ldHtml(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
