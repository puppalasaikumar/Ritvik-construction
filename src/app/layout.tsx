import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { SITE } from "@/data/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#051122",
  width: "device-width",
  initialScale: 1,
};

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${SITE.name} | Modern Home Builders in Nirmal, Telangana`,
  description: SITE.description,
  keywords: [
    "Ritvik House Construction",
    "house construction Nirmal",
    "home builders Nirmal Telangana",
    "turnkey house construction Nirmal",
    "architectural design Nirmal",
    "building approval Nirmal",
    "interior works Nirmal",
    "renovation Nirmal",
  ],
  openGraph: {
    title: `${SITE.name} — Nirmal, Telangana`,
    description: SITE.description,
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    images: [
      {
        url: "/images/hero-house.jpg",
        width: 1408,
        height: 768,
        alt: "Modern illuminated residence built by Ritvik House Construction in Nirmal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Modern Home Builders in Nirmal`,
    description: SITE.description,
    images: ["/images/hero-house.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE.name,
    description: SITE.description,
    telephone: "+91-93909-41878",
    email: SITE.email,
    hasMap: SITE.mapsUrl,
    image: `${siteUrl}/images/hero-house.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.state,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
    areaServed: {
      "@type": "City",
      name: "Nirmal",
    },
  };

  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#051122] text-white antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
