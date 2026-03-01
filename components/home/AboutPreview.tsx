"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

const highlights = [
  "Customized menus for every occasion",
  "Backup arrangements for extra guests",
  "Professional, uniformed serving staff",
  "On-time delivery guaranteed",
  "24-hour availability for inquiries",
  "Transparent and reasonable pricing",
];

export default function AboutPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-[480px] rounded-3xl overflow-hidden shadow-float">
              <Image
                src="https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80"
                alt="Thanshika Catering Team at Work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-card p-5 border border-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
                <div>
                  <p className="font-playfair font-bold text-2xl text-primary">4.9</p>
                  <p className="font-inter text-xs text-gray-500">from 106 Reviews</p>
                </div>
              </div>
            </motion.div>

            {/* Experience Tag */}
            <div className="absolute top-6 left-6 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold font-inter">
              Chennai&apos;s Best Catering
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-5 leading-tight">
              We Serve with{" "}
              <span className="gold-gradient-text">Passion</span> &amp; Quality
            </h2>
            <p className="text-gray-600 font-inter leading-relaxed mb-4">
              Thanshika Catering Services is a premier catering brand in Chennai,
              renowned for our exceptional quality, generous quantities, and
              reasonable pricing. Based in Kattupakkam, we proudly serve families
              and businesses across the city.
            </p>
            <p className="text-gray-600 font-inter leading-relaxed mb-6">
              From intimate housewarmings to grand wedding receptions, we bring the
              same dedication and professionalism to every event. Our 4.9-star
              rating across 106+ reviews speaks for itself.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <FiCheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-inter text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-semibold font-inter hover:bg-primary-dark transition-all duration-300 hover:-translate-y-0.5 shadow-green"
            >
              Learn More About Us
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
