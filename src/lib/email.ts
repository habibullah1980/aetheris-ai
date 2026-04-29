import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const FROM = `"Aetheris AI" <${process.env.EMAIL_FROM || "noreply@aetheris.com"}>`;
const BASE = process.env.NEXTAUTH_URL || "http://localhost:3000";

// ─── Verification Email ─────────────────────────────────────────────────────────
export async function sendVerificationEmail(to: string, name: string, token: string) {
  const link = `${BASE}/verify-email?token=${token}`;
  await transporter.sendMail({
    from: FROM, to,
    subject: "Verify your Aetheris AI account",
    html: `
      <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;background:#fff;border-radius:12px;">
        <div style="margin-bottom:24px;">
          <span style="font-size:20px;font-weight:700;color:#1e2329;">⚡ Aetheris AI</span>
        </div>
        <h1 style="font-size:22px;font-weight:700;color:#0f172a;margin-bottom:8px;">Verify your email</h1>
        <p style="color:#64748b;font-size:15px;line-height:1.6;">Hi ${name}, thanks for signing up! Click the button below to verify your email and activate your account.</p>
        <a href="${link}" style="display:inline-block;margin:24px 0;padding:14px 28px;background:#4f46e5;color:#fff;border-radius:10px;text-decoration:none;font-weight:600;font-size:15px;">Verify Email →</a>
        <p style="color:#94a3b8;font-size:13px;">This link expires in 24 hours. If you didn't create an account, ignore this email.</p>
        <p style="color:#94a3b8;font-size:12px;margin-top:16px;border-top:1px solid #f1f5f9;padding-top:12px;">Aetheris AI · Your intelligent project platform</p>
      </div>
    `,
  });
}

// ─── Password Reset Email ───────────────────────────────────────────────────────
export async function sendPasswordResetEmail(to: string, name: string, token: string) {
  const link = `${BASE}/reset-password?token=${token}`;
  await transporter.sendMail({
    from: FROM, to,
    subject: "Reset your Aetheris AI password",
    html: `
      <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;background:#fff;border-radius:12px;">
        <div style="margin-bottom:24px;">
          <span style="font-size:20px;font-weight:700;color:#1e2329;">⚡ Aetheris AI</span>
        </div>
        <h1 style="font-size:22px;font-weight:700;color:#0f172a;margin-bottom:8px;">Reset your password</h1>
        <p style="color:#64748b;font-size:15px;line-height:1.6;">Hi ${name}, we received a request to reset your password. Click the button below to set a new one.</p>
        <a href="${link}" style="display:inline-block;margin:24px 0;padding:14px 28px;background:#dc2626;color:#fff;border-radius:10px;text-decoration:none;font-weight:600;font-size:15px;">Reset Password →</a>
        <p style="color:#94a3b8;font-size:13px;">This link expires in 1 hour. If you didn't request this, your account is safe — ignore this email.</p>
        <p style="color:#94a3b8;font-size:12px;margin-top:16px;border-top:1px solid #f1f5f9;padding-top:12px;">Aetheris AI · Your intelligent project platform</p>
      </div>
    `,
  });
}

// ─── Welcome Email ──────────────────────────────────────────────────────────────
export async function sendWelcomeEmail(to: string, name: string, plan: string) {
  await transporter.sendMail({
    from: FROM, to,
    subject: `Welcome to Aetheris AI — You're on the ${plan} plan!`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;background:#fff;border-radius:12px;">
        <div style="margin-bottom:24px;">
          <span style="font-size:20px;font-weight:700;color:#1e2329;">⚡ Aetheris AI</span>
        </div>
        <h1 style="font-size:22px;font-weight:700;color:#0f172a;margin-bottom:8px;">Welcome aboard, ${name}! 🎉</h1>
        <p style="color:#64748b;font-size:15px;line-height:1.6;">Your <strong>${plan.toUpperCase()}</strong> account is ready. Head to your dashboard to get started.</p>
        <a href="${BASE}/dashboard" style="display:inline-block;margin:24px 0;padding:14px 28px;background:#4f46e5;color:#fff;border-radius:10px;text-decoration:none;font-weight:600;font-size:15px;">Go to Dashboard →</a>
        <p style="color:#94a3b8;font-size:12px;margin-top:16px;border-top:1px solid #f1f5f9;padding-top:12px;">Aetheris AI · Your intelligent project platform</p>
      </div>
    `,
  });
}
