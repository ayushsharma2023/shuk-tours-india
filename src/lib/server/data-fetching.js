"use server";

import prisma from "../prisma";
import { PrismaClientInitializationError } from "@prisma/client/runtime/library";

/**
 * Retrieves all tours from the database.
 * This is used for the tours listing page.
 */
export async function getAllTours() {
  try {
    const tours = await prisma.tour.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        imageUrl: true,
        packages: {
          select: {
            id: true,
            name: true,
            durationDays: true,
            price: true,
            location: true,
            heroImageUrl: true,
          },
          orderBy: {
            price: "asc",
          },
        },
        _count: {
          select: {
            packages: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });

    // Convert Decimal objects to numbers and compute rich metadata for client components
    const cleanTours = tours.map((tour) => {
      const cleanPackages = tour.packages.map((pkg) => ({
        ...pkg,
        price: Number(pkg.price), // Convert Decimal to number
      }));

      const validPrices = cleanPackages
        .map((p) => p.price)
        .filter((p) => p > 0);
      const minPrice = validPrices.length > 0 ? Math.min(...validPrices) : null;
      const maxPrice = validPrices.length > 0 ? Math.max(...validPrices) : null;

      const validDurations = cleanPackages
        .map((p) => p.durationDays)
        .filter((d) => d > 0);
      const minDuration =
        validDurations.length > 0 ? Math.min(...validDurations) : null;
      const maxDuration =
        validDurations.length > 0 ? Math.max(...validDurations) : null;

      // Extract unique representative destinations from package locations
      const destinations = Array.from(
        new Set(
          cleanPackages
            .flatMap((p) =>
              (p.location || "")
                .split(/[-–—,/]/)
                .map((loc) => loc.trim())
                .filter(
                  (loc) =>
                    loc.length > 2 &&
                    !loc.toLowerCase().includes("routing") &&
                    !loc.toLowerCase().includes("spanning")
                )
            )
        )
      ).slice(0, 6);

      const slug = tour.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

      return {
        ...tour,
        slug,
        packages: cleanPackages,
        minPrice,
        maxPrice,
        minDuration,
        maxDuration,
        destinations,
      };
    });

    return cleanTours;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch tours: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch tours:", error);
    }
    return [];
  }
}

/**
 * Retrieves a specific tour by ID with all its packages.
 * @param {number} tourId The ID of the tour to fetch.
 * @returns {Promise<object>} The tour data including all packages.
 */
export async function getTourById(tourId) {
  try {
    const tour = await prisma.tour.findUnique({
      where: {
        id: parseInt(tourId),
      },
      include: {
        packages: {
          include: {
            images: true,
            inclusions: true,
            exclusions: true,
            dayPlans: {
              orderBy: {
                dayNumber: "asc",
              },
            },
            faqs: true,
          },
        },
      },
    });


    return tour;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch tour by ID: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch tour by ID:", error);
    }
    return null;
  }
}

/**
 * Retrieves a specific tour by slug with all its packages.
 * @param {string} slug The slug of the tour to fetch.
 * @returns {Promise<object>} The tour data including all packages.
 */
export async function getTourBySlug(slug) {
  try {
    if (!slug) return null;

    const includeConfig = {
      packages: {
        include: {
          images: true,
          inclusions: true,
          exclusions: true,
          highlights: true,
          dayPlans: {
            orderBy: {
              dayNumber: "asc",
            },
          },
          faqs: true,
        },
        orderBy: {
          price: "asc",
        },
      },
    };

    let tour = null;

    // 1. If slug is numeric, fetch by ID directly
    if (/^\d+$/.test(slug)) {
      tour = await prisma.tour.findUnique({
        where: { id: parseInt(slug) },
        include: includeConfig,
      });
    }

    // 2. Try matching by slug transformed to title case name
    if (!tour) {
      const nameFromSlug = slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      tour = await prisma.tour.findFirst({
        where: {
          name: {
            equals: nameFromSlug,
            mode: "insensitive",
          },
        },
        include: includeConfig,
      });
    }

    // 3. Fallback: match by normalized slug across all tours
    if (!tour) {
      const allTours = await prisma.tour.findMany({
        include: includeConfig,
      });
      tour =
        allTours.find((t) => {
          const generated = t.name
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, "");
          return generated === slug.toLowerCase() || String(t.id) === slug;
        }) || null;
    }

    // Convert Decimal objects to numbers and compute rich circuit metadata
    if (tour) {
      const cleanPackages = tour.packages.map((pkg) => ({
        ...pkg,
        price: Number(pkg.price),
      }));

      const validPrices = cleanPackages
        .map((p) => p.price)
        .filter((p) => p > 0);
      const minPrice = validPrices.length > 0 ? Math.min(...validPrices) : null;
      const maxPrice = validPrices.length > 0 ? Math.max(...validPrices) : null;

      const validDurations = cleanPackages
        .map((p) => p.durationDays)
        .filter((d) => d > 0);
      const minDuration =
        validDurations.length > 0 ? Math.min(...validDurations) : null;
      const maxDuration =
        validDurations.length > 0 ? Math.max(...validDurations) : null;

      // Extract unique locations/destinations
      const destinations = Array.from(
        new Set(
          cleanPackages
            .flatMap((p) =>
              (p.location || "")
                .split(/[-–—,/]/)
                .map((loc) => loc.trim())
                .filter(
                  (loc) =>
                    loc.length > 2 &&
                    !loc.toLowerCase().includes("routing") &&
                    !loc.toLowerCase().includes("spanning")
                )
            )
        )
      ).slice(0, 8);

      const computedSlug = tour.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

      return {
        ...tour,
        slug: computedSlug,
        packages: cleanPackages,
        minPrice,
        maxPrice,
        minDuration,
        maxDuration,
        destinations,
      };
    }

    return null;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch tour by slug: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch tour by slug:", error);
    }
    return null;
  }
}

/**
 * Retrieves all packages for a specific tour.
 * @param {number} tourId The ID of the tour.
 * @returns {Promise<object[]>} Array of packages for the tour.
 */
export async function getPackagesByTourId(tourId) {
  try {
    const packages = await prisma.package.findMany({
      where: {
        tourId: parseInt(tourId),
      },
      include: {
        images: true,
        inclusions: true,
        exclusions: true,
        dayPlans: {
          orderBy: {
            dayNumber: "asc",
          },
        },
        faqs: true,
      },
    });

    return packages;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch packages by tour ID: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch packages by tour ID:", error);
    }
    return [];
  }
}

/**
 * Retrieves a specific package by ID with all its details.
 * @param {string} packageId The ID of the package to fetch.
 * @returns {Promise<object>} The package data including all related information.
 */
export async function getPackageById(packageId) {
  try {
    const pkg = await prisma.package.findUnique({
      where: {
        id: packageId,
      },
      select: {
        id: true,
        tourId: true,
        name: true,
        description: true,
        overview: true,
        location: true,
        durationDays: true,
        price: true,
        heroImageUrl: true,
        createdAt: true,
        updatedAt: true,
        tour: true, // Include the parent tour information
        images: true,
        inclusions: true,
        exclusions: true,
        highlights: true,
        dayPlans: {
          orderBy: {
            dayNumber: "asc",
          },
        },
        faqs: true,
      },
    });

    // Convert Decimal objects to numbers for client components
    if (pkg) {
      pkg.price = Number(pkg.price);
    }

    return pkg;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch package by ID: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch package by ID:", error);
    }
    return null;
  }
}

/**
 * Retrieves a specific package by slug with all its details.
 * @param {string} slug The slug of the package to fetch.
 * @returns {Promise<object>} The package data including all related information.
 */
export async function getPackageBySlug(slug) {
  try {
  
    // Convert slug back to title case name format for exact matching
    const nameFromSlug = slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");


    // Also try with lowercase version to handle database inconsistencies
    const nameFromSlugLower = nameFromSlug.toLowerCase();

    // Debug: Get all package names to see what's available
    const allPackages = await prisma.package.findMany({
      select: {
        id: true,
        name: true,
      },
    });

    let pkg = await prisma.package.findFirst({
      where: {
        name: {
          equals: nameFromSlug,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        tourId: true,
        name: true,
        description: true,
        overview: true,
        location: true,
        durationDays: true,
        price: true,
        heroImageUrl: true,
        createdAt: true,
        updatedAt: true,
        tour: true, // Include the parent tour information
        images: true,
        inclusions: true,
        exclusions: true,
        highlights: true,
        dayPlans: {
          orderBy: {
            dayNumber: "asc",
          },
        },
        faqs: true,
      },
    });

    // If not found, try with trimmed name to handle trailing spaces in database
    if (!pkg) {
      pkg = await prisma.package.findFirst({
        where: {
          name: {
            equals: nameFromSlug.trim(),
            mode: "insensitive",
          },
        },
        select: {
          id: true,
          tourId: true,
          name: true,
          description: true,
          overview: true,
          location: true,
          durationDays: true,
          price: true,
          heroImageUrl: true,
          createdAt: true,
          updatedAt: true,
          tour: true, // Include the parent tour information
          images: true,
          inclusions: true,
          exclusions: true,
          highlights: true,
          dayPlans: {
            orderBy: {
              dayNumber: "asc",
            },
          },
          faqs: true,
        },
      });
    }

    // If not found, check for UUID or match by normalized slug
    if (!pkg) {
      const isUuid =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          slug
        );
      if (isUuid) {
        return getPackageById(slug);
      }

      // Check all packages by normalized slug
      const matched = allPackages.find((p) => {
        const normalized = p.name
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");
        return normalized === slug.toLowerCase();
      });

      if (matched) {
        return getPackageById(matched.id);
      }
    }

    // Convert Decimal objects to numbers for client components
    if (pkg) {
      pkg.price = Number(pkg.price);
    }

    return pkg;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch package by slug: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch package by slug:", error);
    }
    return null;
  }
}

/**
 * Retrieves a single booking by ID with its package details.
 * Used for the payment page to show booking summary and total amount.
 */
export async function getBookingById(bookingId) {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        package: {
          include: {
            tour: true,
          },
        },
        guests: true,
      },
    });

    if (!booking) return null;

    return {
      id: booking.id,
      name: booking.name,
      email: booking.email,
      phone: booking.phone,
      country: booking.country,
      startDate: booking.startDate,
      numberOfGuests: booking.numberOfGuests,
      totalPrice: booking.totalPrice.toString(),
      status: booking.status,
      tourName: booking.tourName,
      packageName: booking.packageName,
      guests: booking.guests.map((g) => ({
        name: g.name,
        gender: g.gender,
        dob: g.dob ? g.dob.toDateString() : "",
      })),
      package: booking.package
        ? {
            id: booking.package.id,
            name: booking.package.name,
            price: booking.package.price.toString(),
            tour: booking.package.tour
              ? {
                  id: booking.package.tour.id,
                  name: booking.package.tour.name,
                }
              : null,
          }
        : null,
    };
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch booking by ID: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch booking by ID:", error);
    }
    return null;
  }
}

/**
 * Retrieves all bookings from the database.
 * This is used for the admin dashboard.
 */
export async function getAllBookings() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        package: {
          include: {
            tour: true,
          },
        },
        guests: true,
        payments: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Convert Decimal types to a plain string to be passed to client components
    const cleanBookings = bookings.map((booking) => ({
      id: booking.id,
      name: booking.name,
      email: booking.email,
      phone: booking.phone,
      country: booking.country,
      startDate: booking.startDate,
      numberOfGuests: booking.numberOfGuests,
      totalPrice: booking.totalPrice.toString(),
      status: booking.status,
      createdAt: booking.createdAt,
      tourName: booking.tourName,
      packageName: booking.packageName,
      guests: booking.guests.map((g) => ({
        name: g.name,
        gender: g.gender,
        dob: g.dob ? g.dob.toDateString() : "",
      })),
      package: booking.package
        ? {
            id: booking.package.id,
            name: booking.package.name,
            price: booking.package.price.toString(),
            tour: booking.package.tour
              ? {
                  id: booking.package.tour.id,
                  name: booking.package.tour.name,
                }
              : null,
          }
        : null,
      payments: booking.payments.map((p) => ({
        id: p.id,
        razorpayOrderId: p.razorpayOrderId,
        razorpayPaymentId: p.razorpayPaymentId,
        amount: p.amount.toString(),
        currency: p.currency,
        status: p.status,
        method: p.method,
        createdAt: p.createdAt.toISOString(),
      })),
    }));
    return cleanBookings;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch bookings: PrismaClientInitializationError",
        error,
      );
    } else {
      console.error("Failed to fetch bookings:", error);
    }
    return [];
  }
}
