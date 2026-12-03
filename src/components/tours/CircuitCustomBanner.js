"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaArrowRight, FaCheckCircle, FaCar, FaHotel, FaUsers } from "react-icons/fa";

export default function CircuitCustomBanner({ tour }) {
  if (!tour) return null;

  return (
    <div className="my-16">
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white overflow-hidden shadow-2xl p-8 sm:p-12 border border-amber-500/30">
        {/* Decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
              <span>✨</span>
              <span>100% Tailor-Made For You</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
              Want a Personalized{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                {tour.name}
              </span>{" "}
              Itinerary?
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              Every traveler travels differently. Whether you want to add extra days, upgrade to luxury heritage hotels, travel with family or seniors, or combine this circuit with another region, our senior tour planner crafts a bespoke plan within 24 hours at no extra charge.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Flexible Start Dates</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Choice of Hotel Tier</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Dedicated Chauffeur</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Personalized Pacing</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>Airport Meet & Greet</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                <span>24/7 WhatsApp Concierge</span>
              </div>
            </div>
          </div>

          {/* Right Action Box */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 sm:p-8 flex flex-col justify-between">
            <div className="mb-6">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block mb-1">
                Direct Planner Line
              </span>
              <h4 className="text-xl font-bold text-white mb-2">Speak to Dinesh Sharma</h4>
              <p className="text-xs text-slate-200 leading-relaxed">
                Receive customized hotel recommendations, route advice, and an itemized quote directly on WhatsApp or email.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/919871211186?text=${encodeURIComponent(
                  `Hello Shuk Tours, I would like to design a custom itinerary for ${tour.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <FaWhatsapp className="text-lg" />
                <span>Chat on WhatsApp (+91 98712 11186)</span>
              </a>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs tracking-wider uppercase border border-white/20 transition-all text-center"
              >
                <span>Request Custom Itinerary</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
