import {
  ADDRESS,
  DR_SUNEETA_CREDENTIAL,
  DR_SUNEETA_NAME,
  EMAIL,
  PHONE_DISPLAY,
  SOCIALS,
} from "@/lib/krest-content";

const SITE = "https://www.krest.dental";

/** Shared Dentist / LocalBusiness JSON-LD for the MVP Colony clinic. */
export function buildClinicJsonLd(options?: {
  description?: string;
  url?: string;
}) {
  const description =
    options?.description ??
    "Cosmetic & implant dentistry in Visakhapatnam. Visit Krest Dental for smile makeovers, dental implants, Invisalign and general dental care. Book your consult now!";
  const url = options?.url ?? `${SITE}/`;

  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness", "MedicalBusiness"],
    "@id": `${SITE}/#clinic`,
    name: "Krest Dental",
    alternateName: ADDRESS.name,
    description,
    url,
    telephone: PHONE_DISPLAY,
    email: EMAIL,
    image: `${SITE}/seo/og-image.png`,
    logo: `${SITE}/seo/favicon-192.png`,
    priceRange: "$$",
    medicalSpecialty: "Dentistry",
    founder: {
      "@type": "Person",
      name: DR_SUNEETA_NAME,
      jobTitle: DR_SUNEETA_CREDENTIAL,
      url: `${SITE}/drsuneeta`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "3rd Floor, GeV Avira, Opposite To Latte, Sector 11, MVP Colony, MVP Double Road",
      addressLocality: "Visakhapatnam",
      addressRegion: "Andhra Pradesh",
      postalCode: "530017",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 17.739348,
      longitude: 83.341887,
    },
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=Krest+Dental+MVP+Colony+Visakhapatnam",
    areaServed: [
      {
        "@type": "City",
        name: "Visakhapatnam",
      },
      {
        "@type": "AdministrativeArea",
        name: "Andhra Pradesh",
      },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:30",
      },
    ],
    sameAs: SOCIALS.map((s) => s.href),
  };
}
