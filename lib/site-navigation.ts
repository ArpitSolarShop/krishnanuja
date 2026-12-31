export type SiteLink = {
  href: string;
  label: string;
};

// The canonical public navigation. Keep page labels and destinations here so
// the desktop menu, mobile menu, footer, and sitemap cannot drift apart.
export const primaryNavigation: SiteLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/solar-installation", label: "Locations" },
  { href: "/build-your-system", label: "System Builder" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerNavigation = {
  Solutions: [
    { href: "/products", label: "All Products" },
    { href: "/products/tata-solar", label: "Tata Power Solar" },
    { href: "/products/waaree-solar", label: "Waaree Energies" },
    { href: "/products/reliance-new-energy", label: "Reliance New Energy" },
    { href: "/products/hybrid-systems", label: "Hybrid Systems" },
    { href: "/products/shakti-solar", label: "Shakti Solar Pumps" },
    { href: "/products/solar-atta-chakki", label: "Solar Atta Chakki" },
  ],
  Explore: [
    { href: "/pm-surya-ghar-subsidy-uttar-pradesh", label: "UP Subsidy Guide (₹1,08,000)" },
    { href: "/solar-installation", label: "143 UP Locations" },
    { href: "/build-your-system", label: "System Builder" },
    { href: "/blog", label: "Solar Insights" },
    { href: "/about", label: "About & Directors" },
  ],
  Support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/#get-quote", label: "Get a Quote" },
    { href: "/#faq", label: "FAQs" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-and-conditions", label: "Terms & Conditions" },
  ],
} satisfies Record<string, SiteLink[]>;

export const publicStaticRoutes = [
  "/",
  "/about",
  "/pm-surya-ghar-subsidy-uttar-pradesh",
  "/products",
  "/products/tata-solar",
  "/products/waaree-solar",
  "/products/hybrid-systems",
  "/products/reliance-new-energy",
  "/products/shakti-solar",
  "/products/solar-atta-chakki",
  "/solar-installation",
  "/build-your-system",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
] as const;
