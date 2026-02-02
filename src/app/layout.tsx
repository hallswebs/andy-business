import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResinEstimateBubble from "@/components/ResinEstimateBubble";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Resin Driveways London & South England | Halls Landscape Construction",
  description: "South England's leading resin driveway specialists. Premium resin-bound driveways, landscaping, fencing & artificial grass across London, Surrey, Berkshire, Kent, Essex & Hertfordshire. Free quotes.",
  icons: {
    icon: "/Images/logo.jpg",
    apple: "/Images/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} font-sans antialiased`}
      >
        <Header />
        {children}
        <Footer />
        <ResinEstimateBubble />
      </body>
    </html>
  );
}
