import Razorpay from "razorpay";
import prisma from "@/lib/prisma";

export async function POST(request) {
  try {
    console.log("RAZORPAY ENV CHECK:", {
      keyIdExists: !!process.env.RAZORPAY_KEY_ID,
      keySecretExists: !!process.env.RAZORPAY_KEY_SECRET,
      keyIdPrefix: process.env.RAZORPAY_KEY_ID?.substring(0, 8),
    });
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    console.log("orders:", razorpay.orders);
    console.log("create:", razorpay.orders?.create);
    const { amount, currency = "INR", bookingId } = await request.json();
    console.log("--------------", amount);
    if (!amount || amount <= 0) {
      return Response.json({ error: "Invalid amount" }, { status: 400 });
    }

    // If a bookingId is provided, verify the booking exists and
    // use the server-side totalPrice from the booking record.
    // This prevents trusting frontend-supplied amounts.
    let booking = null;
    if (bookingId) {
      booking = await prisma.booking.findUnique({
        where: { id: bookingId },
      });

      if (!booking) {
        return Response.json({ error: "Booking not found" }, { status: 404 });
      }

      // Check if booking already has a paid payment
      if (booking.status === "confirmed" && booking.paymentId) {
        return Response.json(
          { error: "This booking has already been paid" },
          { status: 400 },
        );
      }
    }

    // Amount in paise (smallest currency unit)
    const amountInPaise = Math.round(amount * 100 * 100);
    console.log("*******************/", amountInPaise);
    const options = {
      amount: amountInPaise,
      currency,
      receipt: `bk_${bookingId.replace(/-/g, "").slice(0, 30)}`,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);

    // Persist a Payment record linked to the booking
    if (bookingId) {
      await prisma.payment.create({
        data: {
          bookingId,
          razorpayOrderId: order.id,
          amount: booking ? booking.totalPrice : amount,
          currency,
          status: "created",
        },
      });
    }

    return Response.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      status: order.status,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    return Response.json(
      { error: "Failed to create payment order" },
      { status: 500 },
    );
  }
}
