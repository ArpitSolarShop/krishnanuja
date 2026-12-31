import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, FileCheck2, ShieldCheck } from "lucide-react";
import MarketingLayout from "@/components/layout/MarketingLayout";
import FAQSection from "@/components/FAQSection";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo/metadata";
import { residentialPricingBenchmarks, siteConfig } from "@/lib/seo/config";
import { officialCitations, officialCitationUrls } from "@/lib/seo/citations";
import { subsidyGuideFaqs } from "@/data/faqs";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo/schema";

export const metadata: Metadata = createMetadata({
  title: "PM Surya Ghar Subsidy in Uttar Pradesh (2026) | ₹1,08,000 Complete Guide",
  description:
    "Complete 2026 guide to PM Surya Ghar: Muft Bijli Yojana + UP State UPNEDA subsidy (up to ₹1,08,000 DBT). Eligibility, required documents, 1 kW–10 kW slab table, DCR rules & PuVVNL net metering steps.",
  path: "/pm-surya-ghar-subsidy-uttar-pradesh",
  keywords: [
    "PM Surya Ghar subsidy Uttar Pradesh 2026",
    "UPNEDA solar subsidy 30000",
    "108000 solar subsidy UP",
    "PM Surya Ghar Varanasi eligibility",
    "how to apply PM Surya Ghar UP",
    "पीएम सूर्य घर योजना उत्तर प्रदेश सब्सिडी",
  ],
});

const steps = [
  {
    name: "Register on the National PM Surya Ghar Portal",
    text: "Visit pmsuryaghar.gov.in, select Uttar Pradesh and your DISCOM (e.g., PuVVNL), enter your consumer account number, mobile number, and email.",
  },
  {
    name: "Apply for Rooftop Solar & Technical Feasibility",
    text: "Submit your desired kW capacity. Your DISCOM checks sanctioned load and transformer feasibility online before approval.",
  },
  {
    name: "Select a UPNEDA-Empaneled Vendor & Install DCR Panels",
    text: "Choose a registered vendor such as Krishnanuja Renewables Pvt. Ltd. (formerly Arpit Solar Shop) and install approved DCR (Domestic Content Requirement) solar modules.",
  },
  {
    name: "Apply for Net Metering & Bi-Directional Meter Inspection",
    text: "After installation, upload system details on the portal. Your DISCOM inspects the plant and installs the bi-directional net meter.",
  },
  {
    name: "Receive Up to ₹1,08,000 Subsidy Directly via DBT",
    text: "Submit bank account details / cancelled cheque on the portal to receive the Central (up to ₹78,000) and UP State (up to ₹30,000) subsidies directly in your bank account.",
  },
];

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function SubsidyGuidePage() {
  const pageUrl = `${siteConfig.url}/pm-surya-ghar-subsidy-uttar-pradesh`;
  const guideSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}/#article`,
        headline: "PM Surya Ghar: Muft Bijli Yojana + UP State Subsidy Guide (2026)",
        description:
          "Verified Central MNRE (up to ₹78,000) and UP State UPNEDA (up to ₹30,000) rooftop solar subsidy breakdown totaling up to ₹1,08,000 in Uttar Pradesh.",
        url: pageUrl,
        inLanguage: "en-IN",
        datePublished: siteConfig.contentLastUpdated,
        dateModified: siteConfig.contentLastUpdated,
        isPartOf: { "@id": WEBSITE_ID },
        author: {
          "@type": "Person",
          name: siteConfig.founders[1].name,
          jobTitle: siteConfig.founders[1].jobTitle,
          url: `${siteConfig.url}/about`,
          worksFor: { "@id": ORGANIZATION_ID },
        },
        publisher: { "@id": ORGANIZATION_ID },
        citation: officialCitationUrls,
      },
      {
        "@type": "HowTo",
        name: "How to Claim up to ₹1,08,000 PM Surya Ghar + UP State Solar Subsidy",
        description:
          "Step-by-step application, installation, net metering, and DBT subsidy process for residential households in Uttar Pradesh.",
        step: steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      },
    ],
  };

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "PM Surya Ghar UP Subsidy Guide", url: "/pm-surya-ghar-subsidy-uttar-pradesh" },
        ]}
      />
      <JsonLd id="subsidy-guide-schema" data={guideSchema} />

      <main className="min-h-screen bg-background pt-24 pb-24">
        {/* Hero */}
        <section className="py-16 lg:py-24 border-b border-border/50 bg-secondary/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
              <FileCheck2 className="w-4 h-4" />
              Last Verified:{" "}
              <time dateTime={siteConfig.contentLastUpdated}>December 31, 2026</time>
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
              PM Surya Ghar &amp; UP State{" "}
              <span className="text-primary">Solar Subsidy Guide</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Domestic residential consumers in Uttar Pradesh can stack the Central PM Surya Ghar
              subsidy (up to <strong className="text-foreground">₹78,000</strong>) with the UPNEDA
              UP State top-up (up to <strong className="text-foreground">₹30,000</strong>) for a
              total Direct Benefit Transfer of up to{" "}
              <strong className="text-foreground">₹1,08,000</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/#calculator">
                  Calculate Your Subsidy <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8">
                <Link href="/#get-quote">Free Application Assistance</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Bilingual Quick Answer (Hindi / English) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              संक्षिप्त जानकारी (Hindi Quick Summary): यूपी में ₹1,08,000 सोलर सब्सिडी
            </h2>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              उत्तर प्रदेश के घरेलू बिजली उपभोक्ता <strong>पीएम सूर्य घर: मुफ्त बिजली योजना</strong>{" "}
              के अंतर्गत 1 kW पर कुल <strong>₹45,000</strong> (केंद्र ₹30,000 + राज्य ₹15,000),{" "}
              2 kW पर कुल <strong>₹90,000</strong> (केंद्र ₹60,000 + राज्य ₹30,000), और{" "}
              3 kW या उससे अधिक पर अधिकतम <strong>₹1,08,000</strong> (केंद्र ₹78,000 + राज्य
              ₹30,000) की सीधी सब्सिडी (DBT) प्राप्त कर सकते हैं। सब्सिडी के लिए UPNEDA पंजीकृत
              वेंडर और DCR सोलर पैनल अनिवार्य हैं।
            </p>
          </div>
        </section>

        {/* Slab Table */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="bg-card border border-border/70 rounded-3xl overflow-hidden shadow-xs">
            <div className="p-6 sm:p-8 border-b border-border/60">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                2026 Subsidy Breakdown Table (Uttar Pradesh)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <caption className="sr-only">
                  PM Surya Ghar Central and UP State UPNEDA solar subsidy slabs in Uttar Pradesh
                </caption>
                <thead>
                  <tr className="bg-secondary/50 border-b border-border/60 text-xs uppercase tracking-wider text-muted-foreground">
                    <th scope="col" className="px-6 py-4 font-bold text-foreground">Capacity</th>
                    <th scope="col" className="px-6 py-4 font-bold">Market Price*</th>
                    <th scope="col" className="px-6 py-4 font-bold">Central (MNRE)</th>
                    <th scope="col" className="px-6 py-4 font-bold">UP State (UPNEDA)</th>
                    <th scope="col" className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400">Total DBT Subsidy</th>
                    <th scope="col" className="px-6 py-4 font-bold text-foreground">Est. Net Cost*</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 text-sm">
                  {residentialPricingBenchmarks.map((row) => (
                    <tr key={row.capacityKw}>
                      <th scope="row" className="px-6 py-4 font-bold text-foreground">{row.label}</th>
                      <td className="px-6 py-4 text-muted-foreground">{formatInr(row.marketPrice)}</td>
                      <td className="px-6 py-4">{formatInr(row.centralSubsidy)}</td>
                      <td className="px-6 py-4">{formatInr(row.stateSubsidy)}</td>
                      <td className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400">
                        {formatInr(row.totalSubsidy)}
                      </td>
                      <td className="px-6 py-4 font-bold text-foreground">{formatInr(row.effectiveCost)}*</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Step-by-Step + Documents */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl font-bold text-foreground">5-Step Application Process</h2>
            <ol className="space-y-4">
              {steps.map((step, i) => (
                <li
                  key={step.name}
                  className="bg-card border border-border/70 rounded-2xl p-5 flex gap-4 items-start"
                >
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-foreground">{step.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-secondary/40 border border-border/70 rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Required Documents</h2>
              <ul className="space-y-3 text-sm text-foreground/90">
                {[
                  "Latest domestic electricity bill (PuVVNL / UP DISCOM)",
                  "Aadhaar Card of electricity connection holder",
                  "Bank passbook or cancelled cheque (for DBT)",
                  "Passport-size photograph",
                  "Proof of roof ownership",
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="bg-card border border-border/70 rounded-3xl p-6 space-y-3">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Official Government Portals
              </h2>
              <ul className="space-y-2 text-xs">
                {officialCitations.map((src) => (
                  <li key={src.id}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
                    >
                      {src.title}
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-muted-foreground pt-2">
                Reviewed by{" "}
                <Link href="/about" className="text-primary hover:underline font-semibold">
                  {siteConfig.founders[1].name} ({siteConfig.founders[1].jobTitle})
                </Link>
              </p>
            </aside>
          </div>
        </section>

        <FAQSection
          items={subsidyGuideFaqs}
          heading="PM Surya Ghar UP Subsidy FAQs"
          subheading="Clear answers on eligibility, slabs, documents, and DBT payout."
        />
      </main>
    </MarketingLayout>
  );
}
