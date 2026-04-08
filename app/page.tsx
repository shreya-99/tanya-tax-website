import type { Metadata } from "next";
import HeroBanner from "@/components/home/HeroBanner";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowWeWork from "@/components/home/HowWeWork";
import Testimonials from "@/components/home/Testimonials";
import BlogPreview from "@/components/home/BlogPreview";
import CTABanner from "@/components/home/CTABanner";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Tanya Income Tax & GST Solutions | Trusted Tax Advisors Ghaziabad NCR",
  description:
    "Expert GST registration, ITR filing, TDS compliance, business accounting, and tax planning in Ghaziabad NCR. 5+ years experience | 500+ clients | Free consultation.",
  openGraph: {
    title: "Tanya Income Tax & GST Solutions | Ghaziabad NCR",
    description:
      "Trusted tax and GST advisors in Ghaziabad. Expert ITR, GST, TDS, accounting & corporate compliance services.",
    // TODO: replace with actual domain and OG image path
    url: "https://tanyataxsolutions.com",
  },
};

// LocalBusiness JSON-LD schema
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Tanya Income Tax & GST Solutions",
  description:
    "Expert GST registration, income tax filing, TDS compliance, business accounting, and tax advisory services in Ghaziabad NCR.",
  // TODO: replace with actual address details
  address: {
    "@type": "PostalAddress",
    streetAddress: "123, Sector 5, Vasundhara",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201012",
    addressCountry: "IN",
  },
  // TODO: replace with actual phone number
  telephone: "+91-9999999999",
  // TODO: replace with actual email
  email: "info@tanyataxsolutions.com",
  // TODO: replace with actual domain URL
  url: "https://tanyataxsolutions.com",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  priceRange: "₹₹",
  founder: {
    "@type": "Person",
    name: "Sanjeev Yadav",
    jobTitle: "GST Advocate & Senior Accountant",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <HeroBanner />
      <ServicesSection />
      <WhyChooseUs />
      <HowWeWork />
      <Testimonials />
      <BlogPreview />
      <CTABanner />
    </>
  );
}
