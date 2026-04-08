"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Receipt,
  FileText,
  Percent,
  BookOpen,
  Building2,
  Lightbulb,
  Users,
  Briefcase,
} from "lucide-react";

const services = [
  {
    icon: Receipt,
    title: "GST Registration & Filing",
    description:
      "End-to-end GST registration, monthly/quarterly return filing, reconciliation, and compliance management.",
  },
  {
    icon: FileText,
    title: "Income Tax Filing (ITR)",
    description:
      "Accurate ITR filing for individuals, firms, LLPs, and companies with maximum tax-saving strategies.",
  },
  {
    icon: Percent,
    title: "TDS / TCS Compliance",
    description:
      "TDS deduction, deposit, return filing (24Q, 26Q, 27Q), and TDS certificate issuance.",
  },
  {
    icon: BookOpen,
    title: "Business Accounting & Bookkeeping",
    description:
      "Monthly bookkeeping, P&L statements, balance sheets, and cash-flow reports for informed decisions.",
  },
  {
    icon: Building2,
    title: "New Business Registration",
    description:
      "Private Ltd, LLP, Sole Proprietorship, and Partnership firm registration with full documentation support.",
  },
  {
    icon: Lightbulb,
    title: "Tax Planning & Advisory",
    description:
      "Strategic tax planning to minimise liabilities and maximise savings within legal frameworks.",
  },
  {
    icon: Users,
    title: "Payroll Management",
    description:
      "Complete payroll processing, EPF/ESI compliance, salary slips, and Form 16 generation.",
  },
  {
    icon: Briefcase,
    title: "Corporate Compliance & ROC",
    description:
      "Annual ROC filings, board resolutions, statutory registers, and MCA compliance for companies.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold uppercase tracking-widest mb-2"
            style={{ color: "#B8860B" }}
          >
            What We Offer
          </motion.p>
          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold"
            style={{ color: "#1A3557" }}
          >
            Our Expert Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-3 text-base text-gray-600 max-w-2xl mx-auto"
          >
            Comprehensive tax and accounting solutions tailored for businesses
            and individuals across India.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ icon: Icon, title, description }, i) => (
            <motion.article
              key={title}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              className="bg-white p-6 card-shadow flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-200"
              aria-label={title}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "#D6E4F7" }}
                aria-hidden="true"
              >
                <Icon className="w-6 h-6" style={{ color: "#1A3557" }} />
              </div>
              <h3 className="font-bold text-base" style={{ color: "#1A3557" }}>
                {title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
