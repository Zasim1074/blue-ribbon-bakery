import "./style.css";
import { instagram, site, whatsappNumber } from "../data/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://blue-ribbon-bakery.vercel.app";
export const metadata = {
  ...site.metadata,
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    ...site.metadata,
    ...(siteUrl ? { url: "/", images: [{ url: "/images/social-preview.png", alt: "Blue Ribbon Bakery in Daryaganj" }] } : {}),
  },
  twitter: { card: "summary_large_image", ...site.metadata, ...(siteUrl ? { images: ["/images/social-preview.png"] } : {}) },
};

export default function Layout({ children }) {
  const bakery = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: site.name,
    address: { "@type": "PostalAddress", streetAddress: site.address[0], addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "110002", addressCountry: "IN" },
    geo: { "@type": "GeoCoordinates", latitude: 28.6469367, longitude: 77.24326 },
    telephone: `+${whatsappNumber}`,
    sameAs: [instagram],
    ...(siteUrl ? { url: siteUrl } : {}),
  };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bakery).replace(/</g, "\\u003c") }} />{children}</body></html>;
}
