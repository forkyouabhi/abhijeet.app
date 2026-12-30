import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Instrument_Serif } from "next/font/google";
import { MotionPreferenceProvider } from "@/components/providers/MotionPreferenceProvider";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abhijeet Singh — Systems Dossier · abhijeet.app",
  description:
    "Curated systems-dossier portfolio of Abhijeet Singh: Kanto SaaS (usekanto.tech), enterprise IT automation at PCL Constructors and NWMO, and Python/SQLAlchemy middleware at Loblaw.",
  authors: [{ name: "Abhijeet Singh" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Abhijeet Singh — Systems Dossier",
    description:
      "Curated production systems and redacted case studies across Kanto (usekanto.tech), PCL Constructors, NWMO, and Loblaw Companies Limited.",
    type: "website",
    url: "https://abhijeet.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhijeet Singh — Systems Dossier",
    description:
      "Kanto · PCL Constructors · NWMO · Loblaw · Lakehead CS.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f4f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NB93TCFF"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="bg-paper text-ink font-sans antialiased">
        <MotionPreferenceProvider>{children}</MotionPreferenceProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
