import prisma from "@/lib/prisma";
import { Resend } from "resend";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);
const ownerEmail = process.env.INQUIRY_OWNER_EMAIL || "shuk.toursindia@gmail.com";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function inquiryDetails(inquiry) {
  return `
    <ul>
      <li><strong>Name:</strong> ${escapeHtml(inquiry.fullName)}</li>
      <li><strong>Email:</strong> ${escapeHtml(inquiry.email)}</li>
      <li><strong>Phone:</strong> ${escapeHtml(inquiry.phone)}</li>
      <li><strong>Destination:</strong> ${escapeHtml(inquiry.destination)}</li>
      <li><strong>Travel date:</strong> ${escapeHtml(inquiry.travelDate.toISOString().slice(0, 10))}</li>
      <li><strong>Adults:</strong> ${inquiry.numberOfAdults}</li>
      <li><strong>Children:</strong> ${inquiry.numberOfChildren}</li>
      <li><strong>Message:</strong> ${escapeHtml(inquiry.message || "Not provided")}</li>
    </ul>`;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const fullName = body.fullName?.trim();
    const email = body.email?.trim();
    const phone = body.phone?.trim();
    const destination = body.destination?.trim();
    const travelDate = body.travelDate;
    const numberOfAdults = Number(body.numberOfAdults);
    const numberOfChildren = Number(body.numberOfChildren);
    const message = body.message?.trim() || null;

    if (!fullName || !email || !phone || !destination || !travelDate) {
      return Response.json({ success: false, error: "Please complete all required fields." }, { status: 400 });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return Response.json({ success: false, error: "Please provide a valid email address." }, { status: 400 });
    }
    if (!Number.isInteger(numberOfAdults) || numberOfAdults < 1 || !Number.isInteger(numberOfChildren) || numberOfChildren < 0) {
      return Response.json({ success: false, error: "Please provide valid guest counts." }, { status: 400 });
    }

    const parsedTravelDate = new Date(`${travelDate}T00:00:00.000Z`);
    if (Number.isNaN(parsedTravelDate.getTime())) {
      return Response.json({ success: false, error: "Please provide a valid travel date." }, { status: 400 });
    }

    const inquiry = await prisma.inquiry.create({
      data: { fullName, email, phone, destination, travelDate: parsedTravelDate, numberOfAdults, numberOfChildren, message },
    });

    await Promise.all([
      resend.emails.send({
        from: "no-reply@shuk-tours-india.com",
        to: ownerEmail,
        replyTo: email,
        subject: `New inquiry from ${fullName} - Shuk Tours India`,
        html: `<h1>New inquiry received</h1><p>A new inquiry was submitted on Shuk Tours India.</p>${inquiryDetails(inquiry)}`,
      }),
      resend.emails.send({
        from: "no-reply@shuk-tours-india.com",
        to: email,
        subject: "We received your inquiry - Shuk Tours India",
        html: `<h1>Thank you, ${escapeHtml(fullName)}</h1><p>We received your travel inquiry and will contact you soon.</p>${inquiryDetails(inquiry)}`,
      }),
    ]);

    return Response.json({ success: true, inquiryId: inquiry.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save inquiry:", error);
    return Response.json({ success: false, error: "Unable to save your inquiry right now." }, { status: 500 });
  }
}
