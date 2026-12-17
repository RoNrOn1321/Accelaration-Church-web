import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { churchConfig } from "@/config/church";
import { Analytics } from "@vercel/analytics/next";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://acceleration-church.vercel.app"
  ),
  title: {
    default: `${churchConfig.identity.name} | Tandag City, Surigao del Sur`,
    template: `%s | ${churchConfig.identity.name}`,
  },
  description: `${churchConfig.identity.tagline} Join ${churchConfig.identity.name} (${churchConfig.identity.affiliation}) in Brgy. Mabua, Tandag City — Sundays at 7:00 AM and Wednesdays at 7:00 PM.`,
  keywords: [
    "Acceleration Church",
    "Acceleration Church Tandag",
    "Church in Tandag City",
    "Surigao del Sur Church",
    "G12 Vision Philippines",
    "Ptr. Dong Montero Samontina",
    "Brgy Mabua Church",
    "Campus Ministry Tandag City",
  ],
  openGraph: {
    title: `${churchConfig.identity.name} — Tandag City`,
    description: `${churchConfig.identity.tagline} Gather with us Sundays at 7:00 AM & Wednesdays at 7:00 PM in Brgy. Mabua, Tandag City.`,
    type: "website",
    locale: "en_PH",
    siteName: churchConfig.identity.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 922,
        height: 929,
        alt: `${churchConfig.identity.name} Emblem`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${churchConfig.identity.name} — Tandag City`,
    description: churchConfig.identity.tagline,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const churchJsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: churchConfig.identity.name,
    description: churchConfig.identity.tagline,
    email: churchConfig.contact.email,
    sameAs: [churchConfig.mediaAndSocial.facebookUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Purok Sonny's Farm, Brgy. Mabua",
      addressLocality: "Tandag City",
      addressRegion: "Surigao del Sur",
      postalCode: "8300",
      addressCountry: "PH",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "07:00",
        closes: "09:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Wednesday",
        opens: "19:00",
        closes: "21:00",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-white text-charcoal-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(churchJsonLd) }}
        />
        <MotionProvider>
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
