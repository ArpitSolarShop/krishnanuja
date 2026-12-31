import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, ExternalLink, ShieldCheck, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import locationsData from "@/data/locations.json";
import MarketingLayout from "@/components/layout/MarketingLayout";
import LocationsDirectoryClient, {
  LocationItem,
} from "@/components/locations/LocationsDirectoryClient";
import FAQSection from "@/components/FAQSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/config";
import { officialCitations } from "@/lib/seo/citations";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo/schema";

const locations = locationsData as LocationItem[];

const DISTRICT_HUB_PREFERENCES: Record<string, string> = {
  Varanasi: "varanasi",
  Chandauli: "chandauli-chandauli",
  Mirzapur: "mirzapur-city-mirzapur",
  Jaunpur: "jaunpur",
  Ghazipur: "ghazipur",
  Bhadohi: "bhadohi-bhadohi",
  Mau: "mau",
  Sonbhadra: "robertsganj-sonbhadra",
};

export const metadata: Metadata = createMetadata({
  title: `Solar Installation in ${locations.length} UP Locations | Varanasi, Chandauli, Mirzapur & More`,
  description:
    `Explore rooftop solar panel installation across ${locations.length} localities in 8 Eastern UP districts (Varanasi, Chandauli, Mirzapur, Jaunpur, Ghazipur, Bhadohi, Mau, Sonbhadra). Compare PuVVNL net metering and subsidies up to ₹1,08,000.`,
  path: "/solar-installation",
  keywords: [
    "solar installation Uttar Pradesh",
    "top solar installer in Varanasi",
    "solar company in Varanasi",
    "PM Surya Ghar subsidy UP",
    "rooftop solar installer Chandauli",
    "solar panel price Mirzapur",
    "solar company Jaunpur",
    "solar EPC Ghazipur",
    "solar installer Bhadohi",
    "solar installer Mau",
    "solar installer Sonbhadra",
  ],
});

export default function SolarInstallationDirectoryPage() {
  // Build accurate district summary table directly from locations.json
  const districtRows = Array.from(
    locations.reduce((map, loc) => {
      const existing = map.get(loc.city) || [];
      existing.push(loc);
      map.set(loc.city, existing);
      return map;
    }, new Map<string, LocationItem[]>())
  )
    .map(([district, items]) => {
      const preferredSlug = DISTRICT_HUB_PREFERENCES[district];
      const hub =
        items.find((l) => l.slug === preferredSlug) || items[0];
      return {
        district,
        count: items.length,
        hubSlug: hub.slug,
        hubName: hub.name,
        discom: hub.discom,
        subsidy: parseInt(hub.subsidy, 10)
          ? `₹${parseInt(hub.subsidy, 10).toLocaleString("en-IN")}`
          : `₹${hub.subsidy}`,
        sampleLocalities: items
          .slice(0, 4)
          .map((l) => l.name)
          .join(", "),
      };
    })
    .sort((a, b) => b.count - a.count);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}/solar-installation/#webpage`,
    name: "Krishnanuja Solar Installation Service Locations in Eastern Uttar Pradesh",
    description:
      `Complete directory of ${locations.length} rooftop solar installation localities across 8 Eastern UP districts (Varanasi, Chandauli, Mirzapur, Jaunpur, Ghazipur, Bhadohi, Mau, Sonbhadra).`,
    url: `${siteConfig.url}/solar-installation`,
    inLanguage: "en-IN",
    dateModified: siteConfig.contentLastUpdated,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: locations.length,
      itemListElement: locations.map((loc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `Solar Installation in ${loc.name}, ${loc.city}`,
        url: `${siteConfig.url}/solar-installation/${loc.slug}`,
      })),
    },
  };

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Solar Installation", url: "/solar-installation" },
        ]}
      />
      <JsonLd id="locations-collection-schema" data={collectionSchema} />

      <main className="min-h-screen bg-background pt-24 pb-24">
        {/* Hero Section */}
        <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-border/50 bg-secondary/30">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center space-y-6">
            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 font-bold px-4 py-2 text-xs sm:text-sm rounded-full border-0">
              UPNEDA Empaneled • 8 Districts • {locations.length} Localities • Verified{" "}
              <time dateTime={siteConfig.contentLastUpdated}>Dec 2026</time>
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight leading-tight">
              Solar Installation Across <br />
              <span className="text-primary">{locations.length} Eastern UP Locations</span>
            </h1>

            <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Krishnanuja Renewables (formerly Arpit Solar Shop, est. 2013) provides doorstep site surveys,
              custom rooftop &amp; agricultural solar engineering, and up to{" "}
              <strong className="text-foreground">₹1,08,000</strong> combined PM Surya Ghar &amp; UP State
              subsidies across the PuVVNL DISCOM region.
            </p>

            {/* Trust Points */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-sm font-semibold text-foreground/80">
              <span className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" /> Net Metering with PuVVNL
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" /> 25-Year Panel Warranty
              </span>
              <span className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" /> Tata, Reliance, Waaree, Adani &amp; Shakti
              </span>
            </div>
          </div>
        </section>

        {/* AEO District Coverage Summary Table */}
        <section aria-labelledby="district-summary-heading" className="container mx-auto px-4 sm:px-6 pt-16 max-w-7xl">
          <div className="bg-card border border-border/70 rounded-3xl overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8 border-b border-border/60">
              <h2 id="district-summary-heading" className="text-2xl sm:text-3xl font-bold text-foreground">
                District-Wise Solar Service Coverage in Eastern UP
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-1">
                Direct links to primary hubs, DISCOM utility details, and maximum residential subsidy across all 8 districts
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  Eastern Uttar Pradesh districts covered by Krishnanuja Renewables with locality counts, DISCOM, and maximum residential solar subsidy
                </caption>
                <thead>
                  <tr className="bg-secondary/50 border-b border-border/60 text-xs uppercase tracking-wider text-muted-foreground">
                    <th scope="col" className="px-6 py-4 font-bold text-foreground">District</th>
                    <th scope="col" className="px-6 py-4 font-bold">Localities</th>
                    <th scope="col" className="px-6 py-4 font-bold">Key Areas Covered</th>
                    <th scope="col" className="px-6 py-4 font-bold">DISCOM</th>
                    <th scope="col" className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400">Max Subsidy</th>
                    <th scope="col" className="px-6 py-4 font-bold">Hub Page</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 text-sm">
                  {districtRows.map((row) => (
                    <tr key={row.district} className="hover:bg-secondary/25 transition-colors">
                      <th scope="row" className="px-6 py-4 font-bold text-foreground whitespace-nowrap">
                        {row.district}
                      </th>
                      <td className="px-6 py-4 whitespace-nowrap">{row.count}</td>
                      <td className="px-6 py-4 text-muted-foreground">{row.sampleLocalities}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{row.discom}</td>
                      <td className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                        Up to {row.subsidy}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link
                          href={`/solar-installation/${row.hubSlug}`}
                          className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                        >
                          {row.hubName} <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 bg-secondary/20 border-t border-border/50 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                Official sources:{" "}
                {officialCitations.slice(0, 3).map((src, i) => (
                  <span key={src.id}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-0.5"
                    >
                      {src.publisher}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {i < 2 ? " • " : ""}
                  </span>
                ))}
              </span>
              <span>
                Updated <time dateTime={siteConfig.contentLastUpdated}>December 31, 2026</time>
              </span>
            </div>
          </div>
        </section>

        {/* Directory Search & Grid */}
        <div className="container mx-auto px-4 sm:px-6 py-16 max-w-7xl">
          <LocationsDirectoryClient locations={locations} />
        </div>

        {/* Regional FAQ (1:1 visible + FAQPage schema) */}
        <FAQSection
          heading="UP Service Area FAQs"
          subheading="Common questions about solar installation, subsidies, and PuVVNL net metering across Eastern Uttar Pradesh."
        />

        {/* Bottom Banner */}
        <div className="container mx-auto px-4 max-w-5xl mt-12">
          <div className="bg-foreground text-background rounded-3xl p-10 sm:p-14 text-center space-y-6 shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-black">
              Don&apos;t See Your Exact Locality Listed?
            </h2>
            <p className="text-lg max-w-2xl mx-auto text-background/80">
              We provide turnkey Solar EPC services across all districts of Uttar Pradesh and neighboring states.
              Call {siteConfig.phoneDisplay} or book a free doorstep site survey.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="rounded-full px-10 h-14 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/#get-quote">
                  Book Free Site Survey <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="rounded-full px-8 h-14 text-lg font-bold">
                <Link href="/build-your-system">Build Your System</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </MarketingLayout>
  );
}
