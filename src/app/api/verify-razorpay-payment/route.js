import prisma from "@/lib/prisma";
import crypto from "crypto";

export async function POST(request) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingId,
    } = await request.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return Response.json(
        { error: "Missing payment verification parameters" },
        { status: 400 },
      );
    }

    // Generate expected signature using server-side secret
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isSignatureValid = expectedSignature === razorpay_signature;

    if (!isSignatureValid) {
      // Update payment record if bookingId was provided
      if (bookingId) {
        await prisma.payment.updateMany({
          where: {
            bookingId,
            razorpayOrderId: razorpay_order_id,
          },
          data: {
            status: "failed",
            errorMessage: "Signature verification failed",
          },
        });

        await prisma.booking.update({
          where: { id: bookingId },
          data: { status: "payment_failed" },
        });
      }

      return Response.json(
        { error: "Payment signature verification failed" },
        { status: 400 },
      );
    }

    // Signature is valid - update payment and booking
    if (bookingId) {
      // Update payment record
      await prisma.payment.updateMany({
        where: {
          bookingId,
          razorpayOrderId: razorpay_order_id,
        },
        data: {
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
          status: "captured",
        },
      });

      // Update booking status to confirmed
      const updatedBooking = await prisma.booking.update({
        where: { id: bookingId },
        data: {
          status: "confirmed",
          paymentId: razorpay_payment_id,
        },
        include: {
          guests: true,
        },
      });

      // Send confirmation emails asynchronously
      const baseUrl =
        process.env.NODE_ENV === "production"
          ? "https://shuk-tours-india.com"
          : "http://localhost:3000";

      // Booking confirmation to user
      try {
        await fetch(`${baseUrl}/api/send-booking-confirmation`, {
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
              guestDetails: updatedBooking.guests
                .map(
                  (g) =>
                    `${g.name} - ${g.gender || "N/A"} - DOB: ${g.dob ? g.dob.toDateString() : "N/A"}`,
                )
                .join("\n"),
            },
          }),
        });
      } catch (err) {
        console.error("❌ Booking confirmation API call failed:", err);
      }

      // Booking alert to owners
      try {
        await fetch(`${baseUrl}/api/send-booking-alert-to-owner`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              name: updatedBooking.name,
              email: updatedBooking.email,
              phone: updatedBooking.phone,
              country: updatedBooking.country,
              tourName: updatedBooking.tourName,
              packageName: updatedBooking.packageName,
              startDate: updatedBooking.startDate.toDateString(),
              numberOfGuests: updatedBooking.numberOfGuests.toString(),
              totalPrice: updatedBooking.totalPrice.toString(),
            },
          }),
        });
      } catch (err) {
        console.error("❌ Booking alert API call failed:", err);
      }
    }

    return Response.json({
      success: true,
      message: "Payment verified successfully",
    });
  } catch (error) {
    console.error("Error verifying Razorpay payment:", error);
    return Response.json(
      { error: "Failed to verify payment" },
      { status: 500 },
    );
  }
}
