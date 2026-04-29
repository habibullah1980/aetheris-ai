"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Eye, EyeOff, Sparkles, Loader2, CheckCircle2 } from "lucide-react";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    if (!token) {
      setError("Invalid or missing reset token.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to reset password.");
      } else {
        setSuccess(true);
        setTimeout(() => router.push("/login"), 3000);
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[400px]">
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl font-semibold text-slate-900 mb-1">Set new password</h2>
        <p className="text-slate-500 text-[15px]">Please enter your new password below.</p>
      </div>

      {!token && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
          Invalid reset link. Please request a new one from the forgot password page.
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">{error}</div>
      )}
      
      {success ? (
        <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-emerald-800 mb-1">Password updated!</h3>
          <p className="text-sm text-emerald-700">Your password has been changed. Redirecting to login...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Password */}
          <div>
            <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
              <button type="button" onClick={() => setShowPass(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading || !token}
            className="w-full py-2.5 bg-[#1e2329] text-white rounded-xl text-sm font-semibold hover:bg-black transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-4">
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Updating...</> : "Update Password →"}
          </button>
        </form>
      )}

      <p className="text-center text-[13px] text-slate-500 mt-6">
        Remembered your password? <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-700">Sign in instead</Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex w-full font-sans">
      {/* LEFT panel */}
      <div className="hidden lg:flex lg:w-[45%] relative bg-[#1e2329] overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e2329] to-[#0f172a]" />
        <div className="absolute inset-0 opacity-40 flex items-center justify-center">
          {[150, 120, 90, 60, 30].map((s, i) => (
            <div key={i} className={`absolute rounded-full border ${i % 2 === 0 ? "border-cyan-500/20 animate-[spin_" + (40 + i * 10) + "s_linear_infinite]" : "border-blue-500/20 animate-[spin_" + (30 + i * 10) + "s_linear_infinite_reverse]"}`} style={{ width: `${s}%`, height: `${s}%` }} />
          ))}
          <div className="w-[30%] h-[30%] bg-cyan-500/20 blur-[50px] rounded-full absolute" />
        </div>
        <div className="relative z-10 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-400" />
          <span className="font-semibold text-lg text-white">Aetheris AI</span>
        </div>
        <div className="relative z-10 max-w-md mb-8">
          <h1 className="text-[2.75rem] font-bold text-white mb-4 leading-[1.1]">Secure your account.</h1>
          <p className="text-slate-300 text-[1.05rem] leading-relaxed font-light">Make sure your new password is strong and secure to keep your projects protected.</p>
        </div>
      </div>

      {/* RIGHT panel */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center items-center p-8 sm:p-12 bg-[#f8fafc]">
        <Suspense fallback={<div>Loading...</div>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
