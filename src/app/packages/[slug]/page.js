// src/app/packages/[slug]/page.js

import React from "react";
import { getPackageBySlug } from "../../../lib/server/data-fetching";
import { notFound } from "next/navigation";
import PackageDetailClient from "../../../components/PackageDetailClient";
import Breadcrumb from "@/components/Breadcrumb";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);

  if (!pkg) {
    return {
      title: "Package Not Found | SHUK TOURS INDIA",
      description:
        "The requested tour package could not be found. Explore our available India tour packages.",
    };
  }

  // Get package image for OG/Twitter if available
  const ogImage = pkg.heroImageUrl || "/page-0004.jpg";
  const twitterImage = pkg.heroImageUrl || "/page-0007.jpg";

  return {
    title: `${pkg.name} Package | SHUK TOURS INDIA`,
    description:
      pkg.description ||
      `Experience the best ${pkg.name} tour package in India. ${pkg.durationDays} days of adventure, culture, and unforgettable memories with Shuk Tours India.`,
    keywords: [
      `${pkg.name} tour package India`,
      `${pkg.name} India travel`,
      `${pkg.name} adventure package`,
      `India ${pkg.name} tours`,
      `${pkg.name} cultural tour India`,
      `${pkg.name} package booking`,
      `Shuk Tours ${pkg.name}`,
      `${pkg.name} itinerary India`,
      `${pkg.name} travel guide India`,
      `${pkg.name} vacation package India`,
    ],
    openGraph: {
      title: `${pkg.name} Tour Package | SHUK TOURS INDIA`,
      description:
        pkg.description ||
        `Book your ${pkg.name} tour package in India. ${pkg.durationDays} days of curated experiences, expert guides, and authentic adventures.`,
      url: `https://shuk-tours-india.com/packages-test/${slug}`,
      siteName: "Shuk Tours India",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${pkg.name} Tour Package Shuk Tours India`,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${pkg.name} Tour Package | SHUK TOURS INDIA`,
      description:
        pkg.description ||
        `Discover the ${pkg.name} tour package in India. ${pkg.durationDays} days of incredible experiences with Shuk Tours India.`,
      images: [twitterImage],
    },
    alternates: {
      canonical: `https://shuk-tours-india.com/packages-test/${slug}`,
    },
  };
}

export default async function PackageDetailPage({ params }) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const tour = pkg.tour;

  // Generate slug from tour name (consistent with getTourBySlug logic)
  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
  };

  const tourSlug = tour?.name ? generateSlug(tour.name) : "";

  return (
    <div className="max-w-auto ">
      {/* Breadcrumb */}
      <div className=" max-w-6xl mx-auto px-4  py-4">
        <Breadcrumb
          items={[
            { label: "Tours", href: "/tours" },
            { label: tour?.name || "Tour", href: `/tours/${tourSlug}` },
            { label: pkg.name }
          ]}
        />
      </div>
      <PackageDetailClient pkg={pkg} tour={tour} />;
    </div>
  );
}
