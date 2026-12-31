import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Krishnanuja Renewables — Solar EPC",
    short_name: "Krishnanuja",
    description:
      "UPNEDA-empaneled Solar EPC & Rooftop Solar Installer in Varanasi & Eastern UP. PM Surya Ghar + UP State subsidies up to ₹1,08,000.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0071e3",
    lang: "en-IN",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
