"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitBookingForm } from "@/lib/server/booking-actions";
import { countries } from "@/lib/countries";

export default function BookingForm({ package: pkg, tour }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    startDate: "",
    number_of_guests: 1,
    guests: [
      {
        name: "",
        gender: "",
        dob: "",
        email: "",
        phone: "",
        country: "",
        countryCode: "",
      },
    ],
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [acceptPolicy, setAcceptPolicy] = useState(false);

  const handleGuestChange = (index, e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const newGuests = [...prev.guests];
      if (name === "country") {
        const selectedCountry = countries.find((c) => c.name === value);
        newGuests[index].country = value;
        newGuests[index].countryCode = selectedCountry
          ? selectedCountry.code
          : "";
      } else {
        newGuests[index][name] = value;
      }
      return { ...prev, guests: newGuests };
    });
  };

  const handleNumberOfGuestsChange = (e) => {
    const value = e.target.value;
    const number = parseInt(value, 10);
    if (isNaN(number) || number < 1) return; // Prevent invalid values
    setFormData((prev) => {
      const newGuests = [...prev.guests];
      if (number > newGuests.length) {
        for (let i = newGuests.length; i < number; i++) {
          newGuests.push({
            name: "",
            gender: "",
            dob: "",
            email: "",
            phone: "",
            country: "",
            countryCode: "",
          });
        }
      } else if (number < newGuests.length) {
        newGuests.splice(number);
      }
      return { ...prev, number_of_guests: number, guests: newGuests };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    if (!acceptPolicy) {
      setMessage("Please accept the terms and conditions.");
      setIsSubmitting(false);
      return;
    }

    const formDataToSubmit = new FormData();
    formDataToSubmit.append("packageId", pkg.id);
    formDataToSubmit.append("tourId", tour.id);
    formDataToSubmit.append("tourName", tour.name);
    formDataToSubmit.append("packageName", pkg.name);
    formDataToSubmit.append("startDate", formData.startDate);
    formDataToSubmit.append("number_of_guests", formData.number_of_guests);

    formData.guests.forEach((guest, index) => {
      formDataToSubmit.append(`guests[${index}][name]`, guest.name);
      formDataToSubmit.append(`guests[${index}][gender]`, guest.gender);
      formDataToSubmit.append(`guests[${index}][dob]`, guest.dob);
      if (index === 0) {
        // Lead guest fields
        const fullPhone = guest.countryCode + guest.phone;
        formDataToSubmit.append(`guests[${index}][email]`, guest.email);
        formDataToSubmit.append(`guests[${index}][phone]`, fullPhone);
        formDataToSubmit.append(`guests[${index}][country]`, guest.country);
      }
    });

    const result = await submitBookingForm(formDataToSubmit);

    if (result.success && result.bookingId) {
      // Redirect to payment page with booking details
      router.push(
        `/payment?bookingId=${result.bookingId}&amount=${result.totalPrice}`,
      );
      return;
    } else {
      setMessage(result.error || "Failed to submit booking");
    }
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-4 sm:p-6 lg:p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Book This Package
      </h2>

      {message && (
        <div
          className={`mb-4 p-3 rounded ${message.includes("success") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Pre-filled Tour and Package */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tour
            </label>
            <input
              type="text"
              value={tour.name}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Package
            </label>
            <input
              type="text"
              value={pkg.name}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-700"
            />
          </div>
        </div>

        {/* Number of Guests and Start Date side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Guests
            </label>
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() =>
                  handleNumberOfGuestsChange({
                    target: {
                      value: (formData.number_of_guests - 1).toString(),
                    },
                  })
                }
                disabled={formData.number_of_guests <= 1}
                className="px-3 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                -
              </button>
              <span className="text-lg font-semibold min-w-[2rem] text-center">
                {formData.number_of_guests}
              </span>
              <button
                type="button"
                onClick={() =>
                  handleNumberOfGuestsChange({
                    target: {
                      value: (formData.number_of_guests + 1).toString(),
                    },
                  })
                }
                className="px-3 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, startDate: e.target.value }))
              }
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/* Note about passport details */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-4">
          <p className="text-sm text-yellow-800 font-medium">
            ⚠️ Note: Traveller details should be matched with passport
          </p>
        </div>

        {/* Dynamic Guest Forms */}
        {formData.guests.map((guest, index) => (
          <div key={index} className="border p-4 rounded-md mb-4">
            <h3 className="text-lg font-semibold mb-4">
              {index === 0 ? "Lead Guest" : `Guest ${index + 1}`}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={guest.name}
                  onChange={(e) => handleGuestChange(index, e)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Gender
                </label>
                <select
                  name="gender"
                  value={guest.gender}
                  onChange={(e) => handleGuestChange(index, e)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dob"
                  value={guest.dob}
                  onChange={(e) => handleGuestChange(index, e)}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  max={new Date().toISOString().split("T")[0]}
                />
              </div>
            </div>

            {index === 0 && (
              <div className="space-y-4 mt-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={guest.email}
                    onChange={(e) => handleGuestChange(index, e)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <select
                    name="country"
                    value={guest.country}
                    onChange={(e) => handleGuestChange(index, e)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="">Select your country</option>
                    {countries.map((country) => (
                      <option key={country.name} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <div className="flex w-full">
                    <span className="shrink-0 inline-flex items-center px-3 py-2 border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-l-md">
                      {guest.countryCode || "Code"}
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={guest.phone}
                      onChange={(e) => handleGuestChange(index, e)}
                      required
                      className="min-w-0 w-full flex-1 px-3 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Policy Acceptance Checkbox */}
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="acceptPolicy"
            checked={acceptPolicy}
            onChange={(e) => setAcceptPolicy(e.target.checked)}
            className="mt-1 h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
          />
          <label htmlFor="acceptPolicy" className="text-sm text-gray-700">
            I agree to the{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 hover:text-orange-800 underline"
            >
              Terms and Conditions
            </a>{" "}
            and{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 hover:text-orange-800 underline"
            >
              Privacy Policy
            </a>
            .
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
        >
          {isSubmitting ? "Going to payment page..." : "Submit Booking"}
        </button>
      </form>
    </div>
  );
}
