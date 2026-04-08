"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileText } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
      style={{ backgroundColor: "#1A3557" }}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-white font-bold text-lg shrink-0"
          aria-label="Tanya Income Tax & GST Solutions — Home"
        >
          <FileText className="w-6 h-6 text-gold" aria-hidden="true" />
          <span className="hidden sm:block leading-tight">
            Tanya Tax &amp; GST
          </span>
          <span className="sm:hidden leading-tight">Tanya Tax</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6 list-none" role="list">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-sm font-medium transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1 py-0.5 ${
                  pathname === href ? "text-gold" : "text-white/90"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA button + hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gold"
            style={{ backgroundColor: "#B8860B", color: "#fff" }}
            aria-label="Get a free consultation"
          >
            Free Consultation
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-white/10"
          style={{ backgroundColor: "#1A3557" }}
        >
          <ul className="flex flex-col px-4 py-3 gap-1 list-none" role="list">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`block py-2 px-3 rounded-lg text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    pathname === href ? "text-gold bg-white/10" : "text-white/90"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                href="/contact"
                className="block py-2 px-3 rounded-lg text-sm font-semibold text-center"
                style={{ backgroundColor: "#B8860B", color: "#fff" }}
              >
                Free Consultation
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
