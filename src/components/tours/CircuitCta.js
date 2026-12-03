"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaCalendarCheck, FaShieldAlt, FaStar } from "react-icons/fa";

export default function CircuitCta({ tourName = "this tour" }) {
  return (
    <section className="py-20 bg-slate-950 text-white relative overflow-hidden mt-12 rounded-3xl">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-orange-600/20 via-amber-600/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-6">
          <FaShieldAlt className="text-amber-400" />
          <span>Exclusive Private Tour Guarantee</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5 leading-tight">
          Ready to Experience{" "}
          <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
            {tourName}?
          </span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Speak directly with our senior journey curator Dinesh Sharma for instant pricing, hotel upgrades, and customized routing.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href={`https://wa.me/919871211186?text=${encodeURIComponent(
              `Hello Dinesh, I would like to plan and book a package for ${tourName}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
          >
            <FaWhatsapp className="text-lg" />
            <span>Chat on WhatsApp (+91 98712 11186)</span>
          </a>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-md transition-all"
          >
            <FaCalendarCheck className="text-orange-400" />
            <span>Send Booking Inquiry</span>
          </Link>
        </div>

        {/* Other circuits link */}
        <div className="flex items-center justify-center gap-6 text-xs text-slate-400">
          <Link
            href="/tours"
            className="hover:text-amber-400 underline underline-offset-4 transition-colors"
          >
            ← Explore Other India Tour Circuits
          </Link>
          <span>•</span>
          <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
            <FaStar className="text-xs text-amber-400" />
            <span>4.9 / 5 Guest Rating</span>
          </span>
        </div>
      </div>
    </section>
  );
}
