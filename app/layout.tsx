import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const BASE_URL = "https://thanishkacatering.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Best Catering Service in Kattupakkam | Thanshika Catering Chennai",
    template: "%s | Thanshika Catering Services",
  },
  description:
    "Professional catering services in Chennai offering quality food, customized menus, wedding & housewarming catering with 4.9 rating. Serving Kattupakkam, Porur, Valasaravakkam & all Chennai. Call 07904323623.",
  keywords: [
    "best catering in Kattupakkam",
    "wedding catering Chennai",
    "housewarming catering Chennai",
    "professional catering services Chennai",
    "biryani catering Chennai",
    "Thanshika catering",
    "reception catering Chennai",
    "engagement catering",
    "Tamil catering service",
    "vegetarian catering Chennai",
    "corporate catering Chennai",
    "catering services Porur",
    "catering Valasaravakkam",
    "budget catering Chennai",
    "24 hour catering Chennai",
  ],
  authors: [{ name: "Thanshika Catering Services" }],
  creator: "Thanshika Catering Services",
  publisher: "Thanshika Catering Services",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Thanshika Catering Services",
    title: "Best Catering Service in Kattupakkam | Thanshika Catering Chennai",
    description:
      "Professional catering services in Chennai offering quality food, customized menus, wedding & housewarming catering with 4.9 rating.",
    images: [
      {
        url: `${BASE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Thanshika Catering Services - Premium Catering in Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Catering Service in Kattupakkam | Thanshika Catering Chennai",
    description:
      "Professional catering in Chennai. Wedding, Housewarming & Reception specialists. 4.9 Rating. Call 07904323623.",
    images: [`${BASE_URL}/og-image.jpg`],
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    google: "your-google-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  "@id": BASE_URL,
  name: "Thanshika Catering Services",
  alternateName: "தன்ஷிகா கேட்டரிங் சேர்விசஸ்",
  description:
    "Professional catering services in Chennai specializing in wedding, housewarming, reception and corporate events.",
  url: BASE_URL,
  telephone: "+917904323623",
  priceRange: "₹₹",
  servesCuisine: ["South Indian", "Tamil Cuisine", "Vegetarian", "Biryani"],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Rajiv Gandhi, 2879, 1st Cross St, Sundar Nagar, Om Sakthi Nagar",
    addressLocality: "Kattupakkam",
    addressRegion: "Chennai, Tamil Nadu",
    postalCode: "600056",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "13.0350",
    longitude: "80.1500",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "106",
    bestRating: "5",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Catering Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wedding Catering" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Housewarming Catering" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Reception Catering" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Catering" } },
    ],
  },
  image: `${BASE_URL}/og-image.jpg`,
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="font-inter antialiased bg-white text-gray-900">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
