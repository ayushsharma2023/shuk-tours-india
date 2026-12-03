"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { getOptimizedImageUrl } from "../lib/utils";

// ImageKit optimized hero images (with fallbacks)
const heroImagePaths = [
  "https://ik.imagekit.io/lnidb3pca/tours/Untitled%20design_20250923_141923_0000_page-0001.jpg?updatedAt=1765112296468",
  "https://ik.imagekit.io/lnidb3pca/tours/Untitled%20design_20250923_141609_0000_page-0001.jpg?updatedAt=1765112296485",
  "https://ik.imagekit.io/lnidb3pca/packages/Untitled%20design_20250929_144940_0000_page-0001.jpg?updatedAt=1765112621705",
  "https://ik.imagekit.io/lnidb3pca/tours/Untitled%20design_20250923_141046_0000_page-0001.jpg?updatedAt=1765112296472",
];

// Descriptive alt texts for hero images
// const imageAltTexts = [
//   "Scenic view of Indian mountains and valleys perfect for trekking adventures",
//   "Beautiful Taj Mahal monument showcasing Mughal architecture in Agra",
//   "Vibrant Indian market with colorful spices and local culture",
//   "Serene backwaters of Kerala with traditional houseboats",
//   "Golden sands of Goa beaches with palm trees and ocean views",
//   "Ancient temples of Rajasthan with intricate carvings and architecture",
// ];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY * 0.2);

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Use only static fallback images - no dynamic fetch
  const imagesToUse = heroImagePaths;

  // Set up image rotation interval
  useEffect(() => {
    if (imagesToUse.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % imagesToUse.length);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [imagesToUse.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[120px] md:pt-[112px]">
      {/* Background carousel layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {imagesToUse.map((src, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt={`India Tour Destination ${index + 1}`}
              fill
              className="object-cover object-center scale-105 transition-transform duration-10000 ease-out"
              loading={index === 0 ? "eager" : "lazy"}
              quality={95}
              priority={index === 0}
            />
          </div>
        ))}

        {/* Sophisticated dark cinematic gradient overlay with strong center contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/50 z-10" />
        <div className="absolute inset-0 bg-black/35 z-10" />
      </div>

      {/* Hero Content */}
      <div
        className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 py-20 text-center text-white flex flex-col items-center justify-center"
      >
        {/* Trust badge pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-xl">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Govt. Recognized Tour Operator • Ministry of Tourism</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white max-w-4xl [text-shadow:_0_3px_12px_rgba(0,0,0,0.7)]">
          Discover the Soul of India with{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
            Shuk Tours
          </span>
        </h1>

        {/* Subtitle with high-contrast text-shadow instead of buggy drop-shadow filter */}
        <p className="mt-5 text-base sm:text-lg md:text-xl text-white font-medium max-w-2xl mx-auto leading-relaxed [text-shadow:_0_2px_8px_rgba(0,0,0,0.9)]">
          Handcrafted private itineraries, experienced English-speaking chauffeurs, and authentic heritage experiences curated for global travelers.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          <Link
            href="#tours"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 shadow-xl shadow-orange-600/30 hover:shadow-orange-600/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <span>Explore Tour Packages</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <Link
            href="#inquiry-box"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <span>Plan Custom Itinerary</span>
          </Link>
        </div>

        {/* Quick Credibility / Trust Indicators Strip */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl text-left">
          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl">⭐</span>
            <div>
              <div className="text-sm sm:text-base font-bold text-white">4.9 / 5.0 Rating</div>
              <div className="text-xs text-slate-300">Tripadvisor & Google</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl">🏛️</span>
            <div>
              <div className="text-sm sm:text-base font-bold text-white">NIDHI+ Verified</div>
              <div className="text-xs text-slate-300">Ministry of Tourism</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl">🚗</span>
            <div>
              <div className="text-sm sm:text-base font-bold text-white">Private Chauffeurs</div>
              <div className="text-xs text-slate-300">Sanitized AC Fleets</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl sm:text-3xl">🛡️</span>
            <div>
              <div className="text-sm sm:text-base font-bold text-white">24/7 Concierge</div>
              <div className="text-xs text-slate-300">Dedicated Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
