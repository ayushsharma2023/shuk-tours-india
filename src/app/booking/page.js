"use client";

import React, { useState, useEffect, use } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getPackageById } from "@/lib/server/data-fetching";
import BookingForm from "@/components/BookingForm";
import Breadcrumb from "@/components/Breadcrumb";

export default function BookingPage() {
  const searchParams = useSearchParams();
  const packageId = searchParams.get("package");

  const [pkg, setPkg] = useState(null);
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackageData = async () => {
      if (packageId) {
        const packageData = await getPackageById(packageId);
        if (packageData) {
          setPkg(packageData);
          setTour(packageData.tour);
        }
      }
      setLoading(false);
    };

    fetchPackageData();
  }, [packageId]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!pkg || !packageId) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Booking Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            No package specified for booking.
          </p>
          <Link
            href="/tours"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors duration-200 inline-block"
          >
            Browse Tours
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-1xl pt-18 sm:pt-8 lg:pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col min-h-screen  dark:bg-gray-900 justify-center items-center">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-900 dark:text-white">
            Book {pkg.name}
          </h1>
          <BookingForm package={pkg} tour={tour} />
        </div>
      </div>
    </div>
  );
}
