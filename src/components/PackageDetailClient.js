"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getOptimizedImageUrl } from "@/lib/utils";
import {
  FaClock,
  FaMapMarkerAlt,
  FaCar,
  FaHotel,
  FaUserTie,
  FaShieldAlt,
  FaStar,
  FaCheck,
  FaTimes,
  FaWhatsapp,
  FaChevronDown,
  FaChevronUp,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarCheck,
  FaArrowRight,
  FaQuestionCircle,
  FaCompass,
  FaSuitcaseRolling,
  FaExpand,
} from "react-icons/fa";
import {
  staticInclusions,
  staticExclusions,
  staticFAQs,
} from "./packageStaticData";
import InquiryBox from "./InquiryBox";
import ReviewSlider from "./ReviewSlider";

export default function PackageDetailClient({ pkg, tour }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [openDays, setOpenDays] = useState({ 0: true }); // Open Day 1 by default
  const [allDaysOpen, setAllDaysOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);
  const router = useRouter();

  if (!pkg) return null;

  // Fallback images
  const defaultHeroImage =
    "https://images.unsplash.com/photo-1548013146-72479768bada?w=1920&h=1080&fit=crop";
  const heroImageUrl = pkg.heroImageUrl
    ? pkg.heroImageUrl.includes("imagekit.io")
      ? getOptimizedImageUrl(pkg.heroImageUrl, 1920, 85)
      : pkg.heroImageUrl
    : defaultHeroImage;

  // Pricing calculations
  const priceNumber = Number(pkg.price) || 0;
  const originalPrice = Math.round(priceNumber * 1.2);
  const nights = Math.max(1, pkg.durationDays - 1);

  // Inclusions & Exclusions: use database records if available, otherwise static defaults
  const inclusionsList =
    pkg.inclusions && pkg.inclusions.length > 0 ? pkg.inclusions : staticInclusions;
  const exclusionsList =
    pkg.exclusions && pkg.exclusions.length > 0 ? pkg.exclusions : staticExclusions;
  const faqsList =
    pkg.faqs && pkg.faqs.length > 0 ? pkg.faqs : staticFAQs;

  // Day plans
  const dayPlans = pkg.dayPlans || [];

  // Toggle single day
  const toggleDay = (idx) => {
    setOpenDays((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  // Toggle expand/collapse all days
  const toggleAllDays = () => {
    if (allDaysOpen) {
      setOpenDays({});
      setAllDaysOpen(false);
    } else {
      const all = {};
      dayPlans.forEach((_, i) => {
        all[i] = true;
      });
      setOpenDays(all);
      setAllDaysOpen(true);
    }
  };

  // Booking navigation
  const handleBookNow = () => {
    router.push(
      `/booking?package=${pkg.id}&tour=${encodeURIComponent(
        tour?.name || "Tour"
      )}&packageName=${encodeURIComponent(pkg.name)}&price=${pkg.price}&duration=${
        pkg.durationDays
      }`
    );
  };

  // WhatsApp link
  const whatsappUrl = `https://wa.me/919871211186?text=${encodeURIComponent(
    `Hello Dinesh, I would like to inquire about booking the "${pkg.name}" (${pkg.durationDays} Days / ${nights} Nights) package.`
  )}`;

  // Gallery images list
  const galleryImages = pkg.images || [];

  // Navigation tabs
  const navTabs = [
    { id: "overview", label: "Overview" },
    ...(pkg.highlights?.length ? [{ id: "highlights", label: "Highlights" }] : []),
    ...(dayPlans.length ? [{ id: "itinerary", label: "Day-wise Itinerary" }] : []),
    { id: "inclusions", label: "What's Covered" },
    ...(galleryImages.length ? [{ id: "gallery", label: "Photo Gallery" }] : []),
    { id: "faqs", label: "Trip FAQs" },
    { id: "inquiry", label: "Send Inquiry" },
  ];

  const scrollToSection = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#FAF9F6] text-slate-800 antialiased min-h-screen">
      {/* ──────────────────────────────────────────────────────────
          1. HERO HEADER SECTION
      ────────────────────────────────────────────────────────── */}
      <section className="relative text-white overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImageUrl}
            alt={pkg.name}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center transform scale-105 animate-in fade-in duration-1000"
          />
          {/* Layered cinematic overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50" />
          <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950/90" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 md:pt-14 md:pb-24">
          {/* Floating Trust Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 backdrop-blur-md text-amber-300 text-xs font-bold uppercase tracking-wider">
              <FaShieldAlt className="text-amber-400 text-xs" />
              <span>Govt. of India Recognized Operator</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-slate-200 text-xs font-semibold">
              <FaStar className="text-amber-400 text-xs" />
              <span>4.9 / 5 Guest Satisfaction</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-md text-emerald-300 text-xs font-semibold">
              <FaCar className="text-emerald-400 text-xs" />
              <span>100% Private Chauffeur Cars</span>
            </span>
          </div>

          {/* Package Title */}
          <div className="max-w-4xl">
            <p className="text-xs uppercase tracking-[2px] font-bold text-amber-400 mb-2">
              {tour?.name || "Curated Private Tour"}
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight">
              {pkg.name}
            </h1>

            {pkg.location && (
              <div className="flex items-center gap-2 text-sm sm:text-base text-slate-200 font-medium mb-8">
                <FaMapMarkerAlt className="text-orange-400 text-sm shrink-0" />
                <span className="line-clamp-1">{pkg.location}</span>
              </div>
            )}

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleBookNow}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Book This Tour</span>
                <FaArrowRight className="text-xs" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm bg-emerald-600/90 hover:bg-emerald-600 text-white border border-emerald-500/40 backdrop-blur-md shadow-md transition-all duration-200"
              >
                <FaWhatsapp className="text-base" />
                <span>Quick WhatsApp Quote</span>
              </a>

              <button
                onClick={() => scrollToSection("itinerary")}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
              >
                <span>View Daily Itinerary</span>
                <span>↓</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center shrink-0 text-orange-400">
                <FaClock className="text-base" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Duration</p>
                <p className="text-sm sm:text-base font-bold text-white">
                  {pkg.durationDays} Days / {nights} Nights
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0 text-amber-400">
                <FaCar className="text-base" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Vehicle Class</p>
                <p className="text-sm sm:text-base font-bold text-white">Private Sedan / SUV</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0 text-emerald-400">
                <FaUserTie className="text-base" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Guiding Service</p>
                <p className="text-sm sm:text-base font-bold text-white">Certified Local Guides</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center shrink-0 text-sky-400">
                <span className="text-base font-bold">$</span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Starting Price</p>
                <p className="text-sm sm:text-base font-bold text-amber-400">
                  ${priceNumber.toLocaleString()}{" "}
                  <span className="text-[10px] text-slate-400 font-normal">/ person</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          2. STICKY IN-PAGE NAVIGATION BAR
      ────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between overflow-x-auto py-3 gap-6 scrollbar-none">
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-stone-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick Header Price & CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                From
              </span>
              <span className="text-base font-extrabold text-slate-900">
                ${priceNumber.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleBookNow}
              className="px-5 py-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all"
            >
              Book Now
            </button>
          </div>
        </div>
      </nav>

      {/* ──────────────────────────────────────────────────────────
          3. MAIN CONTENT WITH RIGHT SIDEBAR
      ────────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* ── LEFT COLUMN (Content) ── */}
          <main className="lg:col-span-8 space-y-12">
            {/* OVERVIEW */}
            <section id="overview" className="scroll-mt-24">
              <SectionTitle badge="Trip Overview" title="About This Journey" />
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-xs">
                {pkg.overview ? (
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 whitespace-pre-line">
                    {pkg.overview}
                  </p>
                ) : (
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
                    {pkg.description}
                  </p>
                )}

                {/* 4 Travel Pillars Snapshot */}
                <div className="pt-6 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                    <FaCar className="text-orange-500 text-base mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Private Air-Conditioned Vehicle</h4>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        Dedicated sedan or Toyota Crysta with experienced English-speaking chauffeur.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                    <FaHotel className="text-amber-500 text-base mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Handpicked Hotels with Breakfast</h4>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        Verified 3★, 4★, or 5★ heritage properties selected for charm and hygiene.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                    <FaUserTie className="text-emerald-500 text-base mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Government Authorized Guides</h4>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        Expert historians for monument tours and rich cultural insights.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                    <FaShieldAlt className="text-sky-500 text-base mt-1 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Zero Hidden Tolls & Fees</h4>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        All interstate permits, highway tolls, parking charges, and taxes covered.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* HIGHLIGHTS */}
            {pkg.highlights && pkg.highlights.length > 0 && (
              <section id="highlights" className="scroll-mt-24">
                <SectionTitle badge="Key Experiences" title="Package Highlights" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {pkg.highlights.map((highlight, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-2xl p-4 border border-stone-200/90 shadow-xs hover:border-orange-500/40 hover:shadow-md transition-all flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5 text-xs">
                        ✦
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                        {typeof highlight === "string" ? highlight : highlight.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* DAY-WISE ITINERARY */}
            {dayPlans.length > 0 && (
              <section id="itinerary" className="scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <SectionTitle badge="Full Itinerary" title="Day-by-Day Journey Plan" />
                  <button
                    type="button"
                    onClick={toggleAllDays}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-stone-100 text-xs font-bold text-slate-700 border border-stone-200 transition-colors shadow-xs"
                  >
                    <span>{allDaysOpen ? "Collapse All Days" : "Expand All Days"}</span>
                    {allDaysOpen ? <FaChevronUp className="text-[10px]" /> : <FaChevronDown className="text-[10px]" />}
                  </button>
                </div>

                <div className="space-y-4">
                  {dayPlans.map((dayPlan, index) => {
                    const isOpen = !!openDays[index];
                    return (
                      <div
                        key={index}
                        className={`rounded-3xl border bg-white overflow-hidden transition-all duration-200 ${
                          isOpen
                            ? "border-orange-500/50 shadow-md ring-1 ring-orange-500/20"
                            : "border-stone-200/90 shadow-xs hover:border-stone-300"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleDay(index)}
                          className="w-full p-5 sm:p-6 text-left flex items-start sm:items-center justify-between gap-4 hover:bg-stone-50/60 transition-colors focus:outline-none"
                          aria-expanded={isOpen}
                        >
                          <div className="flex items-center gap-4">
                            <span className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-md shadow-orange-600/20">
                              {dayPlan.dayNumber}
                            </span>
                            <div>
                              <span className="text-[10px] uppercase tracking-wider font-bold text-orange-600 block">
                                Day {dayPlan.dayNumber}
                              </span>
                              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                                {dayPlan.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                              isOpen
                                ? "bg-orange-600 text-white rotate-180"
                                : "bg-stone-100 text-slate-600"
                            }`}
                          >
                            <FaChevronDown className="text-xs" />
                          </div>
                        </button>

                        {isOpen && (
                          <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-stone-100 text-slate-700 text-sm leading-relaxed sm:pl-[76px] animate-in fade-in duration-200">
                            <p className="whitespace-pre-line leading-relaxed">{dayPlan.description}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* WHAT'S COVERED: INCLUSIONS & EXCLUSIONS */}
            <section id="inclusions" className="scroll-mt-24">
              <SectionTitle badge="Transparency Guarantee" title="What is Covered" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Inclusions Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-emerald-200 shadow-xs">
                  <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-emerald-100">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                      <FaCheck />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-emerald-900">Included in Package</h3>
                      <p className="text-[11px] text-emerald-700 font-medium">Provided throughout your journey</p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                    {inclusionsList.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <FaCheck className="text-emerald-500 text-xs shrink-0 mt-1" />
                        <span>{typeof inc === "string" ? inc : inc.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-rose-200 shadow-xs">
                  <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-rose-100">
                    <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-sm">
                      <FaTimes />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-rose-900">Excluded from Package</h3>
                      <p className="text-[11px] text-rose-700 font-medium">Clear & transparent guidelines</p>
                    </div>
                  </div>

                  <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                    {exclusionsList.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <FaTimes className="text-rose-400 text-xs shrink-0 mt-1" />
                        <span>{typeof exc === "string" ? exc : exc.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* PHOTO GALLERY */}
            {galleryImages.length > 0 && (
              <section id="gallery" className="scroll-mt-24">
                <SectionTitle badge="Visual Journey" title="Photo Gallery" />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {galleryImages.map((image, index) => {
                    const fallback =
                      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop";
                    const imgUrl = image.url
                      ? image.url.includes("imagekit.io")
                        ? getOptimizedImageUrl(image.url, 800, 80)
                        : image.url
                      : fallback;

                    return (
                      <div
                        key={index}
                        onClick={() => setSelectedGalleryImage(imgUrl)}
                        className={`relative rounded-2xl overflow-hidden group cursor-pointer bg-stone-100 shadow-xs border border-stone-200 ${
                          index === 0
                            ? "col-span-2 row-span-2 aspect-video"
                            : "aspect-square"
                        }`}
                      >
                        <Image
                          src={imgUrl}
                          alt={image.altText || `${pkg.name} Gallery ${index + 1}`}
                          fill
                          sizes="(max-width: 768px) 50vw, 33vw"
                          loading="lazy"
                          className="object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <span className="p-2 rounded-full bg-white/90 text-slate-900 shadow-lg text-sm">
                            <FaExpand />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* TRIP FAQS */}
            <section id="faqs" className="scroll-mt-24">
              <SectionTitle badge="Practical Information" title="Frequently Asked Questions" />

              <div className="space-y-3.5">
                {faqsList.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {faq.question}
                        </span>
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                            isOpen
                              ? "bg-orange-600 text-white rotate-180"
                              : "bg-stone-100 text-slate-600"
                          }`}
                        >
                          <FaChevronDown className="text-xs" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-stone-100 animate-in fade-in duration-200">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* BESPOKE CUSTOMIZATION CALLOUT */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white rounded-3xl p-7 sm:p-10 border border-amber-500/30 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">
                    Need Custom Adjustments?
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                    Modify This Itinerary to Fit Your Wishlist
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                    Add or remove days, change hotel classes (heritage palace, 4★, or boutique), or add special activities. Dinesh Sharma tailors it within 24 hours.
                  </p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Customize on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* INQUIRY SECTION */}
            <section id="inquiry" className="scroll-mt-24">
              <InquiryBox />
            </section>
          </main>

          {/* ── RIGHT COLUMN (Sticky Booking Sidebar) ── */}
          <aside className="lg:col-span-4 sticky top-24 space-y-6">
            {/* Primary Pricing Card */}
            <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xl p-6 sm:p-7 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider">
                  <FaStar className="text-amber-600 text-[10px]" />
                  <span>Verified Best Rate</span>
                </span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  Save 17%
                </span>
              </div>

              {/* Price header */}
              <div className="mb-6">
                <span className="text-xs text-slate-400 font-semibold block mb-0.5">Starting from</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                    ${priceNumber.toLocaleString()}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    ${originalPrice.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">per person (Private AC Vehicle & Chauffeur)</p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-6">
                <button
                  onClick={handleBookNow}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-600/25 transition-all transform hover:-translate-y-0.5"
                >
                  <FaCalendarCheck className="text-sm" />
                  <span>Book This Package Now</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Get WhatsApp Quote</span>
                </a>

                <button
                  onClick={() => scrollToSection("inquiry")}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-800 font-semibold text-xs transition-colors"
                >
                  <span>Send Custom Inquiry</span>
                </button>
              </div>

              {/* Trust signals list */}
              <div className="pt-5 border-t border-stone-100 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <FaCheck className="text-emerald-500 text-xs shrink-0" />
                  <span>100% Private Chauffeured Tour (No sharing)</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheck className="text-emerald-500 text-xs shrink-0" />
                  <span>Free airport meet & greet with luggage help</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheck className="text-emerald-500 text-xs shrink-0" />
                  <span>Zero hidden interstate road taxes or tolls</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheck className="text-emerald-500 text-xs shrink-0" />
                  <span>Secure payment via Razorpay / International Cards</span>
                </div>
              </div>
            </div>

            {/* Quick Contact & Concierge Card */}
            <div className="bg-white rounded-3xl border border-stone-200/90 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md">
                  ST
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Direct Travel Concierge</h4>
                  <p className="text-xs text-slate-500">Shuk Tours India • 24/7 Support</p>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-stone-100 text-xs text-slate-600">
                <a
                  href="tel:+919871211186"
                  className="flex items-center gap-2.5 hover:text-orange-600 transition-colors"
                >
                  <FaPhoneAlt className="text-orange-500 text-xs shrink-0" />
                  <span className="font-semibold">+91 98712 11186 / +91 98115 54064</span>
                </a>

                <a
                  href="mailto:info@shuktoursindia.com"
                  className="flex items-center gap-2.5 hover:text-orange-600 transition-colors"
                >
                  <FaEnvelope className="text-orange-500 text-xs shrink-0" />
                  <span>info@shuktoursindia.com</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          4. GUEST TESTIMONIALS SLIDER
      ────────────────────────────────────────────────────────── */}
      <ReviewSlider />

      {/* ──────────────────────────────────────────────────────────
          5. FULLSCREEN LIGHTBOX FOR GALLERY
      ────────────────────────────────────────────────────────── */}
      {selectedGalleryImage && (
        <div
          onClick={() => setSelectedGalleryImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <div className="relative max-w-4xl max-h-[85vh] w-full h-[70vh]">
            <Image
              src={selectedGalleryImage}
              alt="Gallery Preview"
              fill
              className="object-contain"
            />
            <button
              onClick={() => setSelectedGalleryImage(null)}
              className="absolute top-4 right-4 p-3 rounded-full bg-slate-900/80 text-white hover:bg-orange-600 transition-colors text-sm shadow-lg"
            >
              <FaTimes />
            </button>
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────────
          6. MOBILE STICKY BOTTOM CONVERSION BAR
      ────────────────────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 p-3.5 px-4 lg:hidden flex items-center justify-between shadow-2xl">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
            From
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-extrabold text-slate-900">
              ${priceNumber.toLocaleString()}
            </span>
            <span className="text-[10px] text-slate-500">/ person</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-emerald-600 text-white shadow-md"
            title="Chat on WhatsApp"
          >
            <FaWhatsapp className="text-base" />
          </a>

          <button
            onClick={handleBookNow}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 text-white text-xs font-bold uppercase tracking-wider shadow-md active:scale-95 transition-all"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

// Reusable Section Header
function SectionTitle({ badge, title }) {
  return (
    <div className="mb-6">
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold uppercase tracking-wider mb-2">
          <span>📍</span>
          <span>{badge}</span>
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
        {title}
      </h2>
    </div>
  );
}
