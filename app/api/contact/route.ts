import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

const contactSchema = z.object({
  fullName: z.string().min(2),
  mobile: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email(),
  address: z.string().optional(),
  state: z.string().optional(),
  service: z.string().min(1),
  message: z.string().max(500).optional(),
  preferredTime: z.enum(["Morning", "Afternoon", "Evening"] as const),
});

// TODO: set these environment variables in .env.local
// SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FIRM_EMAIL
function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const {
      fullName,
      mobile,
      email,
      address,
      state,
      service,
      message,
      preferredTime,
    } = parsed.data;

    // Only attempt email sending if SMTP credentials are configured
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = createTransporter();

      // TODO: replace FIRM_EMAIL with actual firm email
      const firmEmail = process.env.FIRM_EMAIL ?? "info@tanyataxsolutions.com";

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background:#1A3557; color:#fff; padding:20px; border-radius:8px 8px 0 0;">
            <h2 style="margin:0;">New Contact Form Submission</h2>
            <p style="margin:4px 0 0; opacity:0.75; font-size:13px;">Tanya Income Tax &amp; GST Solutions</p>
          </div>
          <div style="padding:24px; border:1px solid #e5e7eb; border-top:none; border-radius:0 0 8px 8px; background:#fff;">
            <table style="width:100%; border-collapse:collapse; font-size:14px;">
              <tr><td style="padding:8px 0; color:#6b7280; width:160px;">Full Name</td><td style="padding:8px 0; font-weight:600;">${fullName}</td></tr>
              <tr><td style="padding:8px 0; color:#6b7280;">Mobile</td><td style="padding:8px 0;">${mobile}</td></tr>
              <tr><td style="padding:8px 0; color:#6b7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding:8px 0; color:#6b7280;">Address</td><td style="padding:8px 0;">${address ?? "—"}</td></tr>
              <tr><td style="padding:8px 0; color:#6b7280;">State</td><td style="padding:8px 0;">${state ?? "—"}</td></tr>
              <tr><td style="padding:8px 0; color:#6b7280;">Service</td><td style="padding:8px 0;">${service}</td></tr>
              <tr><td style="padding:8px 0; color:#6b7280;">Preferred Time</td><td style="padding:8px 0;">${preferredTime}</td></tr>
              <tr><td style="padding:8px 0; color:#6b7280; vertical-align:top;">Message</td><td style="padding:8px 0;">${message ?? "—"}</td></tr>
            </table>
          </div>
        </div>
      `;

      // Notify firm
      await transporter.sendMail({
        from: `"Tanya Tax Website" <${process.env.SMTP_USER}>`,
        to: firmEmail,
        subject: `New Enquiry: ${service} — ${fullName}`,
        html: htmlBody,
        replyTo: email,
      });

      // Auto-reply to client
      await transporter.sendMail({
        from: `"Tanya Income Tax & GST Solutions" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "We received your enquiry — Tanya Tax Solutions",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background:#1A3557; color:#fff; padding:20px; border-radius:8px 8px 0 0;">
              <h2 style="margin:0;">Thank You, ${fullName}!</h2>
            </div>
            <div style="padding:24px; border:1px solid #e5e7eb; border-top:none; border-radius:0 0 8px 8px;">
              <p>We have received your enquiry for <strong>${service}</strong> and will contact you during your preferred time (<strong>${preferredTime}</strong>).</p>
              <p>Our team typically responds within <strong>24 hours</strong>.</p>
              <p style="margin-top:24px; color:#6b7280; font-size:13px;">
                Tanya Income Tax &amp; GST Solutions<br/>
                📍 Ghaziabad, NCR | 📞 +91 99999 99999 | 🌐 Mon–Sat 10AM–7PM
              </p>
            </div>
          </div>
        `,
      });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[Contact API]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
