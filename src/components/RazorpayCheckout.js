"use client";

import { useState, useEffect } from "react";

export default function RazorpayCheckout({ booking, onPaymentSuccess }) {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [amount, setAmount] = useState(booking.totalPrice);

  // Create a Razorpay order when the component mounts
  useEffect(() => {
    const createOrder = async () => {
      try {
        setProcessing(true);
        const response = await fetch("/api/create-razorpay-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: parseFloat(booking.totalPrice),
            currency: "INR",
            receipt: `receipt_${booking.id}`,
            bookingId: booking.id,
          }),
        });

        const data = await response.json();
        if (response.ok) {
          setOrderId(data.id);
          setAmount(data.amount / 100);
        } else {
          setError(data.error || "Failed to create payment order");
        }
      } catch (err) {
        setError("Network error while creating payment order");
      } finally {
        setProcessing(false);
      }
    };

    createOrder();
  }, [booking.id, booking.totalPrice]);

  const handlePayment = () => {
    if (!orderId) {
      setError("Payment order not ready yet. Please try again.");
      return;
    }

    if (typeof window === "undefined" || !window.Razorpay) {
      setError(
        "Razorpay checkout is still loading. Please wait a moment and try again.",
      );
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: Math.round(parseFloat(booking.totalPrice) * 100),
      currency: "INR",
      name: "Shuk Tours India",
      description: `Booking - ${booking.packageName}`,
      order_id: orderId,
      prefill: {
        name: booking.name,
        email: booking.email,
        contact: booking.phone,
      },
      notes: {
        bookingId: booking.id,
        packageName: booking.packageName,
      },
      theme: {
        color: "#c2440e",
      },
      handler: async (response) => {
        try {
          // Verify payment on the server
          const verifyResponse = await fetch("/api/verify-razorpay-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingId: booking.id,
            }),
          });

          const verifyData = await verifyResponse.json();

          if (verifyResponse.ok) {
            onPaymentSuccess();
          } else {
            setError(
              verifyData.error ||
                "Payment verification failed. Please contact support.",
            );
          }
        } catch (err) {
          setError("Payment verification failed. Please contact support.");
        }
      },
      modal: {
        ondismiss: () => {
          // User closed the payment modal without paying
          setError(
            "Payment window closed. Your booking is pending. You can retry payment.",
          );
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.on("payment.failed", (response) => {
      setError(
        response.error?.description || "Payment failed. Please try again.",
      );
    });
    razorpay.open();
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Total Amount (INR)</p>
            <p className="text-2xl font-bold text-gray-900">
              ₹
              {parseFloat(amount).toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <div className="text-4xl">
            <span className="inline-block bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
              Razorpay
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handlePayment}
        disabled={processing || !orderId}
        className="w-full bg-orange-600 text-white py-3 px-4 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50 transition-colors"
      >
        {processing
          ? "Preparing payment..."
          : orderId
            ? "Pay Now with Razorpay"
            : "Preparing payment..."}
      </button>

      <p className="text-xs text-gray-500 text-center">
        You will be redirected to Razorpay's secure payment gateway to complete
        your payment.
      </p>
    </div>
  );
}
