import nodemailer from "nodemailer";
import { Resend } from "resend";
import type { ContactFormValues } from "@/lib/validations";
import { company } from "@/data/company";

function formatContactEmail(data: ContactFormValues) {
  return {
    subject: `New inquiry from ${data.name} — ${company.name}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service}`,
      `Budget: ${data.budget}`,
      "",
      "Message:",
      data.message,
    ].join("\n"),
    html: `
      <h2>New contact inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>Service:</strong> ${escapeHtml(data.service)}</p>
      <p><strong>Budget:</strong> ${escapeHtml(data.budget)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
    `,
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendContactEmail(data: ContactFormValues) {
  const to = process.env.CONTACT_TO_EMAIL || company.email;
  const from =
    process.env.CONTACT_FROM_EMAIL ||
    `${company.name} <onboarding@resend.dev>`;
  const payload = formatContactEmail(data);

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }

    return { provider: "resend" as const, id: result.data?.id };
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user, pass },
    });

    const info = await transporter.sendMail({
      from,
      to,
      replyTo: data.email,
      subject: payload.subject,
      text: payload.text,
      html: payload.html,
    });

    return { provider: "smtp" as const, id: info.messageId };
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[contact] Email provider not configured. Preview:\n", payload.text);
    return { provider: "dev-log" as const, id: "dev" };
  }

  throw new Error(
    "Email is not configured. Set RESEND_API_KEY or SMTP_* environment variables."
  );
}
