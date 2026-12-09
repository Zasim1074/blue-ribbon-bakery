import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";

const siteUrl = "https://blue-ribbon-bakery.vercel.app";
const businessPhone = "+919667860309";
const businessAddress = {
  "@type": "PostalAddress",
  streetAddress: "Ansari Road, Daryaganj",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110002",
  addressCountry: "IN",
};

const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  "@id": siteUrl + "/#bakery",
  name: "Blue Ribbon Bakery",
  alternateName: "Blue Ribbon Bakers and Confectioners",
  description:
    "A neighbourhood bakery in Daryaganj, Old Delhi, serving celebration cakes, pastries, biscuits and everyday bakery favourites. Contact the bakery directly to enquire about today's selection and availability.",
  url: siteUrl,
  image: siteUrl + "/images/blue-ribbon-storefront-brand.jpg",
  telephone: businessPhone,
  foundingDate: "1989",
  address: businessAddress,
  areaServed: [
    { "@type": "Place", name: "Daryaganj, Old Delhi" },
    { "@type": "City", name: "New Delhi" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
        "https://schema.org/Saturday",
        "https://schema.org/Sunday",
      ],
      opens: "10:00",
      closes: "23:00",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: businessPhone,
    contactType: "customer enquiries",
    availableLanguage: ["English", "Hindi"],
  },
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Blue+Ribbon+Bakery+Ansari+Road+Daryaganj+New+Delhi",
};

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": siteUrl + "/#website",
  name: "Blue Ribbon Bakery",
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": siteUrl + "/#bakery" },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Blue Ribbon Bakery | Cakes & Biscuits in Daryaganj, Old Delhi",
    template: "%s | Blue Ribbon Bakery",
  },
  description:
    "Discover celebration cakes, pastries, biscuits and bakery favourites at Blue Ribbon Bakery in Daryaganj, Old Delhi. Browse the counter and enquire directly by phone or WhatsApp.",
  applicationName: "Blue Ribbon Bakery",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  keywords: [
    "Blue Ribbon Bakery",
    "Blue Ribbon Bakery Daryaganj",
    "bakery in Daryaganj",
    "cake shop in Daryaganj",
    "cakes in Old Delhi",
    "birthday cakes Daryaganj",
    "biscuits in Daryaganj",
    "bakery near Ansari Road",
    "Old Delhi bakery",
    "Blue Ribbon Bakers and Confectioners",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Blue Ribbon Bakery",
    title: "Blue Ribbon Bakery | Cakes & Biscuits in Daryaganj, Old Delhi",
    description:
      "Cakes for the big moments. Biscuits for the everyday ones. Discover the Blue Ribbon Bakery counter in Daryaganj, Old Delhi.",
    images: [
      {
        url: "/images/blue-ribbon-storefront-brand.jpg",
        width: 1749,
        height: 1562,
        alt: "Blue Ribbon Bakery's blue storefront and cake display in Daryaganj, Old Delhi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blue Ribbon Bakery | Daryaganj, Old Delhi",
    description:
      "Discover celebration cakes, pastries and biscuits at Blue Ribbon Bakery in Daryaganj, Old Delhi.",
    images: ["/images/blue-ribbon-storefront-brand.jpg"],
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#EDE0D0",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([businessStructuredData, websiteStructuredData]).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
