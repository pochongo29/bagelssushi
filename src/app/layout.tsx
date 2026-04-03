import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Cinzel_Decorative } from "next/font/google";
import "./globals.css";
import { RESTAURANT } from "@/lib/constants";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: `${RESTAURANT.name} | Cocina de Fusion en Chilpancingo`,
  description: RESTAURANT.shortDescription,
  keywords: [
    "sushi Chilpancingo",
    "bagels artesanales",
    "restaurante de fusion",
    "Chilpancingo de los Bravo",
    "comida japonesa Guerrero",
    "ramen",
    "mejor sushi Chilpancingo",
    "Bagels and Sushi",
    "pizza Chilpancingo",
    "pasta italiana",
  ],
  openGraph: {
    title: `${RESTAURANT.name} | ${RESTAURANT.tagline}`,
    description: RESTAURANT.shortDescription,
    type: "website",
    locale: "es_MX",
    siteName: RESTAURANT.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: `${RESTAURANT.name} — Cocina de Fusion en Chilpancingo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT.name} | Cocina de Fusion`,
    description: RESTAURANT.shortDescription,
    images: ["https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.name,
  description: RESTAURANT.shortDescription,
  url: "https://www.facebook.com/bagelsnsushi",
  telephone: RESTAURANT.phone,
  email: RESTAURANT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT.address.street,
    addressLocality: RESTAURANT.address.city,
    addressRegion: RESTAURANT.address.state,
    postalCode: RESTAURANT.address.zip,
    addressCountry: "MX",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: RESTAURANT.coordinates.lat,
    longitude: RESTAURANT.coordinates.lng,
  },
  openingHours: "Mo-Su 11:00-22:00",
  servesCuisine: ["Japanese", "Fusion", "Italian", "Mexican"],
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: RESTAURANT.rating,
    reviewCount: RESTAURANT.reviewCount,
    bestRating: 5,
    worstRating: 1,
  },
  sameAs: [RESTAURANT.social.facebook, RESTAURANT.social.ubereats],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${dmSans.variable} ${cinzelDecorative.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="overflow-x-hidden">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
