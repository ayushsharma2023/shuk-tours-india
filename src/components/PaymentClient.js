"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import RazorpayCheckout from "@/components/RazorpayCheckout";

export default function PaymentClient({ booking }) {
  const router = useRouter();
  const [paymentStatus, setPaymentStatus] = useState(null);

  const handlePaymentSuccess = () => {
    setPaymentStatus("success");
    router.refresh();
  };

  if (paymentStatus === "success") {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Payment Successful!
        </h2>
        <p className="text-gray-600 mb-6">
          Thank you for booking with Shuk Tours India. A confirmation email has
          been sent to {booking.email}.
        </p>
        <button
          onClick={() => router.push("/tours")}
          className="w-full bg-orange-600 text-white py-3 px-4 rounded-md hover:bg-orange-700 transition-colors"
        >
          Browse More Tours
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Booking Summary */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Booking Summary</h2>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div>
            <p className="text-sm text-gray-500">Tour</p>
            <p className="text-lg font-semibold text-gray-900">
              {booking.tourName}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Package</p>
            <p className="text-lg font-semibold text-gray-900">
              {booking.packageName}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Start Date</p>
              <p className="font-medium text-gray-900">
                {new Date(booking.startDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Guests</p>
              <p className="font-medium text-gray-900">
                {booking.numberOfGuests}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-500 mb-1">Lead Guest</p>
            <p className="font-medium text-gray-900">{booking.name}</p>
            <p className="text-sm text-gray-600">{booking.email}</p>
            <p className="text-sm text-gray-600">
              {booking.phone} · {booking.country}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm text-gray-500 mb-1">Travellers</p>
            <div className="space-y-1">
              {booking.guests.map((guest, index) => (
                <p key={index} className="text-sm text-gray-700">
                  {guest.name}
                  {guest.gender ? ` (${guest.gender})` : ""}
                  {guest.dob ? ` · ${guest.dob}` : ""}
                </p>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 flex justify-between items-baseline">
            <div>
              <p className="text-sm text-gray-500">Total Amount</p>
              <p className="text-sm text-gray-600">(USD)</p>
            </div>
            <p className="text-2xl font-bold text-orange-600">
              $
              {parseFloat(booking.totalPrice).toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Payment Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: "Tours", href: "/tours" },
              { label: "Booking", href: "/booking" },
              { label: "Payment", href: "/payment" },
            ]}
          />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Secure Payment</h2>
        <RazorpayCheckout
          booking={booking}
          onPaymentSuccess={handlePaymentSuccess}
        />
        <button
          onClick={() => router.push("/tours")}
          className="w-full mt-3 text-center text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Cancel and go back to tours
        </button>
      </div>
    </div>
  );
}
