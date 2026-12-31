import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/seo/config";

export const revalidate = 3600;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  let posts: {
    slug: string;
    title: string;
    excerpt: string | null;
    publishedAt: Date;
    updatedAt: Date;
    createdAt: Date;
  }[] = [];

  try {
    posts = await prisma.blogPost.findMany({
      where: { status: "published" },
      orderBy: { publishedAt: "desc" },
      take: 30,
      select: {
        slug: true,
        title: true,
        excerpt: true,
        publishedAt: true,
        updatedAt: true,
        createdAt: true,
      },
    });
  } catch (error) {
    console.error("Error generating RSS feed:", error);
  }

  const lastBuildDate =
    posts.length > 0
      ? new Date(posts[0].updatedAt || posts[0].publishedAt || posts[0].createdAt).toUTCString()
      : new Date(siteConfig.contentLastUpdated).toUTCString();

  const itemsXml = posts
    .map((post) => {
      const url = `${siteConfig.url}/blog/${post.slug}`;
      const pubDate = new Date(post.publishedAt || post.createdAt).toUTCString();
      const desc = escapeXml(
        post.excerpt || `${post.title} — Solar energy guide by ${siteConfig.name}.`
      );
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${desc}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");

  const coreUpdatesXml = `    <item>
      <title>${escapeXml("UP Rooftop Solar Subsidy Guide (PM Surya Ghar + UPNEDA up to ₹1,08,000)")}</title>
      <link>${siteConfig.url}/#solar-guide</link>
      <guid isPermaLink="true">${siteConfig.url}/#solar-guide</guid>
      <description>${escapeXml("Verified Central PM Surya Ghar (₹30,000–₹78,000) and UP State UPNEDA (₹15,000–₹30,000) subsidy slabs, indicative pricing, and system comparisons across Varanasi and Eastern UP.")}</description>
      <pubDate>${new Date(siteConfig.contentLastUpdated).toUTCString()}</pubDate>
    </item>
    <item>
      <title>${escapeXml("141 Service Locations Across 8 Eastern UP Districts — PuVVNL Net Metering")}</title>
      <link>${siteConfig.url}/solar-installation</link>
      <guid isPermaLink="true">${siteConfig.url}/solar-installation</guid>
      <description>${escapeXml("Browse rooftop solar prices, DISCOM net metering details, and free site survey availability across Varanasi, Chandauli, Mirzapur, Jaunpur, Ghazipur, Bhadohi, Mau, and Sonbhadra.")}</description>
      <pubDate>${new Date(siteConfig.contentLastUpdated).toUTCString()}</pubDate>
    </item>`;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteConfig.name)} — Solar Energy Guides &amp; Subsidy Updates</title>
    <link>${siteConfig.url}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>en-IN</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteConfig.url}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml ? `${itemsXml}\n${coreUpdatesXml}` : coreUpdatesXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
