import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI Is Not Bad — A Hot Take",
  description: "A comprehensive, peer-reviewed, data-driven analysis.",
  openGraph: {
    title: "AI Is Not Bad — A Hot Take",
    description: "A comprehensive, peer-reviewed, data-driven analysis.",
    images: [{ url: "/handhsake.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Is Not Bad — A Hot Take",
    description: "A comprehensive, peer-reviewed, data-driven analysis.",
    images: ["/handhsake.jpg"],
  },
  icons: {
    icon: "/handhsake.jpg",
    apple: "/handhsake.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
