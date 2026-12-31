import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft, Clock, ExternalLink, RefreshCw, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import MarketingLayout from "@/components/layout/MarketingLayout";
import { createMetadata } from "@/lib/seo/metadata";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import JsonLd from "@/components/seo/JsonLd";
import { generateArticleSchema } from "@/lib/seo/schema";
import { officialCitations, officialCitationUrls } from "@/lib/seo/citations";
import { sanitizeBlogHtml } from "@/lib/server/sanitize";
import { siteConfig } from "@/lib/seo/config";

export const revalidate = 3600; // ISR revalidation

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

function getWordCountAndReadTime(html: string) {
  const plainText = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const words = plainText ? plainText.split(" ").length : 0;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));
  return { wordCount: words, readingTimeMinutes };
}

export async function generateStaticParams() {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: "published" },
      select: { slug: true },
    });
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    console.error("Error generating static params for blog:", error);
    return [];
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });

  if (!post) {
    return { title: "Blog Post Not Found" };
  }

  const tags = post.tags ? post.tags.split(",").map((t) => t.trim()).filter(Boolean) : undefined;
  const published = post.publishedAt || post.createdAt;
  const modified = post.updatedAt || published;

  return createMetadata({
    title: post.seoTitle || `${post.title} | Krishnanuja Renewables`,
    description:
      post.seoDesc || post.excerpt || "Read insightful solar energy guides and industry updates.",
    path: `/blog/${post.slug}`,
    image: post.featuredImage || undefined,
    type: "article",
    publishedTime: published.toISOString(),
    modifiedTime: modified.toISOString(),
    keywords: tags,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });

  if (!post) {
    notFound();
  }

  const publishedAtDate = post.publishedAt || post.createdAt;
  const updatedAtDate = post.updatedAt || publishedAtDate;
  const showUpdated = updatedAtDate.getTime() - publishedAtDate.getTime() > 86_400_000;

  const publishDate = new Date(publishedAtDate).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const updatedDate = new Date(updatedAtDate).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const tags = post.tags ? post.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const { wordCount, readingTimeMinutes } = getWordCountAndReadTime(post.content || "");

  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.seoDesc || post.excerpt || "",
    slug: post.slug,
    publishedAt: publishedAtDate.toISOString(),
    updatedAt: updatedAtDate.toISOString(),
    image: post.featuredImage,
    authorPerson: siteConfig.founders[1],
    wordCount,
    readingTimeMinutes,
    keywords: tags,
    citations: officialCitationUrls,
  });

  return (
    <MarketingLayout>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd id="article-schema" data={articleSchema} />

      <main className="min-h-screen bg-background pt-20">
        {/* Hero Section with Featured Image */}
        {post.featuredImage ? (
          <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="container mx-auto max-w-4xl">
                {tags.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap mb-4">
                    {tags.map((tag, index) => (
                      <Badge key={index} className="bg-primary text-primary-foreground border-0 text-sm py-1 px-3">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight mb-4">
                  {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground font-medium">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Published{" "}
                    <time dateTime={publishedAtDate.toISOString()}>{publishDate}</time>
                  </span>
                  {showUpdated && (
                    <span className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4" />
                      Updated{" "}
                      <time dateTime={updatedAtDate.toISOString()}>{updatedDate}</time>
                    </span>
                  )}
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {readingTimeMinutes} min read
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-secondary/30 border-b border-border/50 py-14">
            <div className="container mx-auto max-w-4xl px-4">
              {tags.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap mb-4">
                  {tags.map((tag, index) => (
                    <Badge key={index} className="bg-primary text-primary-foreground border-0 text-sm py-1 px-3">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight mb-4">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground font-medium">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Published <time dateTime={publishedAtDate.toISOString()}>{publishDate}</time>
                </span>
                {showUpdated && (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Updated <time dateTime={updatedAtDate.toISOString()}>{updatedDate}</time>
                  </span>
                )}
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {readingTimeMinutes} min read
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto px-4 py-12 pb-24">
          <div className="max-w-4xl mx-auto">
            {/* Direct Answer / TL;DR Box (AEO) */}
            {post.excerpt && (
              <div className="mb-10 bg-secondary/30 border border-border rounded-3xl p-8">
                <div className="flex items-start gap-4">
                  <div className="px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm flex-shrink-0">
                    Key Takeaway
                  </div>
                  <p className="text-foreground text-lg leading-relaxed font-medium">{post.excerpt}</p>
                </div>
              </div>
            )}

            {/* Main Content (sanitized) */}
            <article
              className="prose prose-lg dark:prose-invert max-w-none text-foreground/90"
              dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }}
            />

            {/* Editorial Attribution & Authoritative Citations */}
            <aside
              aria-labelledby="article-sources-heading"
              className="mt-12 bg-secondary/20 border border-border/70 rounded-3xl p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2
                  id="article-sources-heading"
                  className="text-base font-bold text-foreground flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Editorial Review &amp; Official References
                </h2>
                <span className="text-xs text-muted-foreground">
                  Reviewed by{" "}
                  <Link href="/about" className="text-primary font-semibold hover:underline">
                    {siteConfig.founders[1].name} ({siteConfig.founders[1].jobTitle})
                  </Link>
                </span>
              </div>
              <ul className="grid sm:grid-cols-2 gap-3 text-xs">
                {officialCitations.map((source) => (
                  <li key={source.id}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary hover:underline font-semibold"
                    >
                      <span>{source.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                    <p className="text-muted-foreground mt-0.5">{source.publisher}</p>
                  </li>
                ))}
              </ul>
            </aside>

            {/* CTA Section */}
            <div className="mt-14 bg-secondary rounded-3xl p-10 text-center border border-border/50 shadow-xl">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                Ready to Switch to Solar?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
                Get a free site survey and customized quote for your rooftop solar installation with up to ₹1,08,000 combined PM Surya Ghar &amp; UP State subsidies.
              </p>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <Link href="/#get-quote">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 h-14 rounded-xl text-lg">
                    Get Free Quote
                  </Button>
                </Link>
                <Link href="/solar-installation">
                  <Button size="lg" variant="outline" className="font-bold px-8 h-14 rounded-xl text-lg">
                    Check Local Prices
                  </Button>
                </Link>
              </div>
            </div>

            {/* Back Button */}
            <div className="text-center mt-12">
              <Link href="/blog">
                <Button variant="ghost" size="lg" className="gap-2 font-semibold">
                  <ArrowLeft className="w-5 h-5" />
                  Back to All Articles
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </MarketingLayout>
  );
}
