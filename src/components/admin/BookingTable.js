"use client";

import React, { useState } from "react";
import { updateBookingStatus } from "@/lib/server/booking-actions";

export default function BookingTable({ bookings }) {
  const [localBookings, setLocalBookings] = useState(bookings);
  const [loading, setLoading] = useState(null);
  const [expandedBookings, setExpandedBookings] = useState(new Set());

  const handleStatusChange = async (bookingId, newStatus) => {
    setLoading(bookingId);
    try {
      const result = await updateBookingStatus(bookingId, newStatus);
      if (result.success) {
        setLocalBookings((prev) =>
          prev.map((booking) =>
            booking.id === bookingId
              ? { ...booking, status: newStatus }
              : booking,
          ),
        );
      } else {
        alert(result.error);
      }
    } catch (error) {
      alert("Failed to update booking status");
    } finally {
      setLoading(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr className="bg-gray-50">
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Customer
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Phone
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Country
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Tour
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Package
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Start Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Lead Guest
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Gender
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              DOB
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Total Price
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Payment
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {localBookings.map((booking) => (
            <React.Fragment key={booking.id}>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    {booking.guests && booking.guests.length > 1 && (
                      <button
                        onClick={() => {
                          const newExpanded = new Set(expandedBookings);
                          if (newExpanded.has(booking.id)) {
                            newExpanded.delete(booking.id);
                          } else {
                            newExpanded.add(booking.id);
                          }
                          setExpandedBookings(newExpanded);
                        }}
                        className="inline-flex items-center justify-center w-6 h-6 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                      >
                        {expandedBookings.has(booking.id) ? (
                          <span className="text-sm font-bold leading-none">
                            -
                          </span>
                        ) : (
                          <span className="text-sm font-bold leading-none">
                            +
                          </span>
                        )}
                      </button>
                    )}
                    <div className="text-sm font-medium text-gray-900">
                      {booking.name}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{booking.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{booking.phone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{booking.country}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {booking.tourName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {booking.packageName}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {booking.startDate}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    <div className="font-medium mb-2">
                      Total Guests: {booking.numberOfGuests}
                    </div>
                    {booking.guests && booking.guests.length > 0 && (
                      <div className="space-y-2">
                        {/* Lead Guest Details */}
                        <div className="bg-orange-50 border border-orange-200 p-3 rounded">
                          <div className="font-semibold text-orange-800 mb-1">
                            Lead Guest
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">
                              {booking.guests[0].name}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {booking.guests && booking.guests.length > 0
                      ? booking.guests[0].gender || "N/A"
                      : "N/A"}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {booking.guests &&
                    booking.guests.length > 0 &&
                    booking.guests[0].dob
                      ? new Date(booking.guests[0].dob).toLocaleDateString()
                      : "N/A"}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    ${booking.totalPrice}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {booking.payments && booking.payments.length > 0 ? (
                    <div className="space-y-1">
                      {booking.payments.map((payment) => (
                        <span
                          key={payment.id}
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            payment.status === "captured"
                              ? "bg-green-100 text-green-800"
                              : payment.status === "failed"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {payment.status}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      No payment
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    {booking.status !== "confirmed" && (
                      <button
                        onClick={() =>
                          handleStatusChange(booking.id, "confirmed")
                        }
                        disabled={loading === booking.id}
                        className="text-green-600 hover:text-green-900 disabled:opacity-50"
                      >
                        {loading === booking.id ? "Updating..." : "Confirm"}
                      </button>
                    )}
                    {booking.status !== "cancelled" && (
                      <button
                        onClick={() =>
                          handleStatusChange(booking.id, "cancelled")
                        }
                        disabled={loading === booking.id}
                        className="text-red-600 hover:text-red-900 disabled:opacity-50"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </td>
              </tr>
              {/* Expanded Guest Details Rows */}
              {expandedBookings.has(booking.id) &&
                booking.guests &&
                booking.guests.length > 1 && (
                  <tr className="bg-blue-50 border-t border-blue-200 transition-all duration-300 ease-in-out">
                    <td colSpan="14" className="px-0 py-0">
                      <div className="overflow-hidden">
                        <div className="px-6 py-2 animate-in slide-in-from-top-2 duration-300">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                            {booking.guests.slice(1).map((guest, index) => (
                              <div
                                key={`${booking.id}-guest-${guest.id ?? index}`}
                                className="bg-white rounded border border-blue-200 p-3"
                              >
                                <div className="text-xs text-gray-500 font-medium mb-1">
                                  Group Member {index + 1}
                                </div>
                                <div className="space-y-1">
                                  <div className="text-sm font-medium text-gray-900">
                                    {guest.name}
                                  </div>
                                  <div className="text-xs text-gray-600">
                                    <span className="font-medium">Gender:</span>{" "}
                                    {guest.gender || "N/A"}
                                  </div>
                                  <div className="text-xs text-gray-600">
                                    <span className="font-medium">DOB:</span>{" "}
                                    {guest.dob
                                      ? new Date(guest.dob).toLocaleDateString()
                                      : "N/A"}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
