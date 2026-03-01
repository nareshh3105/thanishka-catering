"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiArrowRight, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS } from "@/lib/data";

export default function QuoteSection() {
  return (
    <section className="py-20 bg-section-gradient">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gold-gradient p-10 md:p-16 text-center shadow-gold"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 translate-y-1/3 -translate-x-1/3" />

          <div className="relative z-10">
            <span className="inline-block text-white/80 font-inter font-semibold text-sm uppercase tracking-wider mb-4">
              Limited Slots Available
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Get Your Free Catering Quote Today
            </h2>
            <p className="text-white/85 font-inter text-base md:text-lg max-w-2xl mx-auto mb-8">
              Tell us about your event and we&apos;ll create a customized
              catering package that fits your budget and tastes. No obligation,
              completely free.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="flex items-center gap-2 px-8 py-4 rounded-full bg-white text-accent-dark font-bold font-inter text-base hover:bg-gray-100 transition-all duration-300 hover:-translate-y-1 shadow-lg w-full sm:w-auto justify-center"
              >
                Get Instant Quote
                <FiArrowRight className="w-5 h-5" />
              </Link>
              <a
                href={BUSINESS.phoneLink}
                className="flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-bold font-inter text-base hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <FiPhone className="w-5 h-5" />
                {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-full bg-green-600 text-white font-bold font-inter text-base hover:bg-green-700 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <FaWhatsapp className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
