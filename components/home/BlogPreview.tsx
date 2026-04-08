"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Tag } from "lucide-react";

const posts = [
  {
    slug: "gst-registration-guide",
    title: "Complete Guide to GST Registration in India (2025)",
    excerpt:
      "Everything you need to know about GST registration — eligibility, documents, process, and common mistakes to avoid.",
    date: "March 15, 2025",
    category: "GST",
    readTime: "8 min read",
  },
  {
    slug: "itr-filing-checklist",
    title: "ITR Filing Checklist 2025-26: Don't Miss These Documents",
    excerpt:
      "A comprehensive checklist of documents and steps required for accurate Income Tax Return filing for FY 2024-25.",
    date: "April 1, 2025",
    category: "Income Tax",
    readTime: "6 min read",
  },
  {
    slug: "new-business-registration",
    title: "How to Register a New Business in India: Step-by-Step",
    excerpt:
      "From choosing the right business structure to final registration — a complete guide for first-time entrepreneurs.",
    date: "February 20, 2025",
    category: "Corporate",
    readTime: "10 min read",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function BlogPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      aria-labelledby="blog-preview-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold uppercase tracking-widest mb-2"
              style={{ color: "#B8860B" }}
            >
              Knowledge Hub
            </motion.p>
            <motion.h2
              id="blog-preview-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-3xl sm:text-4xl font-extrabold"
              style={{ color: "#1A3557" }}
            >
              Latest Articles
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-navy rounded"
              style={{ color: "#1A3557" }}
            >
              View All Posts
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map(({ slug, title, excerpt, date, category, readTime }, i) => (
            <motion.article
              key={slug}
              custom={i}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              variants={fadeUp}
              className="bg-white card-shadow overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-200"
            >
              {/* Image placeholder */}
              <div
                className="h-44 flex items-center justify-center text-white/30 text-4xl font-bold"
                style={{ backgroundColor: "#D6E4F7" }}
                aria-hidden="true"
              >
                <span className="text-5xl" style={{ color: "#2563A8" }}>
                  {category[0]}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: "#D6E4F7", color: "#1A3557" }}
                  >
                    <Tag className="w-3 h-3" aria-hidden="true" />
                    {category}
                  </span>
                  <span className="text-xs text-gray-400">{readTime}</span>
                </div>

                <h3 className="font-bold text-base mb-2 leading-snug" style={{ color: "#1A3557" }}>
                  {title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">
                  {excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {date}
                  </div>
                  <Link
                    href={`/blog/${slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded"
                    style={{ color: "#2563A8" }}
                    aria-label={`Read more about ${title}`}
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
