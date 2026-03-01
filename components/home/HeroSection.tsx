"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiPhone, FiMessageSquare } from "react-icons/fi";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi";
import { BUSINESS } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85"
          alt="Premium Catering Background"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary/85 to-primary/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-1/3 w-48 h-48 rounded-full bg-white/5 blur-2xl animate-pulse-slow" />

      {/* Content */}
      <div className="container-custom relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-sm font-inter font-medium mb-6"
          >
            <HiOutlineSparkles className="w-4 h-4 text-accent-light" />
            Chennai&apos;s Trusted Catering Service
            <span className="flex items-center gap-1 text-accent-light font-bold">
              <FaStar className="w-3.5 h-3.5" />
              4.9
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
          >
            Professional Catering
            <br />
            <span className="text-accent-light">with Quality, Quantity</span>
            <br />
            &amp; Perfection
          </motion.h1>

          {/* Tamil Name */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/70 font-inter text-lg mb-6"
          >
            தன்ஷிகா கேட்டரிங் சேர்விசஸ்
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/80 font-inter text-base md:text-lg leading-relaxed mb-8 max-w-2xl"
          >
            Specialists in Wedding, Housewarming &amp; Reception catering across
            Chennai. Customized menus, professional staff, and backup
            arrangements — because your event deserves nothing less.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <a
              href={BUSINESS.phoneLink}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-primary font-bold font-inter text-base hover:bg-gray-100 transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
            >
              <FiPhone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href={BUSINESS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-green-500 text-white font-bold font-inter text-base hover:bg-green-400 transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
            >
              <FaWhatsapp className="w-5 h-5" />
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-white/70 text-white font-bold font-inter text-base hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <FiMessageSquare className="w-5 h-5" />
              Get Free Quote
            </Link>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            {[
              { icon: "⭐", label: "4.9 Rating", sub: "106 Reviews" },
              { icon: "🕐", label: "24/7 Service", sub: "Always Available" },
              { icon: "👨‍🍳", label: "Pro Staff", sub: "Trained Team" },
              { icon: "🍽️", label: "Custom Menu", sub: "Any Preference" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <span className="text-xl">{badge.icon}</span>
                <div>
                  <p className="text-white font-bold font-inter text-sm leading-none">
                    {badge.label}
                  </p>
                  <p className="text-white/60 font-inter text-xs">{badge.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs font-inter">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
