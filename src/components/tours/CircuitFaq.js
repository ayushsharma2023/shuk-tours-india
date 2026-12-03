"use client";

import React, { useState } from "react";
import { FaChevronDown, FaQuestionCircle, FaWhatsapp } from "react-icons/fa";

export default function CircuitFaq({ tourName = "this tour" }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: `Can I customize the schedule or swap cities in ${tourName}?`,
      answer: `Yes, absolutely! Every itinerary listed under ${tourName} can be fully tailored. You can extend your stay in any city, add new stopovers, adjust daily sightseeing hours, or skip specific places according to your preferences.`,
    },
    {
      question: "What vehicle class and driver service is included?",
      answer:
        "All our packages include a 100% private, sanitized, air-conditioned vehicle (Toyota Innova Crysta for families/small groups, or premium sedans for couples) dedicated exclusively to you for the entire tour. Our drivers are vetted, English-speaking professionals with vast intercity experience. All fuel, interstate permits, highway tolls, and parking fees are fully covered.",
    },
    {
      question: "Are hotel accommodations and breakfast included?",
      answer:
        "Yes, our tour packages include handpicked hotel accommodation with daily breakfast. Depending on your budget and preference, you can choose from Deluxe 3-Star Boutique, Premium 4-Star, or Luxury 5-Star Heritage Palaces.",
    },
    {
      question: "How do airport pickups and train station meet-and-greets work?",
      answer:
        "Your private chauffeur will greet you inside the terminal with a personalized Shuk Tours name board upon arrival. They assist with luggage and provide door-to-door transfer directly to your hotel. Pick-up and drop-off can be arranged from any airport or railway station.",
    },
    {
      question: "How do I confirm a booking and what deposit is required?",
      answer:
        "Once we finalize your preferred itinerary and hotel choices, a nominal advance deposit confirms all vehicle and accommodation reservations. You can pay securely online via Razorpay (Credit/Debit Cards, UPI, Net Banking) or international wire transfer. The remaining balance can be settled upon arrival.",
    },
  ];

  return (
    <section className="py-16 bg-white rounded-3xl border border-stone-200/80 shadow-xs p-6 sm:p-10 my-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center pb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold tracking-wider uppercase mb-3">
            <FaQuestionCircle className="text-orange-600 text-xs" />
            <span>Tour Guidance & Details</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Frequently Asked Questions for {tourName}
          </h3>

          <p className="text-sm text-slate-600">
            Helpful answers to assist you in planning your private journey with Shuk Tours India.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-stone-200 overflow-hidden transition-all duration-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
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

        {/* WhatsApp Sub Bar */}
        <div className="mt-8 text-center p-4 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span className="text-slate-600">Have a custom question or specific date in mind?</span>
          <a
            href={`https://wa.me/919871211186?text=${encodeURIComponent(
              `Hi Shuk Tours, I have a question about ${tourName}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs transition-colors shrink-0"
          >
            <FaWhatsapp className="text-sm" />
            <span>Ask Concierge on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
