import { SITE_URL, company, publishedEmails, publishedPhones } from "@/data/site";
import { serviceCategories } from "@/data/services";

/** Datos estructurados Schema.org (LocalBusiness específico). Solo datos verificables: sin ratings ni coordenadas inventadas. */
export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "ElectricalContractor"],
    "@id": `${SITE_URL}/#organization`,
    name: company.name,
    alternateName: "Grupo Sheba-Chuqui",
    url: SITE_URL,
    logo: `${SITE_URL}/logos/logo-color.png`,
    image: `${SITE_URL}/opengraph-image`,
    description: company.description,
    telephone: publishedPhones[0] ? `+${publishedPhones[0].e164}` : undefined,
    email: publishedEmails[0]?.address,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Lambayeque" },
      { "@type": "Country", name: "Perú" },
    ],
    knowsAbout: serviceCategories.flatMap((c) => c.items.map((i) => i.title)),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios",
      itemListElement: serviceCategories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.title,
        itemListElement: c.items.map((i) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: i.title, description: i.description },
        })),
      })),
    },
  };
}
