// "use client";

import HeroSection from "../landing/HeroSection";
import ToursSection from "../components/ToursSection";
import VideosSection from "../components/VideosSection";
import ReviewSlider from "../components/ReviewSlider";
import ComplaintBox from "../components/ComplaintBox";
import InquiryBox from "../components/InquiryBox";
import Link from "next/link";
import { getAllTours } from "../lib/server/data-fetching";
import CertificatesSection from "@/components/CertificatesSection";

export const metadata = {
  title: "Home | Shuk Tours India",
  description:
    "Discover the best travel experiences in India with Shuk Tours India. Explore customized tour packages, cultural tours, adventure trips, and more. Your trusted travel partner for unforgettable journeys across India.",

  keywords: [
    "India tours",
    "India tourism",
    "India travel packages",
    "best India tour operator",
    "India holiday packages",
    "India vacation packages",
    "north India tours",
    "south India tours",
    "Rajasthan tour packages",
    "Golden Triangle tours",
    "Delhi Agra Jaipur tours",
    "Kerala tour packages",
    "Goa holiday packages",
    "Himachal Pradesh tours",
    "Honeymoon packages India",
    "India adventure tours",
    "cultural tours India",
    "heritage tours India",
    "wildlife tours India",
    "luxury tours India",
    "budget tours India",
    "private tours India",
    "customized India tours",
    "group tours India",
    "India sightseeing packages",
    "guided tours India",
    "India travel itinerary",
    "India trip planner",
    "India tourism guide",
    "top places to visit in India",
    "India pilgrimage tours",
    "spiritual tours India",
    "Ayodhya tour packages",
    "Varanasi tour packages",
    "Taj Mahal tours",
    "temple tours India",
    "family tour packages India",
    "India travel agency",
    "best travel partner India",
    "tour operators in India",
    "trusted India tour company",
    "India tourist attractions",
    "India tourism services",
    "airport pickup India",
    "taxi services India tourism",
    "India road trips",
    "India travel experiences",
    "India eco tourism",
    "India adventure travel",
    "India cultural experiences",
  ],

  openGraph: {
    title: "Shuk Tours India - Best Travel Partner for India Tours & Packages",
    description:
      "Discover world-class travel experiences in India with customized tour packages from Shuk Tours India.",
    url: "https://shuk-tours-india.com",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "/page-0004.jpg",
        width: 1200,
        height: 630,
        alt: "Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shuk Tours India - Best Travel Partner for India Tours & Packages",
    description:
      "Discover the best travel experiences in India with Shuk Tours India. Explore customized tours and packages.",
    images: ["/page-0007.jpg"],
    creator: "shuktoursindia",
  },

  alternates: {
    canonical: "https://shuk-tours-india.com",
  },
};

export default async function Home() {
  // Fetch tours data from database
  const tours = await getAllTours();

  return (
    <div className="flex flex-col min-h-screen font-inter antialiased bg-white text-slate-900 selection:bg-orange-500 selection:text-white">
      <main className="grow -mt-[120px] md:-mt-[112px]">
        <HeroSection />

        {/* Global Trust & Peace-of-Mind Bar */}
        <section className="bg-white border-b border-stone-200/80 py-8 px-4 sm:px-6 relative z-20 shadow-xs">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center shrink-0 text-2xl shadow-xs">
                  🏛️
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Govt. Accredited</h4>
                  <p className="text-xs text-slate-500">Ministry of Tourism (NIDHI+)</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center shrink-0 text-2xl shadow-xs">
                  🛡️
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Verified Chauffeurs</h4>
                  <p className="text-xs text-slate-500">English-speaking & licensed</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0 text-2xl shadow-xs">
                  💎
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Best Price Guarantee</h4>
                  <p className="text-xs text-slate-500">Zero hidden tourist markups</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center shrink-0 text-2xl shadow-xs">
                  📞
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">24/7 Trip Support</h4>
                  <p className="text-xs text-slate-500">Dedicated WhatsApp concierge</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tours Section */}
        <section id="tours" className="py-20 bg-stone-50/70 border-b border-stone-200/60 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center pb-14 md:pb-18">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wider uppercase mb-3">
                <span>📍</span>
                <span>Handcrafted Tour Circuits</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                Explore Incredible India
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Discover iconic monuments, serene backwaters, royal palaces, and sacred rivers with our expertly curated private tours.
              </p>
            </div>

            {/* Tours Grid */}
            {tours && tours.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 [&>*:last-child:nth-child(3n+1)]:lg:col-start-2">
                {tours.slice(0, 7).map((tour) => (
                  <ToursSection key={tour.id} tour={tour} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 shadow-sm max-w-xl mx-auto">
                <p className="text-slate-600 text-base mb-6">Our tour packages are currently being updated.</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-md transition-all"
                >
                  Contact Concierge
                </Link>
              </div>
            )}

            {/* Bottom Callout */}
            <div className="mt-16 text-center">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white px-8 py-5 rounded-2xl border border-stone-200/80 shadow-md">
                <span className="text-sm font-medium text-slate-700">
                  Looking for a customized circuit or same-day departure?
                </span>
                <Link
                  href="/tours"
                  className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700 group"
                >
                  <span>Explore All Tour Circuits</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Videos Section */}
        <VideosSection />

        {/* Inquiry Section */}
        <InquiryBox />

        {/* Why India Section */}
        <section id="why-india" className="py-20 bg-white border-b border-stone-200/60 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center pb-14 md:pb-18">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wider uppercase mb-3">
                <span>🌏</span>
                <span>The Magic of India</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                Why Choose India?
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                India is not just a destination — it is an unforgettable awakening of senses, ancient philosophies, and living heritage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {/* Cultural Heritage */}
              <div className="group bg-stone-50/80 hover:bg-white p-7 rounded-2xl border border-stone-200/80 hover:border-orange-300 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-amber-100 text-orange-600 rounded-2xl flex items-center justify-center mb-5 shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Rich Heritage</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Home to 40+ UNESCO World Heritage Sites, centuries-old Mughal architecture, and grand Rajput fortresses.
                </p>
              </div>

              {/* Diverse Culture */}
              <div className="group bg-stone-50/80 hover:bg-white p-7 rounded-2xl border border-stone-200/80 hover:border-blue-300 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600 rounded-2xl flex items-center justify-center mb-5 shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Vibrant Diversity</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  28 states, hundreds of unique dialects, and colorful festivals that welcome travelers with heartfelt hospitality.
                </p>
              </div>

              {/* Spiritual Journey */}
              <div className="group bg-stone-50/80 hover:bg-white p-7 rounded-2xl border border-stone-200/80 hover:border-purple-300 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-fuchsia-100 text-purple-600 rounded-2xl flex items-center justify-center mb-5 shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Spiritual Awakening</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  From evening Ganga Aarti in Varanasi to serene meditation in the Himalayan foothills, experience profound inner peace.
                </p>
              </div>

              {/* Natural Beauty */}
              <div className="group bg-stone-50/80 hover:bg-white p-7 rounded-2xl border border-stone-200/80 hover:border-emerald-300 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-5 shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Natural Wonders</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Pristine backwaters, golden sand dunes in the Thar Desert, lush tea plantations, and royal Bengal tiger reserves.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-14">
              <Link
                href="/tours"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-lg shadow-orange-600/20 hover:shadow-orange-600/30 transition-all transform hover:-translate-y-0.5"
              >
                <span>Find Your Ideal Journey</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <ReviewSlider />

        {/* Certificates Section */}
        <CertificatesSection />

        {/* Our Services Section */}
        <section className="py-20 bg-stone-50/80 border-b border-stone-200/60 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center pb-14 md:pb-18">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wider uppercase mb-3">
                <span>👑</span>
                <span>Premium Hospitality</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                Our Services
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Comprehensive private travel solutions designed to make your journey through India effortless, safe, and truly unforgettable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {/* Customized Tours */}
              <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-5">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Customized Tours</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  100% tailor-made itineraries designed around your private schedule, interests, and preferred travel pace.
                </p>
              </div>

              {/* Expert Guides */}
              <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-5">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Licensed Local Guides</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Authorized, English-fluent local historians who bring India&apos;s monuments and folklore vividly to life.
                </p>
              </div>

              {/* Accommodation */}
              <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-5">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Heritage & Luxury Stays</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Handpicked palace hotels, authentic royal havelis, and boutique luxury resorts verified for comfort.
                </p>
              </div>

              {/* 24/7 Support */}
              <div className="bg-white p-7 rounded-2xl border border-stone-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-5">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.34a10 10 0 100 19.32 10 10 0 000-19.32z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">24/7 Dedicated Support</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Continuous on-ground coordination and prompt WhatsApp assistance from departure to safe return.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-14">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-lg shadow-orange-600/20 hover:shadow-orange-600/30 transition-all transform hover:-translate-y-0.5"
              >
                <span>Plan with a Specialist</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </section>

        <ComplaintBox />
      </main>
    </div>
  );
}
