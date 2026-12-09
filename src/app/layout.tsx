import type { Metadata, Viewport } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blue Ribbon Bakery — Daryaganj, Old Delhi",
  description:
    "Discover cakes, biscuits and bakery favourites from Blue Ribbon Bakery in Daryaganj, Old Delhi. Browse the counter and enquire directly on WhatsApp.",
  applicationName: "Blue Ribbon Bakery",
  openGraph: {
    title: "Blue Ribbon Bakery — Daryaganj, Old Delhi",
    description:
      "Cakes for the big moments. Biscuits for the everyday ones. A neighbourhood bakery in Daryaganj.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
