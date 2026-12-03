"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaCalendarAlt, FaCar, FaHotel, FaUsers, FaArrowRight, FaCheckCircle } from "react-icons/fa";

export default function CustomTourBanner() {
  const popularThemes = [
    "Golden Triangle + Udaipur",
    "Kerala Backwaters & Tea Trails",
    "Spiritual Varanasi & Ghats",
    "Tiger Safari + Taj Mahal",
    "Himalayan Spiti & Leh",
    "South India Temple Circuit",
  ];

  return (
    <section className="py-12">
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white overflow-hidden shadow-2xl p-8 sm:p-12 border border-amber-500/30">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
              <span>✨</span>
              <span>100% Bespoke Travel Experience</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
              Can&apos;t Find Your Dream Itinerary?{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                We&apos;ll Handcraft It.
              </span>
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Every traveler is unique. Whether you want to add an extra day in Jaipur, experience a luxury tented safari, travel with elderly parents, or celebrate a honeymoon, our senior travel planner दिनेश शर्मा (Dinesh Sharma) crafts personalized routes within 24 hours at no extra fee.
            </p>

            {/* Checklist of what's customizable */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Custom Duration</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Choice of Hotels</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Private Chauffeur</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Flexible Timings</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Multilingual Guides</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>All Transfers Included</span>
              </div>
            </div>

            {/* Quick popular custom route tags */}
            <div>
              <span className="text-[11px] font-bold text-amber-300/80 uppercase tracking-wider block mb-2">
                Popular Custom Add-Ons:
              </span>
              <div className="flex flex-wrap gap-2">
                {popularThemes.map((theme, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 text-slate-200 text-xs border border-white/10 transition-colors"
                  >
                    + {theme}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: High-Conversion Interactive Action Card */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold text-lg shadow-md">
                  ST
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Private Tour Concierge</h4>
                  <p className="text-xs text-amber-300">Shuk Tours India • Direct Support</p>
                </div>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed mb-6">
                Receive an itemized quote, recommended boutique heritage stays, and day-by-day routing within a few hours.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/919871211186?text=Hello%20Shuk%20Tours,%20I%20would%20like%20to%20request%20a%20tailor-made%20custom%20tour%20itinerary%20for%20India."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <FaWhatsapp className="text-lg" />
                <span>Chat with Trip Designer on WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs tracking-wider uppercase border border-white/20 transition-all text-center"
              >
                <span>Submit Itinerary Inquiry Form</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
