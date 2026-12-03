export const runtime = "nodejs";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const bookingAlertToOwnerTemplate = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>New Booking Alert</title>
</head>
<body>
  <h1>New Booking Received</h1>
  <p>A new booking has been submitted on Shuk Tours India. Please review and take necessary action.</p>
  <h2>User Details:</h2>
  <ul>
    <li><strong>Name:</strong> {{name}}</li>
    <li><strong>Email:</strong> {{email}}</li>
    <li><strong>Phone:</strong> {{phone}}</li>
    <li><strong>Country:</strong> {{country}}</li>
    <li><strong>Tour:</strong> {{tourName}}</li>
    <li><strong>Package:</strong> {{packageName}}</li>
    <li><strong>Start Date:</strong> {{startDate}}</li>
    <li><strong>Number of Guests:</strong> {{numberOfGuests}}</li>
    <li><strong>Total Price:</strong> {{totalPrice}}</li>
  </ul>
  <p>Please contact the user if needed and update the booking status accordingly.</p>
  <p>Best regards,<br/>Shuk Tours India System</p>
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
    const { data } = await request.json();

    const html = renderTemplate(bookingAlertToOwnerTemplate, data);

    const result = await resend.emails.send({
      from: "no-reply@shuk-tours-india.com",
      to: ["ksumit49017@gmail.com", "shuk.toursindia@gmail.com"],
      subject: "New Booking Alert - Shuk Tours India",
      html,
    });
    return new Response(JSON.stringify({ success: true, result }), {
      status: 200,
    });
  } catch (error) {
    console.error("Failed to send booking alert email to owners:", error);
    console.error("Error details:", error.message, error.stack);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500 },
    );
  }
}
