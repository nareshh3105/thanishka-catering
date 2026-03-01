"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { GALLERY_IMAGES } from "@/lib/data";

export default function GalleryPreview() {
  const preview = GALLERY_IMAGES.slice(0, 6);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block text-accent font-inter font-semibold text-sm uppercase tracking-wider mb-3">
            Our Work
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Glimpse of Our{" "}
            <span className="gradient-text">Culinary Excellence</span>
          </h2>
          <p className="text-gray-500 font-inter max-w-xl mx-auto">
            A visual showcase of our food, event setups, and the joy we bring to
            every celebration.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {preview.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl shadow-card ${
                i === 0 ? "col-span-2 md:col-span-1 row-span-2" : ""
              }`}
              style={{ height: i === 0 ? "420px" : "200px" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-white font-inter text-sm font-semibold bg-black/30 px-3 py-1 rounded-full">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold font-inter text-base hover:bg-primary-dark transition-all duration-300 hover:-translate-y-1 shadow-green"
          >
            View Full Gallery
            <FiArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
