import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Fish It Calculator: Advanced RNG & Luck (Not Fisch)",
  description: "Calculate drop chances for Fish It (Not Fisch). Optimize luck for Great Whale & more with the #1 advanced RNG calculator. Updated for latest patch.",
  keywords: ["fish it calculator", "fish it rng", "luck calculator", "fish it drop rates", "roblox fish it", "fish it update", "not fisch"],
  metadataBase: new URL('https://fishitcalculator.com'),
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Fish It Calculator",
    "applicationCategory": "GameApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "Advanced drop rate calculator for Fish It (Not Fisch). Calculate chances for rare fish like the Great Whale."
  };

  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased`}
      >
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
