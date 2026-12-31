export type FAQItem = {
  question: string;
  answer: string;
};

/**
 * Single canonical FAQ source of truth for both visible accordion UI
 * and FAQPage JSON-LD schema (keeps answers 100% consistent across pages and LLMs).
 */
export const faqs: FAQItem[] = [
  {
    question: "How much government subsidy is available for rooftop solar in Uttar Pradesh?",
    answer:
      "Residential consumers in Uttar Pradesh can receive up to ₹1,08,000 in combined Direct Benefit Transfer (DBT) subsidies: PM Surya Ghar Central subsidy (₹30,000 for 1 kW, ₹60,000 for 2 kW, ₹78,000 capped for 3 kW and above) plus the UP State UPNEDA top-up subsidy (₹15,000 for 1 kW, ₹30,000 capped for 2 kW and above). Only domestic grid-connected installations using approved DCR modules via a UPNEDA-empaneled vendor qualify.",
  },
  {
    question: "What is the cost of installing a solar panel system in Varanasi and UP?",
    answer:
      "Indicative residential on-grid prices in Varanasi range from ₹50,000 to ₹75,000 per kW before subsidy, depending on panel brand (Tata Power Solar, Waaree, Adani, Reliance) and structure height. After the combined UP residential subsidy, a typical 3 kW system (~₹1,95,000 gross) costs approximately ₹87,000 net, and a 5 kW system (~₹3,10,000 gross) costs approximately ₹2,02,000 net.",
  },
  {
    question: "Who is Krishnanuja Renewables and how is it connected to Arpit Solar Shop?",
    answer:
      "Krishnanuja Renewables Private Limited is the corporate evolution of Arpit Solar Shop, founded in 2013 in Shivpur, Varanasi. Directed by Rahul Mishra and Ratnesh Mishra, the company carries 12+ years of Solar EPC experience, 25 MW+ installed capacity, and 500+ commissioned projects across Eastern Uttar Pradesh.",
  },
  {
    question: "How much can I save on electricity bills with rooftop solar?",
    answer:
      "Most homeowners and businesses save 70–90% on monthly electricity bills after commissioning. In Eastern Uttar Pradesh, 1 kW of rooftop solar generates roughly 120 kWh (units) per month on average. With bi-directional net metering under PuVVNL, surplus daytime generation earns bill credits that offset nighttime and seasonal consumption.",
  },
  {
    question: "What is the difference between On-Grid, Off-Grid, and Hybrid solar systems?",
    answer:
      "On-Grid systems connect directly to the utility grid with net metering, offer the fastest payback, and qualify for PM Surya Ghar subsidies, but turn off during grid outages. Off-Grid systems operate independently with battery storage for areas with weak or no grid power. Hybrid systems combine grid export with LiFePO4 or tubular battery backup for uninterrupted 24/7 power.",
  },
  {
    question: "Do you install solar atta chakki setups and agricultural solar water pumps?",
    answer:
      "Yes. As an authorized channel partner for Shakti Pumps (India) Ltd., Krishnanuja Renewables supplies and installs Shakti solar submersible and surface water pumps as well as heavy-duty solar VFD drive packages for atta chakkis (flour mills), eliminating recurring diesel fuel costs for farmers and rural businesses.",
  },
  {
    question: "How long does solar panel installation and net metering take?",
    answer:
      "Physical rooftop installation takes 1–2 days for most homes and 1–4 weeks for commercial or industrial plants. Including site survey, PM Surya Ghar portal registration, PuVVNL technical feasibility, and bi-directional net-meter commissioning, typical end-to-end timelines are 2–3 weeks for residential projects and 4–8 weeks for commercial systems.",
  },
  {
    question: "What is the lifespan and warranty of solar panels and inverters?",
    answer:
      "Tier-1 solar PV modules installed by Krishnanuja Renewables last 25–30 years and carry a 25-year linear performance warranty guaranteeing at least 80% output at year 25. On-grid and hybrid inverters typically carry 5–10 year warranties depending on make, lithium batteries up to 5 years, and optional Annual Maintenance Contracts (AMC) cover scheduled upkeep.",
  },
  {
    question: "Do solar panels work during monsoon and cloudy weather?",
    answer:
      "Yes. Solar modules still generate power from diffused sunlight during cloudy and rainy weather at reduced output (typically 10–25% of peak capacity). Under net metering, surplus power exported on sunny days builds credits that offset lower generation during monsoon months.",
  },
  {
    question: "Can solar panels damage my roof?",
    answer:
      "No. Our engineering team uses non-penetrating clamping or waterproofed chemical anchoring with 80-micron hot-dip galvanized iron (GI) structures rated for wind speeds up to 150 km/h. Panels also shade the terrace from direct heat and rain, helping preserve the roof slab.",
  },
  {
    question: "What maintenance is required for rooftop solar panels?",
    answer:
      "Solar systems have no moving parts and require minimal upkeep—typically rinsing panel glass with clean water 1–2 times per month to remove dust. Krishnanuja Renewables also offers AMC packages including scheduled cleaning, electrical inspections, earthing verification, and remote generation monitoring.",
  },
  {
    question: "Is financing or EMI available for residential solar systems?",
    answer:
      "Yes. Eligible residential consumers can opt for solar loan and EMI financing options, allowing monthly electricity bill savings to cover much or all of the installment while keeping upfront cash outlay low.",
  },
];

export interface LocationFaqInput {
  name: string;
  city: string;
  state: string;
  pincode: string;
  discom: string;
  subsidy: string;
  landmarks?: string;
}

/**
 * Generates location-specific, directly answerable FAQ items so each city/locality
 * page pairs unique visible Q&A 1:1 with its single FAQPage JSON-LD block.
 */
export function buildLocationFaqs(loc: LocationFaqInput): FAQItem[] {
  const formattedSubsidy = parseInt(loc.subsidy, 10)
    ? `₹${parseInt(loc.subsidy, 10).toLocaleString("en-IN")}`
    : `₹${loc.subsidy}`;

  return [
    {
      question: `How much rooftop solar subsidy is available in ${loc.name}, ${loc.state}?`,
      answer: `Domestic residential consumers in ${loc.name} (PIN ${loc.pincode}) under ${loc.discom} can receive up to ${formattedSubsidy} in combined subsidies: PM Surya Ghar Central subsidy (₹30,000 for 1 kW, ₹60,000 for 2 kW, ₹78,000 capped for 3 kW+) plus UP State UPNEDA top-up subsidy (₹15,000 for 1 kW, ₹30,000 capped for 2 kW+). Installations must use DCR panels via a UPNEDA-empaneled vendor.`,
    },
    {
      question: `What is the price of a 3 kW and 5 kW solar system in ${loc.name}?`,
      answer: `In ${loc.name}, an indicative 3 kW residential on-grid solar system (~₹1,95,000 market price) costs approximately ₹87,000 net after the ₹1,08,000 combined UP subsidy, while a 5 kW system (~₹3,10,000 market price) costs approximately ₹2,02,000 net. Final pricing depends on roof structure height, panel brand, and phase configuration.`,
    },
    {
      question: `Does Krishnanuja Renewables handle ${loc.discom} net metering in ${loc.name}?`,
      answer: `Yes. Krishnanuja Renewables manages complete turnkey execution in ${loc.name} (${loc.city} district), including PM Surya Ghar portal registration, ${loc.discom} technical feasibility, bi-directional net-meter installation, inspection, and Direct Benefit Transfer (DBT) subsidy tracking.`,
    },
    {
      question: `Which areas around ${loc.name} do you serve for free site surveys?`,
      answer: loc.landmarks
        ? `Our field engineers conduct doorstep solar site surveys across ${loc.name} (PIN ${loc.pincode}) and surrounding areas near ${loc.landmarks}. Call +91-9044555572 to schedule a free rooftop feasibility visit.`
        : `Our field engineers conduct doorstep solar site surveys across ${loc.name} (${loc.city}, PIN ${loc.pincode}) and nearby localities. Call +91-9044555572 to schedule a free rooftop feasibility visit.`,
    },
    faqs[2],
    faqs[4],
    faqs[5],
    faqs[7],
  ];
}
