export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blue-ribbon-bakery.vercel.app";
  return { rules: { userAgent: "*", allow: "/" }, ...(siteUrl ? { sitemap: new URL("/sitemap.xml", siteUrl).href } : {}) };
}
