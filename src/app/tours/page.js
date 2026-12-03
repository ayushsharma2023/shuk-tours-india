// src/app/tours/page.js
import React from "react";
import Link from "next/link";
import { getAllTours } from "@/lib/server/data-fetching";
import ToursHero from "@/components/tours/ToursHero";
import ToursExplorer from "@/components/tours/ToursExplorer";
import CustomTourBanner from "@/components/tours/CustomTourBanner";
import ToursPillars from "@/components/tours/ToursPillars";
import ToursFaq from "@/components/tours/ToursFaq";
import ToursCta from "@/components/tours/ToursCta";
import ReviewSlider from "@/components/ReviewSlider";

export const metadata = {
  title: "India Tour Packages & Handcrafted Circuits | SHUK TOURS INDIA",
  description:
    "Explore 45+ curated private India tour packages including Golden Triangle, Royal Rajasthan, Sacred Varanasi, South India backwaters, wildlife safaris, and Himalayan expeditions. 100% customizable private tours with certified guides and luxury chauffeurs.",

  keywords: [
    "India tour packages",
    "Golden Triangle tour packages",
    "Rajasthan tour packages",
    "private tours in India",
    "luxury India travel agency",
    "Varanasi spiritual tours",
    "Kerala backwaters tour",
    "Himalayan tour packages",
    "India wildlife safari packages",
    "UNESCO heritage tours India",
    "same day Agra tour from Delhi",
    "Shuk Tours India",
    "customized India tours",
    "chauffeur driven tours India",
  ],

  openGraph: {
    title: "India Tour Packages & Curated Circuits | SHUK TOURS INDIA",
    description:
      "Discover award-winning private tour circuits across India. From royal Rajput forts to sacred rivers and Himalayan horizons with dedicated chauffeurs and authorized guides.",
    url: "https://shuk-tours-india.com/tours",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "https://ik.imagekit.io/lnidb3pca/packages/Untitled%20design_20250929_144305_0000_page-0001.jpg?updatedAt=1765112621582",
        width: 1200,
        height: 630,
        alt: "India Tour Packages Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "India Tour Packages & Curated Circuits | SHUK TOURS INDIA",
    description:
      "Handcrafted private India tours with luxury chauffeur-driven vehicles, vetted heritage stays, and expert local guides.",
    images: [
      "https://ik.imagekit.io/lnidb3pca/packages/Untitled%20design_20250929_144305_0000_page-0001.jpg?updatedAt=1765112621582",
    ],
  },

  alternates: {
    canonical: "https://shuk-tours-india.com/tours",
  },
};

export default async function ToursPage() {
  // Fetch tours data with full package metadata
  const tours = await getAllTours();

  // Calculate total package count across all circuits
  const totalPackages = tours.reduce(
    (acc, tour) => acc + (tour.packages?.length || 0),
    0
  );

  // Generate JSON-LD Schema for rich search results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "India Tour Packages & Handcrafted Circuits",
    description:
      "Curated private tour packages across India by Shuk Tours India.",
    numberOfItems: tours.length,
    itemListElement: tours.map((tour, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "TouristTrip",
        name: tour.name,
        description: tour.description,
        url: `https://shuk-tours-india.com/tours/${tour.slug}`,
        touristType: ["Private Tour", "Cultural Tourism", "Heritage Tourism"],
        offers: tour.minPrice
          ? {
              "@type": "Offer",
              price: tour.minPrice,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            }
          : undefined,
      },
    })),
  };

  // If no tours found in DB, show a graceful empty state
  if (!tours || tours.length === 0) {
    return (
      <div className="flex flex-col min-h-screen font-inter antialiased bg-stone-50">
        <main className="grow">
          <section className="py-24 max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">
              Tour Packages Updating
            </h1>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              Our curated tour circuits are currently being refreshed with new seasonal itineraries.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-semibold transition-colors"
            >
              Contact Travel Specialist
            </Link>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen font-inter antialiased bg-[#FAF9F6]">
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="grow">
        {/* 1. Hero Section */}
        <ToursHero
          totalCircuits={tours.length}
          totalPackages={totalPackages}
        />

        {/* 2. Interactive Explorer Hub (Search, Filters, Circuits Grid/List) */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <ToursExplorer tours={tours} />

          {/* 3. Bespoke Itinerary Customizer Banner */}
          <div className="mt-16">
            <CustomTourBanner />
          </div>
        </section>

        {/* 4. Luxury Travel Pillars (Why Discerning Guests Choose Shuk Tours) */}
        <ToursPillars />

        {/* 5. Verified Guest Testimonials & Reviews */}
        <ReviewSlider />

        {/* 6. Comprehensive Tours FAQ */}
        <ToursFaq />

        {/* 7. High-Converting Closing Call-to-Action */}
        <ToursCta />
      </main>
    </div>
  );
}
