import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import MarketingLayout from "@/components/layout/MarketingLayout";
import FAQSection from "@/components/FAQSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo/metadata";
import { generateProductSchema } from "@/lib/seo/schema";
import { shaktiFaqs } from "@/data/faqs";

export const metadata: Metadata = createMetadata({
  title: "Shakti Solar Pumps, Modules & Inverters | Authorized Partner in Varanasi & UP",
  description:
    "Authorized Shakti Pumps (India) Ltd. channel partner in Varanasi & Eastern UP. Shakti solar water pumps, Sunshakti inverters, PV modules, mounting structures, and agricultural irrigation solutions.",
  path: "/products/shakti-solar",
  image: "/Shakti Solar.webp",
  keywords: [
    "Shakti Solar dealer Varanasi",
    "Shakti solar water pump UP",
    "Sunshakti inverter",
    "agricultural solar pump Varanasi",
    "Shakti Pumps authorized partner",
  ],
});

const gallery = [
  { src: "/assets/shakti-solar/Solar PV Modules.webp", title: "Shakti Solar PV Modules", desc: "High-efficiency modules engineered for rural and rooftop Indian conditions." },
  { src: "/assets/shakti-solar/Sunshakti Inverter.webp", title: "Sunshakti String Inverters", desc: "Smart solar inverters with grid synchronization and real-time monitoring." },
  { src: "/assets/shakti-solar/Module Mounting Structures.webp", title: "Module Mounting Structures", desc: "Corrosion-resistant galvanized structures built for high wind speeds." },
  { src: "/assets/shakti-solar/Group-1707478263.webp", title: "Solar Water Pumping Solutions", desc: "Reliable daytime irrigation without diesel expenses." },
  { src: "/assets/shakti-solar/Group-1707478384-7-scaled.png.webp", title: "Agricultural Field Installation", desc: "Turnkey solar pump erection and commissioning." },
  { src: "/assets/shakti-solar/Group-1707478385-1-1.png.webp", title: "High-Yield Solar Pumping Array", desc: "Optimized panel tilt for maximum discharge." },
];

export default function ShaktiSolarPage() {
  const productSchema = generateProductSchema({
    name: "Shakti Solar Water Pumps, PV Modules & Sunshakti Inverters",
    description:
      "Authorized dealership for Shakti Pumps (India) Ltd. solar irrigation pumps, VFD drives, Solar PV modules, and Sunshakti inverters across Varanasi and Eastern Uttar Pradesh.",
    brand: "Shakti Pumps (India) Ltd.",
    image: "/Shakti Solar.webp",
    url: "/products/shakti-solar",
    category: "Solar Water Pumps & Equipment",
  });

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: "Shakti Solar", url: "/products/shakti-solar" },
        ]}
      />
      <JsonLd id="shakti-product-schema" data={productSchema} />

      <main className="pt-24 pb-16 bg-background">
        <section className="py-20 lg:py-28 bg-secondary/40 border-b border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-xs">
                <ShieldCheck className="w-4 h-4" /> Authorized Shakti Pumps Channel Partner
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Shakti Solar Pumps &amp; Rooftop Solutions
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Krishnanuja Renewables (formerly Arpit Solar Shop) is an officially certified
                dealership for Shakti Pumps (India) Ltd. in Varanasi &amp; Eastern UP — supplying
                solar agricultural pumps, Sunshakti inverters, PV modules, and mounting structures.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="rounded-full px-8">
                  <Link href="/#get-quote">
                    Request Shakti Quote <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8">
                  <Link href="/products/solar-atta-chakki">Explore Solar Atta Chakki</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-border/60 shadow-xl flex items-center justify-center p-10">
              <Image
                src="/Shakti Solar.webp"
                alt="Shakti Solar Authorized Partner"
                width={380}
                height={240}
                className="object-contain"
                priority
              />
            </div>
          </div>
        </section>

        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Shakti Solar Equipment &amp; Solutions
            </h2>
            <p className="text-muted-foreground text-lg">
              Engineered for dependable farm irrigation, clean pumping, and rooftop energy generation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item) => (
              <article
                key={item.title}
                className="bg-card border border-border/60 rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[4/3] bg-secondary/40">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 bg-secondary/30 border border-border/60 rounded-3xl p-8 grid md:grid-cols-3 gap-6">
            {[
              "Original Shakti Pumps authorization & warranty backing",
              "Eliminates diesel pump fuel & recurring maintenance costs",
              "Doorstep site survey & commissioning across 8 UP districts",
            ].map((point) => (
              <p key={point} className="flex items-start gap-3 text-sm font-semibold text-foreground">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </p>
            ))}
          </div>
        </section>

        <FAQSection
          items={shaktiFaqs}
          heading="Shakti Solar FAQs"
          subheading="Answers about Shakti solar pumps, warranty, and agricultural installations in UP."
        />
      </main>
    </MarketingLayout>
  );
}
