import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, FileCheck2, ShieldCheck } from "lucide-react";
import { residentialPricingBenchmarks, siteConfig } from "@/lib/seo/config";
import { officialCitations } from "@/lib/seo/citations";

const systemComparisonRows = [
  {
    type: "On-Grid Rooftop",
    gridTied: "Yes (Net Metering)",
    battery: "No",
    subsidy: "Yes (up to ₹1,08,000 in UP)",
    bestFor: "Homes & housing societies reducing electricity bills by 70–90%",
    href: "/products/tata-solar",
  },
  {
    type: "Hybrid Solar",
    gridTied: "Yes (Net Metering)",
    battery: "Yes (LiFePO4 / Tubular)",
    subsidy: "Yes (DCR models eligible)",
    bestFor: "Homes, clinics & hotels needing 24/7 backup during power cuts",
    href: "/products/hybrid-systems",
  },
  {
    type: "Off-Grid Solar",
    gridTied: "No",
    battery: "Yes (Standalone Bank)",
    subsidy: "No (Residential DBT)",
    bestFor: "Remote locations with unreliable or no grid connectivity",
    href: "/build-your-system",
  },
  {
    type: "Solar Pump / Atta Chakki",
    gridTied: "No (VFD / Solar Drive)",
    battery: "Not Required",
    subsidy: "KUSUM / State schemes (where open)",
    bestFor: "Farms, irrigation & flour mills eliminating diesel expenses",
    href: "/#services",
  },
];

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function SolarFactsSummary() {
  return (
    <section
      id="solar-guide"
      aria-labelledby="solar-guide-heading"
      className="py-24 bg-secondary/20 border-t border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header + Freshness Stamp */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
            <FileCheck2 className="w-4 h-4" />
            <span>
              Fact Sheet &amp; Official Subsidies •{" "}
              <time dateTime={siteConfig.contentLastUpdated}>
                Verified December 31, 2026
              </time>
            </span>
          </div>
          <h2
            id="solar-guide-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight"
          >
            Quick Answers: Solar Cost &amp; <span className="text-primary">UP Subsidy Guide</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-medium">
            Clear, verified benchmarks for PM Surya Ghar: Muft Bijli Yojana, UPNEDA state top-up subsidies, and system choices across Varanasi &amp; Eastern Uttar Pradesh.
          </p>
        </div>

        {/* Direct-Answer Summary Cards (AEO) */}
        <div className="grid md:grid-cols-3 gap-6">
          <article className="bg-card border border-border/70 rounded-3xl p-6 sm:p-7 space-y-3 shadow-xs">
            <h3 className="text-lg font-bold text-foreground">
              How much solar subsidy is available in Uttar Pradesh?
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Residential consumers in UP receive up to{" "}
              <strong className="text-foreground">₹1,08,000</strong> via Direct Benefit Transfer:
              PM Surya Ghar Central subsidy (₹30,000 for 1 kW, ₹60,000 for 2 kW, ₹78,000 capped
              for 3 kW+) plus the UP State UPNEDA subsidy (₹15,000 for 1 kW, ₹30,000 capped for
              2 kW+) when installed with DCR panels by an empaneled vendor.
            </p>
          </article>

          <article className="bg-card border border-border/70 rounded-3xl p-6 sm:p-7 space-y-3 shadow-xs">
            <h3 className="text-lg font-bold text-foreground">
              What does a 3 kW or 5 kW rooftop system cost in Varanasi?
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Indicative residential on-grid pricing ranges from ₹50,000 to ₹75,000 per kW before
              subsidy. After the ₹1,08,000 combined UP subsidy, a{" "}
              <strong className="text-foreground">3 kW system</strong> (~₹1,95,000 gross) comes to
              roughly <strong className="text-foreground">₹87,000 net</strong>, and a{" "}
              <strong className="text-foreground">5 kW system</strong> (~₹3,10,000 gross) to about{" "}
              <strong className="text-foreground">₹2,02,000 net</strong>.
            </p>
          </article>

          <article className="bg-card border border-border/70 rounded-3xl p-6 sm:p-7 space-y-3 shadow-xs">
            <h3 className="text-lg font-bold text-foreground">
              Verified Company Credentials (Varanasi)
            </h3>
            <dl className="text-sm space-y-1.5 text-muted-foreground">
              <div className="flex justify-between gap-3">
                <dt className="font-semibold text-foreground">Entity</dt>
                <dd className="text-right">Krishnanuja Renewables Pvt. Ltd.</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="font-semibold text-foreground">Legacy Brand</dt>
                <dd className="text-right">Arpit Solar Shop (est. 2013)</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="font-semibold text-foreground">GSTIN</dt>
                <dd className="font-mono text-xs text-right">{siteConfig.gstin}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="font-semibold text-foreground">CIN</dt>
                <dd className="font-mono text-xs text-right">{siteConfig.cin}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="font-semibold text-foreground">DISCOM Region</dt>
                <dd className="text-right">PuVVNL (8 districts, 143 localities)</dd>
              </div>
            </dl>
          </article>
        </div>

        {/* Table 1: Exact Residential Pricing & Subsidy Slab Matrix */}
        <div className="bg-card border border-border/70 rounded-3xl overflow-hidden shadow-xs">
          <div className="p-6 sm:p-8 border-b border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                PM Surya Ghar &amp; UP State Subsidy Table (2026)
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Exact Central + State subsidy breakdown and indicative residential pricing across Eastern UP
              </p>
            </div>
            <Link
              href="/solar-installation"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline shrink-0"
            >
              Browse 143 UP Locations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Indicative residential rooftop solar prices and PM Surya Ghar plus UP State UPNEDA subsidy breakdown in Uttar Pradesh
              </caption>
              <thead>
                <tr className="bg-secondary/50 border-b border-border/60 text-xs uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="px-6 py-4 font-bold text-foreground">System Size</th>
                  <th scope="col" className="px-6 py-4 font-bold">Market Price*</th>
                  <th scope="col" className="px-6 py-4 font-bold">Central (MNRE)</th>
                  <th scope="col" className="px-6 py-4 font-bold">UP State (UPNEDA)</th>
                  <th scope="col" className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400">Total Subsidy</th>
                  <th scope="col" className="px-6 py-4 font-bold text-foreground">Est. Net Cost*</th>
                  <th scope="col" className="px-6 py-4 font-bold">Est. Units/Mo**</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50 text-sm">
                {residentialPricingBenchmarks.map((row) => (
                  <tr key={row.capacityKw} className="hover:bg-secondary/25 transition-colors">
                    <th scope="row" className="px-6 py-4 font-bold text-foreground whitespace-nowrap">
                      {row.label}
                    </th>
                    <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                      {formatInr(row.marketPrice)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatInr(row.centralSubsidy)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatInr(row.stateSubsidy)}</td>
                    <td className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                      {formatInr(row.totalSubsidy)}
                    </td>
                    <td className="px-6 py-4 font-bold text-foreground whitespace-nowrap">
                      {formatInr(row.effectiveCost)}*
                    </td>
                    <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                      ~{row.estMonthlyUnits} kWh
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-6 py-4 text-xs text-muted-foreground bg-secondary/20 border-t border-border/50">
            *Indicative residential pricing before site-specific adjustments (structure elevation, phase, brand). Central subsidy is capped at ₹78,000 for 3 kW+; UP State subsidy is capped at ₹30,000 for 2 kW+. **Average estimate at ~120 kWh/kW/month for Eastern UP; actual generation depends on shading, tilt, weather, and cleaning.
          </p>
        </div>

        {/* Table 2: Solar System Type Comparison */}
        <div className="bg-card border border-border/70 rounded-3xl overflow-hidden shadow-xs">
          <div className="p-6 sm:p-8 border-b border-border/60">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              Which Solar System Type Should You Choose?
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Side-by-side comparison of grid-tied, hybrid, off-grid, and agricultural solar options
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Comparison of On-Grid, Hybrid, Off-Grid, and Solar Water Pump / Atta Chakki systems
              </caption>
              <thead>
                <tr className="bg-secondary/50 border-b border-border/60 text-xs uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="px-6 py-4 font-bold text-foreground">System Type</th>
                  <th scope="col" className="px-6 py-4 font-bold">Grid Connection</th>
                  <th scope="col" className="px-6 py-4 font-bold">Battery Backup</th>
                  <th scope="col" className="px-6 py-4 font-bold">Subsidy Eligibility</th>
                  <th scope="col" className="px-6 py-4 font-bold">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50 text-sm">
                {systemComparisonRows.map((row) => (
                  <tr key={row.type} className="hover:bg-secondary/25 transition-colors">
                    <th scope="row" className="px-6 py-4 font-bold whitespace-nowrap">
                      <Link href={row.href} className="text-primary hover:underline">
                        {row.type}
                      </Link>
                    </th>
                    <td className="px-6 py-4 whitespace-nowrap">{row.gridTied}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.battery}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{row.subsidy}</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Official Sources & Citations */}
        <aside
          aria-labelledby="official-sources-heading"
          className="bg-background border border-border/70 rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3
              id="official-sources-heading"
              className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Official Government Sources &amp; Citations
            </h3>
            <span className="text-xs text-muted-foreground font-medium">
              Reviewed by Krishnanuja Renewables Engineering Team •{" "}
              <time dateTime={siteConfig.contentLastUpdated}>Dec 31, 2026</time>
            </span>
          </div>

          <ul className="grid sm:grid-cols-2 gap-4">
            {officialCitations.map((source) => (
              <li
                key={source.id}
                className="flex items-start gap-3 p-4 rounded-2xl bg-secondary/30 border border-border/50"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                <div className="space-y-1 min-w-0">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground hover:text-primary transition-colors"
                  >
                    <span>{source.title}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
                  </a>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground/80">{source.publisher}:</span>{" "}
                    {source.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
