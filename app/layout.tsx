import type { Metadata } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import MeasuringTapeProgress from "@/components/MeasuringTapeProgress";
import { organizationSchema } from "@/lib/schema";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600"],
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example-atelier.ua"),
  title: {
    default: "Atelier Kroyu — Курси крою та шиття",
    template: "%s | Atelier Kroyu",
  },
  description:
    "Sewing and pattern-making academy: beginner-to-advanced courses, downloadable pattern library, and in-studio workshops.",
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: "Atelier Kroyu",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body
        className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <MeasuringTapeProgress />
        <div className="pt-6">{children}</div>
      </body>
    </html>
  );
}
