"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Proprietor, RK Enterprises",
    location: "Ghaziabad",
    rating: 5,
    text: "Tanya Tax has been handling our GST filings for 3 years. Never a single penalty or delay. Highly professional team — they explain everything clearly.",
  },
  {
    name: "Priya Sharma",
    role: "Salaried Professional",
    location: "Noida",
    rating: 5,
    text: "I had a complicated ITR with multiple income sources. Sanjeev ji handled it perfectly and saved me over ₹40,000 in tax. Excellent service!",
  },
  {
    name: "Amit Agarwal",
    role: "Director, Agarwal Exports Pvt. Ltd.",
    location: "Delhi NCR",
    rating: 5,
    text: "From ROC filings to payroll management, they handle everything. It feels like having an in-house finance team at a fraction of the cost.",
  },
  {
    name: "Sunita Verma",
    role: "Small Business Owner",
    location: "Indirapuram",
    rating: 5,
    text: "Very responsive on WhatsApp, transparent pricing, and always on top of GST deadlines. I recommended them to all my business friends.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [inView]);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
    }),
  };

  return (
    <section
      ref={ref}
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#1A3557" }}
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-sm font-semibold uppercase tracking-widest mb-2"
          style={{ color: "#B8860B" }}
        >
          Client Stories
        </motion.p>
        <motion.h2
          id="testimonials-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-3xl sm:text-4xl font-extrabold text-white mb-12"
        >
          What Our Clients Say
        </motion.h2>

        {/* Carousel */}
        <div className="relative overflow-hidden" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="bg-white rounded-2xl p-8 sm:p-10 text-left shadow-xl"
            >
              <StarRating rating={testimonials[current].rating} />
              <blockquote className="mt-4 mb-6 text-base sm:text-lg text-gray-700 leading-relaxed italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                {/* Avatar placeholder */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: "#2563A8" }}
                  aria-hidden="true"
                >
                  {testimonials[current].name[0]}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: "#1A3557" }}>
                    {testimonials[current].name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {testimonials[current].role} &bull;{" "}
                    {testimonials[current].location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Testimonials">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    i === current ? "w-6 bg-gold" : "w-2 bg-white/30"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
