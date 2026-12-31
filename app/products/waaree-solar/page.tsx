import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import MarketingLayout from "@/components/layout/MarketingLayout";
import FAQSection from "@/components/FAQSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo/metadata";
import { generateProductSchema } from "@/lib/seo/schema";
import { waareeFaqs } from "@/data/faqs";

export const metadata: Metadata = createMetadata({
  title: "Waaree Solar Panels & TOPCon Systems in Varanasi & UP | Krishnanuja Renewables",
  description:
    "Install Waaree Energies 580 Wp / 600 Wp TOPCon & bifacial solar panels in Varanasi and Eastern UP. Indicative pre-subsidy packages ₹1,35,000–₹5,15,000 with up to ₹1,08,000 PM Surya Ghar + UP State subsidy.",
  path: "/products/waaree-solar",
  image: "/Waree.webp",
  keywords: [
    "Waaree solar panels Varanasi",
    "Waaree TOPCon 580W price UP",
    "Waaree bifacial rooftop solar",
    "PM Surya Ghar Waaree solar",
  ],
});

export default function WaareeSolarPage() {
  const productSchema = generateProductSchema({
    name: "Waaree Energies TOPCon & Bifacial Solar Rooftop Systems",
    description:
      "High-efficiency 580 Wp / 600 Wp TOPCon and bifacial rooftop solar packages (2.32 kWp–10.44 kWp) installed with 25-year performance warranty by Krishnanuja Renewables.",
    brand: "Waaree Energies",
    image: "/Waree.webp",
    url: "/products/waaree-solar",
    lowPrice: 135000,
    highPrice: 515000,
    category: "Solar PV Modules",
  });

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Waaree Energies", url: "/products/waaree-solar" },
        ]}
      />
      <JsonLd id="waaree-product-schema" data={productSchema} />

      <main className="pt-24 pb-16 bg-background">
        <section className="py-20 lg:py-28 bg-secondary/40 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-xs">
                <Zap className="w-4 h-4" /> Tier-1 TOPCon &amp; Bifacial Technology
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Waaree Energies Solar Panels
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                High-output 580 Wp / 600 Wp TOPCon and bifacial solar modules engineered for
                Eastern Uttar Pradesh&apos;s heat and dust, backed by 25-year linear performance
                warranties and UP residential subsidies up to ₹1,08,000.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full px-8">
                  <Link href="/#get-quote">
                    Get Waaree Quote <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8">
                  <Link href="/pm-surya-ghar-subsidy-uttar-pradesh">Check UP Subsidy Slabs</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-border/60 shadow-xl flex items-center justify-center p-10">
              <Image
                src="/Waree.webp"
                alt="Waaree Energies Solar Panels"
                width={380}
                height={240}
                className="object-contain"
                priority
              />
            </div>
          </div>
        </section>

        <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "580 Wp / 600 Wp TOPCon", desc: "High generation per sq. ft. for compact urban rooftops." },
              { title: "Bifacial Dual-Glass", desc: "Captures rear-side reflected light on elevated GI structures." },
              { title: "DCR Subsidy Ready", desc: "Eligible for ₹78,000 Central + ₹30,000 UP State DBT subsidy." },
            ].map((item) => (
              <div key={item.title} className="bg-card border border-border/70 rounded-3xl p-6 space-y-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                <h2 className="text-xl font-bold text-foreground">{item.title}</h2>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <FAQSection
          items={waareeFaqs}
          heading="Waaree Solar FAQs"
          subheading="Pricing, TOPCon efficiency, and PM Surya Ghar eligibility in Uttar Pradesh."
        />
      </main>
    </MarketingLayout>
  );
}
