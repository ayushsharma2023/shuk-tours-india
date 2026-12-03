"use server";

import prisma from "../prisma";
import { PrismaClientInitializationError } from "@prisma/client/runtime/library";

/**
 * Retrieves all cities and their associated places from the database.
 * This is used for the public-facing homepage.
 */

/**
 * Retrieves all active landing images from the database, ordered by sequence.
 * This is used for the hero section background images.
 */
export async function getAllLandingImages() {
  try {
    const landingImages = await prisma.landingImage.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        order: "asc",
      },
    });

    return landingImages;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch landing images: PrismaClientInitializationError",
        error
      );
    } else {
      console.error("Failed to fetch landing images:", error);
    }
    return [];
  }
}

/**
 * Retrieves all bookings from the database.
 * This is used for the admin dashboard.
 */
export async function getAllBookings() {
  try {
    const bookings = await prisma.bookings.findMany({
      include: {
        package: {
          include: {
            tour: true,
          },
        },
      },
    });

    // Convert Decimal types to a plain string to be passed to client components
    const cleanBookings = bookings.map((booking) => ({
      ...booking,
      total_price: booking.total_price.toString(),
      tour_name: booking.tour_name,
      package_name: booking.package_name,
    }));

    return cleanBookings;
  } catch (error) {
    if (error instanceof PrismaClientInitializationError) {
      console.error(
        "Failed to fetch bookings: PrismaClientInitializationError",
        error
      );
    } else {
      console.error("Failed to fetch bookings:", error);
    }
    return [];
  }
}
