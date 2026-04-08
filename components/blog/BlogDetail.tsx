"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Post, PostMeta } from "@/lib/blog";
import {
  Calendar,
  User,
  Tag,
  Link2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

// ─── Table of Contents ────────────────────────────────────────────────────────

interface TocItem {
  id: string;
  text: string;
  level: number;
}

function extractHeadings(content: string): TocItem[] {
  const regex = /^(#{2,3})\s+(.+)$/gm;
  const items: TocItem[] = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
    items.push({ id, text, level });
  }
  return items;
}

function TableOfContents({ headings }: { headings: TocItem[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0% -70% 0%" }
    );
    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="hidden lg:block sticky top-24 bg-white card-shadow p-5 rounded-xl w-64 shrink-0 self-start max-h-[calc(100vh-8rem)] overflow-y-auto"
    >
      <p className="font-bold text-sm mb-3" style={{ color: "#1A3557" }}>
        Contents
      </p>
      <ul className="space-y-1 list-none">
        {headings.map(({ id, text, level }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`block text-xs py-1 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                level === 3 ? "pl-4" : "pl-0"
              } ${
                active === id
                  ? "font-semibold"
                  : "text-gray-500 hover:text-gray-800"
              }`}
              style={active === id ? { color: "#2563A8" } : {}}
              aria-current={active === id ? "location" : undefined}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ─── Social Share ─────────────────────────────────────────────────────────────

function SocialShare({ title, slug }: { title: string; slug: string }) {
  // TODO: replace with actual domain
  const url = `https://tanyataxsolutions.com/blog/${slug}`;
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-sm font-semibold text-gray-600">Share:</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(title + " " + url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Share on WhatsApp"
      >
        <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        WhatsApp
      </a>

      <a
        href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        style={{ backgroundColor: "#0A66C2" }}
        aria-label="Share on LinkedIn"
      >
        <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
        LinkedIn
      </a>

      <button
        onClick={copyLink}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
        style={{ backgroundColor: "#F2F4F7", color: "#1E2D3D" }}
        aria-label="Copy link"
      >
        <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
        {copied ? "Copied!" : "Copy Link"}
      </button>
    </div>
  );
}

// ─── MDX component overrides (adds IDs to headings for TOC) ──────────────────

function heading(level: 2 | 3) {
  const Tag = `h${level}` as "h2" | "h3";
  const sizeClass = level === 2 ? "text-2xl font-bold mt-10 mb-4" : "text-xl font-semibold mt-8 mb-3";
  return function Heading({ children }: { children?: React.ReactNode }) {
    const text = String(children ?? "");
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
    return (
      <Tag
        id={id}
        className={`${sizeClass} scroll-mt-24`}
        style={{ color: "#1A3557" }}
      >
        {children}
      </Tag>
    );
  };
}

const mdxComponents = {
  h2: heading(2),
  h3: heading(3),
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="text-gray-700 leading-relaxed mb-5 text-base">{children}</p>
  ),
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="list-disc pl-6 mb-5 space-y-1 text-gray-700">{children}</ul>
  ),
  ol: ({ children }: { children?: React.ReactNode }) => (
    <ol className="list-decimal pl-6 mb-5 space-y-1 text-gray-700">{children}</ol>
  ),
  li: ({ children }: { children?: React.ReactNode }) => (
    <li className="text-base leading-relaxed">{children}</li>
  ),
  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong className="font-bold" style={{ color: "#1A3557" }}>
      {children}
    </strong>
  ),
  blockquote: ({ children }: { children?: React.ReactNode }) => (
    <blockquote
      className="border-l-4 pl-5 py-2 my-6 italic text-gray-600 bg-blue-50 rounded-r-lg"
      style={{ borderColor: "#2563A8" }}
    >
      {children}
    </blockquote>
  ),
  code: ({ children }: { children?: React.ReactNode }) => (
    <code className="bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">
      {children}
    </code>
  ),
  a: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
    <a
      href={href}
      className="underline hover:no-underline"
      style={{ color: "#2563A8" }}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
};

// ─── Main Component ───────────────────────────────────────────────────────────

interface BlogDetailProps {
  post: Post;
  related: PostMeta[];
}

export default function BlogDetail({ post, related }: BlogDetailProps) {
  const headings = extractHeadings(post.content);
  const dateFormatted = new Date(post.date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {/* Hero */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 text-white"
        style={{
          background: "linear-gradient(135deg, #0F2033 0%, #1A3557 55%, #1e4a7a 100%)",
        }}
        aria-label="Article header"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Link
              href="/blog"
              className="text-white/60 text-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
            >
              Blog
            </Link>
            <span className="text-white/40">/</span>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "#D6E4F7", color: "#1A3557" }}
            >
              {post.category}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" aria-hidden="true" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              {dateFormatted}
            </span>
            {post.readTime && (
              <span className="flex items-center gap-1.5">
                <Tag className="w-4 h-4" aria-hidden="true" />
                {post.readTime}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Content area */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex gap-10 items-start">
          {/* TOC (sticky, desktop) */}
          <TableOfContents headings={headings} />

          {/* Article */}
          <article className="flex-1 min-w-0" aria-label={post.title}>
            <div className="bg-white card-shadow p-8 rounded-xl prose-article">
              {/* @ts-ignore — MDXRemote works in RSC context */}
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>

            {/* Share */}
            <div className="mt-8 p-6 bg-white card-shadow rounded-xl">
              <SocialShare title={post.title} slug={post.slug} />
            </div>

            {/* Author */}
            <div className="mt-6 p-6 bg-white card-shadow rounded-xl flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0"
                style={{ backgroundColor: "#1A3557" }}
                aria-label="Sanjeev Yadav author photo placeholder"
              >
                SY
              </div>
              <div>
                <p className="font-bold" style={{ color: "#1A3557" }}>
                  Sanjeev Yadav
                </p>
                <p
                  className="text-xs font-semibold mb-1"
                  style={{ color: "#B8860B" }}
                >
                  GST Advocate &amp; Senior Accountant
                </p>
                <p className="text-sm text-gray-600">
                  With 30+ years of experience in taxation and GST advocacy,
                  Sanjeev Yadav writes practical guides to help businesses and
                  individuals navigate India&apos;s tax landscape.
                </p>
              </div>
            </div>

            {/* Bottom CTA */}
            <div
              className="mt-6 p-8 rounded-xl text-center"
              style={{ backgroundColor: "#D6E4F7" }}
            >
              <CheckCircle2
                className="w-10 h-10 mx-auto mb-3"
                style={{ color: "#1A3557" }}
                aria-hidden="true"
              />
              <h3
                className="text-xl font-extrabold mb-2"
                style={{ color: "#1A3557" }}
              >
                Need help with this?
              </h3>
              <p className="text-gray-600 text-sm mb-5 max-w-sm mx-auto">
                Our experts handle everything for you — accurately and on time.
                Get a free consultation today.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm text-white transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold"
                style={{ backgroundColor: "#B8860B" }}
              >
                Contact Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Related posts */}
            {related.length > 0 && (
              <div className="mt-12">
                <h2
                  className="text-2xl font-extrabold mb-6"
                  style={{ color: "#1A3557" }}
                >
                  Related Articles
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {related.map(({ slug, title, excerpt, date, category }) => (
                    <article
                      key={slug}
                      className="bg-white card-shadow overflow-hidden hover:-translate-y-1 transition-transform duration-200"
                    >
                      <div
                        className="h-28 flex items-center justify-center text-4xl font-bold"
                        style={{ backgroundColor: "#D6E4F7" }}
                        aria-hidden="true"
                      >
                        <span style={{ color: "#1A3557" }}>{category[0]}</span>
                      </div>
                      <div className="p-4">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "#B8860B" }}
                        >
                          {category}
                        </span>
                        <h3
                          className="font-bold text-sm mt-1 mb-2 leading-snug"
                          style={{ color: "#1A3557" }}
                        >
                          {title}
                        </h3>
                        <Link
                          href={`/blog/${slug}`}
                          className="text-xs font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded"
                          style={{ color: "#2563A8" }}
                          aria-label={`Read ${title}`}
                        >
                          Read More →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
