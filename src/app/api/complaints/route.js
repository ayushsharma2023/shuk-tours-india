import prisma from "@/lib/prisma";
import { Resend } from "resend";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);
const ownerEmail = process.env.COMPLAINT_OWNER_EMAIL || process.env.INQUIRY_OWNER_EMAIL || "shuk.toursindia@gmail.com";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function complaintDetails(complaint) {
  return `
    <ul>
      <li><strong>Name:</strong> ${escapeHtml(complaint.name)}</li>
      <li><strong>Email:</strong> ${escapeHtml(complaint.email)}</li>
      <li><strong>Booking reference:</strong> ${escapeHtml(complaint.bookingReference || "Not provided")}</li>
      <li><strong>Complaint:</strong> ${escapeHtml(complaint.complaint)}</li>
    </ul>`;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = body.name?.trim();
    const email = body.email?.trim();
    const complaint = body.complaint?.trim();
    const bookingReference = body.bookingReference?.trim() || null;

    if (!name || !email || !complaint) {
      return Response.json(
        { success: false, error: "Name, email, and complaint are required." },
        { status: 400 },
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return Response.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    const savedComplaint = await prisma.complaint.create({
      data: {
        name,
        email,
        bookingReference,
        complaint,
      },
    });

    await Promise.all([
      resend.emails.send({
        from: "no-reply@shuk-tours-india.com",
        to: ownerEmail,
        replyTo: email,
        subject: `New complaint from ${name} - Shuk Tours India`,
        html: `<h1>New complaint received</h1><p>A new complaint was submitted on Shuk Tours India.</p>${complaintDetails(savedComplaint)}`,
      }),
      resend.emails.send({
        from: "no-reply@shuk-tours-india.com",
        to: email,
        subject: "We received your complaint - Shuk Tours India",
        html: `<h1>Thank you, ${escapeHtml(name)}</h1><p>We received your complaint and our support team will review it and contact you soon.</p>${complaintDetails(savedComplaint)}`,
      }),
    ]);

    return Response.json(
      { success: true, complaintId: savedComplaint.id },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to save complaint:", error);
    return Response.json(
      { success: false, error: "Unable to save your complaint right now." },
      { status: 500 },
    );
  }
}