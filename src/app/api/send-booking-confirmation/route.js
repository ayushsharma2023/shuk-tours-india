export const runtime = "nodejs";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const bookingConfirmationTemplate = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Booking Confirmation</title>
</head>
<body>
  <h1>Thank you for your booking, {{name}}!</h1>
  <p>Your booking for the tour "{{tourName}}" with package "{{packageName}}" has been received.</p>
  <p>Start Date: {{startDate}}</p>
  <p>Number of Guests: {{numberOfGuests}}</p>
  <p>Guest Details:</p>
  <pre>{{guestDetails}}</pre>
  <p>We will contact you soon with further details.</p>
  <p>Best regards,<br/>Shuk Tours India Team</p>
</body>
</html>`;

function renderTemplate(template, data) {
  let rendered = template;
  for (const key in data) {
    if (Array.isArray(data[key])) {
      // Handle array like guests
      const arrayRegex = new RegExp(`{{#${key}}}(.*?){{/${key}}}`, "gs");
      const itemRegex = /{{(\w+)}}/g;
      const match = arrayRegex.exec(rendered);
      if (match) {
        const itemTemplate = match[1];
        const itemsHtml = data[key]
          .map((item) => {
            let itemHtml = itemTemplate;
            for (const itemKey in item) {
              const regex = new RegExp(`{{\\s*${itemKey}\\s*}}`, "g");
              itemHtml = itemHtml.replace(regex, item[itemKey] || "");
            }
            return itemHtml;
          })
          .join("");
        rendered = rendered.replace(match[0], itemsHtml);
      }
    } else {
      const regex = new RegExp(`{{\\s*${key}\\s*}}`, "g");
      rendered = rendered.replace(regex, data[key] || "");
    }
  }
  return rendered;
}

export async function POST(request) {
  try {
    const { to, data } = await request.json();

    const html = renderTemplate(bookingConfirmationTemplate, data);
    const result = await resend.emails.send({
      from: "no-reply@shuk-tours-india.com",
      to,
      subject: "Booking Confirmation - Shuk Tours India",
      html,
    });

    return new Response(JSON.stringify({ success: true, result }), { status: 200 });
  } catch (error) {
    console.error("Failed to send booking confirmation email:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
