"use client";

import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaCalendarCheck, FaStar, FaShieldAlt } from "react-icons/fa";

export default function ToursCta() {
  return (
    <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-orange-600/20 via-amber-600/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Floating pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-6">
          <FaShieldAlt className="text-amber-400" />
          <span>Start Your Unforgettable Journey</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6 max-w-3xl mx-auto leading-tight">
          Ready to Experience India With{" "}
          <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
            Total Peace of Mind?
          </span>
        </h2>

        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Speak directly with our senior journey curator Dinesh Sharma. Whether you are traveling in two weeks or planning next year&apos;s grand adventure, we ensure every detail is tailored to perfection.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="https://wa.me/919871211186?text=Hello%20Shuk%20Tours,%20I%20would%20like%20to%20plan%20a%20private%20tour%20package%20across%20India."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
          >
            <FaWhatsapp className="text-lg" />
            <span>Plan Tour on WhatsApp (+91 98712 11186)</span>
          </a>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-md transition-all"
          >
            <FaCalendarCheck className="text-orange-400" />
            <span>Send Booking Inquiry</span>
          </Link>
        </div>

        {/* Quick contact direct strip */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs text-slate-300">
          <a
            href="tel:+919871211186"
            className="inline-flex items-center gap-2 hover:text-amber-400 transition-colors"
          >
            <FaPhoneAlt className="text-amber-400 text-xs" />
            <span>+91 98712 11186 / +91 98115 54064</span>
          </a>
          <a
            href="mailto:info@shuktoursindia.com"
            className="inline-flex items-center gap-2 hover:text-amber-400 transition-colors"
          >
            <FaEnvelope className="text-amber-400 text-xs" />
            <span>info@shuktoursindia.com</span>
          </a>
          <div className="inline-flex items-center gap-1.5 text-amber-300">
            <FaStar className="text-amber-400 text-xs" />
            <span className="font-semibold">4.9 / 5 Guest Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
