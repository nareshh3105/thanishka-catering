"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const highlights = [
  {
    name: "Ven Pongal",
    description: "Traditional South Indian breakfast specialty with ghee and pepper",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
    tag: "Bestseller",
    tagColor: "bg-accent",
  },
  {
    name: "Sambar",
    description: "Aromatic lentil soup with fresh vegetables — guests always ask for more",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&q=80",
    tag: "Most Loved",
    tagColor: "bg-primary",
  },
  {
    name: "Biryani",
    description: "Fragrant Seeraga Samba biryani with choice of veg or non-veg",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    tag: "Specialty",
    tagColor: "bg-red-500",
  },
  {
    name: "Payasam",
    description: "Rich and creamy traditional South Indian dessert for every occasion",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=80",
    tag: "Sweet Special",
    tagColor: "bg-pink-500",
  },
];

export default function MenuHighlights() {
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
            Featured Dishes
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Crowd Favourites from{" "}
            <span className="gold-gradient-text">Our Menu</span>
          </h2>
          <p className="text-gray-500 font-inter max-w-2xl mx-auto">
            These dishes consistently earn praise from our clients&apos; guests.
            Crafted with authentic recipes and the finest ingredients.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-card card-hover cursor-pointer"
            >
              <div className="relative h-64">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Tag */}
              <span
                className={`absolute top-4 right-4 ${item.tagColor} text-white text-xs font-bold font-inter px-3 py-1 rounded-full`}
              >
                {item.tag}
              </span>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-playfair text-xl font-bold text-white mb-1">
                  {item.name}
                </h3>
                <p className="text-white/75 font-inter text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-primary text-primary font-bold font-inter text-lg hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
          >
            View Full Menu
            <FiArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
