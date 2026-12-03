"use client";

import { useState } from "react";
import {
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
  FaWhatsapp,
} from "react-icons/fa";

export default function ContactFormClient() {
  const [status, setStatus] = useState("idle"); // idle | submitting | submitted | error
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "Golden Triangle (Delhi - Agra - Jaipur)",
    travelDate: "",
    numberOfAdults: "2",
    numberOfChildren: "0",
    message: "",
  });

  const destinationsList = [
    "Golden Triangle (Delhi - Agra - Jaipur)",
    "Royal Rajasthan Heritage & Palaces",
    "Kerala Backwaters & Hill Stations",
    "Spiritual Varanasi & Ayodhya",
    "Himachal & Uttarakhand Himalayan Circuit",
    "South India Temple Grandeur",
    "Goa Beach & Heritage Tour",
    "Bespoke / Multi-City Custom Itinerary",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          travelDate: formData.travelDate,
          numberOfAdults: parseInt(formData.numberOfAdults, 10) || 1,
          numberOfChildren: parseInt(formData.numberOfChildren, 10) || 0,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to submit your message right now.");
      }

      setStatus("submitted");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err.message || "Something went wrong. Please try again or WhatsApp us directly."
      );
    }
  };

  if (status === "submitted") {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-emerald-200 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5 shadow-sm">
          <FaCheckCircle className="w-9 h-9" />
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
          Message Received!
        </h3>
        <p className="text-stone-600 text-base sm:text-lg mb-6 max-w-md mx-auto leading-relaxed">
          Thank you, <strong className="text-slate-900">{formData.fullName}</strong>. Our destination specialist is reviewing your travel preferences and will reach out via WhatsApp or Email within 2 hours.
        </p>

        <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200 max-w-md mx-auto text-left mb-6 text-sm text-stone-700 space-y-1.5">
          <div><span className="font-semibold text-slate-900">Destination:</span> {formData.destination}</div>
          <div><span className="font-semibold text-slate-900">Travel Date:</span> {formData.travelDate}</div>
          <div><span className="font-semibold text-slate-900">Guests:</span> {formData.numberOfAdults} Adults{formData.numberOfChildren > 0 ? `, ${formData.numberOfChildren} Children` : ""}</div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => {
              setStatus("idle");
              setFormData({
                fullName: "",
                email: "",
                phone: "",
                destination: destinationsList[0],
                travelDate: "",
                numberOfAdults: "2",
                numberOfChildren: "0",
                message: "",
              });
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-semibold text-sm transition-colors"
          >
            Send Another Inquiry
          </button>
          <a
            href={`https://wa.me/919871211186?text=${encodeURIComponent(
              `Hello Shuk Tours, I just submitted an inquiry for ${formData.destination} for ${formData.fullName}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebd5a] text-white font-semibold text-sm shadow-md transition-colors"
          >
            <FaWhatsapp className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-stone-300 bg-stone-50/70 px-4 py-3 text-slate-900 text-sm font-normal placeholder:text-stone-400 outline-none transition duration-200 focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10";

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-stone-200/90 relative">
      <div className="mb-6">
        <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Send Us a Message
        </h3>
        <p className="text-stone-600 text-sm mt-1">
          Tell us about your upcoming journey. We tailor every itinerary to your rhythm and passions.
        </p>
      </div>

      {status === "error" && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-800 text-sm">
          <FaExclamationCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
          <div className="grow">
            <span className="font-semibold">Unable to submit: </span>
            {errorMessage}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. John Smith"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. john@example.com"
              className={inputClass}
            />
          </div>
        </div>

        {/* Phone & Destination */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Phone / WhatsApp <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +1 555 123 4567"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Destination / Tour of Interest <span className="text-rose-500">*</span>
            </label>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className={`${inputClass} cursor-pointer`}
            >
              {destinationsList.map((dest, i) => (
                <option key={i} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Travel Date & Guests */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Estimated Date <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              name="travelDate"
              required
              value={formData.travelDate}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Adults (12+ yrs)
            </label>
            <select
              name="numberOfAdults"
              value={formData.numberOfAdults}
              onChange={handleChange}
              className={`${inputClass} cursor-pointer`}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Adult" : "Adults"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Children (0-11 yrs)
            </label>
            <select
              name="numberOfChildren"
              value={formData.numberOfChildren}
              onChange={handleChange}
              className={`${inputClass} cursor-pointer`}
            >
              {[0, 1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "Child" : "Children"}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
            Your Travel Wishes & Inquiries
          </label>
          <textarea
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your travel pace, preferred hotel category (4★, 5★ Heritage), special dietary needs, or places on your wishlist..."
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold text-base shadow-lg shadow-orange-500/25 transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5"
        >
          {status === "submitting" ? (
            <>
              <FaSpinner className="w-5 h-5 animate-spin" />
              <span>Sending Your Request...</span>
            </>
          ) : (
            <>
              <FaPaperPlane className="w-4 h-4" />
              <span>Submit Travel Inquiry</span>
            </>
          )}
        </button>

        <p className="text-center text-xs text-stone-500 mt-2">
          🔒 Your details are never shared with third parties. Instant email confirmation provided.
        </p>
      </form>
    </div>
  );
}
