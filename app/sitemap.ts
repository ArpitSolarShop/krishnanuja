import type { MetadataRoute } from "next";
import locations from "@/data/locations.json";
import { publicStaticRoutes } from "@/lib/site-navigation";
import { heroVideos, siteConfig } from "@/lib/seo/config";
import { prisma } from "@/lib/prisma";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;
  const stableLastMod = new Date(siteConfig.contentLastUpdated);
  const legalLastMod = new Date(siteConfig.legalLastUpdated);

  // 1. Static Routes with accurate lastModified timestamps + image & video sitemap entries
  const staticRoutes: MetadataRoute.Sitemap = publicStaticRoutes.map((route) => {
    let priority = 0.8;
    let changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly";
    let lastModified = stableLastMod;
    let images: string[] | undefined;

    if (route === "/") {
      priority = 1.0;
      changeFrequency = "weekly";
      images = [
        `${baseUrl}/solar-farm.png`,
        `${baseUrl}/hero-solar.png`,
        `${baseUrl}/commercial-solar.png`,
        `${baseUrl}/assets/projects/c1.jpg`,
        `${baseUrl}/assets/projects/c3.jpg`,
      ];
    } else if (route === "/products") {
      priority = 0.9;
      changeFrequency = "weekly";
      images = [
        `${baseUrl}/Tata%20Power%20Solar.webp`,
        `${baseUrl}/Reliance.webp`,
        `${baseUrl}/Waree.webp`,
        `${baseUrl}/Hybrid.webp`,
      ];
    } else if (
      route === "/solar-installation" ||
      route.startsWith("/products/") ||
      route === "/build-your-system"
    ) {
      priority = 0.9;
      changeFrequency = "weekly";
    } else if (route === "/blog") {
      priority = 0.8;
      changeFrequency = "daily";
    } else if (route === "/contact") {
      priority = 0.7;
      changeFrequency = "monthly";
    } else if (route === "/privacy-policy" || route === "/terms-and-conditions") {
      priority = 0.3;
      changeFrequency = "yearly";
      lastModified = legalLastMod;
    }

    return {
      url: `${baseUrl}${route === "/" ? "" : route}`,
      lastModified,
      changeFrequency,
      priority,
      ...(images && { images }),
      ...(route === "/" && {
        videos: heroVideos.map((v) => ({
          title: escapeXml(v.title),
          thumbnail_loc: escapeXml(`${baseUrl}${v.poster}`),
          description: escapeXml(v.description),
          content_loc: escapeXml(`${baseUrl}${v.src}`),
          duration: 8,
          publication_date: v.uploadDate,
        })),
      }),
    };
  });

  // 2. Programmatic Location SEO routes (143 localities across 8 UP districts)
  const locationRoutes: MetadataRoute.Sitemap = locations.map((location) => ({
    url: `${baseUrl}/solar-installation/${location.slug}`,
    lastModified: stableLastMod,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // 3. Dynamic Published Blog Posts from Database (real DB updatedAt timestamps)
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: "published" },
      select: {
        slug: true,
        updatedAt: true,
        publishedAt: true,
        createdAt: true,
      },
    });

    blogRoutes = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt || post.createdAt,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));
  } catch (error) {
    console.error("Error fetching blog posts for sitemap:", error);
  }

  return [...staticRoutes, ...locationRoutes, ...blogRoutes];
}
