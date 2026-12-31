"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/seo/config";

interface LocationMapProps {
  city: string;
}

const LocationMap = ({ city }: LocationMapProps) => {
  return (
    <section className="py-20 bg-secondary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            We Serve <span className="text-primary">{city}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our Shivpur, Varanasi engineering team conducts doorstep rooftop solar surveys and turnkey installations across {city} and surrounding areas.
          </p>
        </div>

        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-secondary rounded-3xl overflow-hidden shadow-lg border border-border/50">
          <iframe
            width="100%"
            height="100%"
            className="absolute inset-0 border-0 grayscale hover:grayscale-0 transition-all duration-700"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(city + ", Uttar Pradesh, India")}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            title={`Service area map of ${city}, Uttar Pradesh`}
          />

          <a
            href={siteConfig.hasMap}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 bg-background/95 backdrop-blur-md text-foreground border border-border/70 px-4 py-2 rounded-full text-xs font-bold shadow-md hover:text-primary transition-colors"
          >
            <MapPin className="w-4 h-4 text-primary" />
            <span>Head Office: Shivpur, Varanasi</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
