"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const trustItems = [
  { value: "5+", label: "Years Experience" },
  { value: "500+", label: "Clients Served" },
  { value: "5-Member", label: "Expert Team" },
  { value: "Pan-India", label: "Service Coverage" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function HeroBanner() {
  return (
    <section
      className="relative min-h-[92vh] flex flex-col items-center justify-center text-white overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0F2033 0%, #1A3557 55%, #1e4a7a 100%)",
      }}
      aria-label="Hero section"
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: "#2563A8" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: "#B8860B" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        {/* Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-gold/40 text-gold bg-gold/10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" aria-hidden="true" />
          Ghaziabad &amp; NCR&apos;s Trusted Tax Advisors
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4"
        >
          Tanya Income Tax
          <br />
          <span style={{ color: "#B8860B" }}>&amp; GST Solutions</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-lg sm:text-xl text-white/80 mb-4 font-medium"
        >
          Trusted Tax Advisors | GST Compliance | Corporate Accounting
        </motion.p>

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-base text-white/60 max-w-2xl mx-auto mb-10"
        >
          With over 5 years of dedicated service, we help businesses and
          individuals navigate India&apos;s complex tax landscape — accurately,
          on time, every time.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold"
            style={{ backgroundColor: "#B8860B", color: "#fff" }}
          >
            Get Free Consultation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href="#services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-semibold text-sm border-2 border-white/50 text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
          >
            Explore Our Services
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Trust strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="relative z-10 w-full border-t border-white/10"
        style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {trustItems.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p
                className="text-2xl sm:text-3xl font-extrabold"
                style={{ color: "#B8860B" }}
              >
                {value}
              </p>
              <p className="text-xs sm:text-sm text-white/60 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
