import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Cinzel } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileCall from "@/components/StickyMobileCall";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hallslandscape.co.uk"),
  title: "Resin Driveways London & South England | Halls Landscape Construction",
  description: "South England's premier resin driveway installers. 10+ years experience, 500+ projects completed. Premium resin-bound driveways, landscaping & artificial grass across London, Surrey, Berkshire, Kent, Essex & Hertfordshire. Free quotes, 10-year guarantee.",
  keywords: ["resin driveways", "resin bound driveways", "driveway installers London", "resin driveway cost", "landscaping London", "artificial grass", "driveway contractors Surrey", "resin paving", "driveway specialists"],
  authors: [{ name: "Halls Landscape Construction" }],
  creator: "Halls Landscape Construction",
  publisher: "Halls Landscape Construction",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://hallslandscape.co.uk",
    siteName: "Halls Landscape Construction",
    title: "Resin Driveways London & South England | Halls Landscape Construction",
    description: "South England's premier resin driveway installers. 10+ years experience, 500+ projects. Premium resin-bound driveways, landscaping & artificial grass. Free quotes, 10-year guarantee.",
    images: [
      {
        url: "/Images/resin%20drive%20gerrards%20x.jpg",
        width: 1200,
        height: 630,
        alt: "Beautiful resin driveway installation by Halls Landscape Construction",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resin Driveways London & South England | Halls Landscape Construction",
    description: "South England's premier resin driveway installers. Free quotes, 10-year guarantee.",
    images: ["/Images/resin%20drive%20gerrards%20x.jpg"],
  },
  icons: {
    icon: "/Images/logo.jpg",
    apple: "/Images/logo.jpg",
  },
  alternates: {
    canonical: "https://hallslandscape.co.uk",
  },
};

// Structured data for Google rich results
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://hallslandscape.co.uk/#organization",
      "name": "Halls Landscape Construction",
      "description": "South England's premier resin driveway installers with 10+ years experience",
      "url": "https://hallslandscape.co.uk",
      "telephone": "+447760534801",
      "email": "info@hallslandscape.co.uk",
      "logo": "https://hallslandscape.co.uk/Images/logo.jpg",
      "image": "https://hallslandscape.co.uk/Images/resin%20drive%20gerrards%20x.jpg",
      "priceRange": "££-£££",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "London",
        "addressRegion": "Greater London",
        "addressCountry": "GB"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "51.5074",
        "longitude": "-0.1278"
      },
      "areaServed": [
        { "@type": "City", "name": "London" },
        { "@type": "AdministrativeArea", "name": "Surrey" },
        { "@type": "AdministrativeArea", "name": "Berkshire" },
        { "@type": "AdministrativeArea", "name": "Kent" },
        { "@type": "AdministrativeArea", "name": "Essex" },
        { "@type": "AdministrativeArea", "name": "Hertfordshire" }
      ],
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      // NOTE: aggregateRating deliberately omitted. Google requires review
      // markup to reflect genuine, verifiable reviews — publishing invented
      // ratings risks losing rich results sitewide and breaches Google Ads'
      // misrepresentation policy. Add this back once real Google Business
      // Profile reviews exist, using the true count and average.
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Landscaping Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Resin Driveways" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Landscaping" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Artificial Grass" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fencing & Decking" } }
        ]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://hallslandscape.co.uk/#website",
      "url": "https://hallslandscape.co.uk",
      "name": "Halls Landscape Construction",
      "publisher": { "@id": "https://hallslandscape.co.uk/#organization" }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} ${cinzel.variable} font-sans antialiased`}
      >
        <Header />
        {children}
        <Footer />
        <StickyMobileCall />
      </body>
    </html>
  );
}
