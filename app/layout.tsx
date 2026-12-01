import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { clinic } from "@/lib/clinic";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

// Set SITE_URL at build time (for example https://your-name.github.io/kestrel) so Open Graph URLs are absolute.
const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

const title = `${clinic.name}: calm, modern dentistry`;
const description =
  "Checkups, fillings, whitening and same-day emergency visits with clear prices. Same-week appointments, most PPO plans accepted, 0% payment plans over $500. A fictional clinic built as a web design demo.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: clinic.name,
  authors: [{ name: "Mirzoyoqub R." }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: clinic.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#eef3f2",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${newsreader.variable} ${hanken.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
