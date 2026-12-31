// lib/seo/indexnow.ts
// Optional IndexNow notification helper for Bing / ChatGPT Search / Copilot indexing.
// Only sends network pings when INDEXNOW_KEY is configured in environment variables.

import { siteConfig } from "./config";

export async function pingIndexNow(urls: string[]): Promise<{
  ok: boolean;
  skipped?: boolean;
  status?: number;
}> {
  const key = process.env.INDEXNOW_KEY;
  if (!key || urls.length === 0) {
    return { ok: true, skipped: true };
  }

  const host = new URL(siteConfig.url).host;

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${siteConfig.url}/${key}.txt`,
        urlList: urls.slice(0, 100),
      }),
    });
    return { ok: res.ok, status: res.status };
  } catch (error) {
    console.error("IndexNow ping failed:", error);
    return { ok: false };
  }
}
