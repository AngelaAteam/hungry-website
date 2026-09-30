import type { Metadata } from "next";
import { Fraunces, Schibsted_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

/* Brand Guide 02 — „Fraunces sagt. Schibsted erklärt."
   Beide Schriften sind kostenlos über Google Fonts verfügbar,
   es musste also nichts ersetzt werden. Next lädt sie selbst
   aus, es geht kein Request an Google (DSGVO-freundlich). */

// Headlines, Zitate, große Aussagen — weiche Serifen, leicht eigenwillig
const headline = Fraunces({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

// Fließtext, Buttons, Labels, Tabellen — sachlich und ruhig
const body = Schibsted_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Zahlen und Labels im Vitamin-D-Rechner. Wird nur dort benutzt.
const mono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hungry.ateam.berlin"),
  title: "Stay Hungry — Sport und Ernährung zusammen gedacht",
  description:
    "Stay hungry. Never go hungry. Coaching für Sport und Ernährung von Angela Bauer: Anamnese, Fahrplan und Begleitung über sechs oder zwölf Wochen.",
  openGraph: {
    title: "Stay hungry. Never go hungry.",
    description:
      "Sport und Ernährung zusammen gedacht. Drei Pakete, ein Startpunkt, Begleitung so lange du willst.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${headline.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
