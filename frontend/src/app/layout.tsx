import type { Metadata } from "next";
import { Fraunces, Schibsted_Grotesk } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://hungry.ateam.berlin"),
  title: "Hungry Program — Sport und Ernährung zusammen, für Frauen ab 30",
  description:
    "Stay hungry. Never go hungry. Drei Pakete aus Fragebögen, Fahrplan, Trainingsplan und optionaler Blutanalyse. Begleitung über sechs oder zwölf Wochen — von Angela Bauer.",
  openGraph: {
    title: "Hungry Program — Stay hungry. Never go hungry.",
    description:
      "Sport und Ernährung zusammen, für Frauen ab 30. Drei Pakete, ein Startpunkt, Begleitung so lange du willst.",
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
      className={`${headline.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
