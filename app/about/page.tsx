import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, ArrowRight, Building2, MapPin, ShieldCheck, Users } from "lucide-react";
import MarketingLayout from "@/components/layout/MarketingLayout";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/config";
import { generateAboutPageSchema } from "@/lib/seo/schema";

export const metadata: Metadata = createMetadata({
  title: "About Krishnanuja Renewables | Formerly Arpit Solar Shop (Est. 2013)",
  description:
    "Meet Rahul Mishra & Ratnesh Mishra, directors of Krishnanuja Renewables Pvt. Ltd. (formerly Arpit Solar Shop, founded 2013 in Shivpur, Varanasi). UPNEDA-empaneled Solar EPC with 25 MW+ installed across Eastern UP.",
  path: "/about",
  keywords: [
    "about Krishnanuja Renewables",
    "Arpit Solar Shop Varanasi",
    "Ratnesh Mishra solar",
    "Rahul Mishra solar",
    "UPNEDA empaneled solar company Varanasi",
    "09AAMCK6259J1ZU",
    "U35105UP2026PTC244522",
  ],
});

export default function AboutPage() {
  const aboutSchema = generateAboutPageSchema();

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ]}
      />
      <JsonLd id="about-page-schema" data={aboutSchema} />

      <main className="min-h-screen bg-background pt-24 pb-24">
        {/* Hero */}
        <section className="py-16 lg:py-24 border-b border-border/50 bg-secondary/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
              Established 2013 • Varanasi, Uttar Pradesh
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
              From Arpit Solar Shop to{" "}
              <span className="text-primary">Krishnanuja Renewables</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Founded in 2013 in Shivpur, Varanasi, Krishnanuja Renewables Private Limited is an
              UPNEDA-empaneled Solar EPC contractor with 25 MW+ installed capacity and 500+
              commissioned projects across 8 districts of Eastern Uttar Pradesh.
            </p>
          </div>
        </section>

        {/* Company Facts & Legal Credentials */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Our Journey &amp; Track Record
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Our engineering journey started in 2013 as <strong>Arpit Solar Shop</strong>,
                serving homeowners, shops, and farms in Varanasi with dependable solar systems.
                As our commercial, industrial, and agricultural EPC operations expanded across
                Eastern Uttar Pradesh, we transitioned into{" "}
                <strong>Krishnanuja Renewables Private Limited</strong>.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Today, we handle turnkey engineering, procurement, installation,{" "}
                <strong>PuVVNL bi-directional net metering</strong>, and PM Surya Ghar / UPNEDA
                subsidy documentation end to end.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { value: "2013", label: "Founded in Varanasi" },
                  { value: "25 MW+", label: "Installed Capacity" },
                  { value: "500+", label: "Projects Completed" },
                  { value: "143", label: "UP Localities Served" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-secondary/40 border border-border/60 rounded-2xl p-5"
                  >
                    <p className="text-2xl sm:text-3xl font-black text-foreground">{stat.value}</p>
                    <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border/70 rounded-3xl p-8 space-y-6 shadow-xs">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Building2 className="w-6 h-6 text-primary" />
                Verified Corporate Details
              </h2>
              <dl className="divide-y divide-border/50 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">Legal Name</dt>
                  <dd className="text-muted-foreground text-right">{siteConfig.legalName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">Former Brand</dt>
                  <dd className="text-muted-foreground text-right">{siteConfig.alternateName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">GSTIN</dt>
                  <dd className="font-mono text-xs text-foreground text-right">{siteConfig.gstin}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">CIN</dt>
                  <dd className="font-mono text-xs text-foreground text-right">{siteConfig.cin}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">Phone / WhatsApp</dt>
                  <dd className="text-right">
                    <a href={`tel:${siteConfig.phone}`} className="text-primary font-semibold hover:underline">
                      {siteConfig.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">Email</dt>
                  <dd className="text-right">
                    <a href={`mailto:${siteConfig.email}`} className="text-primary font-semibold hover:underline">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="font-semibold text-foreground">Hours</dt>
                  <dd className="text-muted-foreground text-right">{siteConfig.openingHoursDisplay}</dd>
                </div>
              </dl>

              <div className="pt-2 space-y-2 text-xs text-muted-foreground">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Head Office:</strong>{" "}
                    {siteConfig.address.streetAddress}, {siteConfig.address.addressLocality},{" "}
                    {siteConfig.address.addressRegion} {siteConfig.address.postalCode}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Warehouse:</strong>{" "}
                    {siteConfig.warehouseAddress.streetAddress},{" "}
                    {siteConfig.warehouseAddress.addressLocality},{" "}
                    {siteConfig.warehouseAddress.addressRegion}{" "}
                    {siteConfig.warehouseAddress.postalCode}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-20 bg-secondary/20 border-y border-border/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="text-center space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground flex items-center justify-center gap-2">
                <Users className="w-7 h-7 text-primary" /> Leadership &amp; Directors
              </h2>
              <p className="text-muted-foreground text-lg">
                Hands-on engineering leadership overseeing design, safety, and DISCOM execution.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {siteConfig.founders.map((founder) => (
                <article
                  key={founder.name}
                  className="bg-card border border-border/70 rounded-3xl p-8 space-y-3 shadow-xs"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-xl font-black">
                    {founder.name.charAt(0)}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{founder.name}</h3>
                  <p className="text-sm font-semibold text-primary">{founder.jobTitle}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Guiding solar EPC project delivery, Tier-1 procurement partnerships, and
                    customer support across Varanasi and Eastern Uttar Pradesh at{" "}
                    {siteConfig.legalName}.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates Preview */}
        <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground flex items-center justify-center gap-2">
              <Award className="w-7 h-7 text-primary" /> Verified Authorizations
            </h2>
            <p className="text-muted-foreground">
              Official channel partner certificates backed by Reliance New Energy and Shakti Pumps (India) Ltd.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border/70 rounded-3xl p-6 space-y-4">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-secondary/40">
                <Image
                  src="/assets/certificates/Reliance Solar Certificate.jpg"
                  alt="Reliance New Energy Authorized Channel Partner Certificate"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-2"
                />
              </div>
              <p className="font-bold text-foreground flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Reliance New Energy Solar Ltd. — Authorized Partner
              </p>
            </div>
            <div className="bg-card border border-border/70 rounded-3xl p-6 space-y-4">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-secondary/40">
                <Image
                  src="/assets/certificates/Shkti Solar Certificate.jpg"
                  alt="Shakti Pumps Authorized Dealership Certificate"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-2"
                />
              </div>
              <p className="font-bold text-foreground flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Shakti Pumps (India) Ltd. — Authorized Dealership
              </p>
            </div>
          </div>

          <div className="text-center pt-6 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/solar-installation">
                Explore 143 UP Locations <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-8">
              <Link href="/pm-surya-ghar-subsidy-uttar-pradesh">
                Read UP Subsidy Guide
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
