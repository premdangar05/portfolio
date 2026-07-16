import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

// Using local font approach for Instrument Serif since it provides better control
// We'll load it from Google Fonts CDN via next/font
const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://premdangar.com"),
  title: "Prem Dangar — Filmmaker & Visual Artist",
  description:
    "Portfolio of Prem Dangar. Filmmaker, VFX Artist, Video Editor, 3D Artist, and Storyteller crafting cinematic visual experiences.",
  keywords: [
    "Prem Dangar",
    "Filmmaker",
    "VFX Artist",
    "Video Editor",
    "3D Artist",
    "Motion Designer",
    "Portfolio",
  ],
  authors: [{ name: "Prem Dangar" }],
  creator: "Prem Dangar",
  openGraph: {
    title: "Prem Dangar — Filmmaker & Visual Artist",
    description:
      "Crafting cinematic visual experiences through film, VFX, and motion design.",
    type: "website",
    locale: "en_US",
    siteName: "Prem Dangar",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prem Dangar — Filmmaker & Visual Artist",
    description:
      "Crafting cinematic visual experiences through film, VFX, and motion design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${instrumentSerif.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Prem Dangar",
              jobTitle: "Filmmaker & Visual Artist",
              description:
                "Emerging creative filmmaker building meaningful visual experiences.",
              url: "https://premdangar.com",
              sameAs: [
                "https://www.instagram.com/prem.dangar05/?hl=en",
                "https://www.linkedin.com/in/prem-dangar-5745b9245",
                "https://www.behance.net/premdangar"
              ],
            }),
          }}
        />
      </head>
      <body className="bg-bg text-text-primary overflow-x-hidden font-sans min-h-full">
        {children}
      </body>
    </html>
  );
}
