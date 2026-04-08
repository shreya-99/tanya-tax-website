"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, FileSearch, CheckCircle2, Headphones } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Free Consultation",
    description:
      "Share your tax situation via call, WhatsApp, or visit. We listen and understand your specific needs.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Document Review",
    description:
      "Submit documents digitally or in person. Our experts review them for accuracy and completeness.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Filing & Compliance",
    description:
      "We prepare, verify, and file your returns or registrations with precision — zero errors guaranteed.",
  },
  {
    number: "04",
    icon: Headphones,
    title: "Ongoing Support",
    description:
      "Receive acknowledgements, notices, and year-round advisory support whenever you need us.",
  },
];

export default function HowWeWork() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      aria-labelledby="process-heading"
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
            Our Process
          </motion.p>
          <motion.h2
            id="process-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold"
            style={{ color: "#1A3557" }}
          >
            How We Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-3 text-base text-gray-600 max-w-2xl mx-auto"
          >
            A simple, transparent 4-step process designed to make tax
            compliance effortless for you.
          </motion.p>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:flex items-start gap-0 relative">
          {/* Connector line */}
          <div
            className="absolute top-10 left-[12.5%] right-[12.5%] h-0.5 opacity-30"
            style={{ backgroundColor: "#1A3557" }}
            aria-hidden="true"
          />
          {steps.map(({ number, icon: Icon, title, description }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="flex-1 flex flex-col items-center text-center px-4"
            >
              <div
                className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-md"
                style={{ backgroundColor: "#1A3557" }}
                aria-hidden="true"
              >
                <Icon className="w-8 h-8 text-white" />
                <span
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white"
                  style={{ backgroundColor: "#B8860B" }}
                >
                  {i + 1}
                </span>
              </div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: "#1A3557" }}
              >
                {title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden flex flex-col gap-0 relative">
          <div
            className="absolute top-10 bottom-10 left-5 w-0.5 opacity-20"
            style={{ backgroundColor: "#1A3557" }}
            aria-hidden="true"
          />
          {steps.map(({ number, icon: Icon, title, description }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="flex gap-6 pb-10 last:pb-0"
            >
              <div className="shrink-0 relative z-10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#1A3557" }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="pt-1">
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#B8860B" }}
                >
                  Step {i + 1}
                </span>
                <h3
                  className="font-bold text-lg mt-0.5 mb-2"
                  style={{ color: "#1A3557" }}
                >
                  {title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
