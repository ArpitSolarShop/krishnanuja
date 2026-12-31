import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import MarketingLayout from "@/components/layout/MarketingLayout";
import { createMetadata } from "@/lib/seo/metadata";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/seo/config";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo/schema";

export const metadata: Metadata = createMetadata({
  title: "Contact Us | Krishnanuja Renewables Solar EPC Varanasi",
  description:
    "Contact Krishnanuja Renewables (formerly Arpit Solar Shop) in Shivpur, Varanasi for free rooftop solar surveys, PM Surya Ghar + UP State subsidy guidance, and custom EPC quotes.",
  path: "/contact",
  keywords: [
    "contact Krishnanuja Renewables",
    "solar consultation Varanasi",
    "solar installer phone number Varanasi",
    "rooftop solar site visit Shivpur",
  ],
});

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}/contact/#webpage`,
    name: `Contact ${siteConfig.name}`,
    url: `${siteConfig.url}/contact`,
    inLanguage: "en-IN",
    dateModified: siteConfig.contentLastUpdated,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORGANIZATION_ID },
  };

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ]}
      />
      <JsonLd id="contact-schema" data={contactSchema} />
      <main className="pt-20">
        <ContactSection headingAs="h1" />
      </main>
    </MarketingLayout>
  );
}
