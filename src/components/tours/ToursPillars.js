import React from "react";
import { FaCar, FaUserTie, FaHotel, FaShieldAlt, FaRoute, FaCompass } from "react-icons/fa";

export default function ToursPillars() {
  const pillars = [
    {
      icon: FaCar,
      title: "100% Private Chauffeur-Driven Cars",
      description:
        "No shared tour buses or rigid schedules. Travel in immaculate, air-conditioned private Toyota Crystas or premium sedans with professional, vetted English-speaking drivers.",
      highlight: "All Tolls, Parking & Fuel Included",
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: FaUserTie,
      title: "Government Certified Local Historians",
      description:
        "Experience monuments beyond the surface. Our authorized local guides share untold stories of Mughal emperors, Rajput kingdoms, and ancient temples with priority monument entry.",
      highlight: "Skip Long Monument Queues",
      color: "from-amber-500 to-yellow-500",
    },
    {
      icon: FaHotel,
      title: "Handpicked Heritage & Boutique Stays",
      description:
        "From royal Rajasthan havelis and Taj Mahal view hotels to tranquil Kerala houseboats and Himalayan wooden retreats, every stay is thoroughly vetted for hygiene and comfort.",
      highlight: "Verified Cleanliness & Charm",
      color: "from-rose-500 to-orange-500",
    },
    {
      icon: FaShieldAlt,
      title: "Zero Hidden Costs & 24/7 Concierge",
      description:
        "Transparent pricing with no surprise tourist-trap stops. Benefit from continuous on-trip WhatsApp support from our senior management team from touchdown to takeoff.",
      highlight: "Direct Line to Dinesh Sharma",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <section className="py-20 bg-stone-50/70 border-t border-b border-stone-200/60 relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center pb-14 md:pb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold tracking-wider uppercase mb-3">
            <span>🛡️</span>
            <span>The Shuk Tours Difference</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Why Discerning Travelers Choose Us
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We don&apos;t just book tours — we design seamless, stress-free journeys where safety, authenticity, and comfort are never compromised.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-stone-200/80 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${pillar.color} flex items-center justify-center text-white text-xl shadow-md mb-6`}
                  >
                    <Icon />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    <span>{pillar.highlight}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
