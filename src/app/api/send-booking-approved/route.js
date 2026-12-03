export const runtime = "nodejs";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const bookingApprovedTemplate = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Booking Confirmed</title>
</head>
<body>
  <h1>Your booking is confirmed, {{name}}!</h1>
  <p>We are pleased to inform you that your booking for the tour "{{tourName}}" with package "{{packageName}}" has been confirmed.</p>
  <p>Start Date: {{startDate}}</p>
  <p>Number of Guests: {{numberOfGuests}}</p>
  <p>Thank you for choosing Shuk Tours India. We look forward to serving you.</p>
  <p>Best regards,<br/>Shuk Tours India Team</p>
</body>
</html>`;

function renderTemplate(template, data) {
  let rendered = template;
  for (const key in data) {
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, "g");
    rendered = rendered.replace(regex, data[key] || "");
  }
  return rendered;
}

export async function POST(request) {
  try {
    const { to, data } = await request.json();

    const html = renderTemplate(bookingApprovedTemplate, data);
    const result = await resend.emails.send({
      from: "no-reply@shuk-tours-india.com",
      to,
      subject: "Booking Confirmed - Shuk Tours India",
      html,
    });

    return new Response(JSON.stringify({ success: true, result }), {
      status: 200,
    });
  } catch (error) {
    console.error("Failed to send booking approved email:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500 }
    );
  }
}
