import { getBookingById } from "@/lib/server/data-fetching";
import PaymentClient from "@/components/PaymentClient";

export const dynamic = "force-dynamic";

export default async function PaymentPage({ searchParams }) {
  const params = await searchParams;

  console.log("searchParams:", params);

  const bookingId = params?.bookingId;
  const amount = params?.amount;

  console.log("bookingId:", bookingId);
  console.log("amount:", amount);

  if (!bookingId) {
    return <div>Booking ID is missing</div>;
  }

  if (!bookingId) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50 justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Invalid Payment Request
          </h1>
          <p className="text-gray-600 mb-8">
            No booking was specified for payment. Please start a new booking.
          </p>
          <a
            href="/tours"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-200 inline-block"
          >
            Browse Tours
          </a>
        </div>
      </div>
    );
  }

  const booking = await getBookingById(bookingId);

  if (!booking) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50 justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Booking Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            We couldn't find the booking you're trying to pay for.
          </p>
          <a
            href="/tours"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-200 inline-block"
          >
            Browse Tours
          </a>
        </div>
      </div>
    );
  }

  // If booking is already confirmed/paid, show a success message
  if (booking.status === "confirmed" && booking.packageName) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-50 justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-md">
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
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Payment Successful!
          </h1>
          <p className="text-gray-600 mb-8">
            Thank you for your booking. A confirmation email has been sent to{" "}
            {booking.email}.
          </p>
          <a
            href="/tours"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-200 inline-block"
          >
            Browse More Tours
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 pt-30">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">
          Complete Your Payment
        </h1>
        <PaymentClient booking={booking} />
      </div>
    </div>
  );
}
