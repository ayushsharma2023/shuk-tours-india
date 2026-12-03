"use server";
import prisma from "../prisma";
import { z } from "zod";

// Guest validation schema
const guestSchema = z.object({
  name: z.string().min(1, "Guest name is required."),
  gender: z.enum(["male", "female"]).optional(),
  dob: z.string().refine((date) => !isNaN(new Date(date)), {
    message: "Invalid date of birth.",
  }),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  country: z.string().optional(),
  countryCode: z.string().optional(),
});

// Booking validation schema
const bookingSchema = z.object({
  packageId: z.string().uuid(),
  startDate: z.string().refine((date) => !isNaN(new Date(date))),
  numberOfGuests: z.number().int().min(1),
  tourId: z.string().optional(),
  tourName: z.string().optional(),
  packageName: z.string().optional(),
  guests: z.array(guestSchema).min(1),
});

export async function submitBookingForm(formData) {
  const guests = [];
  for (const key of formData.keys()) {
    const match = key.match(/^guests\[(\d+)\]\[(\w+)\]$/);
    if (match) {
      const index = parseInt(match[1], 10);
      const field = match[2];
      if (!guests[index]) guests[index] = {};
      guests[index][field] = formData.get(key);
    }
  }

  const data = {
    packageId: formData.get("packageId"),
    tourId: formData.get("tourId"),
    tourName: formData.get("tourName"),
    packageName: formData.get("packageName"),
    startDate: formData.get("startDate"),
    numberOfGuests: Number(formData.get("number_of_guests")),
    guests,
  };

  try {
    const validatedData = bookingSchema.parse(data);

    const pkg = await prisma.package.findUnique({
      where: { id: validatedData.packageId },
      include: { tour: true },
    });

    if (!pkg) return { error: "Selected package not found." };

    const totalPrice = pkg.price.toNumber() * validatedData.numberOfGuests;

    const newBooking = await prisma.booking.create({
      data: {
        name: validatedData.guests[0].name,
        email: validatedData.guests[0].email || "",
        phone: validatedData.guests[0].phone || "",
        country: validatedData.guests[0].country || "Not specified",
        gender: validatedData.guests[0].gender || null,
        dob: validatedData.guests[0].dob
          ? new Date(validatedData.guests[0].dob)
          : null,
        startDate: new Date(validatedData.startDate),
        status: "pending",
        packageId: validatedData.packageId,
        tourId: validatedData.tourId ? parseInt(validatedData.tourId) : null,
        tourName: validatedData.tourName ?? "",
        packageName: validatedData.packageName ?? "",
        numberOfGuests: validatedData.numberOfGuests,
        totalPrice,
        guests: {
          create: validatedData.guests.map((guest) => ({
            name: guest.name,
            gender: guest.gender,
            dob: guest.dob ? new Date(guest.dob) : null,
          })),
        },
      },
      include: { guests: true },
    });

    // Emails are sent only after payment verification,
    // so booking is created with status "pending" and the
    // client is redirected to the payment page.

    return {
      success: "Booking submitted successfully!",
      bookingId: newBooking.id,
      totalPrice: newBooking.totalPrice.toString(),
    };
  } catch (error) {
    if (error instanceof z.ZodError) return { error: error.errors[0].message };
    console.error(error);
    return { error: "Failed to submit booking. Please try again later." };
  }
}

export async function updateBookingStatus(bookingId, newStatus) {
  try {
    const updatedBooking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status: newStatus },
    });

    // Send email based on new status via API
    const baseUrl =
      process.env.NODE_ENV === "production"
        ? "https://shuk-tours-india.com"
        : "http://localhost:3000";
    if (newStatus === "confirmed") {
      try {
        await fetch(`${baseUrl}/api/send-booking-approved`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: updatedBooking.email,
            data: {
              name: updatedBooking.name,
              tourName: updatedBooking.tourName,
              packageName: updatedBooking.packageName,
              startDate: updatedBooking.startDate.toDateString(),
              numberOfGuests: updatedBooking.numberOfGuests.toString(),
            },
          }),
        });

      } catch (err) {
        console.error("Failed to send booking approved email:", err);
      }
    } else if (newStatus === "cancelled") {
      try {

        await fetch(`${baseUrl}/api/send-booking-cancelled`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: updatedBooking.email,
            data: {
              name: updatedBooking.name,
              tourName: updatedBooking.tourName,
              packageName: updatedBooking.packageName,
              startDate: updatedBooking.startDate.toDateString(),
              numberOfGuests: updatedBooking.numberOfGuests.toString(),
            },
          }),
        });

      } catch (err) {
        console.error("Failed to send booking cancelled email:", err);
      }
    }

    return { success: "Booking status updated successfully!" };
  } catch (error) {
    console.error("Failed to update booking status:", error);
    return {
      error: "Failed to update booking status. Please try again later.",
    };
  }
}
