'use client';

import { useState } from 'react';

export default function FAQAccordion({ faqData }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8">
      {faqData.map((item, index) => (
        <div
          key={index}
          className="bg-white p-8 sm:p-5 lg:p-6 rounded-lg shadow-lg  transition-shadow duration-300 border border-gray-100"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full text-left focus:outline-none"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-orange-600 leading-tight">
                {item.question}
              </h2>
              <span className="text-orange-600 text-xl font-bold ml-4">
                {activeIndex === index ? '−' : '+'}
              </span>
            </div>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              activeIndex === index ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
            }`}
          >
            <p className="text-sm sm:text-base text-teal-800 leading-relaxed">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
