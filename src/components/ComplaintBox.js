"use client";

import { useState } from "react";

export default function ComplaintBox() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const formData = new FormData(event.currentTarget);
    const form = event.currentTarget;

    try {
      const response = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          bookingReference: formData.get("bookingReference"),
          complaint: formData.get("complaint"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your complaint.");
      }

      setStatus("submitted");
      form.reset();
    } catch (submissionError) {
      setStatus("error");
      setError(submissionError.message);
    }
  }

  return (
    <section id="complaint-box" className="bg-slate-950 text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-slate-800">
      {/* Ambient background accent */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <span>🛡️</span>
            <span>Guest Assurance & Resolution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Your Comfort & Trust Are Our Highest Priority
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            We hold all our chauffeurs, local guides, and partnered hotels to rigorous hospitality benchmarks. If any aspect of your experience fell short, our executive team is here to make it right.
          </p>

          <div className="mt-8 space-y-3.5 pt-6 border-t border-slate-800 text-sm text-slate-300">
            <div className="flex items-center gap-2.5">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>Dedicated Resolution Concierge assigned within 4 hours</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>Direct escalation to Senior Operations Director</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>Fair and transparent feedback investigation</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8 border border-stone-200">
          <h3 className="text-xl font-bold text-slate-900 mb-1">
            Submit a Feedback or Concern
          </h3>
          <p className="text-xs text-slate-500 mb-6">
            Please provide your trip details so we can investigate and get back to you promptly.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-700">
              Full Name
              <input
                name="name"
                type="text"
                required
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                placeholder="Your full name"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Email Address
              <input
                name="email"
                type="email"
                required
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label className="mt-4 block text-xs font-semibold text-slate-700">
            Booking Reference <span className="font-normal text-slate-400">(Optional)</span>
            <input
              name="bookingReference"
              type="text"
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
              placeholder="e.g. STI-12345 or Tour Name"
            />
          </label>

          <label className="mt-4 block text-xs font-semibold text-slate-700">
            Describe Your Concern or Feedback
            <textarea
              name="complaint"
              required
              rows="4"
              className="mt-1.5 w-full resize-y rounded-xl border border-stone-300 bg-stone-50/50 px-3.5 py-2.5 text-sm font-normal text-slate-900 outline-none transition focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
              placeholder="Please share what happened and how we can best assist you..."
            />
          </label>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 px-7 py-3 text-sm font-bold text-white shadow-md shadow-orange-600/20 hover:from-orange-700 hover:to-amber-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? "Submitting..." : "Submit to Concierge"}
            </button>

            {status === "submitted" && (
              <div role="status" className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
                ✓ Your message has been received. Our team will contact you shortly.
              </div>
            )}

            {status === "error" && (
              <div role="alert" className="text-xs font-semibold text-red-700 bg-red-50 px-3 py-2 rounded-xl border border-red-200">
                ⚠️ {error}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
