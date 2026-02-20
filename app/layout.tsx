import type { Metadata } from "next";
import { Bebas_Neue, Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const barlow = Barlow({
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Radhe Radhe Fitness",
  description:
    "Transform your body at Nepal's most advanced fitness facility. Expert trainers, cutting-edge equipment, and an unstoppable community. Join Radhe Radhe Fitness today.",
  keywords: [
    "gym",
    "fitness",
    "Nepal",
    "Kathmandu",
    "personal training",
    "strength training",
    "yoga",
    "boxing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${barlow.variable} ${barlowCondensed.variable}`}
    >
      <body className="font-barlow antialiased">{children}</body>
    </html>
  );
}
