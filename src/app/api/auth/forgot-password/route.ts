import { NextRequest, NextResponse } from "next/server";
import { findByEmail, updateUser } from "@/lib/userStore";
import { sendPasswordResetEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email) return NextResponse.json({ error: "Email is required." }, { status: 400 });

    const user = findByEmail(email);
    // Always return success to prevent email enumeration
    if (!user) return NextResponse.json({ success: true });

    const resetToken  = crypto.randomBytes(32).toString("hex");
    const expiry      = Date.now() + 60 * 60 * 1000; // 1 hour

    updateUser(user.id, { resetToken, resetTokenExpiry: expiry });

    try {
      await sendPasswordResetEmail(email, user.name, resetToken);
    } catch (err) {
      console.warn("Reset email failed:", err);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
