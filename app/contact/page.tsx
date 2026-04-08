"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

// ─── Schema ──────────────────────────────────────────────────────────────────

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

const services = [
  "GST Registration",
  "GST Return Filing",
  "Income Tax Filing (ITR)",
  "TDS / TCS Compliance",
  "Business Accounting",
  "New Business Registration",
  "Tax Planning & Advisory",
  "Payroll Management",
  "Corporate Compliance & ROC",
  "Tax Notice Resolution",
  "Other",
];

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Enter a valid email address"),
  address: z.string().optional(),
  state: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z
    .string()
    .max(500, "Message must not exceed 500 characters")
    .optional(),
  preferredTime: z.enum(["Morning", "Afternoon", "Evening"] as const, {
    error: "Please select a preferred contact time",
  }),
});

type ContactFormData = z.infer<typeof contactSchema>;

// ─── Form Component ───────────────────────────────────────────────────────────

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const messageValue = watch("message", "");

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or call us directly.");
    }
  };

  const inputCls =
    "w-full px-4 py-2.5 rounded-md border text-sm text-gray-800 placeholder-gray-400 outline-none transition-colors focus:ring-2 focus:ring-blue-500";
  const inputStyle = { borderColor: "#CBD5E1" };
  const labelCls = "block text-sm font-semibold mb-1.5 text-gray-700";
  const errorCls = "text-xs text-red-600 mt-1";

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 gap-4">
        <CheckCircle2 className="w-16 h-16 text-green-500" aria-hidden="true" />
        <h3 className="text-xl font-bold text-gray-800">Message Sent Successfully!</h3>
        <p className="text-gray-600 max-w-sm">
          Thank you for reaching out. Our team will contact you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors hover:opacity-90"
          style={{ backgroundColor: "#1A3557" }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form">
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2 mb-6 p-4 rounded-lg bg-red-50 border border-red-200"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 text-red-600 shrink-0" />
          <p className="text-sm text-red-700">{errorMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className={labelCls}>
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Rajesh Kumar"
            className={inputCls}
            style={inputStyle}
            aria-required="true"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p id="fullName-error" className={errorCls} role="alert">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Mobile */}
        <div>
          <label htmlFor="mobile" className={labelCls}>
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            id="mobile"
            type="tel"
            placeholder="9876543210"
            inputMode="numeric"
            maxLength={10}
            className={inputCls}
            style={inputStyle}
            aria-required="true"
            aria-invalid={!!errors.mobile}
            aria-describedby={errors.mobile ? "mobile-error" : undefined}
            {...register("mobile")}
          />
          {errors.mobile && (
            <p id="mobile-error" className={errorCls} role="alert">
              {errors.mobile.message}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="mb-5">
        <label htmlFor="email" className={labelCls}>
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="rajesh@example.com"
          className={inputCls}
          style={inputStyle}
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className={errorCls} role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Address */}
      <div className="mb-5">
        <label htmlFor="address" className={labelCls}>
          Address <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          id="address"
          type="text"
          placeholder="Your city / area"
          className={inputCls}
          style={inputStyle}
          {...register("address")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
        {/* State */}
        <div>
          <label htmlFor="state" className={labelCls}>
            State <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <select
            id="state"
            className={inputCls + " bg-white"}
            style={inputStyle}
            {...register("state")}
          >
            <option value="">Select state</option>
            {indianStates.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Service */}
        <div>
          <label htmlFor="service" className={labelCls}>
            Service Required <span className="text-red-500">*</span>
          </label>
          <select
            id="service"
            className={inputCls + " bg-white"}
            style={inputStyle}
            aria-required="true"
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "service-error" : undefined}
            {...register("service")}
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="service-error" className={errorCls} role="alert">
              {errors.service.message}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="mb-5">
        <label htmlFor="message" className={labelCls}>
          Message{" "}
          <span className="text-gray-400 font-normal">(optional, max 500 chars)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Describe your requirement or ask a question..."
          className={inputCls + " resize-none"}
          style={inputStyle}
          aria-describedby="message-count"
          {...register("message")}
        />
        <p id="message-count" className="text-xs text-gray-400 mt-1 text-right">
          {messageValue?.length ?? 0} / 500
        </p>
        {errors.message && (
          <p className={errorCls} role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Preferred Contact Time */}
      <fieldset className="mb-7">
        <legend className={labelCls}>
          Preferred Contact Time <span className="text-red-500">*</span>
        </legend>
        <div
          className="flex flex-wrap gap-4 mt-1"
          role="radiogroup"
          aria-required="true"
        >
          {(["Morning", "Afternoon", "Evening"] as const).map((t) => (
            <label
              key={t}
              className="flex items-center gap-2 cursor-pointer text-sm text-gray-700"
            >
              <input
                type="radio"
                value={t}
                className="accent-blue-600 w-4 h-4"
                aria-label={`Preferred contact time: ${t}`}
                {...register("preferredTime")}
              />
              <span>
                {t === "Morning" && "Morning (10AM – 1PM)"}
                {t === "Afternoon" && "Afternoon (1PM – 4PM)"}
                {t === "Evening" && "Evening (4PM – 7PM)"}
              </span>
            </label>
          ))}
        </div>
        {errors.preferredTime && (
          <p className={errorCls} role="alert">
            {errors.preferredTime.message}
          </p>
        )}
      </fieldset>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg font-bold text-sm text-white transition-opacity disabled:opacity-70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold"
        style={{ backgroundColor: "#B8860B" }}
        aria-label="Submit contact form"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* Hero */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 text-white"
        style={{
          background: "linear-gradient(135deg, #0F2033 0%, #1A3557 55%, #1e4a7a 100%)",
        }}
        aria-labelledby="contact-hero-heading"
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold uppercase tracking-widest mb-3"
            style={{ color: "#B8860B" }}
          >
            Get In Touch
          </motion.p>
          <motion.h1
            id="contact-hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-5xl font-extrabold mb-3"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-white/75 text-lg"
          >
            We&apos;ll respond within 24 hours. Mon – Sat, 10 AM – 7 PM.
          </motion.p>
        </div>
      </section>

      {/* Two-column content */}
      <section
        ref={ref}
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
        aria-label="Contact form and information"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form column — 3/5 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-3 bg-white p-8 card-shadow"
          >
            <h2
              className="text-2xl font-extrabold mb-2"
              style={{ color: "#1A3557" }}
            >
              Send Us a Message
            </h2>
            <p className="text-sm text-gray-500 mb-8">
              Fields marked <span className="text-red-500">*</span> are required.
            </p>
            <ContactForm />
          </motion.div>

          {/* Info column — 2/5 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Contact details card */}
            <div className="bg-white p-6 card-shadow">
              <h3
                className="font-bold text-lg mb-5"
                style={{ color: "#1A3557" }}
              >
                Contact Information
              </h3>
              <ul className="space-y-4 list-none">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 mt-0.5 shrink-0"
                    style={{ color: "#B8860B" }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                      Office Address
                    </p>
                    {/* TODO: replace with actual office address */}
                    <p className="text-sm text-gray-700">
                      123, Sector 5, Vasundhara,
                      <br />
                      Ghaziabad, Uttar Pradesh 201012
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 mt-0.5 shrink-0"
                    style={{ color: "#B8860B" }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                      Phone / WhatsApp
                    </p>
                    {/* TODO: replace with actual phone number */}
                    <a
                      href="tel:+919999999999"
                      className="text-sm text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      +91 99999 99999
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 mt-0.5 shrink-0"
                    style={{ color: "#B8860B" }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                      Email
                    </p>
                    {/* TODO: replace with actual email address */}
                    <a
                      href="mailto:info@tanyataxsolutions.com"
                      className="text-sm text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      info@tanyataxsolutions.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 mt-0.5 shrink-0"
                    style={{ color: "#B8860B" }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">
                      Business Hours
                    </p>
                    <p className="text-sm text-gray-700">
                      Monday – Saturday
                      <br />
                      10:00 AM – 7:00 PM
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* WhatsApp CTA */}
            {/* TODO: replace with actual WhatsApp number */}
            <a
              href="https://wa.me/919999999999?text=Hello%2C%20I%20need%20help%20with%20tax%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-bold text-white text-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-400"
              style={{ backgroundColor: "#25D366" }}
              aria-label="Chat with us on WhatsApp"
            >
              <svg
                className="w-6 h-6 fill-white"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>

            {/* Map embed placeholder */}
            <div className="rounded-xl overflow-hidden card-shadow">
              <div
                className="h-52 flex items-center justify-center text-center p-6"
                style={{ backgroundColor: "#D6E4F7" }}
                aria-label="Map placeholder"
              >
                {/* TODO: replace with actual Google Maps embed iframe */}
                <div>
                  <MapPin
                    className="w-10 h-10 mx-auto mb-2"
                    style={{ color: "#1A3557" }}
                    aria-hidden="true"
                  />
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#1A3557" }}
                  >
                    Google Maps Embed
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Replace this with an &lt;iframe&gt; from Google Maps
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
