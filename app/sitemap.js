export default function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blue-ribbon-bakery.vercel.app";
  return siteUrl ? [{ url: new URL("/", siteUrl).href }] : [];
}
