"use client";

import React from "react";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";
import { getOptimizedImageUrl } from "@/lib/utils";
import { FaShieldAlt, FaCar, FaUserTie, FaHeadset, FaSearch, FaStar } from "react-icons/fa";

export default function ToursHero({ totalCircuits = 6, totalPackages = 45, onSearchFocus }) {
  const heroImage =
    "https://ik.imagekit.io/lnidb3pca/packages/Untitled%20design_20250929_144305_0000_page-0001.jpg?updatedAt=1765112621582";

  return (
    <section className="relative text-white overflow-hidden bg-slate-950">
      {/* Background Image with Dark Vignette Gradient */}
      <div className="absolute inset-0 z-0">
        <Image
          src={getOptimizedImageUrl(heroImage, 1920, 85)}
          alt="Shuk Tours India Travel Circuits"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105 animate-in fade-in duration-1000"
        />
        {/* Layered cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50" />
        <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950/90" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 md:pt-14 md:pb-28">
        {/* Breadcrumb with Dark-Friendly Styling */}
        <div className="mb-8 inline-block bg-slate-900/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
          <Breadcrumb items={[{ label: "Tour Circuits & Packages", href: "/tours" }]} />
        </div>

        {/* Floating Trust Pill */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/40 backdrop-blur-md text-amber-300 text-xs font-semibold tracking-wider uppercase">
            <FaShieldAlt className="text-amber-400 text-xs" />
            <span>Govt. of India Recognized Operator</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-slate-200 text-xs font-medium">
            <FaStar className="text-amber-400 text-xs" />
            <span>4.9 / 5 Guest Satisfaction Rating</span>
          </span>
        </div>

        {/* Main Headings */}
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.12]">
            Curated India Tour Circuits &{" "}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 bg-clip-text text-transparent">
              Tailored Expeditions
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-200/90 font-normal leading-relaxed mb-8 max-w-2xl">
            From the royal palaces of Rajasthan and the sacred ghats of Varanasi to tranquil Kerala backwaters and misty Himalayan peaks. Enjoy 100% private travel with dedicated chauffeurs and authorized local guides.
          </p>

          {/* Quick CTA & Jump Button */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#tours-explorer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <span>Explore All Tour Circuits</span>
              <span className="text-xs">↓</span>
            </a>

            <a
              href="https://wa.me/919871211186?text=Hi%20Shuk%20Tours,%20I%20am%20looking%20for%20a%20customized%20tour%20package%20in%20India."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md transition-all duration-200"
            >
              <span>Speak to Tour Specialist</span>
            </a>
          </div>
        </div>

        {/* Trust Badges Strip */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center shrink-0 text-orange-400">
              <FaCar className="text-base" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">100% Private Cars</p>
              <p className="text-xs text-slate-300">Sanitized AC sedans & SUVs</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0 text-amber-400">
              <FaUserTie className="text-base" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Govt. Licensed Guides</p>
              <p className="text-xs text-slate-300">UNESCO site historians</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0 text-emerald-400">
              <FaShieldAlt className="text-base" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">45+ Handcrafted Routes</p>
              <p className="text-xs text-slate-300">Fully customizable itineraries</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center shrink-0 text-sky-400">
              <FaHeadset className="text-base" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">24/7 Trip Concierge</p>
              <p className="text-xs text-slate-300">WhatsApp ground support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
