import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS, SITE_URL } from "@/data/business";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Calmos Pizza — Pizzas artisanales à Saint-Germain-d'Esteuil (Médoc)",
    template: "%s | Calmos Pizza — Saint-Germain-d'Esteuil",
  },
  description:
    "Pizzas artisanales Ø 33 cm à pâte fine faite maison à Artiguillon (Saint-Germain-d'Esteuil, 33). 31 recettes sur place, à emporter et en livraison locale. Commande au 09 50 24 26 16.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title:
      "Calmos Pizza — Pizzas artisanales à pâte fine maison à Saint-Germain-d'Esteuil",
    description:
      "31 pizzas artisanales Ø 33 cm à pâte fine maison à Artiguillon depuis 2019. Sur place, à emporter et livraison locale dès 20 €.",
    images: [
      {
        url: "/images/hero-pizzas-calmos.jpg",
        width: 1080,
        height: 864,
        alt: "Pizzas artisanales Calmos Pizza à Saint-Germain-d'Esteuil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calmos Pizza — Saint-Germain-d'Esteuil (Médoc)",
    description:
      "31 pizzas artisanales Ø 33 cm à pâte fine maison. Commande directe au 09 50 24 26 16.",
    images: ["/images/hero-pizzas-calmos.jpg"],
  },
};

const RESTAURANT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: BUSINESS.name,
  image: `${SITE_URL}/images/hero-pizzas-calmos.jpg`,
  url: SITE_URL,
  telephone: BUSINESS.phoneIntl,
  email: BUSINESS.email,
  servesCuisine: "Pizza",
  priceRange: "€",
  menu: `${SITE_URL}/carte`,
  hasMap: BUSINESS.googleMapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.city,
    postalCode: BUSINESS.postalCode,
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.geo.latitude,
    longitude: BUSINESS.geo.longitude,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "11:30",
      closes: "13:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "18:00",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday"],
      opens: "11:30",
      closes: "13:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday", "Sunday"],
      opens: "18:00",
      closes: "22:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.ratings.googleNumeric,
    reviewCount: BUSINESS.ratings.googleCount,
    bestRating: 5,
  },
  sameAs: [BUSINESS.instagramUrl, BUSINESS.facebookUrl, BUSINESS.uberEatsUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-flour text-oven">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(RESTAURANT_JSON_LD),
          }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
