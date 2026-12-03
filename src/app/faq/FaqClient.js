"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  FaSearch,
  FaTimes,
  FaChevronDown,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaCompass,
  FaCarSide,
  FaUserShield,
  FaCreditCard,
  FaHotel,
  FaThLarge,
  FaQuestionCircle,
} from "react-icons/fa";

export default function FaqClient({ categories, allFaqs }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState(0); // Open first by default

  const categoryIcons = {
    all: FaThLarge,
    booking: FaCompass,
    logistics: FaCarSide,
    safety: FaUserShield,
    payments: FaCreditCard,
    destinations: FaHotel,
  };

  const filteredFaqs = useMemo(() => {
    return allFaqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === "all" || faq.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.tags?.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [allFaqs, selectedCategory, searchQuery]);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="space-y-10">
      {/* Search & Category Filter Controls */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200/90 space-y-6">
        {/* Search Input Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
            <FaSearch className="w-5 h-5 text-orange-500" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g., visa, cancellation, solo traveler, airport pickup, payment)..."
            className="w-full pl-12 pr-10 py-4 rounded-2xl bg-stone-50 border border-stone-300 text-slate-900 text-sm sm:text-base font-normal placeholder:text-stone-400 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-400 hover:text-stone-600 cursor-pointer"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id] || FaQuestionCircle;
            const isSelected = selectedCategory === cat.id;
            const count =
              cat.id === "all"
                ? allFaqs.length
                : allFaqs.filter((f) => f.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setOpenIndex(0);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                  isSelected
                    ? "bg-orange-600 text-white shadow-md shadow-orange-500/20 scale-102"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200/80 hover:text-slate-900"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-white" : "text-orange-600"}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-stone-200 text-stone-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count & Active Filter Indicator */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-stone-500 px-2">
        <span>
          Showing <strong>{filteredFaqs.length}</strong> of {allFaqs.length}{" "}
          questions
          {searchQuery && (
            <span>
              {" "}
              matching &quot;<strong>{searchQuery}</strong>&quot;
            </span>
          )}
        </span>
        {(searchQuery || selectedCategory !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="text-orange-600 font-semibold hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Accordion Questions List */}
      {filteredFaqs.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 sm:p-14 shadow-lg border border-stone-200 text-center">
          <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4">
            <FaQuestionCircle className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            No matching questions found
          </h3>
          <p className="text-stone-600 text-sm max-w-md mx-auto mb-6">
            We couldn&apos;t find an FAQ matching &quot;{searchQuery}&quot;. Our
            destination team is happy to answer directly!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://wa.me/919871211186"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebd5a] text-white font-semibold text-sm shadow-md"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm"
            >
              <FaEnvelope className="w-3.5 h-3.5 text-orange-400" />
              <span>Submit Travel Query</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id || index}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden shadow-xs hover:shadow-md ${
                  isOpen
                    ? "border-orange-500/60 ring-2 ring-orange-500/10"
                    : "border-stone-200/90"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="grow">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-md border border-orange-100">
                        {faq.categoryLabel || "General"}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 hover:text-orange-600 transition-colors leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-orange-600 text-white rotate-180"
                        : "bg-stone-100 text-stone-500 hover:bg-stone-200"
                    }`}
                  >
                    <FaChevronDown className="w-3.5 h-3.5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-stone-600 text-sm sm:text-base leading-relaxed border-t border-stone-100 animate-fade-in">
                    <p>{faq.answer}</p>
                    {faq.highlights && faq.highlights.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-2">
                        {faq.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center text-xs text-stone-600 bg-stone-50 border border-stone-200 px-2.5 py-1 rounded-lg"
                          >
                            ✓ {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Still Have Questions CTA Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-stone-900 via-slate-900 to-stone-950 p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4 border border-orange-500/30">
            <span>🤝</span>
            <span>24/7 Traveler Help Desk</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
            Still Have Specific Questions About Your India Trip?
          </h3>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-8">
            Every travel journey is distinct. If you have unique dietary,
            mobility, or route inquiries, our Gurugram destination specialists
            are standing by to assist with personalized recommendations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="https://wa.me/919871211186"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-center group flex flex-col items-center justify-center"
            >
              <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
                <FaWhatsapp className="w-5 h-5" />
              </div>
              <div className="font-bold text-white text-sm">WhatsApp Chat</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Average reply &lt; 15 mins</div>
            </a>

            <a
              href="tel:+919871211186"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-center group flex flex-col items-center justify-center"
            >
              <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
                <FaPhoneAlt className="w-4 h-4" />
              </div>
              <div className="font-bold text-white text-sm">Direct Phone Call</div>
              <div className="text-[11px] text-stone-400 mt-0.5">+91 98712 11186</div>
            </a>

            <Link
              href="/contact"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all text-center group flex flex-col items-center justify-center"
            >
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
                <FaEnvelope className="w-4 h-4" />
              </div>
              <div className="font-bold text-white text-sm">Custom Inquiry</div>
              <div className="text-[11px] text-stone-400 mt-0.5">Detailed Quote in 2 Hrs</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
