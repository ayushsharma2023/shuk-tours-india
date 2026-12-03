"use client";

import React, { useState, useMemo } from "react";
import PackageCard from "@/components/PackageCard";
import {
  FaSearch,
  FaTimes,
  FaThLarge,
  FaList,
  FaChevronDown,
  FaClock,
  FaCompass,
  FaWhatsapp,
} from "react-icons/fa";

export default function TourPackages({ packages = [], tourName = "this tour" }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("all"); // 'all' | 'short' | 'classic' | 'grand'
  const [sortBy, setSortBy] = useState("recommended");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'detailed'

  // Filter & sort packages
  const filteredPackages = useMemo(() => {
    return packages
      .filter((pkg) => {
        // Duration filter
        if (selectedDuration === "short" && pkg.durationDays > 5) return false;
        if (
          selectedDuration === "classic" &&
          (pkg.durationDays < 6 || pkg.durationDays > 9)
        )
          return false;
        if (selectedDuration === "grand" && pkg.durationDays < 10) return false;

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchesName = pkg.name?.toLowerCase().includes(q);
          const matchesLoc = pkg.location?.toLowerCase().includes(q);
          const matchesDesc = pkg.description?.toLowerCase().includes(q);
          return matchesName || matchesLoc || matchesDesc;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = Number(a.price) || 0;
        const priceB = Number(b.price) || 0;

        if (sortBy === "price-asc") return priceA - priceB;
        if (sortBy === "price-desc") return priceB - priceA;
        if (sortBy === "duration-asc") return a.durationDays - b.durationDays;
        if (sortBy === "duration-desc") return b.durationDays - a.durationDays;
        // 'recommended'
        return 0;
      });
  }, [packages, selectedDuration, searchQuery, sortBy]);

  const hasActiveFilters = selectedDuration !== "all" || searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedDuration("all");
    setSortBy("recommended");
  };

  const durationOptions = [
    { id: "all", label: `All Packages (${packages.length})` },
    { id: "short", label: "1 - 5 Days (Short)" },
    { id: "classic", label: "6 - 9 Days (Classic)" },
    { id: "grand", label: "10+ Days (Grand Odyssey)" },
  ];

  return (
    <div id="packages-section" className="scroll-mt-10">
      {/* Control Filter Bar */}
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-lg p-5 sm:p-7 mb-10">
        {/* Top Row: Search + Sort + View Mode */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 pb-5 border-b border-stone-100">
          {/* Live Search */}
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city or package name (e.g. Kerala, Munnar, Hampi, Andaman)..."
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

          {/* Sort Selector */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-auto appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-200 text-slate-700 text-xs font-semibold py-3.5 pl-4 pr-9 rounded-2xl focus:outline-none focus:border-orange-500 cursor-pointer transition-colors"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="duration-asc">Duration: Shortest</option>
                <option value="duration-desc">Duration: Longest</option>
              </select>
              <FaChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none" />
            </div>

            {/* View Mode Toggle */}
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

        {/* Duration Quick Filter Pills */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline">
              Duration:
            </span>
            {durationOptions.map((opt) => {
              const isSelected = selectedDuration === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedDuration(opt.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-stone-100 text-slate-700 hover:bg-stone-200"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Results count & reset */}
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span>
              Showing <strong className="text-slate-900">{filteredPackages.length}</strong> of{" "}
              {packages.length} packages
            </span>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="text-orange-600 hover:text-orange-700 font-bold underline underline-offset-2 flex items-center gap-1"
              >
                <FaTimes className="text-[10px]" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Packages Grid or Detailed List */}
      {filteredPackages.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} isDetailed={true} />
            ))}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="text-center py-16 px-6 bg-white rounded-3xl border border-dashed border-stone-300 max-w-xl mx-auto shadow-xs">
          <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">
            <FaCompass />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No Packages Found</h3>
          <p className="text-slate-600 text-xs sm:text-sm mb-6 leading-relaxed">
            No packages match your duration or search term in this circuit. You can reset filters or request a custom itinerary for {tourName}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              Reset Filters
            </button>
            <a
              href={`https://wa.me/919871211186?text=${encodeURIComponent(
                `Hello Shuk Tours, I want a custom package for ${tourName}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <FaWhatsapp className="text-sm" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}