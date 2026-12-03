// src/components/PackageCard.js
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getOptimizedImageUrl } from "@/lib/utils";
import {
  FaClock,
  FaCar,
  FaMapMarkerAlt,
  FaArrowRight,
  FaWhatsapp,
  FaStar,
  FaCheck,
} from "react-icons/fa";

export default function PackageCard({ pkg, isDetailed = false }) {
  const [isLoading, setIsLoading] = useState(false);

  // Generate slug from package name
  const generateSlug = (name) => {
    return (name || "")
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
  };

  const packageSlug = generateSlug(pkg.name);

  // Default fallback image
  const defaultImage =
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop";

  // Get image URL with ImageKit optimization
  const getImageUrl = () => {
    const imageUrl = pkg.heroImageUrl;
    if (!imageUrl) return defaultImage;
    if (imageUrl.includes("imagekit.io")) {
      return getOptimizedImageUrl(imageUrl, 800, 80);
    }
    return imageUrl;
  };

  const imageUrl = getImageUrl();

  const handleImageError = (e) => {
    e.target.src = defaultImage;
  };

  // Duration text
  const nights = Math.max(1, pkg.durationDays - 1);
  const durationText = `${pkg.durationDays} Days • ${nights} Nights`;

  // Format price in USD
  const priceNumber = Number(pkg.price);
  const formattedPrice = priceNumber > 0 ? priceNumber.toLocaleString() : null;

  // Badge logic
  const isPremium = priceNumber >= 1500;
  const isExpress = pkg.durationDays <= 3;

  // Extract route/destinations cleanly
  const locationText = pkg.location
    ? pkg.location
        .replace(/Routing -|spanning/gi, "")
        .replace(/-+/g, " • ")
        .trim()
    : "Comprehensive Guided Private Circuit";

  // Inclusions/Highlights tags
  const highlights =
    pkg.highlights && pkg.highlights.length > 0
      ? pkg.highlights.slice(0, 3).map((h) => (typeof h === "string" ? h : h.text))
      : ["Private AC Car", "Heritage Stays", "Expert Guide"];

  // WhatsApp prefilled message
  const whatsappUrl = `https://wa.me/919871211186?text=${encodeURIComponent(
    `Hello Shuk Tours, I would like to inquire about the "${pkg.name}" (${pkg.durationDays} Days) package.`
  )}`;

  // -----------------------------------------------------------------
  // DETAILED VIEW LAYOUT
  // -----------------------------------------------------------------
  if (isDetailed) {
    return (
      <div className="group rounded-3xl bg-white border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Thumbnail */}
          <div className="md:col-span-4 relative h-56 md:h-full min-h-[220px] rounded-2xl overflow-hidden bg-stone-100">
            <Image
              src={imageUrl}
              alt={pkg.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              onError={handleImageError}
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm uppercase tracking-wider backdrop-blur-md bg-amber-500/90 text-slate-950">
                <FaStar className="text-[10px]" />
                <span>{isPremium ? "Luxury Elite" : isExpress ? "Express" : "Top Pick"}</span>
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-white text-xs font-semibold">
              <span className="bg-slate-950/75 backdrop-blur-md px-2.5 py-1 rounded-full">
                {durationText}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold mb-1.5">
              <span className="flex items-center gap-1 text-orange-600">
                <FaClock className="text-xs" />
                <span>{pkg.durationDays} Days</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-emerald-600">
                <FaCar className="text-xs" />
                <span>100% Private Car</span>
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors mb-2 leading-snug">
              {pkg.name}
            </h3>

            <div className="flex items-start gap-1.5 text-xs text-slate-600 mb-3">
              <FaMapMarkerAlt className="text-orange-500 text-xs shrink-0 mt-0.5" />
              <p className="line-clamp-2 leading-relaxed">{locationText}</p>
            </div>

            {/* Inclusions tags */}
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {highlights.map((h, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-stone-100 text-slate-700 text-[11px] font-medium"
                >
                  <FaCheck className="text-[9px] text-emerald-500" />
                  <span>{h}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Price & CTA */}
          <div className="md:col-span-3 flex flex-col justify-center md:items-end md:text-right pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-stone-100 md:pl-6">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Starting from
            </span>
            <div className="text-3xl font-extrabold text-slate-900 mb-0.5">
              {formattedPrice ? `$${formattedPrice}` : "Flexible"}
            </div>
            <span className="text-xs text-slate-500 mb-4">per person (Private)</span>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full">
              <Link
                href={`/packages/${packageSlug}`}
                onClick={() => setIsLoading(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all text-center"
              >
                <span>View Itinerary</span>
                <FaArrowRight className="text-xs" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold text-xs transition-colors border border-emerald-200"
              >
                <FaWhatsapp className="text-sm" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -----------------------------------------------------------------
  // GRID CARD LAYOUT
  // -----------------------------------------------------------------
  return (
    <div className="group flex flex-col rounded-3xl bg-white border border-stone-200/90 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      {/* Cover Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-stone-100">
        <Image
          src={imageUrl}
          alt={pkg.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={handleImageError}
          loading="lazy"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/25 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-sm backdrop-blur-md bg-amber-500/95 text-slate-950">
            <FaStar className="text-[10px]" />
            <span>{isPremium ? "Luxury Elite" : isExpress ? "Express Trip" : "Top Pick"}</span>
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5 z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-white shadow-sm border border-white/10">
            <FaCar className="text-[11px] text-amber-400" />
            <span>100% Private</span>
          </span>
        </div>

        {/* Duration badge on image bottom */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between text-white text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 bg-slate-950/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            <FaClock className="text-amber-400 text-xs" />
            <span>{durationText}</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 bg-white">
        {/* Title */}
        <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors duration-200 mb-2.5 line-clamp-1 leading-snug">
          {pkg.name}
        </h3>

        {/* Route / Location */}
        <div className="flex items-start gap-1.5 text-xs text-slate-600 mb-4 line-clamp-2 leading-relaxed">
          <FaMapMarkerAlt className="text-orange-500 text-xs shrink-0 mt-0.5" />
          <span>{locationText}</span>
        </div>

        {/* Key Highlights Chips */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {highlights.map((h, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-50 border border-stone-200/80 text-[11px] font-medium text-slate-700"
            >
              <FaCheck className="text-[9px] text-emerald-500" />
              <span>{h}</span>
            </span>
          ))}
        </div>

        {/* Pricing & Actions Footer */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Starting from
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-slate-900">
                {formattedPrice ? `$${formattedPrice}` : "Flexible"}
              </span>
              <span className="text-[11px] text-slate-500">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white border border-emerald-200 transition-colors shadow-xs"
              title="Quick WhatsApp Quote"
            >
              <FaWhatsapp className="text-base" />
            </a>

            <Link
              href={`/packages/${packageSlug}`}
              onClick={() => setIsLoading(true)}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-4 py-2.5 rounded-full font-bold text-xs tracking-wide shadow-md shadow-orange-600/20 hover:shadow-lg transition-all"
            >
              <span>{isLoading ? "Loading..." : "View Itinerary"}</span>
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
