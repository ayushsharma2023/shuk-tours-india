"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FaAward,
  FaShieldAlt,
  FaCheckCircle,
  FaExpand,
  FaTimes,
  FaFileDownload,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function CertificatesSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="certificates" className="py-16 md:py-24 bg-gradient-to-b from-white via-orange-50/40 to-white relative overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-orange-100/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-red-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center pb-12 md:pb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4 shadow-sm">
            <FaAward className="w-4 h-4 text-orange-600" />
            <span>Government Recognized & Accredited</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Our <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
            Shuk Tours India is officially recognized and committed to safe, ethical, and sustainable tourism under the Ministry of Tourism, Government of India.
          </p>
        </div>

        {/* Certificate Display Grid */}
        <div className="bg-white rounded-3xl shadow-xl border border-orange-100/80 p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Certificate Preview Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div 
                className="group relative cursor-pointer rounded-2xl overflow-hidden shadow-lg border-2 border-orange-200/80 hover:border-orange-500 transition-all duration-300 bg-white"
                onClick={() => setIsModalOpen(true)}
              >
                <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[1/1.4] overflow-hidden bg-neutral-100">
                  <Image
                    src="/o.png"
                    alt="Ministry of Tourism Recognition Certificate - Shuk Tours India"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 380px"
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-500 ease-out"
                    priority
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-2 transform scale-90 group-hover:scale-100 transition-transform">
                      <FaExpand className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold tracking-wide bg-orange-600/90 px-3 py-1 rounded-full shadow">
                      Click to View Full Size
                    </span>
                  </div>
                </div>

                {/* Badge underneath certificate */}
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-2.5 border-t border-orange-100 flex items-center justify-between text-xs text-gray-700 font-medium">
                  <span className="flex items-center gap-1.5 text-orange-700 font-semibold">
                    <FaCheckCircle className="text-green-600 w-3.5 h-3.5" />
                    Verified Document
                  </span>
                  <span className="text-gray-500">Ref: EHR000613</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-orange-700 bg-orange-50 hover:bg-orange-100 border border-orange-200 transition-colors"
                >
                  <FaExpand className="w-3.5 h-3.5" />
                  <span>Enlarge Preview</span>
                </button>
                <a
                  href="/o.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-colors"
                >
                  <FaExternalLinkAlt className="w-3.5 h-3.5" />
                  <span>Open Full Image</span>
                </a>
              </div>
            </div>

            {/* Certificate Details & Accreditation Highlights */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <span className="text-xs font-bold tracking-widest text-orange-600 uppercase">
                  National Integrated Database of Hospitality Industry (NIDHI+)
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1 mb-3">
                  Commitment to Safe, Honourable & Sustainable Tourism
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  Under the prestigious aegis of the <strong className="text-gray-900 font-semibold">Ministry of Tourism (Government of India)</strong> and <strong className="text-gray-900 font-semibold">Haryana Tourism</strong>, Shuk Tours India has officially undertaken the solemn pledge towards sustainable, safe, and honourable hospitality.
                </p>
              </div>

              {/* Certificate Verification Table / Info Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-orange-50/60 rounded-2xl p-4 sm:p-5 border border-orange-100">
                <div className="space-y-1">
                  <span className="text-xs text-gray-500 uppercase font-semibold">Authorized Enterprise</span>
                  <p className="text-sm font-bold text-gray-900">SHUK TOURS INDIA</p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-gray-500 uppercase font-semibold">NIDHI ID</span>
                  <p className="text-sm font-bold text-orange-600 font-mono">EHR000613</p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-gray-500 uppercase font-semibold">Governing Bodies</span>
                  <p className="text-sm font-bold text-gray-900">Ministry of Tourism & Haryana Tourism</p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-gray-500 uppercase font-semibold">Campaign Partner</span>
                  <p className="text-sm font-bold text-gray-900">Incredible India / Atmanirbhar Bharat</p>
                </div>
              </div>

              {/* Highlight Pillars */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <FaCheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Safe & Honourable Tourism</h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Adherence to code of conduct protecting travelers, women, and children while honoring Indian culture and ethos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                    <FaShieldAlt className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Sustainable & Eco-Conscious Practices</h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Commitment to environmental conservation, heritage preservation, and empowering local communities across India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <FaAward className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Verified Travel Agency</h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Transparent operations, legal compliance, and authentic services you can trust for your holidays and pilgrimage trips.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Lightbox / Modal for Full Certificate View */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="relative bg-white rounded-2xl max-w-4xl max-h-[92vh] w-full overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-2">
                <FaAward className="text-orange-600 w-5 h-5" />
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  Government Recognition Certificate — Shuk Tours India
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/o.png"
                  download="Shuk_Tours_India_Certificate.png"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <FaFileDownload />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-gray-500 hover:text-gray-800 rounded-lg hover:bg-gray-200 transition"
                  aria-label="Close certificate modal"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body with Zoomable/Full Image */}
            <div className="relative flex-1 overflow-auto p-4 sm:p-6 bg-neutral-100 flex justify-center items-center">
              <div className="relative max-w-full">
                <Image
                  src="/o.png"
                  alt="Full Certificate of Recognition - Shuk Tours India"
                  width={900}
                  height={1250}
                  className="rounded-lg shadow-md object-contain max-h-[75vh] w-auto mx-auto"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between text-xs text-gray-600 gap-2">
              <span>National Integrated Database of Hospitality Industry (NIDHI ID: EHR000613)</span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
