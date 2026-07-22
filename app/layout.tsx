import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import SkipToContent from "@/components/SkipToContent";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://enterprise.accredian.com"),
  title: {
    default: "Accredian Enterprise | Next-Gen Expertise For Your Enterprise",
    template: "%s | Accredian Enterprise",
  },
  description:
    "Cultivate high-performance teams through expert learning. Tailored corporate training programs across Product & Innovation, Gen-AI, Leadership, Tech & Data, and more.",
  keywords: [
    "Corporate Training",
    "Enterprise Learning",
    "Gen-AI Training",
    "Leadership Programs",
    "Tech Upskilling",
    "Skill Enhancement",
    "Accredian Enterprise",
  ],
  authors: [{ name: "Accredian Enterprise Team" }],
  openGraph: {
    title: "Accredian Enterprise | Next-Gen Expertise For Your Enterprise",
    description:
      "Cultivate high-performance teams through expert learning. Tailored corporate training programs across Product & Innovation, Gen-AI, Leadership, Tech & Data, and more.",
    url: "https://enterprise.accredian.com",
    siteName: "Accredian Enterprise",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise | Next-Gen Expertise For Your Enterprise",
    description:
      "Cultivate high-performance teams through expert learning. Tailored corporate training programs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-slate-900 bg-white selection:bg-brand-100 selection:text-brand-900">
        <SkipToContent />
        {children}
      </body>
    </html>
  );
}
