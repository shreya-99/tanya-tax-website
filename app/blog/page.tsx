"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Tag, Search, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

// ─── Static data (in a real app this comes from getAllPosts()) ────────────────

const allPosts = [
  {
    slug: "gst-registration-guide",
    title: "Complete Guide to GST Registration in India (2025)",
    excerpt:
      "Everything you need to know about GST registration — eligibility, documents, process, and common mistakes to avoid.",
    date: "2025-03-15",
    dateFormatted: "March 15, 2025",
    category: "GST",
    readTime: "8 min read",
    author: "Sanjeev Yadav",
  },
  {
    slug: "itr-filing-checklist",
    title: "ITR Filing Checklist 2025-26: Don't Miss These Documents",
    excerpt:
      "A comprehensive checklist of documents and steps required for accurate Income Tax Return filing for FY 2024-25.",
    date: "2025-04-01",
    dateFormatted: "April 1, 2025",
    category: "Income Tax",
    readTime: "6 min read",
    author: "Sanjeev Yadav",
  },
  {
    slug: "new-business-registration",
    title: "How to Register a New Business in India: Step-by-Step",
    excerpt:
      "From choosing the right business structure to final registration — a complete guide for first-time entrepreneurs.",
    date: "2025-02-20",
    dateFormatted: "February 20, 2025",
    category: "Corporate",
    readTime: "10 min read",
    author: "Sanjeev Yadav",
  },
];

const categories = ["All", "GST", "Income Tax", "Payroll", "Corporate", "Government Schemes"];
const PAGE_SIZE = 9;

const categoryColor: Record<string, string> = {
  GST: "#D6E4F7",
  "Income Tax": "#FEF9C3",
  Payroll: "#DCFCE7",
  Corporate: "#FAE8FF",
  "Government Schemes": "#FFE4E6",
};

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return allPosts.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };
  const handleSearch = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 text-white"
        style={{
          background: "linear-gradient(135deg, #0F2033 0%, #1A3557 55%, #1e4a7a 100%)",
        }}
        aria-labelledby="blog-heading"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold uppercase tracking-widest mb-3"
            style={{ color: "#B8860B" }}
          >
            Knowledge Hub
          </motion.p>
          <motion.h1
            id="blog-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold mb-3"
          >
            Tax &amp; GST Insights
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/75 text-lg"
          >
            Expert articles on GST, income tax, payroll, and corporate compliance.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {/* Category tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => handleCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                  activeCategory === cat
                    ? "text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                style={
                  activeCategory === cat
                    ? { backgroundColor: "#1A3557" }
                    : {}
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border text-sm outline-none transition-colors focus:ring-2 focus:ring-blue-500"
              style={{ borderColor: "#CBD5E1" }}
              aria-label="Search blog posts"
            />
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 min-h-64" aria-live="polite">
        <div className="max-w-7xl mx-auto">
          {paginated.length === 0 ? (
            <div className="text-center py-20 text-gray-500">
              <p className="text-lg font-semibold">No articles found.</p>
              <p className="text-sm mt-1">Try a different search or category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginated.map(({ slug, title, excerpt, dateFormatted, category, readTime, author }, i) => (
                <motion.article
                  key={slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="bg-white card-shadow overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-200"
                >
                  {/* Cover placeholder */}
                  <div
                    className="h-44 flex items-center justify-center text-5xl font-bold"
                    style={{ backgroundColor: categoryColor[category] ?? "#D6E4F7" }}
                    aria-hidden="true"
                  >
                    <span style={{ color: "#1A3557" }}>{category[0]}</span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: categoryColor[category] ?? "#D6E4F7",
                          color: "#1A3557",
                        }}
                      >
                        <Tag className="w-3 h-3" aria-hidden="true" />
                        {category}
                      </span>
                      <span className="text-xs text-gray-400">{readTime}</span>
                    </div>

                    <h2 className="font-bold text-base mb-2 leading-snug" style={{ color: "#1A3557" }}>
                      {title}
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">
                      {excerpt}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {dateFormatted}
                      </div>
                      <Link
                        href={`/blog/${slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded"
                        style={{ color: "#2563A8" }}
                        aria-label={`Read ${title}`}
                      >
                        Read More
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 mt-12" aria-label="Pagination">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors disabled:opacity-40 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  aria-label={`Page ${n}`}
                  aria-current={n === page ? "page" : undefined}
                  className={`w-9 h-9 rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                    n === page
                      ? "text-white"
                      : "hover:bg-gray-100 text-gray-600"
                  }`}
                  style={n === page ? { backgroundColor: "#1A3557" } : {}}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-9 h-9 rounded-full flex items-center justify-center border transition-colors disabled:opacity-40 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
