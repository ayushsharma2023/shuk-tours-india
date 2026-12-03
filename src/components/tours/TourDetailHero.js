"use client";

import React from "react";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";
import { getOptimizedImageUrl } from "@/lib/utils";
import {
  FaClock,
  FaCar,
  FaShieldAlt,
  FaStar,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaSuitcaseRolling,
  FaChevronDown,
} from "react-icons/fa";

export default function TourDetailHero({ tour }) {
  if (!tour) return null;

  // Prioritize tour imageUrl or first package's heroImageUrl
  const defaultImage =
    "https://images.unsplash.com/photo-1548013146-72479768bada?w=1920&h=1080&fit=crop";

  const rawImage = tour.imageUrl || tour.packages?.[0]?.heroImageUrl || defaultImage;
  const heroImage = rawImage.includes("imagekit.io")
    ? getOptimizedImageUrl(rawImage, 1920, 85)
    : rawImage;

  const packageCount = tour.packages?.length || 0;
  const durationText =
    tour.minDuration && tour.maxDuration
      ? tour.minDuration === tour.maxDuration
        ? `${tour.minDuration} Days`
        : `${tour.minDuration} - ${tour.maxDuration} Days`
      : "Flexible Duration";

  const minPrice = tour.minPrice;

  return (
    <section className="relative text-white overflow-hidden bg-slate-950">
      {/* Background Image with Cinematic Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt={tour.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105 animate-in fade-in duration-1000"
        />
        {/* Layered cinematic dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50" />
        <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950/90" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 md:pt-14 md:pb-24">
        {/* Breadcrumb Bar */}
        <div className="mb-6 inline-block bg-slate-900/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
          <Breadcrumb
            items={[
              { label: "Tour Circuits", href: "/tours" },
              { label: tour.name },
            ]}
          />
        </div>

        {/* Verified Circuit Trust Badges */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 backdrop-blur-md text-amber-300 text-xs font-bold uppercase tracking-wider">
            <FaShieldAlt className="text-amber-400 text-xs" />
            <span>Govt. of India Recognized Operator</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-slate-200 text-xs font-semibold">
            <FaStar className="text-amber-400 text-xs" />
            <span>4.9 / 5 Guest Satisfaction</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-md text-emerald-300 text-xs font-medium">
            <FaCar className="text-emerald-400 text-xs" />
            <span>100% Private Chauffeur Cars</span>
          </span>
        </div>

        {/* Main Title & Subtitle */}
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5 leading-[1.12]">
            {tour.name}
          </h1>

          <p className="text-base sm:text-xl text-slate-200/90 font-normal leading-relaxed mb-8 max-w-2xl">
            {tour.description ||
              `Discover the culture, vibrant heritage, and breathtaking landscapes of ${tour.name} with our expertly curated private packages.`}
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#packages-section"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Explore {packageCount} Available Packages</span>
              <FaChevronDown className="text-xs" />
            </a>

            <a
              href={`https://wa.me/919871211186?text=${encodeURIComponent(
                `Hi Shuk Tours, I am interested in customizing an itinerary for ${tour.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm bg-emerald-600/90 hover:bg-emerald-600 text-white border border-emerald-500/40 backdrop-blur-md shadow-md transition-all duration-200"
            >
              <FaWhatsapp className="text-base" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Circuit Key Specs Metric Bar */}
        <div className="pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center shrink-0 text-orange-400">
              <FaClock className="text-base" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Duration Range
              </p>
              <p className="text-sm sm:text-base font-bold text-white">{durationText}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0 text-amber-400">
              <FaSuitcaseRolling className="text-base" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Available Routes
              </p>
              <p className="text-sm sm:text-base font-bold text-white">{packageCount} Curated Packages</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0 text-emerald-400">
              <FaCar className="text-base" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Transport Class
              </p>
              <p className="text-sm sm:text-base font-bold text-white">Private Sedan / SUV</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center shrink-0 text-sky-400">
              <span className="text-base font-bold">$</span>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Starting Price
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                {minPrice ? `$${minPrice.toLocaleString()}` : "Flexible"} <span className="text-xs font-normal text-slate-300">/ person</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
