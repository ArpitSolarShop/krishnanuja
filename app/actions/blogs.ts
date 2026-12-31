"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/server/auth";
import { pingIndexNow } from "@/lib/seo/indexnow";
import { siteConfig } from "@/lib/seo/config";

function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function createBlogPost(formData: FormData) {
  await requireAdminSession();

  const title = String(formData.get("title") || "").trim();
  const slug = sanitizeSlug(String(formData.get("slug") || title));
  const excerpt = String(formData.get("excerpt") || "").trim() || null;
  const content = String(formData.get("content") || "").trim();
  const featuredImage = String(formData.get("featuredImage") || "").trim() || null;
  const tags = String(formData.get("tags") || "").trim() || null;
  const seoTitle = String(formData.get("seoTitle") || "").trim() || null;
  const seoDesc = String(formData.get("seoDesc") || "").trim() || null;
  const statusRaw = String(formData.get("status") || "published");
  const status = statusRaw === "draft" ? "draft" : "published";

  if (!title || !slug || !content) {
    throw new Error("Title, valid slug, and content are required.");
  }

  await prisma.blogPost.create({
    data: {
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      tags,
      seoTitle,
      seoDesc,
      status,
    },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");

  if (status === "published") {
    await pingIndexNow([
      `${siteConfig.url}/blog`,
      `${siteConfig.url}/blog/${slug}`,
    ]);
  }

  redirect("/admin/blogs");
}

export async function deleteBlogPost(id: string) {
  await requireAdminSession();

  if (!id || typeof id !== "string") {
    throw new Error("Valid post ID is required.");
  }

  await prisma.blogPost.delete({ where: { id } });
  revalidatePath("/blog");
  revalidatePath("/admin/blogs");
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");
}
