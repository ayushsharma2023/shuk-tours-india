"use client";

import React from "react";
import { FaMapMarkerAlt, FaCar, FaUserTie, FaHotel, FaShieldAlt } from "react-icons/fa";

export default function CircuitOverviewStrip({ tour }) {
  if (!tour) return null;

  const destinations = tour.destinations || [];

  return (
    <div className="bg-white rounded-3xl border border-stone-200/90 shadow-lg p-6 sm:p-8 -mt-8 relative z-20 mb-12">
      {/* Route Stops / Key Destinations */}
      {destinations.length > 0 && (
        <div className="pb-6 border-b border-stone-100">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-bold uppercase tracking-wider">
              <FaMapMarkerAlt className="text-orange-600 text-xs" />
              <span>Key Route Stops</span>
            </span>
            <span className="text-xs text-slate-500 font-medium">Covered across available packages:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {destinations.map((dest, idx) => (
              <React.Fragment key={idx}>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200/80 text-slate-800 text-xs font-semibold border border-stone-200 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  <span>{dest}</span>
                </span>
                {idx < destinations.length - 1 && (
                  <span className="text-slate-300 text-xs font-bold">➔</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Included Guarantees Strip */}
      <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-xs text-slate-600">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <FaCar className="text-sm" />
          </div>
          <span className="font-semibold text-slate-800">Private Chauffeur & AC Vehicle</span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <FaHotel className="text-sm" />
          </div>
          <span className="font-semibold text-slate-800">Verified Heritage & Deluxe Stays</span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <FaUserTie className="text-sm" />
          </div>
          <span className="font-semibold text-slate-800">Licensed Local Historians</span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <FaShieldAlt className="text-sm" />
          </div>
          <span className="font-semibold text-slate-800">All Highway Tolls & Taxes Covered</span>
        </div>
      </div>
    </div>
  );
}
