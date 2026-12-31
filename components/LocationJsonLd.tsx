import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/seo/config";
import { officialCitationUrls } from "@/lib/seo/citations";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo/schema";

interface LocationJsonLdProps {
  slug: string;
  city: string;
  district?: string;
  districtHubSlug?: string;
  state: string;
  pincode?: string;
  discom?: string;
  subsidy?: string;
  landmarks?: string;
}

/**
 * Emits unified location-scoped WebPage + Service + BreadcrumbList schema linked
 * to the global Organization entity via @id (no duplicate conflicting LocalBusiness
 * or duplicate FAQPage — FAQPage is emitted once by <FAQSection /> to maintain 1:1
 * parity with the visible FAQ accordion).
 */
const LocationJsonLd = ({
  slug,
  city,
  district,
  districtHubSlug,
  state,
  pincode,
  discom = siteConfig.primaryDiscom,
  subsidy = "108000",
  landmarks,
}: LocationJsonLdProps) => {
  const baseUrl = siteConfig.url;
  const url = `${baseUrl}/solar-installation/${slug}`;
  const districtName = district || city;
  const formattedSubsidy = parseInt(subsidy, 10)
    ? `₹${parseInt(subsidy, 10).toLocaleString("en-IN")}`
    : `₹${subsidy}`;

  const breadcrumbItems: {
    "@type": string;
    position: number;
    name: string;
    item: string;
  }[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: baseUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Solar Installation",
      item: `${baseUrl}/solar-installation`,
    },
  ];

  if (districtHubSlug && districtHubSlug !== slug && city !== districtName) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: districtName,
      item: `${baseUrl}/solar-installation/${districtHubSlug}`,
    });
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 4,
      name: city,
      item: url,
    });
  } else {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: city,
      item: url,
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: `Solar Panel Price & Installation in ${city}${city !== districtName ? `, ${districtName}` : ""}, ${state}`,
        description: `Turnkey rooftop solar installation in ${city} (${districtName} district, PIN ${pincode || "UP"}). Up to ${formattedSubsidy} combined PM Surya Ghar + UP State subsidy and ${discom} net-metering support.`,
        inLanguage: "en-IN",
        dateModified: siteConfig.contentLastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${url}/#service` },
        citation: officialCitationUrls,
      },
      {
        "@type": "Service",
        "@id": `${url}/#service`,
        name: `Rooftop Solar Installation in ${city}`,
        serviceType: "Solar Panel Installation & EPC",
        url,
        description: `Rooftop solar EPC, commercial solar, hybrid battery systems, Shakti solar water pumps, and solar atta chakki setups in ${city}, ${districtName} district, ${state}${landmarks ? ` (near ${landmarks})` : ""}. UPNEDA-empaneled vendor assisting with up to ${formattedSubsidy} combined residential subsidy and ${discom} net metering.`,
        provider: {
          "@id": ORGANIZATION_ID,
        },
        areaServed: {
          "@type": "Place",
          name: `${city}, ${districtName}, ${state}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: city,
            addressRegion: state,
            ...(pincode && { postalCode: pincode }),
            addressCountry: "IN",
          },
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: `${districtName} District, ${state}, India`,
          },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Solar Solutions in ${city}`,
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Residential Rooftop Solar in ${city}`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Commercial & Industrial Solar EPC in ${city}`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Hybrid Solar with Battery Storage in ${city}`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: `Solar Water Pumps & Solar Atta Chakki in ${city}`,
              },
            },
          ],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
    ],
  };

  return <JsonLd id={`location-schema-${slug}`} data={jsonLd} />;
};

export default LocationJsonLd;
