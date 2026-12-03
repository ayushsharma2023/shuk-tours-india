"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { getOptimizedImageUrl } from "@/lib/utils";
import {
  FaSearch,
  FaTimes,
  FaMapMarkerAlt,
  FaClock,
  FaCar,
  FaShieldAlt,
  FaArrowRight,
  FaWhatsapp,
  FaThLarge,
  FaList,
  FaCheck,
  FaStar,
  FaChevronDown,
  FaSuitcaseRolling,
  FaCompass,
} from "react-icons/fa";

// Category definitions with icons and matching criteria
const CATEGORIES = [
  { id: "all", label: "All Circuits", icon: "🌟" },
  { id: "heritage", label: "Royal Heritage & Palaces", icon: "🏰" },
  { id: "spiritual", label: "Spiritual & Pilgrimage", icon: "🛕" },
  { id: "wildlife", label: "Wildlife & Jungle Safaris", icon: "🐅" },
  { id: "express", label: "Same-Day & UNESCO", icon: "⚡" },
  { id: "himalayas", label: "Himalayas & North East", icon: "⛰️" },
  { id: "south", label: "South India & Backwaters", icon: "🌴" },
];

// Helper to determine the theme of a tour based on name
function getTourTheme(tourName = "") {
  const name = tourName.toLowerCase();
  if (name.includes("golden triangle") || name.includes("rajasthan") || name.includes("fort")) {
    return "heritage";
  }
  if (name.includes("unesco") || name.includes("same day") || name.includes("day tour")) {
    return "express";
  }
  if (name.includes("religious") || name.includes("spiritual") || name.includes("pilgrimage") || name.includes("buddhist")) {
    return "spiritual";
  }
  if (name.includes("wildlife") || name.includes("tiger") || name.includes("national park")) {
    return "wildlife";
  }
  if (name.includes("himalaya") || name.includes("spiti") || name.includes("kailash") || name.includes("north east")) {
    return "himalayas";
  }
  if (name.includes("south india") || name.includes("kerala") || name.includes("andaman")) {
    return "south";
  }
  return "heritage";
}

// Helper to get friendly badge info
function getTourBadge(tourName = "") {
  const theme = getTourTheme(tourName);
  switch (theme) {
    case "heritage":
      return { label: "Royal Heritage", icon: "🏰", color: "bg-amber-100 text-amber-900 border-amber-200" };
    case "express":
      return { label: "Express & UNESCO", icon: "⚡", color: "bg-rose-100 text-rose-900 border-rose-200" };
    case "spiritual":
      return { label: "Sacred Pilgrimage", icon: "🛕", color: "bg-orange-100 text-orange-900 border-orange-200" };
    case "wildlife":
      return { label: "Tiger & Wilderness", icon: "🐅", color: "bg-emerald-100 text-emerald-900 border-emerald-200" };
    case "himalayas":
      return { label: "Himalayan Frontier", icon: "⛰️", color: "bg-sky-100 text-sky-900 border-sky-200" };
    case "south":
      return { label: "Backwaters & Coast", icon: "🌴", color: "bg-teal-100 text-teal-900 border-teal-200" };
    default:
      return { label: "Signature Circuit", icon: "📍", color: "bg-slate-100 text-slate-900 border-slate-200" };
  }
}

export default function ToursExplorer({ tours = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTheme, setSelectedTheme] = useState("all");
  const [selectedDuration, setSelectedDuration] = useState("all"); // 'all' | 'express' | 'classic' | 'grand'
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'detailed'
  const [previewTour, setPreviewTour] = useState(null);

  // Filter and sort tours
  const filteredTours = useMemo(() => {
    return tours
      .filter((tour) => {
        // Theme filter
        if (selectedTheme !== "all") {
          const theme = getTourTheme(tour.name);
          if (theme !== selectedTheme) return false;
        }

        // Duration filter
        if (selectedDuration !== "all") {
          const min = tour.minDuration || 1;
          const max = tour.maxDuration || 1;
          if (selectedDuration === "express" && !(min <= 3 || tour.packages.some((p) => p.durationDays <= 3))) {
            return false;
          }
          if (
            selectedDuration === "classic" &&
            !tour.packages.some((p) => p.durationDays >= 4 && p.durationDays <= 8)
          ) {
            return false;
          }
          if (selectedDuration === "grand" && !tour.packages.some((p) => p.durationDays >= 9)) {
            return false;
          }
        }

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchesName = tour.name?.toLowerCase().includes(q);
          const matchesDesc = tour.description?.toLowerCase().includes(q);
          const matchesDest = tour.destinations?.some((d) => d.toLowerCase().includes(q));
          const matchesPackages = tour.packages?.some(
            (p) => p.name?.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q)
          );
          return matchesName || matchesDesc || matchesDest || matchesPackages;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") {
          return (a.minPrice || 9999) - (b.minPrice || 9999);
        }
        if (sortBy === "price-desc") {
          return (b.minPrice || 0) - (a.minPrice || 0);
        }
        if (sortBy === "duration-asc") {
          return (a.minDuration || 99) - (b.minDuration || 99);
        }
        if (sortBy === "duration-desc") {
          return (b.maxDuration || 0) - (a.maxDuration || 0);
        }
        if (sortBy === "packages-desc") {
          return (b.packages?.length || 0) - (a.packages?.length || 0);
        }
        // 'featured'
        return a.id - b.id;
      });
  }, [tours, selectedTheme, selectedDuration, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedTheme !== "all" || selectedDuration !== "all" || searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    setSelectedTheme("all");
    setSelectedDuration("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div id="tours-explorer" className="scroll-mt-10">
      {/* Control Hub: Search, Category Chips & Controls */}
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xl p-5 sm:p-7 mb-10 -mt-10 relative z-20 backdrop-blur-md">
        {/* Top Row: Search Input + Sort + View Mode */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 pb-6 border-b border-stone-100">
          {/* Live Search */}
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search circuits, cities (e.g. Taj Mahal, Rajasthan, Kerala, Varanasi, Spiti)..."
              className="w-full pl-11 pr-10 py-3.5 bg-stone-50 hover:bg-stone-100/80 focus:bg-white text-sm text-slate-800 placeholder-slate-400 rounded-2xl border border-stone-200 focus:border-orange-500 focus:outline-none focus:ring-3 focus:ring-orange-500/10 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-stone-200/60 transition-colors"
                title="Clear search"
              >
                <FaTimes className="text-xs" />
              </button>
            )}
          </div>

          {/* Controls: Duration Filter + Sort Dropdown + View Mode */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Duration Selector */}
            <div className="relative">
              <select
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-200 text-slate-700 text-xs font-semibold py-3.5 pl-4 pr-9 rounded-2xl focus:outline-none focus:border-orange-500 cursor-pointer transition-colors"
              >
                <option value="all">Any Duration</option>
                <option value="express">Express (1 - 3 Days)</option>
                <option value="classic">Classic (4 - 8 Days)</option>
                <option value="grand">Grand Odyssey (9+ Days)</option>
              </select>
              <FaChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none" />
            </div>

            {/* Sort Selector */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-200 text-slate-700 text-xs font-semibold py-3.5 pl-4 pr-9 rounded-2xl focus:outline-none focus:border-orange-500 cursor-pointer transition-colors"
              >
                <option value="featured">Sort: Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="packages-desc">Most Packages</option>
                <option value="duration-asc">Duration: Shortest</option>
                <option value="duration-desc">Duration: Longest</option>
              </select>
              <FaChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none" />
            </div>

            {/* Grid / List View Toggle */}
            <div className="hidden sm:flex items-center bg-stone-100 p-1 rounded-2xl border border-stone-200/80">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === "grid"
                    ? "bg-white text-orange-600 shadow-xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Grid View"
              >
                <FaThLarge className="text-xs" />
              </button>
              <button
                onClick={() => setViewMode("detailed")}
                className={`p-2.5 rounded-xl transition-all ${
                  viewMode === "detailed"
                    ? "bg-white text-orange-600 shadow-xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Detailed Route View"
              >
                <FaList className="text-xs" />
              </button>
            </div>
          </div>
        </div>

        {/* Experience / Theme Filter Pills */}
        <div className="pt-5 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedTheme === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedTheme(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0 ${
                  isSelected
                    ? "bg-slate-900 text-white shadow-sm ring-2 ring-slate-900/10"
                    : "bg-stone-100/90 text-slate-700 hover:bg-stone-200/80 hover:text-slate-900"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Filters Counter & Reset Bar */}
        <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>Showing</span>
            <span className="font-bold text-slate-900 bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full">
              {filteredTours.length} Tour Circuits
            </span>
            <span>across India</span>
          </div>

          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700 underline underline-offset-2"
            >
              <FaTimes className="text-[10px]" />
              <span>Reset all filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Featured Circuit Spotlight (Shown when no strict search is applied) */}
      {!searchQuery && selectedTheme === "all" && tours.length > 0 && (
        <div className="mb-14">
          <SpotlightCircuit
            tour={tours.find((t) => t.name.toLowerCase().includes("golden triangle")) || tours[0]}
            onOpenPreview={(tour) => setPreviewTour(tour)}
          />
        </div>
      )}

      {/* Tours Grid or Detailed List */}
      {filteredTours.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                onOpenPreview={(t) => setPreviewTour(t)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filteredTours.map((tour) => (
              <TourDetailedCard
                key={tour.id}
                tour={tour}
                onOpenPreview={(t) => setPreviewTour(t)}
              />
            ))}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="text-center py-20 px-6 bg-white rounded-3xl border border-dashed border-stone-300 max-w-2xl mx-auto shadow-xs">
          <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
            <FaCompass />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">No Tour Circuits Match Your Criteria</h3>
          <p className="text-slate-600 text-sm mb-6 max-w-md mx-auto leading-relaxed">
            We couldn&apos;t find circuits matching your current search or duration filter. Try resetting your filters or request a custom itinerary tailored specifically for you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              Reset Filters
            </button>
            <a
              href="https://wa.me/919871211186?text=Hi%20Shuk%20Tours,%20I%20have%20a%20custom%20tour%20request%20for%20India."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <FaWhatsapp className="text-sm" />
              <span>Inquire Custom Route</span>
            </a>
          </div>
        </div>
      )}

      {/* Package Quick-View Modal */}
      {previewTour && (
        <PackagePreviewModal
          tour={previewTour}
          onClose={() => setPreviewTour(null)}
        />
      )}
    </div>
  );
}

// -------------------------------------------------------------
// SPOTLIGHT FEATURED CIRCUIT COMPONENT
// -------------------------------------------------------------
function SpotlightCircuit({ tour, onOpenPreview }) {
  if (!tour) return null;

  const defaultImage =
    "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&h=800&fit=crop";
  const imageUrl = tour.imageUrl?.includes("imagekit.io")
    ? getOptimizedImageUrl(tour.imageUrl, 1200, 85)
    : tour.imageUrl || defaultImage;

  const packageCount = tour.packages?.length || 0;
  const minPrice = tour.minPrice;

  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white overflow-hidden shadow-2xl border border-amber-500/20">
      {/* Decorative ambient backdrop */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Image with cinematic overlay */}
        <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[460px] overflow-hidden">
          <Image
            src={imageUrl}
            alt={tour.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-slate-950/30 lg:to-slate-950" />

          {/* Floating Badges */}
          <div className="absolute top-5 left-5 z-10 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider shadow-lg">
              <span>★</span>
              <span>Signature India Circuit</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-xs font-semibold border border-white/15">
              <span>{packageCount} Itineraries</span>
            </span>
          </div>

          <div className="absolute bottom-5 left-5 right-5 z-10 lg:hidden">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">Featured Destination</span>
            <h3 className="text-2xl font-bold text-white mt-1">{tour.name}</h3>
          </div>
        </div>

        {/* Right Column: Detailed Pitch */}
        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="hidden lg:flex items-center gap-2 mb-3">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-extrabold">
                Handcrafted Private Circuit
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-xs text-slate-300">Most Celebrated Route</span>
            </div>

            <h3 className="hidden lg:block text-3xl font-extrabold text-white tracking-tight mb-4 leading-tight">
              {tour.name}
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              {tour.description ||
                "Embark on India's most beloved cultural odyssey connecting the heritage capitals of Delhi, Agra, and Jaipur, with extended private options to royal Rajasthan, Kashmir, and tiger reserves."}
            </p>

            {/* Key Stops Chips */}
            {tour.destinations && tour.destinations.length > 0 && (
              <div className="mb-6">
                <p className="text-[11px] uppercase tracking-wider font-bold text-amber-400/90 mb-2.5">
                  Route Highlights & Key Stops
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {tour.destinations.map((dest, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-white text-xs border border-white/10"
                    >
                      <FaMapMarkerAlt className="text-[10px] text-amber-400" />
                      <span>{dest}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Itineraries Preview Chips */}
            {tour.packages && tour.packages.length > 0 && (
              <div className="mb-8 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-200">
                    Included Tour Options:
                  </span>
                  <button
                    onClick={() => onOpenPreview(tour)}
                    className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    View All {packageCount} →
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tour.packages.slice(0, 3).map((pkg) => (
                    <span
                      key={pkg.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-xs text-slate-200"
                    >
                      <span className="font-semibold text-amber-400">{pkg.durationDays}D</span>
                      <span className="truncate max-w-[140px] sm:max-w-[200px]">{pkg.name}</span>
                    </span>
                  ))}
                  {packageCount > 3 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-semibold">
                      +{packageCount - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Pricing & Call to Action Footer */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium block">
                Starting From
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                  {minPrice ? `$${minPrice.toLocaleString()}` : "Flexible Rates"}
                </span>
                <span className="text-xs text-slate-400">/ person (Private Car)</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`https://wa.me/919871211186?text=${encodeURIComponent(
                  `Hello Shuk Tours, I am interested in booking or customizing the ${tour.name} circuit.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-md"
                title="WhatsApp Inquiry"
              >
                <FaWhatsapp className="text-lg" />
              </a>

              <Link
                href={`/tours/${tour.slug}`}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Circuit</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// GRID TOUR CARD COMPONENT
// -------------------------------------------------------------
function TourCard({ tour, onOpenPreview }) {
  const defaultImage =
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop";
  const imageUrl = tour.imageUrl?.includes("imagekit.io")
    ? getOptimizedImageUrl(tour.imageUrl, 800, 80)
    : tour.imageUrl || defaultImage;

  const badge = getTourBadge(tour.name);
  const packageCount = tour.packages?.length || 0;
  const minPrice = tour.minPrice;
  const durationText =
    tour.minDuration && tour.maxDuration
      ? tour.minDuration === tour.maxDuration
        ? `${tour.minDuration} Days`
        : `${tour.minDuration} - ${tour.maxDuration} Days`
      : "Flexible Duration";

  return (
    <div className="group flex flex-col rounded-3xl bg-white border border-stone-200/90 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      {/* Cover Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-stone-100">
        <Image
          src={imageUrl}
          alt={tour.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/25 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 z-10 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm uppercase tracking-wider backdrop-blur-md border ${badge.color}`}
          >
            <span>{badge.icon}</span>
            <span>{badge.label}</span>
          </span>
        </div>

        {packageCount > 0 && (
          <div className="absolute top-3.5 right-3.5 z-10">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-white shadow-sm border border-white/10">
              {packageCount} Itinerar{packageCount === 1 ? "y" : "ies"}
            </span>
          </div>
        )}

        {/* Bottom image overlay specs */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between text-white text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
            <FaClock className="text-amber-400 text-[11px]" />
            <span>{durationText}</span>
          </span>
          <span className="inline-flex items-center gap-1 bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
            <FaCar className="text-orange-400 text-[11px]" />
            <span>Private AC Car</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 bg-white">
        {/* Title */}
        <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors duration-200 mb-2 line-clamp-1 leading-snug">
          {tour.name}
        </h3>

        {/* Description */}
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">
          {tour.description ||
            "Discover extraordinary historical monuments, vibrant cultural traditions, and breathtaking landscapes on this private tour."}
        </p>

        {/* Route / Destinations */}
        {tour.destinations && tour.destinations.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              <FaMapMarkerAlt className="text-orange-500 text-[10px]" />
              <span>Key Stops:</span>
            </div>
            <p className="text-xs text-slate-700 font-medium line-clamp-1">
              {tour.destinations.join(" • ")}
            </p>
          </div>
        )}

        {/* Included Packages Preview Chips */}
        {tour.packages && tour.packages.length > 0 && (
          <div className="mt-auto mb-5 p-3 rounded-2xl bg-stone-50 border border-stone-200/70">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Popular Routes:
              </span>
              <button
                type="button"
                onClick={() => onOpenPreview(tour)}
                className="text-[11px] font-bold text-orange-600 hover:text-orange-700 transition-colors"
              >
                Quick View ({packageCount})
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              {tour.packages.slice(0, 2).map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-center justify-between text-xs text-slate-700 font-medium"
                >
                  <span className="truncate pr-2">{pkg.name}</span>
                  <span className="shrink-0 text-slate-500 font-semibold text-[11px] bg-white px-2 py-0.5 rounded-md border border-stone-200">
                    {pkg.durationDays}D
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pricing & Footer Actions */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Starting from
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-slate-900">
                {minPrice ? `$${minPrice.toLocaleString()}` : "Flexible"}
              </span>
              <span className="text-[11px] text-slate-500">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/919871211186?text=${encodeURIComponent(
                `Hello Shuk Tours, I would like to inquire about the ${tour.name} circuit.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white border border-emerald-200 transition-colors shadow-xs"
              title="Chat on WhatsApp"
            >
              <FaWhatsapp className="text-base" />
            </a>

            <Link
              href={`/tours/${tour.slug}`}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-4 py-2.5 rounded-full font-bold text-xs tracking-wide shadow-md shadow-orange-600/20 hover:shadow-lg transition-all"
            >
              <span>View Tours</span>
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// DETAILED ROUTE CARD COMPONENT (List View)
// -------------------------------------------------------------
function TourDetailedCard({ tour, onOpenPreview }) {
  const defaultImage =
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop";
  const imageUrl = tour.imageUrl?.includes("imagekit.io")
    ? getOptimizedImageUrl(tour.imageUrl, 800, 80)
    : tour.imageUrl || defaultImage;

  const badge = getTourBadge(tour.name);
  const packageCount = tour.packages?.length || 0;
  const minPrice = tour.minPrice;
  const durationText =
    tour.minDuration && tour.maxDuration
      ? tour.minDuration === tour.maxDuration
        ? `${tour.minDuration} Days`
        : `${tour.minDuration} - ${tour.maxDuration} Days`
      : "Flexible Duration";

  return (
    <div className="group rounded-3xl bg-white border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden p-5 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Thumbnail Image */}
        <div className="md:col-span-4 relative h-56 md:h-full min-h-[220px] rounded-2xl overflow-hidden bg-stone-100">
          <Image
            src={imageUrl}
            alt={tour.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 z-10">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm uppercase tracking-wider backdrop-blur-md border ${badge.color}`}
            >
              <span>{badge.icon}</span>
              <span>{badge.label}</span>
            </span>
          </div>
        </div>

        {/* Center Details */}
        <div className="md:col-span-5 flex flex-col">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold mb-1.5">
            <span className="flex items-center gap-1 text-orange-600">
              <FaClock className="text-xs" />
              <span>{durationText}</span>
            </span>
            <span>•</span>
            <span>{packageCount} Packages</span>
          </div>

          <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors mb-2">
            {tour.name}
          </h3>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">
            {tour.description}
          </p>

          {/* Destinations */}
          {tour.destinations && tour.destinations.length > 0 && (
            <div className="mb-3">
              <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block mb-1">
                Major Destinations Included:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {tour.destinations.map((d, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-stone-100 text-slate-700 text-xs font-medium"
                  >
                    <span>{d}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right CTA & Price Box */}
        <div className="md:col-span-3 flex flex-col justify-center md:items-end md:text-right pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-stone-100 md:pl-6">
          <span className="text-xs text-slate-400 font-medium">Starting from</span>
          <div className="text-3xl font-extrabold text-slate-900 mb-1">
            {minPrice ? `$${minPrice.toLocaleString()}` : "Flexible"}
          </div>
          <span className="text-xs text-slate-500 mb-5">per person (Private)</span>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full">
            <Link
              href={`/tours/${tour.slug}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all text-center"
            >
              <span>Explore Circuit</span>
              <FaArrowRight className="text-xs" />
            </Link>

            <button
              type="button"
              onClick={() => onOpenPreview(tour)}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-700 font-semibold text-xs transition-colors"
            >
              View All {packageCount} Packages
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// QUICK VIEW MODAL COMPONENT (View all packages inside a tour)
// -------------------------------------------------------------
function PackagePreviewModal({ tour, onClose }) {
  if (!tour) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
              Available Itineraries
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">{tour.name}</h3>
            <p className="text-xs text-slate-300 mt-1">
              Select an itinerary below or customize your route with our concierge.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* Modal Packages List */}
        <div className="p-6 overflow-y-auto space-y-4">
          {tour.packages && tour.packages.length > 0 ? (
            tour.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="p-4 rounded-2xl bg-stone-50 hover:bg-stone-100/90 border border-stone-200 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 text-[11px] font-bold">
                      {pkg.durationDays} Days / {Math.max(1, pkg.durationDays - 1)} Nights
                    </span>
                    <span className="text-xs text-slate-500 font-medium">100% Private Tour</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-1">{pkg.name}</h4>
                  {pkg.location && (
                    <p className="text-xs text-slate-600 line-clamp-1 flex items-center gap-1">
                      <FaMapMarkerAlt className="text-orange-500 text-[10px] shrink-0" />
                      <span>{pkg.location}</span>
                    </p>
                  )}
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-stone-200 shrink-0">
                  <div className="text-right">
                    <span className="text-xs text-slate-400">From</span>
                    <div className="text-lg font-extrabold text-slate-900">
                      ${Number(pkg.price).toLocaleString()}
                    </div>
                  </div>
                  <Link
                    href={`/packages/${pkg.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-orange-600 text-white text-xs font-semibold transition-colors mt-1"
                  >
                    <span>View Details</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-8 text-slate-500 text-sm">
              Itineraries for this circuit are currently being updated.
            </p>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span className="text-slate-600">Need adjustments to hotel style or days?</span>
          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/919871211186?text=${encodeURIComponent(
                `Hello Shuk Tours, I would like to customize an itinerary for ${tour.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            >
              <FaWhatsapp className="text-sm" />
              <span>WhatsApp Concierge</span>
            </a>
            <Link
              href={`/tours/${tour.slug}`}
              className="px-4 py-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-semibold"
            >
              Full Circuit Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
