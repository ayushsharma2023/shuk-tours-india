"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaStar,
  FaArrowUp,
  FaCheckCircle,
  FaCar,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const topCircuits = [
    { label: "Golden Triangle Tour", href: "/tours/golden-triangle-tour" },
    { label: "UNESCO Same Day Tour", href: "/tours/unesco-same-day-tour" },
    { label: "Spiritual & Religious Tours", href: "/tours/religious-tours" },
    { label: "South India & Backwaters", href: "/tours/south-india-tour" },
    { label: "Himalaya & North East", href: "/tours/himalaya-tour" },
    { label: "Tiger Reserves & Wildlife", href: "/tours/tiger-reserves-and-wildlife-national-parks" },
  ];

  const popularDestinations = [
    { label: "Delhi, Agra & Taj Mahal", href: "/tours/golden-triangle-tour" },
    { label: "Jaipur, Udaipur & Rajasthan", href: "/tours/golden-triangle-tour" },
    { label: "Varanasi & Sacred Ghats", href: "/tours/religious-tours" },
    { label: "Kerala Backwaters & Munnar", href: "/tours/south-india-tour" },
    { label: "Hampi & Western Ghats", href: "/tours/south-india-tour" },
    { label: "Spiti Valley & Manali", href: "/tours/himalaya-tour" },
    { label: "Kaziranga & Bandhavgarh", href: "/tours/tiger-reserves-and-wildlife-national-parks" },
  ];

  const quickLinks = [
    { label: "About Shuk Tours", href: "/about" },
    { label: "All Tour Circuits", href: "/tours" },
    { label: "Travel Blog & Guides", href: "/blog" },
    { label: "Trip Planning FAQ", href: "/faq" },
    { label: "Contact Concierge", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 relative overflow-hidden border-t border-white/10 font-inter">
      {/* Decorative ambient gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* ──────────────────────────────────────────────────────────
          1. TOP CONSULTATION / CONCIERGE BANNER STRIP
      ────────────────────────────────────────────────────────── */}
      <div className="border-b border-white/10 bg-slate-900/60 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold uppercase tracking-wider mb-2 border border-amber-400/30">
                <FaShieldAlt className="text-amber-400 text-xs" />
                <span>Bespoke Travel Assistance</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Planning a Private Journey Across India?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                Connect with our senior journey curator Dinesh Sharma for customized routes, luxury heritage stays, and private chauffeur quotes within hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="https://wa.me/919871211186?text=Hi%20Shuk%20Tours,%20I%20would%20like%20to%20plan%20a%20private%20tour%20package."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <FaWhatsapp className="text-base" />
                <span>WhatsApp (+91 98712 11186)</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs tracking-wider uppercase border border-white/20 transition-colors"
              >
                <span>Request Custom Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          2. MAIN FOOTER CONTENT (MULTI-COLUMN)
      ────────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand, Credentials & Tripadvisor (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              {/* Logo & Brand Name */}
              <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
                <Image
                  src="/logo.png"
                  alt="Shuk Tours India Logo"
                  width={46}
                  height={46}
                  className="rounded-full w-11 h-11 bg-white p-0.5 shadow-md border border-white/20 transition-transform group-hover:scale-105"
                />
                <div className="text-left">
                  <span className="block text-lg font-extrabold text-white tracking-wide">
                    SHUK TOURS INDIA
                  </span>
                  <span className="block text-[10px] uppercase tracking-widest text-amber-400 font-semibold">
                    Private Chauffeur & Heritage Tours
                  </span>
                </div>
              </Link>

              {/* Tagline */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                India&apos;s premier boutique travel company specializing in 100% private chauffeur-driven tours, curated golden triangle journeys, sacred pilgrimage circuits, and authentic luxury escapes.
              </p>

              {/* Government Recognition & Trust Pill */}
              <div className="mb-6 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-400/30">
                  <FaShieldAlt className="text-sm" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">
                    Govt. of India Recognized Operator
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Approved by Ministry of Tourism • Verified Fleet
                  </p>
                </div>
              </div>

              {/* Tripadvisor Badge */}
              <div className="mb-6">
                <a
                  href="https://www.tripadvisor.in/Attraction_Review-g297615-d34563104-Reviews-Shuk_Tours_India-Gurugram_Gurgaon_Gurgaon_District_Haryana.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/15 px-4 py-2.5 rounded-2xl border border-white/15 transition-all hover:border-emerald-500 group"
                  aria-label="Visit Shuk Tours India on Tripadvisor"
                >
                  <Image
                    src="/OIP.jpg"
                    alt="Tripadvisor"
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain rounded-full bg-white p-0.5 shrink-0"
                  />
                  <div className="text-left">
                    <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <span className="font-bold text-white ml-1">5.0</span>
                    </div>
                    <span className="block text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                      Top Rated on Tripadvisor
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-3">
                Connect With Us
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.facebook.com/share/194EuASBRj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="text-xs" />
                </a>

                <a
                  href="https://www.instagram.com/shuktours_india?igsh=MWJpdGcwaW8wN3cxbQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-amber-600 hover:via-rose-600 hover:to-purple-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10"
                  aria-label="Instagram"
                >
                  <FaInstagram className="text-xs" />
                </a>

                <a
                  href="https://youtube.com/@shuktours?si=QIFv9pPz9a5Kz9LN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FF0000] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10"
                  aria-label="YouTube"
                >
                  <FaYoutube className="text-xs" />
                </a>

                <a
                  href="https://www.linkedin.com/in/shuk-tours-india-660102386?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0A66C2] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="text-xs" />
                </a>

                <a
                  href="https://wa.me/919871211186"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-white/10"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp className="text-xs" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Tour Circuits (2.5 cols) */}
          <div className="lg:col-span-3">
            <h6 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 pb-2 border-b border-white/10">
              Curated Tour Circuits
            </h6>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {topCircuits.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-orange-400 transition-colors inline-flex items-center gap-1.5 leading-snug group"
                  >
                    <span className="text-[10px] text-amber-500 opacity-60 group-hover:opacity-100 transition-opacity">
                      ›
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/tours"
                  className="text-xs font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1 group"
                >
                  <span>Explore All 45+ Circuits</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Top Destinations (2.5 cols) */}
          <div className="lg:col-span-2">
            <h6 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 pb-2 border-b border-white/10">
              Top Destinations
            </h6>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {popularDestinations.map((dest, idx) => (
                <li key={idx}>
                  <Link
                    href={dest.href}
                    className="text-slate-300 hover:text-orange-400 transition-colors inline-flex items-center gap-1.5 leading-snug group"
                  >
                    <span className="text-[10px] text-amber-500 opacity-60 group-hover:opacity-100 transition-opacity">
                      ›
                    </span>
                    <span>{dest.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Links & Contact Operations (3 cols) */}
          <div className="lg:col-span-3">
            <h6 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 pb-2 border-b border-white/10">
              24/7 Operations Hub
            </h6>

            <div className="space-y-3.5 text-xs text-slate-300 mb-6">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-orange-400 text-xs shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Rajendra Park, Gurugram, Haryana 122001, National Capital Region (NCR), India
                </p>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-2.5">
                <FaPhoneAlt className="text-emerald-400 text-xs shrink-0 mt-0.5" />
                <div>
                  <a
                    href="tel:+919871211186"
                    className="hover:text-white transition-colors font-semibold block"
                  >
                    +91 98712 11186 (Primary Desk)
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-2.5">
                <FaEnvelope className="text-sky-400 text-xs shrink-0 mt-0.5" />
                <div>
                  <a
                    href="mailto:info@shuktoursindia.com"
                    className="hover:text-white transition-colors block"
                  >
                    info@shuktoursindia.com
                  </a>
                  <a
                    href="mailto:shuk.toursindia@gmail.com"
                    className="hover:text-white transition-colors text-[11px] text-slate-400 block"
                  >
                    shuk.toursindia@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Essential Navigation */}
            <div className="pt-3 border-t border-white/10">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-2">
                Quick Navigation
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-400">
                {quickLinks.slice(0, 5).map((l, i) => (
                  <Link
                    key={i}
                    href={l.href}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────
            3. TRUST & TRAVEL GUARANTEES STRIP
        ────────────────────────────────────────────────────────── */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-emerald-400 shrink-0 text-sm" />
            <span>100% Private Chauffeured Tours</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-emerald-400 shrink-0 text-sm" />
            <span>Govt. Licensed Tour Historians</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-emerald-400 shrink-0 text-sm" />
            <span>Zero Hidden Tolls, Taxes or Fees</span>
          </div>
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-emerald-400 shrink-0 text-sm" />
            <span>Secure Online Payments & Razorpay</span>
          </div>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          4. BOTTOM BAR: COPYRIGHT & POLICIES
      ────────────────────────────────────────────────────────── */}
      <div className="border-t border-white/10 bg-slate-950/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="text-center md:text-left">
            <p>
              &copy; {currentYear} <strong className="text-slate-300">SHUK TOURS INDIA</strong>. All rights reserved. Dedicated to unforgettable Indian journeys.
            </p>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <Link href="/privacy-policy" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-of-service" className="hover:text-slate-200 transition-colors">
              Terms of Service
            </Link>
            <span>•</span>
            <Link href="/faq" className="hover:text-slate-200 transition-colors">
              FAQ
            </Link>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-colors ml-2"
              title="Back to Top"
            >
              <span>Back to Top</span>
              <FaArrowUp className="text-[10px]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
