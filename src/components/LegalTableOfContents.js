"use client";

import { useState, useEffect } from "react";
import { FaChevronRight } from "react-icons/fa";

export default function LegalTableOfContents({ sections = [] }) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 140;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-stone-200/90">
      <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">
        Document Contents
      </h2>
      <nav className="space-y-1">
        {sections.map((sec, idx) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                isActive
                  ? "bg-orange-50 text-orange-700 font-bold border-l-4 border-orange-600 shadow-xs"
                  : "text-stone-600 hover:bg-stone-50 hover:text-slate-900"
              }`}
            >
              <span className="truncate">
                {idx + 1}. {sec.title}
              </span>
              <FaChevronRight
                className={`w-2.5 h-2.5 shrink-0 transition-transform ${
                  isActive
                    ? "text-orange-600 translate-x-1"
                    : "text-stone-300 group-hover:text-stone-500"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Need Assistance Callout */}
      <div className="mt-6 pt-5 border-t border-stone-100 text-xs text-stone-500 space-y-2">
        <div className="font-bold text-slate-800">
          Questions about our terms?
        </div>
        <p>
          Our legal & traveler safety desk is available during standard hours.
        </p>
        <a
          href="mailto:shuk.toursindia@gmail.com"
          className="inline-block text-orange-600 font-semibold hover:underline"
        >
          shuk.toursindia@gmail.com
        </a>
      </div>
    </div>
  );
}
