// src/components/ToursSection.js
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getOptimizedImageUrl } from "@/lib/utils";

export default function ToursSection({ tour }) {
  const [isLoading, setIsLoading] = useState(false);
  // Generate slug from tour name for URL
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
  };

  // Default fallback image
  const defaultImage =
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop";

  // Get image URL - prioritize database URL, fallback to default if needed
  const getImageUrl = () => {
    const imageUrl = tour.imageUrl;

    // If no image URL, use default
    if (!imageUrl) return defaultImage;

    // If it's a local path (starts with /), try to use it but have fallback
    // if (imageUrl.startsWith("/")) {
    //   console.warn(
    //     "Local image path detected, will fallback if fails:",
    //     imageUrl
    //   );
    //   return imageUrl; // Let Next.js handle it, fallback will work
    // }

    // // If it's a full URL (Supabase, etc.), use it directly
    // if (imageUrl.startsWith("http")) {
    //   // console.log("Using Supabase URL:", imageUrl);
    //   return imageUrl;
    // }

    // For other cases, try the image but fallback to default
    // return imageUrl;

    // If it's an ImageKit URL, optimize it
    if (imageUrl.includes("imagekit.io")) {
      return getOptimizedImageUrl(imageUrl, 600, 80);
    }

    // For non-ImageKit URLs (during migration), use default
    console.warn("Non-ImageKit URL detected, using fallback:", imageUrl);
    return defaultImage;
  };

  const imageUrl = getImageUrl();

  // Handle image loading errors
  const handleImageError = (e) => {
    console.warn("Tour image failed to load:", tour.imageUrl);
    e.target.src = defaultImage;

    // const target = e.target;
    // target.style.display = 'none';
  };

  // Get description - use tour's description if available, otherwise use default
  const description =
    tour.description ||
    "Discover amazing destinations and create unforgettable memories with our expertly curated tours.";

  // Handle button click with loading state
  const handleExploreClick = () => {
    setIsLoading(true);
    // The Link component will handle navigation, we just show loading state
  };

  // Get package count and price range
  const packageCount = tour._count?.packages || 0;
  const prices =
    tour.packages?.map((pkg) => Number(pkg.price)).filter((p) => p > 0) || [];
  const minPrice = prices.length > 0 ? Math.min(...prices) : null;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : null;

  // Format price in USD
  const formatPrice = (price) => {
    return price.toLocaleString();
  };

  return (
    <div className="group flex flex-col rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      {/* Image Section */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-100">
        <Image
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          src={imageUrl}
          alt={tour.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={handleImageError}
          loading="lazy"
        />

        {/* Subtle gradient vignette on bottom of image */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-black/20 pointer-events-none" />

        {/* Floating Verified Badge */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-slate-800 shadow-sm uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Verified Circuit
          </span>
        </div>

        {/* Package Count Badge */}
        {packageCount > 0 && (
          <div className="absolute top-3.5 right-3.5 z-10">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-xs font-semibold text-white shadow-sm">
              {packageCount} Package{packageCount !== 1 ? "s" : ""}
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1 bg-white">
        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-200 mb-2 leading-snug">
          {tour.name}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-5 line-clamp-2">
          {description}
        </p>

        {/* Bottom Section - Price Range and Action Button */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            {minPrice ? (
              <>
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  Starting from
                </span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-slate-900">
                    ${formatPrice(minPrice)}
                  </span>
                  <span className="text-xs text-slate-500 font-normal">/ person</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  Flexible Rates
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  Custom Itinerary
                </span>
              </div>
            )}
          </div>

          <Link
            href={`/tours/${generateSlug(tour.name)}`}
            onClick={handleExploreClick}
            className="inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-5 py-2.5 rounded-full font-semibold text-xs tracking-wide shadow-md shadow-orange-600/20 hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group/btn"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Loading...</span>
              </>
            ) : (
              <>
                <span>View Tours</span>
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </>
            )}
          </Link>
        </div>
      </div>
    </div>
  );
}
