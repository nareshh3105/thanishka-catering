import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary-50">
      <div className="text-center px-4">
        <div className="text-8xl mb-6">🍽️</div>
        <h1 className="font-playfair text-6xl font-bold text-primary mb-4">
          404
        </h1>
        <h2 className="font-playfair text-2xl font-bold text-gray-800 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-500 font-inter mb-8 max-w-md mx-auto">
          Oops! This page seems to have gone missing from our menu. Let&apos;s
          get you back to the feast.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-bold font-inter hover:bg-primary-dark transition-all duration-300 hover:-translate-y-1 shadow-green"
        >
          <FiArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
