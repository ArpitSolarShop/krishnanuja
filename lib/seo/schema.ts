// lib/seo/schema.ts

import { siteConfig } from "./config";

export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;
export const LOGO_ID = `${siteConfig.url}/#logo`;

/**
 * Generates enriched Organization / LocalBusiness entity node for JSON-LD @graph.
 * Uses verified legal identifiers (GSTIN, CIN), credentials, founding heritage,
 * contact points, offer catalog, and Google Business Profile entity links.
 */
export function generateOrganizationSchema(includeContext = true) {
  return {
    ...(includeContext && { "@context": "https://schema.org" }),
    "@type": "HomeAndConstructionBusiness",
    "@id": ORGANIZATION_ID,
    name: siteConfig.legalName,
    legalName: siteConfig.legalName,
    alternateName: [siteConfig.name, siteConfig.alternateName],
    slogan: siteConfig.slogan,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      "@id": LOGO_ID,
      url: `${siteConfig.url}${siteConfig.logo}`,
      contentUrl: `${siteConfig.url}${siteConfig.logo}`,
      caption: `${siteConfig.name} Logo`,
    },
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: siteConfig.priceRange,
    foundingDate: siteConfig.foundingDate,
    foundingLocation: {
      "@type": "Place",
      name: "Varanasi, Uttar Pradesh, India",
    },
    identifier: [
      {
        "@type": "PropertyValue",
        propertyID: "GSTIN",
        name: "Goods and Services Tax Identification Number",
        value: siteConfig.gstin,
      },
      {
        "@type": "PropertyValue",
        propertyID: "CIN",
        name: "Corporate Identification Number",
        value: siteConfig.cin,
      },
    ],
    founder: siteConfig.founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.jobTitle,
      worksFor: { "@id": ORGANIZATION_ID },
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    location: [
      {
        "@type": "Place",
        name: `${siteConfig.name} — Head Office`,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.addressLocality,
          addressRegion: siteConfig.address.addressRegion,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.addressCountry,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        },
        hasMap: siteConfig.hasMap,
      },
      {
        "@type": "Place",
        name: `${siteConfig.name} — Warehouse`,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.warehouseAddress.streetAddress,
          addressLocality: siteConfig.warehouseAddress.addressLocality,
          addressRegion: siteConfig.warehouseAddress.addressRegion,
          postalCode: siteConfig.warehouseAddress.postalCode,
          addressCountry: siteConfig.warehouseAddress.addressCountry,
        },
      },
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.phone,
        email: siteConfig.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: siteConfig.alternatePhone,
        email: siteConfig.alternateEmail,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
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
        opens: "09:00",
        closes: "19:00",
      },
    ],
    hasCredential: siteConfig.credentials.map((cred) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "authorization",
      name: cred.name,
      url: cred.url,
      recognizedBy: {
        "@type": "Organization",
        name: cred.issuer,
      },
    })),
    knowsAbout: [
      "Solar EPC (Engineering, Procurement, and Construction)",
      "Residential Rooftop Solar Power Systems",
      "Commercial and Industrial Solar Power Plants",
      "PM Surya Ghar: Muft Bijli Yojana",
      "UPNEDA State Solar Subsidy",
      "Bi-Directional Net Metering (PuVVNL)",
      "Hybrid Solar Systems with LiFePO4 Battery Storage",
      "Solar Water Pumping Systems (Shakti Pumps)",
      "Solar Atta Chakki and VFD Flour Mill Drives",
      "TOPCon, Mono PERC, Bifacial, and HJT Photovoltaic Modules",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Solar Energy Products & EPC Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential Rooftop Solar Installation (On-Grid)",
            url: `${siteConfig.url}/#services`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial & Industrial Solar EPC",
            url: `${siteConfig.url}/#services`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hybrid Solar Systems with Battery Backup",
            url: `${siteConfig.url}/products/hybrid-systems`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Agricultural Solar Water Pumps & Solar Atta Chakki Setups",
            url: `${siteConfig.url}/#services`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "PM Surya Ghar & UPNEDA Subsidy Documentation and Net Metering",
            url: `${siteConfig.url}/solar-installation`,
          },
        },
      ],
    },
    areaServed: siteConfig.serviceAreas.map((area) => ({
      "@type": area === "India" ? "Country" : area === "Uttar Pradesh" ? "State" : "City",
      name: area,
    })),
    hasMap: siteConfig.hasMap,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.googleRating.ratingValue,
      reviewCount: siteConfig.googleRating.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    sameAs: siteConfig.socialLinks,
  };
}

/**
 * Generates WebSite Schema node linked via @id to Organization
 */
export function generateWebSiteSchema(includeContext = true) {
  return {
    ...(includeContext && { "@context": "https://schema.org" }),
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    description: siteConfig.description,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
    inLanguage: "en-IN",
  };
}

/**
 * Generates a single unified @graph containing Organization + WebSite entities.
 */
export function generateGlobalGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      generateOrganizationSchema(false),
      generateWebSiteSchema(false),
    ],
  };
}

/**
 * Generates BreadcrumbList Schema
 */
export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `${siteConfig.url}${item.url}`,
    })),
  };
}

/**
 * Generates enriched BlogPosting Schema linked to the global @id graph,
 * with wordCount, reading time, citations, and freshness timestamps.
 */
export function generateArticleSchema({
  title,
  description,
  slug,
  publishedAt,
  updatedAt,
  image,
  author = siteConfig.name,
  authorPerson,
  wordCount,
  readingTimeMinutes,
  keywords,
  citations,
  articleSection = "Solar Energy Guides",
}: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string | null;
  author?: string;
  authorPerson?: { name: string; jobTitle: string };
  wordCount?: number;
  readingTimeMinutes?: number;
  keywords?: string[];
  citations?: string[];
  articleSection?: string;
}) {
  const url = `${siteConfig.url}/blog/${slug}`;
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.url}${image}`
    : `${siteConfig.url}${siteConfig.ogImage}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}/#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: {
      "@id": WEBSITE_ID,
    },
    headline: title,
    description,
    image: [imageUrl],
    inLanguage: "en-IN",
    articleSection,
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    ...(wordCount && wordCount > 0 && { wordCount }),
    ...(readingTimeMinutes &&
      readingTimeMinutes > 0 && { timeRequired: `PT${readingTimeMinutes}M` }),
    ...(keywords && keywords.length > 0 && { keywords: keywords.join(", ") }),
    ...(citations && citations.length > 0 && { citation: citations }),
    author: authorPerson
      ? {
          "@type": "Person",
          name: authorPerson.name,
          jobTitle: authorPerson.jobTitle,
          url: `${siteConfig.url}/about`,
          worksFor: { "@id": ORGANIZATION_ID },
        }
      : {
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: author,
          url: siteConfig.url,
        },
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

/**
 * Generates Product Schema for Solar Equipment & Solutions.
 * Avoids emitting fake price: "0" when equipment pricing is quote-based or ranged.
 */
export function generateProductSchema({
  name,
  description,
  image,
  brand,
  model,
  url,
  price,
  lowPrice,
  highPrice,
  priceCurrency = "INR",
  inStock = true,
  category = "Solar Panels",
}: {
  name: string;
  description: string;
  image?: string;
  brand: string;
  model?: string;
  url?: string;
  price?: string | number;
  lowPrice?: string | number;
  highPrice?: string | number;
  priceCurrency?: string;
  inStock?: boolean;
  category?: string;
}) {
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${siteConfig.url}${image}`
    : `${siteConfig.url}${siteConfig.ogImage}`;
  const productUrl = url
    ? url.startsWith("http")
      ? url
      : `${siteConfig.url}${url}`
    : siteConfig.url;

  const numericPrice = price !== undefined ? Number(price) : undefined;
  const hasExactPrice = numericPrice !== undefined && Number.isFinite(numericPrice) && numericPrice > 0;
  const hasRange = lowPrice !== undefined && highPrice !== undefined;

  const offer = hasRange
    ? {
        "@type": "AggregateOffer",
        url: productUrl,
        priceCurrency,
        lowPrice: String(lowPrice),
        highPrice: String(highPrice),
        availability: inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        seller: { "@id": ORGANIZATION_ID },
      }
    : {
        "@type": "Offer",
        url: productUrl,
        priceCurrency,
        ...(hasExactPrice && { price: String(numericPrice) }),
        priceValidUntil: "2027-12-31",
        availability: inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        seller: { "@id": ORGANIZATION_ID },
      };

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: imageUrl,
    url: productUrl,
    category,
    brand: {
      "@type": "Brand",
      name: brand,
    },
    ...(model && { model }),
    offers: offer,
  };
}

/**
 * Generates FAQPage Schema
 */
export function generateFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generates Service Schema linked to global Organization @id
 */
export function generateServiceSchema({
  name,
  serviceType,
  description,
  areaName,
  url,
}: {
  name: string;
  serviceType: string;
  description: string;
  areaName?: string;
  url?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    ...(url && {
      url: url.startsWith("http") ? url : `${siteConfig.url}${url}`,
    }),
    provider: {
      "@id": ORGANIZATION_ID,
    },
    areaServed: areaName
      ? {
          "@type": "City",
          name: areaName,
        }
      : siteConfig.serviceDistricts.map((area) => ({
          "@type": "City",
          name: area,
        })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Solar Installation Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential Rooftop Solar Installation",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial & Industrial Solar EPC",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hybrid Solar Systems with Battery Backup",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Solar Water Pumps & Solar Atta Chakki Setups",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "PM Surya Ghar & UPNEDA Subsidy Documentation",
          },
        },
      ],
    },
  };
}

/**
 * Generates VideoObject Schema for installation walkthroughs and showcase videos
 */
export function generateVideoSchema({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  duration,
  contentUrl,
  embedUrl,
}: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration?: string;
  contentUrl?: string;
  embedUrl?: string;
}) {
  const fullThumb = thumbnailUrl.startsWith("http")
    ? thumbnailUrl
    : `${siteConfig.url}${thumbnailUrl}`;
  const fullContent = contentUrl
    ? contentUrl.startsWith("http")
      ? contentUrl
      : `${siteConfig.url}${contentUrl}`
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [fullThumb],
    uploadDate,
    ...(duration && { duration }),
    ...(fullContent && { contentUrl: fullContent }),
    ...(embedUrl && { embedUrl }),
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

/**
 * Generates AboutPage schema linked to the global Organization entity and founders.
 */
export function generateAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteConfig.url}/about/#webpage`,
    url: `${siteConfig.url}/about`,
    name: `About ${siteConfig.legalName} (formerly ${siteConfig.alternateName})`,
    description: siteConfig.description,
    inLanguage: "en-IN",
    dateModified: siteConfig.contentLastUpdated,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    mainEntity: { "@id": ORGANIZATION_ID },
  };
}
