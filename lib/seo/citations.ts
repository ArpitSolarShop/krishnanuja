// lib/seo/citations.ts
// Authoritative, verified primary sources cited across AEO/GEO summaries, blog articles, and schemas.

export interface OfficialCitation {
  id: string;
  title: string;
  publisher: string;
  url: string;
  description: string;
}

export const officialCitations: OfficialCitation[] = [
  {
    id: "pm-surya-ghar",
    title: "PM Surya Ghar: Muft Bijli Yojana — National Portal",
    publisher: "Government of India (MNRE)",
    url: "https://pmsuryaghar.gov.in",
    description:
      "Official central portal for residential rooftop solar registration, central subsidy slabs (up to ₹78,000), and DBT tracking.",
  },
  {
    id: "upneda",
    title: "UPNEDA — Uttar Pradesh New & Renewable Energy Development Agency",
    publisher: "Government of Uttar Pradesh",
    url: "https://upneda.org.in",
    description:
      "State nodal agency governing Uttar Pradesh renewable energy policies and the state rooftop solar top-up subsidy (up to ₹30,000).",
  },
  {
    id: "upneda-portal",
    title: "UPNEDA Solar Rooftop Portal & Empaneled Firms Directory",
    publisher: "UPNEDA",
    url: "https://upnedasolarrooftopportal.com",
    description:
      "Official state portal to verify empaneled solar vendors eligible to execute subsidized residential installations in UP.",
  },
  {
    id: "puvvnl",
    title: "Purvanchal Vidyut Vitaran Nigam Limited (PuVVNL)",
    publisher: "UPPCL / PuVVNL",
    url: "http://puvvnl.in",
    description:
      "Regional electricity distribution utility (DISCOM) covering Varanasi and Eastern UP for technical feasibility and bi-directional net metering.",
  },
];

export const officialCitationUrls = officialCitations.map((c) => c.url);
