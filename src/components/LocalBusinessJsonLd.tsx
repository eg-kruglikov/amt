import { getBaseUrl } from "@/lib/baseUrl";
import { site } from "@/lib/site";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export function LocalBusinessJsonLd() {
  const url = getBaseUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: site.fullName,
    alternateName: site.name,
    url,
    image: `${url}/images/logo/logo.webp`,
    telephone: site.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.addressLine,
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 55.945509,
      longitude: 37.785224,
    },
    hasMap: site.mapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens: "09:00",
      closes: "19:00",
    },
    areaServed: site.city,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Направления",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ремонт коммерческого транспорта",
            url: `${url}/kommercheskiy`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ремонт легковых автомобилей",
            url: `${url}/legkovye`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Малярная мастерская",
            url: `${url}/malyarnaya`,
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
