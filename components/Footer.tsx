import Link from "next/link";
import { FileText, MapPin, Phone, Mail, Clock } from "lucide-react";

const services = [
  "GST Registration & Filing",
  "Income Tax Filing (ITR)",
  "TDS/TCS Compliance",
  "Business Accounting",
  "New Business Registration",
  "Tax Planning & Advisory",
  "Payroll Management",
  "Corporate Compliance & ROC",
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// TODO: replace WhatsApp URL with actual number
const WHATSAPP_URL = "https://wa.me/919999999999";
// TODO: replace LinkedIn URL with actual profile
const LINKEDIN_URL = "https://linkedin.com/company/tanya-tax-solutions";
// TODO: replace Facebook URL with actual page
const FACEBOOK_URL = "https://facebook.com/tanyataxsolutions";

export default function Footer() {
  return (
    <footer
      className="text-white/80"
      style={{ backgroundColor: "#1A3557" }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand column */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-6 h-6 text-gold" aria-hidden="true" />
            <span className="font-bold text-white text-lg leading-tight">
              Tanya Income Tax
              <br />
              &amp; GST Solutions
            </span>
          </div>
          <p className="text-sm text-white/70 mb-4 leading-relaxed">
            Trusted tax and GST advisors serving Ghaziabad &amp; NCR with
            accuracy, integrity, and client-first service.
          </p>
          {/* Social icons */}
          <div className="flex gap-3" aria-label="Social media links">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="WhatsApp"
            >
              {/* WhatsApp SVG */}
              <svg
                className="w-5 h-5 fill-white"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="LinkedIn"
            >
              <svg
                className="w-5 h-5 fill-white"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Facebook"
            >
              <svg
                className="w-5 h-5 fill-white"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
            Our Services
          </h3>
          <ul className="space-y-2 list-none">
            {services.map((s) => (
              <li key={s}>
                <Link
                  href="/#services"
                  className="text-sm text-white/70 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="space-y-2 list-none">
            {quickLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-white/70 hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
            Contact Us
          </h3>
          <ul className="space-y-3 list-none">
            <li className="flex items-start gap-2 text-sm text-white/70">
              <MapPin
                className="w-4 h-4 mt-0.5 shrink-0 text-gold"
                aria-hidden="true"
              />
              {/* TODO: replace with actual office address */}
              <span>
                123, Sector 5, Vasundhara,
                <br />
                Ghaziabad, UP 201012
              </span>
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70">
              <Phone className="w-4 h-4 shrink-0 text-gold" aria-hidden="true" />
              {/* TODO: replace with actual phone number */}
              <a
                href="tel:+919999999999"
                className="hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
              >
                +91 99999 99999
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70">
              <Mail className="w-4 h-4 shrink-0 text-gold" aria-hidden="true" />
              {/* TODO: replace with actual email address */}
              <a
                href="mailto:info@tanyataxsolutions.com"
                className="hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
              >
                info@tanyataxsolutions.com
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm text-white/70">
              <Clock className="w-4 h-4 shrink-0 text-gold" aria-hidden="true" />
              <span>Mon – Sat: 10 AM – 7 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© 2026 Tanya Income Tax &amp; GST Solutions. All rights reserved.</p>
          <p>Designed for Ghaziabad &amp; NCR | Pan-India Service</p>
        </div>
      </div>
    </footer>
  );
}
