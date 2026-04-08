"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import {
  CheckCircle2,
  Star,
  ShieldCheck,
  Target,
  Clock,
  Heart,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const strengthTags = [
  "GST Advocacy",
  "Tax Litigation",
  "Corporate Compliance",
  "Business Advisory",
  "Audit & Assurance",
  "Income Tax",
  "TDS Compliance",
  "Startup Advisory",
];

const timeline = [
  {
    year: "2019",
    title: "Firm Founded",
    description:
      "Tanya Income Tax & GST Solutions was established in Ghaziabad by Sanjeev Yadav with a vision to provide accessible, expert tax services.",
  },
  {
    year: "2020",
    title: "GST Specialisation",
    description:
      "Obtained GST Advocate certification. Expanded services to include comprehensive GST advisory, registration, and litigation support.",
  },
  {
    year: "2021",
    title: "Team Expansion",
    description:
      "Grew to a 5-member team of qualified accountants and tax professionals to meet increasing client demand.",
  },
  {
    year: "2022",
    title: "CA Network Partnership",
    description:
      "Forged partnerships with a network of Chartered Accountants to offer audit, assurance, and statutory compliance services.",
  },
  {
    year: "2023",
    title: "500+ Clients Milestone",
    description:
      "Surpassed 500 active clients — a mix of SMEs, startups, HNIs, and salaried professionals across India.",
  },
  {
    year: "2024+",
    title: "Digital Transformation",
    description:
      "Launched digital-first service delivery — document upload portals, WhatsApp support, and remote compliance management.",
  },
];

const team = [
  {
    name: "Sanjeev Yadav",
    role: "Director & GST Advocate",
    // TODO: replace with actual photo path
    photo: null,
    bio: "30+ years experience. GST Advocate, Senior Accountant.",
  },
  {
    name: "Priya Gupta",
    role: "Senior Accountant",
    photo: null,
    bio: "Expert in ITR filing and TDS compliance.",
  },
  {
    name: "Rohit Sharma",
    role: "GST Specialist",
    photo: null,
    bio: "Specialist in GST returns, audits & assessments.",
  },
  {
    name: "Kavita Singh",
    role: "Payroll Manager",
    photo: null,
    bio: "EPF/ESI, payroll processing & Form 16 expert.",
  },
  {
    name: "Amit Verma",
    role: "Corporate Compliance",
    photo: null,
    bio: "ROC filings, MCA compliance & company secretarial work.",
  },
  {
    name: "Neha Jain",
    role: "Tax Associate",
    photo: null,
    bio: "Business registration & income tax advisory.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "We practice and advise strictly within the law. Full transparency in fees, processes, and outcomes.",
  },
  {
    icon: Target,
    title: "Accuracy",
    description:
      "Zero-error commitment. Every return, every filing, every submission is triple-checked before submission.",
  },
  {
    icon: Clock,
    title: "Timeliness",
    description:
      "We track every deadline proactively. You will never pay a penalty because of a missed due date.",
  },
  {
    icon: Heart,
    title: "Client-First",
    description:
      "Your goals drive our approach. We don't just file — we advise, plan, and grow with you.",
  },
];

// ─── JSON-LD ─────────────────────────────────────────────────────────────────

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Tanya Income Tax & GST Solutions",
  founder: {
    "@type": "Person",
    name: "Sanjeev Yadav",
    jobTitle: "GST Advocate & Senior Accountant",
    description:
      "Sanjeev Yadav has 30+ years of experience in taxation, GST advocacy, and corporate accounting.",
  },
  // TODO: replace with actual URL
  url: "https://tanyataxsolutions.com/about",
  numberOfEmployees: { "@type": "QuantitativeValue", value: 5 },
  foundingDate: "2019",
};

// ─── Fade-up helper ───────────────────────────────────────────────────────────

function FadeSection({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutSchema} />

      {/* Hero */}
      <section
        className="py-24 px-4 sm:px-6 lg:px-8 text-white"
        style={{
          background: "linear-gradient(135deg, #0F2033 0%, #1A3557 55%, #1e4a7a 100%)",
        }}
        aria-labelledby="about-hero-heading"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold uppercase tracking-widest mb-3"
            style={{ color: "#B8860B" }}
          >
            About Us
          </motion.p>
          <motion.h1
            id="about-hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold mb-4"
          >
            Tanya Income Tax &amp; GST Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-white/75 max-w-2xl mx-auto"
          >
            A trusted accounting &amp; tax advisory firm serving Ghaziabad,
            NCR, and clients pan-India since 2019.
          </motion.p>
        </div>
      </section>

      {/* Director Profile */}
      <section
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
        aria-labelledby="director-heading"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Avatar */}
          <FadeSection>
            <div className="flex flex-col items-center gap-6">
              {/* TODO: replace with actual director photo using next/image */}
              <div
                className="w-48 h-48 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-xl"
                style={{ backgroundColor: "#1A3557" }}
                aria-label="Sanjeev Yadav profile photo placeholder"
              >
                SY
              </div>
              <div className="text-center">
                <p className="font-extrabold text-2xl" style={{ color: "#1A3557" }}>
                  Sanjeev Yadav
                </p>
                <p className="text-sm font-semibold mt-1" style={{ color: "#B8860B" }}>
                  GST Advocate &amp; Senior Accountant
                </p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            </div>
          </FadeSection>

          {/* Bio */}
          <FadeSection delay={0.1}>
            <div>
              <h2
                id="director-heading"
                className="text-3xl font-extrabold mb-4"
                style={{ color: "#1A3557" }}
              >
                Meet Our Director
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                With over{" "}
                <strong className="text-textdark">30 years of experience</strong>{" "}
                in taxation, GST advocacy, and corporate accounting, Sanjeev
                Yadav is a recognised authority in Ghaziabad&apos;s accounting
                community.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                A qualified GST Advocate and Senior Accountant, he has
                successfully handled thousands of GST registrations, income tax
                filings, and tax dispute resolutions. His client-centric
                approach — combining deep expertise with accessible,
                jargon-free advice — is the backbone of Tanya Tax Solutions.
              </p>
              <div className="flex flex-wrap gap-2">
                {strengthTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: "#D6E4F7", color: "#1A3557" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* Firm Journey Timeline */}
      <section
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "#D6E4F7" }}
        aria-labelledby="timeline-heading"
      >
        <div className="max-w-4xl mx-auto">
          <FadeSection className="text-center mb-14">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-2"
              style={{ color: "#B8860B" }}
            >
              Our Journey
            </p>
            <h2
              id="timeline-heading"
              className="text-3xl sm:text-4xl font-extrabold"
              style={{ color: "#1A3557" }}
            >
              Firm Milestones
            </h2>
          </FadeSection>

          <div className="relative">
            {/* Center line (desktop) */}
            <div
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 opacity-30"
              style={{ backgroundColor: "#1A3557" }}
              aria-hidden="true"
            />

            {timeline.map(({ year, title, description }, i) => {
              const isLeft = i % 2 === 0;
              return (
                <FadeSection
                  key={year}
                  delay={i * 0.1}
                  className={`md:flex items-center mb-10 last:mb-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className="md:w-[45%] bg-white p-6 card-shadow">
                    <span
                      className="text-xs font-bold uppercase tracking-widest"
                      style={{ color: "#B8860B" }}
                    >
                      {year}
                    </span>
                    <h3
                      className="font-bold text-lg mt-1 mb-2"
                      style={{ color: "#1A3557" }}
                    >
                      {title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {description}
                    </p>
                  </div>
                  {/* Dot */}
                  <div className="hidden md:flex md:w-[10%] justify-center">
                    <div
                      className="w-4 h-4 rounded-full z-10"
                      style={{ backgroundColor: "#1A3557" }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="md:w-[45%]" />
                </FadeSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
        aria-labelledby="team-heading"
      >
        <div className="max-w-6xl mx-auto">
          <FadeSection className="text-center mb-14">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-2"
              style={{ color: "#B8860B" }}
            >
              Our People
            </p>
            <h2
              id="team-heading"
              className="text-3xl sm:text-4xl font-extrabold"
              style={{ color: "#1A3557" }}
            >
              Meet the Team
            </h2>
          </FadeSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(({ name, role, photo, bio }, i) => (
              <FadeSection key={name} delay={i * 0.08}>
                <article className="bg-white card-shadow p-6 flex flex-col items-center text-center gap-4">
                  {/* TODO: replace with actual photos using next/image */}
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                    style={{ backgroundColor: i === 0 ? "#1A3557" : "#2563A8" }}
                    aria-label={`${name} photo placeholder`}
                  >
                    {name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p
                      className="font-bold text-base"
                      style={{ color: "#1A3557" }}
                    >
                      {name}
                    </p>
                    <p
                      className="text-xs font-semibold mt-0.5"
                      style={{ color: "#B8860B" }}
                    >
                      {role}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">{bio}</p>
                  </div>
                  {i === 0 && (
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full"
                      style={{ backgroundColor: "#D6E4F7", color: "#1A3557" }}
                    >
                      Founder &amp; Director
                    </span>
                  )}
                </article>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "#1A3557" }}
        aria-labelledby="values-heading"
      >
        <div className="max-w-5xl mx-auto">
          <FadeSection className="text-center mb-14">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-2"
              style={{ color: "#B8860B" }}
            >
              What Drives Us
            </p>
            <h2
              id="values-heading"
              className="text-3xl sm:text-4xl font-extrabold text-white"
            >
              Our Core Values
            </h2>
          </FadeSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }, i) => (
              <FadeSection key={title} delay={i * 0.1}>
                <div className="bg-white/10 border border-white/20 rounded-xl p-6 text-center flex flex-col items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#B8860B" }}
                    aria-hidden="true"
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-white">{title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {description}
                  </p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#D6E4F7" }}>
        <div className="max-w-2xl mx-auto text-center">
          <FadeSection>
            <h2
              className="text-2xl sm:text-3xl font-extrabold mb-4"
              style={{ color: "#1A3557" }}
            >
              Ready to work with experts you can trust?
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold text-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold"
              style={{ backgroundColor: "#B8860B", color: "#fff" }}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Book Free Consultation
            </Link>
          </FadeSection>
        </div>
      </section>
    </>
  );
}
