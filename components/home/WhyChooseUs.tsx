"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Clock, ShieldCheck, HeartHandshake, Globe2 } from "lucide-react";

const stats = [
  {
    icon: Award,
    value: "30+",
    label: "Years Combined Experience",
    description: "Deep expertise across all facets of Indian taxation.",
  },
  {
    icon: Clock,
    value: "100%",
    label: "On-Time Filing",
    description: "Zero penalties — we track every due date, guaranteed.",
  },
  {
    icon: ShieldCheck,
    value: "500+",
    label: "Happy Clients",
    description: "Businesses and individuals trust us every year.",
  },
  {
    icon: HeartHandshake,
    value: "1:1",
    label: "Dedicated Advisor",
    description: "Personal attention — you always know who handles your file.",
  },
  {
    icon: Globe2,
    value: "Pan-India",
    label: "Remote Service",
    description: "Full compliance support from anywhere in India.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#D6E4F7" }}
      aria-labelledby="why-heading"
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
            Why Us
          </motion.p>
          <motion.h2
            id="why-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold"
            style={{ color: "#1A3557" }}
          >
            Why Choose Tanya Tax Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-3 text-base text-gray-700 max-w-2xl mx-auto"
          >
            We combine expertise, technology, and genuine care to deliver
            tax solutions that actually work for you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map(({ icon: Icon, value, label, description }, i) => (
            <motion.div
              key={label}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              className="bg-white p-6 card-shadow text-center flex flex-col items-center gap-3"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#1A3557" }}
                aria-hidden="true"
              >
                <Icon className="w-7 h-7 text-white" />
              </div>
              <p
                className="text-3xl font-extrabold"
                style={{ color: "#B8860B" }}
              >
                {value}
              </p>
              <p className="font-bold text-sm" style={{ color: "#1A3557" }}>
                {label}
              </p>
              <p className="text-xs text-gray-600 leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
