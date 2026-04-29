import { NextRequest, NextResponse } from "next/server";
import { getUsers, updateUser, hashPassword } from "@/lib/userStore";

export async function POST(req: NextRequest) {
  try {
    const { token, password } = await req.json();
    if (!token || !password) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    if (password.length < 8) return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });

    const user = getUsers().find(u => u.resetToken === token);
    if (!user) return NextResponse.json({ error: "Invalid or expired reset link." }, { status: 400 });
    if (!user.resetTokenExpiry || Date.now() > user.resetTokenExpiry)
      return NextResponse.json({ error: "Reset link has expired. Please request a new one." }, { status: 400 });

    updateUser(user.id, {
      passwordHash: hashPassword(password),
      resetToken: undefined,
      resetTokenExpiry: undefined,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
