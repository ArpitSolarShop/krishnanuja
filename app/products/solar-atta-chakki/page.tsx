import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sun } from "lucide-react";
import MarketingLayout from "@/components/layout/MarketingLayout";
import FAQSection from "@/components/FAQSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo/metadata";
import { generateProductSchema } from "@/lib/seo/schema";
import { attaChakkiFaqs } from "@/data/faqs";

export const metadata: Metadata = createMetadata({
  title: "Solar Atta Chakki Setup in Varanasi & UP | VFD Flour Mill Solar Systems",
  description:
    "Run your flour mill (atta chakki), expeller, or farm motor directly on sunlight. Heavy-duty solar VFD drive & 600 Wp TOPCon solar atta chakki setups in Varanasi, Jaunpur, Chandauli, Mirzapur & Ghazipur.",
  path: "/products/solar-atta-chakki",
  image: "/solar-farm.png",
  keywords: [
    "solar atta chakki Varanasi",
    "solar atta chakki price UP",
    "solar flour mill setup Eastern UP",
    "25HP solar VFD drive",
    "solar chakki system Jaunpur Ghazipur Chandauli",
    "सोलर आटा चक्की वाराणसी",
  ],
});

const referenceSpecs = [
  { component: "Solar Photovoltaic Modules", spec: "600 Wp (NDCR) High-Efficiency PV Modules", qty: "48 Nos (25 HP reference)" },
  { component: "Solar VFD Drive Controller", spec: "25 HP VFD (INVT / Crompton or equivalent)", qty: "1 No" },
  { component: "Module Mounting Structure", spec: "Pre-GI 80 Micron Wind-Resistant Structure", qty: "1 Set" },
  { component: "DC Interconnecting Cables", spec: "1C × 4 sq.mm UV-Protected Copper Cable", qty: "As per site (ref. 150 m)" },
  { component: "Earthing & Lightning Protection", spec: "Chemical earthing + copper-bonded rods + LA", qty: "Complete safety kit" },
];

export default function SolarAttaChakkiPage() {
  const productSchema = generateProductSchema({
    name: "Solar Atta Chakki (Flour Mill) & VFD Drive System",
    description:
      "Turnkey solar-powered flour mill (atta chakki) setup using 600 Wp NDCR solar modules and heavy-duty solar VFD drives for farms and rural businesses in Varanasi and Eastern UP.",
    brand: "Krishnanuja Renewables",
    image: "/solar-farm.png",
    url: "/products/solar-atta-chakki",
    category: "Solar Atta Chakki & VFD Systems",
  });

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Solar Atta Chakki", url: "/products/solar-atta-chakki" },
        ]}
      />
      <JsonLd id="atta-chakki-product-schema" data={productSchema} />

      <main className="pt-24 pb-16 bg-background">
        <section className="py-20 lg:py-28 bg-secondary/40 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-xs">
                <Sun className="w-4 h-4" /> Rural Commercial &amp; Agricultural Solar
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Solar Atta Chakki &amp; VFD Drive Setups
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Replace expensive diesel engines and heavy commercial electricity bills. Run flour
                mills (atta chakki), expellers, and agricultural motors directly on solar power
                across Varanasi, Chandauli, Jaunpur, Ghazipur, Mirzapur, Bhadohi, Mau &amp; Sonbhadra.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full px-8">
                  <Link href="/#get-quote">
                    Get Chakki Sizing Quote <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8">
                  <Link href="/products/shakti-solar">Shakti Solar Pumps</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-border/60 shadow-xl">
              <Image
                src="/solar-farm.png"
                alt="Solar Atta Chakki and Agricultural VFD Solar Array"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* Reference Spec Table + Hindi Quick Summary */}
        <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 space-y-2">
            <h2 className="text-xl font-bold text-foreground">
              सोलर आटा चक्की (वाराणसी व पूर्वांचल) — संक्षिप्त जानकारी
            </h2>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              कृष्णाणुजा रिन्यूएबल्स (पूर्व में अर्पित सोलर शॉप) सोलर पैनल और VFD ड्राइव की मदद से
              बिना डीजल और बिना भारी बिजली बिल के आटा चक्की, ऑयल एक्सपेलर और कृषि मोटर चलाने के
              लिए कस्टमाइज़्ड सेटअप उपलब्ध कराता है। सही kW और मोटर HP साइज़िंग के लिए फ्री साइट सर्वे
              बुक करें।
            </p>
          </div>

          <div className="bg-card border border-border/70 rounded-3xl overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8 border-b border-border/60">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Reference 25 HP Solar VFD / Atta Chakki Package
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Actual sizing &amp; module count are customized to your motor HP, grinding load, and daily operating hours.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  Reference component specification for a 25 HP solar VFD drive atta chakki installation
                </caption>
                <thead>
                  <tr className="bg-secondary/50 border-b border-border/60 text-xs uppercase tracking-wider text-muted-foreground">
                    <th scope="col" className="px-6 py-4 font-bold text-foreground">Component</th>
                    <th scope="col" className="px-6 py-4 font-bold">Specification</th>
                    <th scope="col" className="px-6 py-4 font-bold">Reference Qty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 text-sm">
                  {referenceSpecs.map((row) => (
                    <tr key={row.component}>
                      <th scope="row" className="px-6 py-4 font-bold text-foreground">{row.component}</th>
                      <td className="px-6 py-4 text-muted-foreground">{row.spec}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{row.qty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 bg-secondary/20 border-t border-border/50 text-xs text-muted-foreground">
              Standard warranty: Solar PV modules 25 years linear performance warranty; VFD drive 2 years. Note: Commercial atta chakkis are not eligible for PM Surya Ghar residential subsidies.
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              "Eliminates recurring diesel fuel & generator upkeep",
              "Supports changeover operation with pumps & expellers",
              "Engineered & commissioned across Eastern UP districts",
            ].map((item) => (
              <div key={item} className="bg-secondary/30 border border-border/60 rounded-2xl p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <FAQSection
          items={attaChakkiFaqs}
          heading="Solar Atta Chakki FAQs"
          subheading="Answers on motor sizing, panel count, VFD drives, and subsidy rules."
        />
      </main>
    </MarketingLayout>
  );
}
