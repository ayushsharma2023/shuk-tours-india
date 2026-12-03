"use client";

import { useState } from "react";

export default function InquiryBox() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          destination: formData.get("destination"),
          travelDate: formData.get("travelDate"),
          numberOfAdults: formData.get("numberOfAdults"),
          numberOfChildren: formData.get("numberOfChildren"),
          message: formData.get("message"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your inquiry.");
      }

      setStatus("submitted");
      form.reset();
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError.message);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-stone-300 bg-stone-50/50 px-4 py-3 text-stone-900 text-sm font-normal placeholder:text-stone-400 outline-none transition duration-200 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10";

  return (
    <section id="inquiry-box" className="bg-gradient-to-b from-stone-50 via-white to-stone-50 py-20 px-4 sm:px-6 lg:px-8 border-y border-stone-200/60 relative">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>✨</span>
            <span>Bespoke Travel Planning</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Design Your Custom Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Tell us about your dream trip to India. Our destination specialists will craft a personalized itinerary with transparent pricing in under 2 hours.
          </p>
        </div>

        <div className="mx-auto max-w-4xl bg-white rounded-3xl shadow-xl border border-stone-200/80 p-6 sm:p-10">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-800">
                Full Name
                <input
                  name="fullName"
                  type="text"
                  required
                  className={inputClass}
                  placeholder="e.g. Eleanor Vance"
                />
              </label>

              <label className="text-sm font-semibold text-slate-800">
                Email Address
                <input
                  name="email"
                  type="email"
                  required
                  className={inputClass}
                  placeholder="e.g. eleanor@example.com"
                />
              </label>

              <label className="text-sm font-semibold text-slate-800">
                Phone Number (with Country Code)
                <input
                  name="phone"
                  type="tel"
                  required
                  className={inputClass}
                  placeholder="+1 (555) 000-0000"
                />
              </label>

              <label className="text-sm font-semibold text-slate-800">
                Preferred Destination / Tour
                <input
                  name="destination"
                  type="text"
                  required
                  className={inputClass}
                  placeholder="e.g. Rajasthan, Golden Triangle, Kerala"
                />
              </label>

              <label className="text-sm font-semibold text-slate-800">
                Approximate Travel Date
                <input
                  name="travelDate"
                  type="date"
                  required
                  className={inputClass}
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm font-semibold text-slate-800">
                  Adults
                  <input
                    name="numberOfAdults"
                    type="number"
                    min="1"
                    defaultValue="1"
                    required
                    className={inputClass}
                  />
                </label>

                <label className="text-sm font-semibold text-slate-800">
                  Children
                  <input
                    name="numberOfChildren"
                    type="number"
                    min="0"
                    defaultValue="0"
                    required
                    className={inputClass}
                  />
                </label>
              </div>
            </div>

            <label className="mt-5 block text-sm font-semibold text-slate-800">
              Trip Details & Special Wishes{" "}
              <span className="font-normal text-slate-400">(Optional)</span>
              <textarea
                name="message"
                rows="4"
                className={`${inputClass} resize-y`}
                placeholder="Tell us if you want luxury heritage palaces, wildlife safaris, specific dietary preferences, or private guides..."
              />
            </label>

            {/* Reassurance points */}
            <div className="mt-6 pt-5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Response within 2 hours</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Free custom itinerary revision</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>100% Privacy Protected</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/25 hover:from-orange-700 hover:to-amber-700 hover:shadow-orange-600/35 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <span>Submitting Inquiry...</span>
                ) : (
                  <>
                    <span>Request Free Custom Itinerary</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>

              {status === "submitted" && (
                <div role="status" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-800">
                  <span>✓</span>
                  <span>Thank you! Your inquiry was submitted. Our team will contact you shortly.</span>
                </div>
              )}

              {status === "error" && (
                <div role="alert" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-800">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
