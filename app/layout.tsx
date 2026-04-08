import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tanya Income Tax & GST Solutions | Ghaziabad NCR",
    template: "%s | Tanya Income Tax & GST Solutions",
  },
  description:
    "Trusted tax advisors in Ghaziabad NCR. Expert GST registration, ITR filing, TDS compliance, business accounting, and corporate advisory services. 5+ years | 500+ clients.",
  keywords: [
    "GST registration Ghaziabad",
    "income tax filing NCR",
    "tax advisor Ghaziabad",
    "TDS compliance",
    "business accounting",
  ],
  authors: [{ name: "Sanjeev Yadav" }],
  creator: "Tanya Income Tax & GST Solutions",
  openGraph: {
    type: "website",
    locale: "en_IN",
    // TODO: replace with actual domain
    url: "https://tanyataxsolutions.com",
    siteName: "Tanya Income Tax & GST Solutions",
    title: "Tanya Income Tax & GST Solutions | Ghaziabad NCR",
    description:
      "Trusted tax advisors in Ghaziabad NCR. Expert GST, ITR, TDS & corporate compliance services.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
