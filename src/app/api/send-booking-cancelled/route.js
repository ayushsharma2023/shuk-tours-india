export const runtime = "nodejs";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const bookingCancelledTemplate = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Booking Cancelled</title>
</head>
<body>
  <h1>Your booking has been cancelled, {{name}}</h1>
  <p>We regret to inform you that your booking for the tour "{{tourName}}" with package "{{packageName}}" has been cancelled.</p>
  <p>If you have any questions, please contact us.</p>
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

    const html = renderTemplate(bookingCancelledTemplate, data);
    const result = await resend.emails.send({
      from: "no-reply@shuk-tours-india.com",
      to,
      subject: "Booking Cancelled - Shuk Tours India",
      html,
    });

    return new Response(JSON.stringify({ success: true, result }), { status: 200 });
  } catch (error) {
    console.error("Failed to send booking cancelled email:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
