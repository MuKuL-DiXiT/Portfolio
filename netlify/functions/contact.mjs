import nodemailer from "nodemailer";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildOwnerEmailHtml({ name, email, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:24px;background-color:#0E1022;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#F1F3FA;">
        <div style="max-width:560px;margin:0 auto;background-color:#181B30;border:1px solid #2A2F4A;border-radius:18px;padding:28px;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#818CF8;font-family:monospace;">
            New Portfolio Message
          </p>
          <h1 style="margin:0 0 20px;font-size:22px;font-weight:600;color:#F1F3FA;">
            Message from ${safeName}
          </h1>
          <div style="background-color:#0E1022;border:1px solid #2A2F4A;border-radius:12px;padding:16px;margin-bottom:18px;">
            <p style="margin:0 0 6px;font-size:13px;color:#B6BDD0;">
              <strong style="color:#F1F3FA;">Name:</strong> ${safeName}
            </p>
            <p style="margin:0;font-size:13px;color:#B6BDD0;">
              <strong style="color:#F1F3FA;">Email:</strong>
              <a href="mailto:${safeEmail}" style="color:#818CF8;text-decoration:none;">${safeEmail}</a>
            </p>
          </div>
          <div style="background-color:#0E1022;border:1px solid #2A2F4A;border-radius:12px;padding:16px;">
            <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#818CF8;font-family:monospace;">
              Message
            </p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#F1F3FA;">
              ${safeMessage}
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
}

function buildConfirmationEmailHtml({ name, message }) {
  const safeName = escapeHtml(name);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  return `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:24px;background-color:#0E1022;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#F1F3FA;">
        <div style="max-width:560px;margin:0 auto;background-color:#181B30;border:1px solid #2A2F4A;border-radius:18px;padding:32px;">
          <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#818CF8;font-family:monospace;">
            Mukul Dixit &mdash; Portfolio
          </p>
          <h1 style="margin:0 0 14px;font-size:22px;font-weight:600;color:#F1F3FA;">
            Thanks for reaching out, ${safeName}.
          </h1>
          <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#B6BDD0;">
            Your message and suggestions have been delivered to Mukul Dixit. I appreciate you taking the time to write in and will get back to you soon.
          </p>
          <div style="background-color:#0E1022;border:1px solid #2A2F4A;border-radius:12px;padding:16px;margin-bottom:22px;">
            <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#818CF8;font-family:monospace;">
              Copy of your message
            </p>
            <p style="margin:0;font-size:13px;line-height:1.6;color:#B6BDD0;">
              ${safeMessage}
            </p>
          </div>
          <p style="margin:0;font-size:12px;color:#B6BDD0;border-top:1px solid #2A2F4A;padding-top:16px;">
            Best regards,<br />
            <strong style="color:#F1F3FA;">Mukul Dixit</strong> &middot; Backend / Full-Stack Developer
          </p>
        </div>
      </body>
    </html>
  `;
}

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Invalid JSON payload" }),
    };
  }

  const name = (payload.name || "").trim();
  const email = (payload.email || "").trim();
  const message = (payload.message || "").trim();

  if (!name || !email || !message) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Name, email, and message are required." }),
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      statusCode: 400,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Please provide a valid email address." }),
    };
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL || "mukuldixit086@gmail.com";

  if (!smtpUser || !smtpPass) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Email service is not configured." }),
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await Promise.all([
      transporter.sendMail({
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: toEmail,
        replyTo: email,
        subject: `Portfolio Contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: buildOwnerEmailHtml({ name, email, message }),
      }),
      transporter.sendMail({
        from: `"Mukul Dixit" <${smtpUser}>`,
        to: email,
        subject: "Thanks for reaching out — message received",
        text: `Hi ${name},\n\nYour message and suggestions have been sent to Mukul Dixit. I will respond soon.\n\nCopy of your message:\n${message}\n\nBest,\nMukul Dixit`,
        html: buildConfirmationEmailHtml({ name, message }),
      }),
    ]);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true }),
    };
  } catch (err) {
    console.error("SMTP send error:", err);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Failed to send email. Please try again later." }),
    };
  }
};
