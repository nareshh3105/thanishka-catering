"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { REVIEWS, BUSINESS } from "@/lib/data";

export default function ReviewsCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % REVIEWS.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + REVIEWS.length) % REVIEWS.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const review = REVIEWS[current];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-3">
            Client Reviews
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients{" "}
            <span className="gradient-text">Say About Us</span>
          </h2>

          {/* Rating Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary-50 border border-primary/20 mt-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <FaStar key={i} className="w-5 h-5 text-accent" />
              ))}
            </div>
            <span className="font-playfair font-bold text-2xl text-primary">
              {BUSINESS.rating}
            </span>
            <span className="text-gray-500 font-inter text-sm">
              from {BUSINESS.reviewCount} reviews
            </span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 to-white border border-primary/10 shadow-card p-8 md:p-12 min-h-[280px]">
            <FaQuoteLeft className="absolute top-6 left-6 text-primary/10 w-14 h-14" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <FaStar key={i} className="w-5 h-5 text-accent" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-inter text-gray-700 text-lg md:text-xl leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Reviewer */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold font-inter text-lg">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-playfair font-bold text-gray-900 text-base">
                      {review.name}
                    </p>
                    <p className="text-gray-500 font-inter text-sm">
                      {review.event} • {review.date}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
              aria-label="Previous review"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-primary"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
              aria-label="Next review"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* All Reviews Grid (desktop) */}
        <div className="hidden lg:grid grid-cols-3 gap-5 mt-12">
          {REVIEWS.slice(0, 3).map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 bg-white rounded-2xl border border-gray-100 shadow-card"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <FaStar key={j} className="w-3.5 h-3.5 text-accent" />
                ))}
              </div>
              <p className="text-gray-600 font-inter text-sm italic mb-4 line-clamp-3">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">
                  {r.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                  <p className="text-gray-400 text-xs">{r.event}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
