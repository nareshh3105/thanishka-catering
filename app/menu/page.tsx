"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FiStar, FiArrowRight } from "react-icons/fi";
import { MENU_CATEGORIES } from "@/lib/data";
import QuoteSection from "@/components/home/QuoteSection";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("breakfast");
  const category = MENU_CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 pb-16 bg-hero-gradient overflow-hidden">
        <div className="container-custom relative z-10 text-center">
          <span className="inline-block text-accent-light font-inter text-sm font-semibold uppercase tracking-wider mb-4">
            Explore Our Menu
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-5">
            Our Catering Menu
          </h1>
          <p className="text-white/75 font-inter text-lg max-w-2xl mx-auto">
            Authentic South Indian cuisine crafted with fresh ingredients.
            Customizable for any event and dietary requirement.
          </p>
        </div>
      </section>

      {/* Menu Tabs */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-inter font-semibold text-sm transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-primary text-white shadow-green"
                    : "bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-center mb-8">
                <span className="text-4xl">{category.icon}</span>
                <h2 className="font-playfair text-2xl md:text-3xl font-bold text-gray-900 mt-2">
                  {category.name}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {category.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className={`relative p-5 rounded-2xl border-2 text-center transition-all duration-300 hover:-translate-y-1 ${
                      item.highlight
                        ? "bg-primary text-white border-primary shadow-green"
                        : "bg-white text-gray-800 border-gray-100 shadow-card hover:border-primary/30"
                    }`}
                  >
                    {item.highlight && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                        <FiStar className="w-3 h-3 text-white fill-white" />
                      </div>
                    )}
                    <p
                      className={`font-playfair font-semibold text-base ${
                        item.highlight ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {item.name}
                    </p>
                    {item.highlight && (
                      <span className="text-white/75 text-xs font-inter mt-1 block">
                        Bestseller
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Note */}
          <div className="mt-12 p-6 rounded-2xl bg-accent/10 border border-accent/20 text-center">
            <p className="text-gray-700 font-inter text-sm mb-2">
              <strong className="text-accent-dark">
                Menu items are fully customizable.
              </strong>{" "}
              We create personalized menus based on your event, guest count,
              budget and preferences.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-3 text-primary font-semibold font-inter text-sm hover:gap-3 transition-all duration-300"
            >
              Request Custom Menu
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* All Menus Overview */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">
              Complete Menu{" "}
              <span className="gradient-text">At a Glance</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MENU_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-2xl p-6 shadow-card border border-gray-100 hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{cat.icon}</span>
                  <h3 className="font-playfair text-xl font-bold text-gray-900">
                    {cat.name}
                  </h3>
                </div>
                <ul className="space-y-1.5">
                  {cat.items.slice(0, 5).map((item) => (
                    <li
                      key={item.name}
                      className={`font-inter text-sm flex items-center gap-2 ${
                        item.highlight
                          ? "text-primary font-semibold"
                          : "text-gray-600"
                      }`}
                    >
                      {item.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      )}
                      {item.name}
                    </li>
                  ))}
                  {cat.items.length > 5 && (
                    <li className="text-gray-400 font-inter text-xs mt-1">
                      +{cat.items.length - 5} more items...
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
