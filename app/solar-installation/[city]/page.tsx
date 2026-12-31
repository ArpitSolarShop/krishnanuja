import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import locationsData from "@/data/locations.json";
import { buildLocationFaqs } from "@/data/faqs";
import { Button } from "@/components/ui/button";
import MarketingLayout from "@/components/layout/MarketingLayout";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import LocationMap from "@/components/LocationMap";
import LocationJsonLd from "@/components/LocationJsonLd";
import { QuickSiteVisitForm } from "@/components/forms/QuickSiteVisitForm";
import { createMetadata } from "@/lib/seo/metadata";
import { residentialPricingBenchmarks, siteConfig } from "@/lib/seo/config";
import { officialCitations } from "@/lib/seo/citations";

interface LocationData {
  slug: string;
  name: string;
  type: string;
  city: string;
  state: string;
  pincode: string;
  discom: string;
  subsidy: string;
  landmarks?: string;
  key_areas?: string;
  keywords?: string[];
}

const locations = locationsData as LocationData[];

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

function getDistrictHub(district: string): LocationData {
  const preferredSlug = DISTRICT_HUB_PREFERENCES[district];
  return (
    locations.find((l) => l.slug === preferredSlug) ||
    locations.find((l) => l.city === district) ||
    locations[0]
  );
}

/**
 * Rotating sibling window within the same district ensures every single one of
 * the 143 localities receives strong inbound internal links (no orphan pages).
 */
function getNearbyLocalities(current: LocationData, maxCount = 16): LocationData[] {
  const sameDistrict = locations.filter((l) => l.city === current.city);
  if (sameDistrict.length <= 1) return [];
  const idx = sameDistrict.findIndex((l) => l.slug === current.slug);
  const rotated = [...sameDistrict.slice(idx + 1), ...sameDistrict.slice(0, idx)];
  return rotated.slice(0, maxCount);
}

interface Props {
  params: Promise<{
    city: string;
  }>;
}

export async function generateStaticParams() {
  return locations.map((location) => ({
    city: location.slug,
  }));
}

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const location = locations.find((l) => l.slug === city);

  if (!location) {
    return createMetadata({
      title: "Solar Installation | Krishnanuja Renewables",
      description: "Explore solar panel installation services across Uttar Pradesh.",
      path: "/solar-installation",
    });
  }

  const formattedSubsidy = parseInt(location.subsidy, 10)
    ? `₹${parseInt(location.subsidy, 10).toLocaleString("en-IN")}`
    : `₹${location.subsidy}`;
  const districtLabel = location.name !== location.city ? `, ${location.city}` : "";

  const keywords = [
    `Solar Panel Price in ${location.name}`,
    `Solar Panel Installation ${location.name}`,
    `Best Solar Company in ${location.name}`,
    `Top Solar Installer ${location.name}${districtLabel}`,
    `Rooftop Solar ${location.name}`,
    `Solar Subsidy ${location.name}`,
    `PM Surya Ghar Yojana ${location.name}`,
    `UPNEDA Solar Vendor ${location.city}`,
    `Solar Atta Chakki ${location.name}`,
    `Solar Water Pump ${location.name}`,
    `3kW Solar System Price ${location.name}`,
    `5kW Solar System Price ${location.name}`,
    `10kW Solar System Cost ${location.name}`,
    `Solar EPC Company ${location.name}`,
  ];

  return createMetadata({
    title: `Top Solar Installer & Price in ${location.name}${districtLabel} | Krishnanuja Renewables`,
    description: `Rooftop solar installation in ${location.name}${districtLabel}, ${location.state} (PIN ${location.pincode}). UPNEDA-empaneled vendor (formerly Arpit Solar Shop) with up to ${formattedSubsidy} PM Surya Ghar + UP State subsidy, ${location.discom} net metering, and 25-yr warranty.`,
    path: `/solar-installation/${location.slug}`,
    keywords,
  });
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const location = locations.find((l) => l.slug === city);

  if (!location) {
    notFound();
  }

  const formattedSubsidy = parseInt(location.subsidy, 10)
    ? `₹${parseInt(location.subsidy, 10).toLocaleString("en-IN")}`
    : `₹${location.subsidy}`;
  const locationFaqs = buildLocationFaqs(location);
  const pricingRows = residentialPricingBenchmarks.filter((r) => r.capacityKw >= 2);
  const districtHub = getDistrictHub(location.city);
  const nearbyLocalities = getNearbyLocalities(location, 16);
  const otherDistrictHubs = Array.from(new Set(locations.map((l) => l.city)))
    .filter((d) => d !== location.city)
    .sort()
    .map((d) => ({ district: d, hub: getDistrictHub(d) }));
  const isSubLocality =
    districtHub.slug !== location.slug && location.name !== location.city;

  return (
    <MarketingLayout>
      <LocationJsonLd
        slug={location.slug}
        city={location.name}
        district={location.city}
        districtHubSlug={districtHub.slug}
        state={location.state}
        pincode={location.pincode}
        discom={location.discom}
        subsidy={location.subsidy}
        landmarks={location.landmarks}
      />

      <main className="bg-background min-h-screen text-foreground">
        {/* Visual Breadcrumb Nav (matches BreadcrumbList schema) */}
        <nav
          aria-label="Breadcrumb"
          className="container mx-auto px-4 sm:px-6 pt-28 md:pt-32 max-w-7xl"
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-muted-foreground font-medium">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li>
              <Link href="/solar-installation" className="hover:text-primary transition-colors">
                Solar Installation
              </Link>
            </li>
            {isSubLocality && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5" />
                </li>
                <li>
                  <Link
                    href={`/solar-installation/${districtHub.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {location.city}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="text-foreground font-semibold">
              {location.name}
            </li>
          </ol>
        </nav>

        {/* Location Hero */}
        <section className="relative pt-10 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-background">
          <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl">
            <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 mb-6">
              UPNEDA Empaneled • {location.city} District • {location.discom} Region • Updated{" "}
              <time dateTime={siteConfig.contentLastUpdated}>Dec 2026</time>
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Solar Installation in <br />
              <span className="text-primary">
                {location.name}
                {isSubLocality ? `, ${location.city}` : ""}
              </span>
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto font-medium">
              Turnkey rooftop solar systems in {location.name} (PIN {location.pincode}) with up to{" "}
              {formattedSubsidy} combined PM Surya Ghar &amp; UP State subsidy and {location.discom}{" "}
              net metering.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg w-full sm:w-auto shadow-sm">
                <Link href="/#get-quote">
                  Get Your Quote <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg w-full sm:w-auto">
                <Link href="/build-your-system">Build Your System</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* AEO Quick Facts Card */}
        <section aria-labelledby="quick-facts-heading" className="px-4 max-w-5xl mx-auto pb-12">
          <div className="bg-secondary/30 border border-border/70 rounded-3xl p-6 sm:p-8">
            <h2 id="quick-facts-heading" className="text-xl sm:text-2xl font-bold mb-4 text-foreground">
              Quick Summary: Rooftop Solar in {location.name}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              Krishnanuja Renewables Private Limited (formerly Arpit Solar Shop, est. 2013 in Shivpur, Varanasi)
              delivers residential rooftop, commercial EPC, hybrid battery backup, Shakti agricultural solar
              water pumps, and solar atta chakki (flour mill) setups in {location.name} ({location.type},{" "}
              {location.city} district, {location.state}). Domestic consumers under {location.discom} qualify
              for up to {formattedSubsidy} in combined MNRE Central and UPNEDA State DBT subsidies.
            </p>
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="bg-background rounded-2xl p-4 border border-border/50">
                <dt className="text-xs font-semibold text-muted-foreground uppercase">District / PIN</dt>
                <dd className="font-bold text-foreground mt-1">{location.city} • {location.pincode}</dd>
              </div>
              <div className="bg-background rounded-2xl p-4 border border-border/50">
                <dt className="text-xs font-semibold text-muted-foreground uppercase">Local DISCOM</dt>
                <dd className="font-bold text-foreground mt-1">{location.discom} Net Metering</dd>
              </div>
              <div className="bg-background rounded-2xl p-4 border border-border/50">
                <dt className="text-xs font-semibold text-muted-foreground uppercase">Max Subsidy (UP)</dt>
                <dd className="font-bold text-emerald-700 dark:text-emerald-400 mt-1">Up to {formattedSubsidy}</dd>
              </div>
              <div className="bg-background rounded-2xl p-4 border border-border/50">
                <dt className="text-xs font-semibold text-muted-foreground uppercase">Install Timeline</dt>
                <dd className="font-bold text-foreground mt-1">1–2 Days (Site Work)</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Key Benefits / Why Choose Us */}
        <section className="py-16 px-4 max-w-7xl mx-auto bg-background">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-8">
                Why Choose Krishnanuja in {location.name}?
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-1">Subsidy Available</h3>
                    <p className="text-muted-foreground text-lg">
                      Get up to {formattedSubsidy} combined subsidy via PM Surya Ghar (Central) &amp; UPNEDA (UP State), with {location.discom} net-metering support.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-1">Local Service</h3>
                    <p className="text-muted-foreground text-lg">
                      Fast installation and after-sales support directly in {location.name} by our Shivpur, Varanasi engineering team.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-1">Pincode Covered</h3>
                    <p className="text-muted-foreground text-lg">
                      Doorstep site surveys available in {location.pincode} and surrounding areas of {location.city}.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Us Section */}
              <div className="bg-secondary/30 rounded-3xl p-8 mb-8">
                <h3 className="font-bold text-2xl mb-4 text-foreground">Contact Us</h3>
                <div className="space-y-3 mb-6">
                  <p className="text-lg text-foreground">
                    <strong>Phone:</strong>{" "}
                    <a href={`tel:${siteConfig.phone}`} className="hover:text-primary transition-colors">
                      {siteConfig.phoneDisplay}
                    </a>
                  </p>
                  <p className="text-lg text-foreground">
                    <strong>Service Area:</strong> {location.name}, {location.city} ({location.discom} Region)
                  </p>
                </div>

                <QuickSiteVisitForm city={location.name}>
                  <Button className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-bold rounded-xl px-6 py-6 text-lg shadow-md">
                    Schedule Free Site Visit
                  </Button>
                </QuickSiteVisitForm>
              </div>

              {/* Landmarks & Postal Areas */}
              {(location.landmarks || location.key_areas) && (
                <div className="bg-secondary/30 rounded-3xl p-8 mb-8">
                  <h3 className="font-bold text-2xl mb-4 flex items-center gap-2 text-foreground">
                    <MapPin className="w-6 h-6 text-primary" />
                    {location.landmarks ? "Major Landmarks & Nearby Areas" : `Nearby Areas in PIN ${location.pincode}`}
                  </h3>
                  {location.landmarks && (
                    <p className="text-muted-foreground text-lg mb-4">
                      We provide solar installation services near {location.landmarks}.
                    </p>
                  )}
                  {location.key_areas && (
                    <>
                      <h4 className="font-semibold text-lg text-foreground mb-2">
                        Postal &amp; Local Areas Covered:
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {location.key_areas}
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="relative h-full min-h-[520px] rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 flex items-end p-10">
                <p className="text-white font-bold text-3xl">Powering {location.city}</p>
              </div>
              <Image
                src="/assets/projects/c1.jpg"
                alt={`Rooftop Solar Installation in ${location.name}, ${location.state}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-secondary/30">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Solar Panel Price in {location.name}
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                Indicative residential on-grid solar pricing in {location.name} including PM Surya Ghar Central and UP State (UPNEDA) subsidies.
              </p>
            </div>

            <div className="bg-background rounded-3xl overflow-hidden shadow-sm border border-border/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <caption className="sr-only">
                    Indicative residential solar system prices in {location.name}, {location.state}
                  </caption>
                  <thead>
                    <tr className="bg-secondary/50 border-b border-border/50">
                      <th scope="col" className="px-8 py-5 font-semibold text-foreground text-base">System Size</th>
                      <th scope="col" className="px-8 py-5 font-semibold text-foreground text-base">Market Price*</th>
                      <th scope="col" className="px-8 py-5 font-semibold text-primary text-base">Total Subsidy</th>
                      <th scope="col" className="px-8 py-5 font-bold text-foreground text-base">Est. Effective Cost*</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {pricingRows.map((row) => (
                      <tr key={row.capacityKw} className="hover:bg-secondary/20 transition-colors">
                        <th scope="row" className="px-8 py-5 text-base font-medium text-foreground">{row.label}</th>
                        <td className="px-8 py-5 text-base text-muted-foreground">{formatInr(row.marketPrice)}</td>
                        <td className="px-8 py-5 text-base text-primary font-semibold">{formatInr(row.totalSubsidy)}</td>
                        <td className="px-8 py-5 text-lg font-bold text-foreground">{formatInr(row.effectiveCost)}*</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Corrected Subsidy Structure Table */}
            <div className="mt-10 bg-background rounded-3xl overflow-hidden shadow-sm border border-primary/20 p-6 sm:p-8">
              <h3 className="font-bold text-2xl mb-6 text-foreground">
                Detailed Subsidy Structure in {location.state}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <caption className="sr-only">
                    PM Surya Ghar Central and UP State UPNEDA subsidy slabs for {location.name}
                  </caption>
                  <thead>
                    <tr className="bg-secondary/50 border-b border-border/50">
                      <th scope="col" className="px-6 py-4 font-semibold text-foreground rounded-l-xl">Capacity</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-foreground">Central (PM Surya Ghar)</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-foreground">UP State (UPNEDA)</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-foreground rounded-r-xl">Total DBT Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {residentialPricingBenchmarks.map((row) => (
                      <tr key={row.capacityKw} className="hover:bg-secondary/20 transition-colors">
                        <th scope="row" className="px-6 py-4 font-medium text-foreground">{row.label}</th>
                        <td className="px-6 py-4">{formatInr(row.centralSubsidy)}</td>
                        <td className="px-6 py-4">{formatInr(row.stateSubsidy)}</td>
                        <td className="px-6 py-4 font-bold text-primary">{formatInr(row.totalSubsidy)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-4 leading-relaxed">
                * Valid for domestic residential consumers with an active electricity connection from {location.discom} using DCR modules installed by a UPNEDA-empaneled vendor. Prices are indicative and subject to site survey. Official portals:{" "}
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
                    {i < 2 ? ", " : "."}
                  </span>
                ))}
              </p>
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Last verified: <time dateTime={siteConfig.contentLastUpdated}>December 31, 2026</time>
              </p>
            </div>

            {/* Topical Cross-Links to Product & Subsidy Pillars */}
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "UP Subsidy Guide (₹1,08,000)", desc: "Eligibility, Documents & Steps", href: "/pm-surya-ghar-subsidy-uttar-pradesh" },
                { title: "Solar Atta Chakki & VFD", desc: "5 HP–25 HP Flour Mill Setups", href: "/products/solar-atta-chakki" },
                { title: "Shakti Solar Pumps", desc: "Authorized Irrigation Solutions", href: "/products/shakti-solar" },
                { title: "Tata Power Solar", desc: "560 Wp Mono PERC On-Grid", href: "/products/tata-solar" },
                { title: "Waaree Energies", desc: "580/600 Wp TOPCon & Bifacial", href: "/products/waaree-solar" },
                { title: "Hybrid Solar Systems", desc: "24/7 LiFePO4 Battery Backup", href: "/products/hybrid-systems" },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="bg-background border border-border/60 hover:border-primary/50 rounded-2xl p-5 transition-all hover:shadow-md group"
                >
                  <p className="font-bold text-foreground group-hover:text-primary transition-colors text-sm">
                    {card.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{card.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Location Map */}
        <LocationMap city={location.name} />

        {/* Standard Components */}
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <FAQSection
          items={locationFaqs}
          heading={`Solar FAQs for ${location.name}`}
          subheading={`Direct answers on pricing, ${location.discom} net metering, and UP subsidies in ${location.name}.`}
        />

        {/* Hyper-Local Internal Link Mesh (Same-District Siblings + Other District Hubs) */}
        <section className="py-20 bg-background border-t border-border/50">
          <div className="max-w-7xl mx-auto px-4 space-y-12">
            {nearbyLocalities.length > 0 && (
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
                  Nearby Solar Installation Areas in {location.city} District
                </h2>
                <div className="flex flex-wrap gap-3 justify-center">
                  {nearbyLocalities.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/solar-installation/${area.slug}`}
                      className="px-5 py-2.5 bg-secondary/50 hover:bg-secondary border border-border/50 rounded-full text-foreground hover:text-primary transition-all font-medium text-sm"
                    >
                      Solar in {area.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center">
                Explore Other Eastern UP Districts We Serve
              </h2>
              <div className="flex flex-wrap gap-3 justify-center">
                {otherDistrictHubs.map(({ district, hub }) => (
                  <Link
                    key={district}
                    href={`/solar-installation/${hub.slug}`}
                    className="px-5 py-2.5 bg-primary/5 hover:bg-primary/10 border border-primary/20 rounded-full text-primary transition-all font-semibold text-sm"
                  >
                    {district} ({hub.name})
                  </Link>
                ))}
                <Link
                  href="/solar-installation"
                  className="px-5 py-2.5 bg-foreground text-background hover:bg-foreground/90 rounded-full transition-all font-semibold text-sm"
                >
                  View All {locations.length} Locations →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-28 bg-foreground text-background text-center rounded-t-[3rem]">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to go Solar in {location.name}?
            </h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-background/80">
              Get a free site survey and customized quotation today. Start saving on your electricity bills.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xl px-12 py-8 rounded-full">
              <Link href="/#get-quote">Get Your Free Solar Quote</Link>
            </Button>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
