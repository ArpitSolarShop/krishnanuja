import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/server/auth";
import { pingIndexNow } from "@/lib/seo/indexnow";
import { siteConfig } from "@/lib/seo/config";

export async function POST(req: Request) {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let urls: string[] = [
    siteConfig.url,
    `${siteConfig.url}/products`,
    `${siteConfig.url}/solar-installation`,
    `${siteConfig.url}/pm-surya-ghar-subsidy-uttar-pradesh`,
    `${siteConfig.url}/about`,
    `${siteConfig.url}/blog`,
  ];

  try {
    const body = (await req.json()) as { urls?: unknown };
    if (Array.isArray(body.urls)) {
      const filtered = body.urls.filter(
        (u): u is string => typeof u === "string" && u.startsWith(siteConfig.url)
      );
      if (filtered.length > 0) urls = filtered;
    }
  } catch {
    // Default URL list used when no JSON body is sent
  }

  const result = await pingIndexNow(urls);
  return NextResponse.json({ ...result, submitted: urls.length });
}
