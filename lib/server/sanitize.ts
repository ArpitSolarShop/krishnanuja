// lib/server/sanitize.ts
// Lightweight HTML sanitization and escaping helpers for emails and rendered blog HTML.

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Strips executable/dangerous tags, inline event handler attributes, and unsafe URL schemes
 * from admin-authored blog HTML before rendering with dangerouslySetInnerHTML.
 */
export function sanitizeBlogHtml(html: string): string {
  if (!html) return "";

  return html
    // Remove script, iframe, object, embed, form, style, link, meta tags and contents
    .replace(/<(script|style|iframe|object|embed|applet|form|svg|math)[\s\S]*?>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed|applet|form|meta|link|base|input|button)\b[^>]*\/?>/gi, "")
    // Strip inline event handlers like onclick="...", onload='...', onerror=...
    .replace(/\s+on[a-z]+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, "")
    // Neutralize javascript:, vbscript:, and data: URI schemes in href/src/action attributes
    .replace(
      /\b(href|src|action|xlink:href)\s*=\s*(["'])\s*(?:javascript|vbscript|data)\s*:[\s\S]*?\2/gi,
      '$1=$2#$2'
    )
    .replace(
      /\b(href|src|action|xlink:href)\s*=\s*(?:javascript|vbscript|data)\s*:[^\s>]+/gi,
      '$1="#"'
    );
}
