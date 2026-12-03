// src/app/admin/dashboard/page.js

import { getAllBookings } from "@/lib/server/data-fetching";
import BookingTable from "@/components/admin/BookingTable";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const bookings = await getAllBookings();
  // Convert Decimal fields to string for client component serialization
  const bookingsForClient = bookings.map((booking) => ({
    ...booking,
    totalPrice: booking.totalPrice.toString(),
    startDate: booking.startDate.toLocaleDateString("en-US"),
    createdAt: booking.createdAt.toISOString(),
    package: booking.package
      ? {
          ...booking.package,
          price: booking.package.price.toString(),
        }
      : null,
    payments: booking.payments
      ? booking.payments.map((p) => ({
          ...p,
          amount: p.amount.toString(),
        }))
      : [],
  }));

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-lg p-6 sm:p-8 mt-10">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Admin Dashboard
          </h1>
        </div>
        <p className="text-2xl text-gray-600 mb-8 text-center">
          This page is protected and displays all incoming booking requests.
        </p>

        {bookingsForClient.length > 0 ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 ">
              Recent Bookings
            </h2>
            <BookingTable bookings={bookingsForClient} />
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-500">
              No bookings found.
            </h2>
            <p className="text-gray-400 mt-2">All is quiet for now!</p>
          </div>
        )}
      </div>
    </div>
  );
}
