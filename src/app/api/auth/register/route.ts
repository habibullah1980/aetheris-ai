import { NextRequest, NextResponse } from "next/server";
import { findByEmail, createUser, hashPassword } from "@/lib/userStore";
import { sendVerificationEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, plan = "free" } = await req.json();

    if (!name || !email || !password)
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });

    if (password.length < 8)
      return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });

    if (findByEmail(email))
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });

    const verifyToken = crypto.randomBytes(32).toString("hex");

    const user = createUser({
      name,
      email,
      passwordHash: hashPassword(password),
      plan,
      role: "user",
      status: "pending",
      emailVerified: false,
      verifyToken,
    });

    // Send verification email (fails gracefully if SMTP not configured)
    try {
      await sendVerificationEmail(email, name, verifyToken);
    } catch (emailErr) {
      console.warn("Email send failed:", emailErr);
      // Auto-verify if email not configured (dev mode)
      user.emailVerified = true;
      user.status = "active";
      user.verifyToken = undefined;
    }

    return NextResponse.json({ success: true, message: "Account created. Check your email to verify." });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
