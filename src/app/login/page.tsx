"use client";
import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Sparkles, Loader2 } from "lucide-react";

const DEMO = [
  { label: "Super Admin",  email: "habibullah1980@gmail.com", pass: "H@bib8963"  },
  { label: "Admin",        email: "admin@demo.com",           pass: "admin1234"  },
  { label: "Pro",          email: "pro@demo.com",             pass: "demo1234"   },
  { label: "Free",         email: "free@demo.com",            pass: "demo1234"   },
];

export default function LoginPage() {
  const router = useRouter();
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [error,     setError]     = useState("");
  const [loading,   setLoading]   = useState(false);
  const [googleLoad,setGoogleLoad]= useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) { setError("Invalid email or password. Try a demo account below."); setLoading(false); }
    else router.push("/dashboard");
  };

  const fillDemo = (d: typeof DEMO[0]) => { setEmail(d.email); setPassword(d.pass); setError(""); };

  const handleGoogle = async () => {
    setGoogleLoad(true);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="min-h-screen flex w-full font-sans">
      {/* LEFT panel */}
      <div className="hidden lg:flex lg:w-[45%] relative bg-[#1e2329] overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e2329] to-[#0f172a]" />
        <div className="absolute inset-0 opacity-40 flex items-center justify-center">
          {[150,120,90,60,30].map((s,i)=>(
            <div key={i} className={`absolute rounded-full border ${i%2===0?"border-cyan-500/20 animate-[spin_${40+i*10}s_linear_infinite]":"border-blue-500/20 animate-[spin_${30+i*10}s_linear_infinite_reverse]"}`} style={{width:`${s}%`,height:`${s}%`}} />
          ))}
          <div className="w-[30%] h-[30%] bg-cyan-500/20 blur-[50px] rounded-full absolute" />
        </div>
        <div className="relative z-10 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-400" />
          <span className="font-semibold text-lg text-white">Aetheris AI</span>
        </div>
        <div className="relative z-10 max-w-md mb-8">
          <h1 className="text-[2.75rem] font-bold text-white mb-4 leading-[1.1]">Intelligence that connects the dots.</h1>
          <p className="text-slate-300 text-[1.05rem] leading-relaxed font-light">Aetheris serves as your sophisticated digital assistant, providing clarity and foresight to high-performance teams.</p>
        </div>
      </div>

      {/* RIGHT panel */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center items-center p-8 sm:p-12 bg-[#f8fafc]">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 text-center sm:text-left">
            <h2 className="text-3xl font-semibold text-slate-900 mb-1">Welcome back</h2>
            <p className="text-slate-500 text-[15px]">Sign in to your Aetheris account.</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[13px] font-semibold text-slate-700">Password</label>
                <Link href="/forgot-password" className="text-[13px] font-semibold text-blue-600 hover:text-blue-700">Forgot password?</Link>
              </div>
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

            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-[#1e2329] text-white rounded-xl text-sm font-semibold hover:bg-black transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-2">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</> : "Sign In →"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center py-5">
            <div className="flex-grow border-t border-slate-200" />
            <span className="mx-4 text-xs text-slate-400 shrink-0">Or continue with</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-3">
            <button onClick={handleGoogle} disabled={googleLoad}
              className="flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-sm font-medium text-slate-700 disabled:opacity-60">
              {googleLoad ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              )}
              Google
            </button>
            <button type="button" onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
              className="flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-sm font-medium text-slate-700">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              GitHub
            </button>
          </div>

          {/* Demo accounts quick-fill */}
          <div className="mt-6 p-4 bg-slate-100 rounded-xl border border-slate-200">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Demo Accounts — click to auto-fill</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO.map(d => (
                <button key={d.email} onClick={() => fillDemo(d)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-left hover:border-indigo-300 hover:bg-indigo-50 transition-all">
                  <p className="text-[11px] font-bold text-indigo-700">{d.label}</p>
                  <p className="text-[10px] text-slate-500 truncate">{d.email}</p>
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-[13px] text-slate-500 mt-6">
            Don't have an account? <Link href="/register" className="font-semibold text-blue-600 hover:text-blue-700">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
