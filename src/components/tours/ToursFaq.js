"use client";

import React, { useState } from "react";
import { FaChevronDown, FaQuestionCircle, FaWhatsapp } from "react-icons/fa";

const FAQS = [
  {
    question: "Can I customize the tour itinerary, pace, or hotel categories?",
    answer:
      "Yes, 100%! Every tour listed on Shuk Tours India can be completely customized. You can adjust the number of days, swap destinations, upgrade or downgrade hotel classes (from heritage 5-star palaces to deluxe 3-star boutique stays), or add specific activities like hot air ballooning in Jaipur or wildlife safaris in Ranthambore.",
  },
  {
    question: "What is included in the tour packages?",
    answer:
      "Typically, our private tour packages include: private air-conditioned vehicle with dedicated professional driver, all fuel, interstate permits, highway tolls, parking charges, hotel accommodation with daily breakfast, government-authorized local monument guides, and 24/7 dedicated trip concierge. Meals and monument entry tickets can be bundled upon request.",
  },
  {
    question: "How do airport pickups and intercity transfers work?",
    answer:
      "Upon landing at Delhi (DEL) or any arrival airport, your private chauffeur will be waiting inside the terminal with a personalized Shuk Tours name board. They assist with luggage and escort you directly to your sanitized, air-conditioned vehicle. For intercity transfers, your driver coordinates pick-up times directly according to your schedule.",
  },
  {
    question: "Is India safe for solo female travelers, elderly guests, or families?",
    answer:
      "Absolutely. With Shuk Tours India, you are never left alone in unfamiliar transit. Our vetted drivers are experienced, polite, and respectful family men with clean background checks. We track all vehicles, provide a 24/7 direct WhatsApp emergency contact line, and arrange female-friendly guides upon request.",
  },
  {
    question: "What is the best time of year to take these tours?",
    answer:
      "For Rajasthan, the Golden Triangle, Central India, and South India, October through March offers pleasant sunny weather. The Himalayan regions (Spiti, Manali, Ladakh) are best visited from May through September. Wildlife parks in Corbett, Ranthambore, and Bandhavgarh are generally open from October to June.",
  },
  {
    question: "How do I secure a booking and what payment methods do you accept?",
    answer:
      "Booking is simple and transparent. After agreeing on your custom itinerary and dates, a nominal advance deposit confirms your private vehicle, guide, and hotel reservations. We accept secure online payments via Razorpay (Credit/Debit Cards, Net Banking, UPI) and international wire transfers. The balance can be paid upon arrival.",
  },
];

export default function ToursFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center pb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold tracking-wider uppercase mb-3">
            <FaQuestionCircle className="text-orange-600 text-xs" />
            <span>Tour Questions Answered</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>

          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about planning, customizing, and taking private tours across India with Shuk Tours.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-stone-200 overflow-hidden transition-all duration-200 bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-stone-50/70 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {faq.question}
                  </span>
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
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-stone-100 animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Help Sub-Card */}
        <div className="mt-12 text-center p-6 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <p className="text-sm font-bold text-slate-900">Have a specific question not covered here?</p>
            <p className="text-xs text-slate-500">Our trip planners respond promptly on WhatsApp.</p>
          </div>
          <a
            href="https://wa.me/919871211186?text=Hi%20Shuk%20Tours,%20I%20have%20a%20question%20about%20your%20tour%20packages."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md transition-colors shrink-0"
          >
            <FaWhatsapp className="text-sm" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
