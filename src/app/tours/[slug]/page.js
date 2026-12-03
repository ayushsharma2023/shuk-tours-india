// src/app/tours/[slug]/page.js
import React from "react";
import Link from "next/link";
import { getTourBySlug } from "@/lib/server/data-fetching";
import { notFound } from "next/navigation";
import TourDetailHero from "@/components/tours/TourDetailHero";
import CircuitOverviewStrip from "@/components/tours/CircuitOverviewStrip";
import TourPackages from "@/components/TourPackages";
import CircuitCustomBanner from "@/components/tours/CircuitCustomBanner";
import ToursPillars from "@/components/tours/ToursPillars";
import CircuitFaq from "@/components/tours/CircuitFaq";
import CircuitCta from "@/components/tours/CircuitCta";
import ReviewSlider from "@/components/ReviewSlider";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);

  if (!tour) {
    return {
      title: "Tour Circuit Not Found | SHUK TOURS INDIA",
      description:
        "The requested tour circuit could not be found. Explore our available India tour packages.",
    };
  }

  // Get image for OG/Twitter
  const ogImage =
    tour.imageUrl || tour.packages?.[0]?.heroImageUrl || "/page-0004.jpg";

  return {
    title: `${tour.name} Packages & Itineraries | SHUK TOURS INDIA`,
    description:
      tour.description ||
      `Discover customized ${tour.name} tour packages across India. 100% private journeys with dedicated chauffeurs, luxury stays, and certified local guides.`,
    keywords: [
      `${tour.name} tours India`,
      `${tour.name} tour packages`,
      `India ${tour.name} travel`,
      `${tour.name} private tours`,
      `Shuk Tours ${tour.name}`,
      `luxury ${tour.name}`,
      `best ${tour.name} itinerary`,
    ],
    openGraph: {
      title: `${tour.name} Tour Packages & Private Circuits | SHUK TOURS INDIA`,
      description:
        tour.description ||
        `Explore handpicked private ${tour.name} itineraries with Shuk Tours India. Tailor-made with private chauffeurs and licensed historians.`,
      url: `https://shuk-tours-india.com/tours/${slug}`,
      siteName: "Shuk Tours India",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${tour.name} Shuk Tours India`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${tour.name} Tour Packages | SHUK TOURS INDIA`,
      description:
        tour.description ||
        `Book private ${tour.name} tour packages in India. Experience authentic journeys with expert guides and sanitized luxury cars.`,
      images: [ogImage],
    },
    alternates: {
      canonical: `https://shuk-tours-india.com/tours/${slug}`,
    },
  };
}

export default async function TourDetailPage({ params }) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const packages = tour.packages || [];
  const minPrice = tour.minPrice;

  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.name,
    description: tour.description,
    url: `https://shuk-tours-india.com/tours/${slug}`,
    touristType: ["Private Tour", "Cultural Tourism", "Sightseeing"],
    offers: minPrice
      ? {
          "@type": "Offer",
          price: minPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        }
      : undefined,
    hasPart: packages.map((pkg) => ({
      "@type": "TouristTrip",
      name: pkg.name,
      description: pkg.description || pkg.overview,
      offers: {
        "@type": "Offer",
        price: Number(pkg.price),
        priceCurrency: "USD",
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen font-inter antialiased bg-[#FAF9F6]">
      {/* Structured Data for Google Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="grow">
        {/* 1. Hero Section with Backdrop, Badges, and Circuit Specs */}
        <TourDetailHero tour={tour} />

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* 2. Key Route Stops & Guarantees Strip */}
          <CircuitOverviewStrip tour={tour} />

          {/* 3. Available Packages Section Title */}
          <div className="text-center pb-8 md:pb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold tracking-wider uppercase mb-3">
              <span>📍</span>
              <span>Curated Itineraries</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
              Available Packages for {tour.name}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Every itinerary includes a dedicated private vehicle, experienced chauffeur, handpicked hotels, and authorized monument guides.
            </p>
          </div>

          {/* 4. Interactive Packages Discovery Hub */}
          {packages.length > 0 ? (
            <TourPackages packages={packages} tourName={tour.name} />
          ) : (
            <div className="text-center py-16 px-6 bg-white rounded-3xl border border-stone-200 shadow-sm max-w-xl mx-auto">
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                New Itineraries Coming Soon
              </h3>
              <p className="text-slate-600 text-sm mb-6">
                Our custom travel designers can create a bespoke itinerary for {tour.name} on request.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-orange-600 hover:bg-orange-700 transition-colors shadow-md"
              >
                Request Custom Route
              </Link>
            </div>
          )}

          {/* 5. Custom Itinerary Banner */}
          <CircuitCustomBanner tour={tour} />
        </div>

        {/* 6. Why Choose Shuk Tours Pillars */}
        <ToursPillars />

        {/* 7. Verified Guest Experiences Slider */}
        <ReviewSlider />

        {/* 8. Circuit FAQs & Closing CTA */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <CircuitFaq tourName={tour.name} />
          <CircuitCta tourName={tour.name} />
        </div>
      </main>
    </div>
  );
}
