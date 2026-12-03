"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function ContactFaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "How quickly will I receive a customized itinerary & price quote?",
      a: "Our Gurugram destination architects typically respond within 1 to 2 hours during normal business hours (9:00 AM – 8:00 PM IST). Inquiries submitted overnight are answered first thing the next morning.",
    },
    {
      q: "Can you provide airport pickups in Delhi (DEL) at late hours or midnight?",
      a: "Yes, absolutely! 90% of international flights into Delhi arrive between 10:00 PM and 4:00 AM. Our chauffeur will be waiting inside the terminal with your personalized name placard and flight tracking active.",
    },
    {
      q: "Can we customize or modify an existing tour package?",
      a: "Every single tour we offer is 100% customizable. You can adjust the pace, add extra nights, upgrade to heritage palace hotels, or request special culinary or photography walks.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept all major International & Domestic Credit/Debit Cards, Net Banking, UPI, and Bank Wire Transfers via our secure encrypted payment gateway (Razorpay).",
    },
    {
      q: "Do your drivers and tour guides speak English?",
      a: "Yes. All our private chauffeurs speak conversational English and are experienced in catering to international travelers. Our city tour guides are certified by the Ministry of Tourism and speak English fluently (with other languages like French, German, or Spanish available upon request).",
    },
  ];

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-stone-200/90 rounded-2xl bg-white overflow-hidden transition-all duration-200 shadow-xs"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-orange-600 transition-colors"
            >
              <span>{faq.q}</span>
              <FaChevronDown
                className={`w-4 h-4 text-stone-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-orange-600" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-stone-600 text-sm leading-relaxed border-t border-stone-100">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
