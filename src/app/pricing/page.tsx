"use client";
import { useState } from "react";
import { Check, Zap, Shield, Crown, ArrowRight, Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";

const PLANS = [
  {
    id: "free", name: "Free", price: 0, period: "forever",
    color: "border-slate-200", badge: "", icon: Zap, iconColor: "text-slate-500",
    features: ["3 projects", "5 team members", "Basic Kanban board", "Community support", "1 GB storage"],
    disabled: [],
    cta: "Get Started Free",
  },
  {
    id: "pro", name: "Pro", price: 12, period: "per user/mo",
    color: "border-indigo-500", badge: "Most Popular", icon: Shield, iconColor: "text-indigo-600",
    features: ["Unlimited projects", "20 team members", "AI Assistant", "Priority support", "10 GB storage", "Advanced analytics", "Custom integrations"],
    disabled: [],
    cta: "Start Pro Trial",
  },
  {
    id: "enterprise", name: "Enterprise", price: 49, period: "per user/mo",
    color: "border-purple-500", badge: "Best Value", icon: Crown, iconColor: "text-purple-600",
    features: ["Unlimited everything", "Unlimited members", "AI Assistant + API", "Dedicated CSM", "100 GB storage", "SSO / SAML", "Custom SLA", "On-premise option"],
    disabled: [],
    cta: "Contact Sales",
  },
];

// ── Demo accounts for testing
export const DEMO_ACCOUNTS = [
  { email: "free@demo.com",       password: "demo1234", plan: "free",       name: "Free Demo User"       },
  { email: "pro@demo.com",        password: "demo1234", plan: "pro",        name: "Pro Demo User"        },
  { email: "enterprise@demo.com", password: "demo1234", plan: "enterprise", name: "Enterprise Demo User" },
  { email: "admin@demo.com",      password: "admin1234",plan: "admin",      name: "Super Admin"          },
];

export default function PricingPage() {
  const router = useRouter();
  const [billing, setBilling]         = useState<"monthly" | "yearly">("monthly");
  const [modalPlan, setModalPlan]     = useState<typeof PLANS[0] | null>(null);
  const [step, setStep]               = useState<"form" | "pay" | "done">("form");
  const [paying, setPaying]           = useState(false);
  const [form, setForm]               = useState({ name: "", email: "", card: "", exp: "", cvc: "" });

  const price = (p: typeof PLANS[0]) => billing === "yearly" ? Math.round(p.price * 0.8) : p.price;

  const handleCheckout = (plan: typeof PLANS[0]) => {
    if (plan.id === "free") { router.push("/login"); return; }
    if (plan.id === "enterprise") { router.push("mailto:sales@aetheris.com"); return; }
    setModalPlan(plan); setStep("form");
  };

  const handlePay = () => {
    if (!form.name || !form.email || !form.card) return;
    setPaying(true);
    setTimeout(() => { setPaying(false); setStep("done"); }, 1800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white font-sans">
      {/* Header */}
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full mb-4">Simple Pricing</span>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Choose your plan</h1>
        <p className="text-slate-500 text-lg mb-8">Start free, scale as you grow. No hidden fees.</p>

        {/* Billing toggle */}
        <div className="flex items-center justify-center gap-3">
          <span className={`text-sm font-medium ${billing === "monthly" ? "text-slate-900" : "text-slate-400"}`}>Monthly</span>
          <button onClick={() => setBilling(b => b === "monthly" ? "yearly" : "monthly")}
            className="relative w-12 h-6 bg-indigo-600 rounded-full transition-colors">
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${billing === "yearly" ? "left-7" : "left-1"}`} />
          </button>
          <span className={`text-sm font-medium ${billing === "yearly" ? "text-slate-900" : "text-slate-400"}`}>
            Yearly <span className="text-green-600 font-bold text-xs ml-1">–20%</span>
          </span>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="max-w-5xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map(plan => {
          const Icon = plan.icon;
          return (
            <div key={plan.id} className={`relative bg-white rounded-2xl border-2 ${plan.color} p-6 shadow-sm flex flex-col ${plan.id === "pro" ? "shadow-lg scale-[1.02]" : ""}`}>
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full">
                  {plan.badge}
                </div>
              )}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${plan.id === "pro" ? "bg-indigo-100" : plan.id === "enterprise" ? "bg-purple-100" : "bg-slate-100"}`}>
                <Icon className={`w-5 h-5 ${plan.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-bold text-slate-900">${price(plan)}</span>
                <span className="text-sm text-slate-400">{plan.period}</span>
              </div>
              <p className="text-xs text-slate-400 mb-6">{billing === "yearly" && plan.price > 0 ? "Billed annually" : "Billed monthly"}</p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-green-500 shrink-0" /> {f}
                  </li>
                ))}
              </ul>

              <button onClick={() => handleCheckout(plan)}
                className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                  plan.id === "pro" ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200" :
                  plan.id === "enterprise" ? "bg-purple-600 text-white hover:bg-purple-700" :
                  "bg-slate-100 text-slate-800 hover:bg-slate-200"
                }`}>
                {plan.cta} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Demo Accounts section */}
      <div className="max-w-5xl mx-auto px-6 pb-20">
        <div className="bg-slate-900 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Try a Demo Account</h2>
          <p className="text-slate-400 mb-6">Test any plan instantly — no credit card required.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {DEMO_ACCOUNTS.map(acc => (
              <div key={acc.plan} className="bg-white/10 border border-white/20 rounded-xl p-4 text-left hover:bg-white/15 transition-colors cursor-pointer"
                onClick={() => { navigator.clipboard.writeText(acc.email); }}>
                <div className={`text-xs font-bold mb-2 px-2 py-0.5 rounded-full inline-block ${
                  acc.plan === "admin" ? "bg-red-500 text-white" :
                  acc.plan === "enterprise" ? "bg-purple-400 text-white" :
                  acc.plan === "pro" ? "bg-indigo-400 text-white" : "bg-slate-400 text-white"
                }`}>{acc.plan.toUpperCase()}</div>
                <p className="text-white text-xs font-semibold">{acc.name}</p>
                <p className="text-slate-400 text-[11px] mt-0.5">{acc.email}</p>
                <p className="text-slate-500 text-[11px]">pw: {acc.password}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Checkout Modal ── */}
      {modalPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => { setModalPlan(null); setStep("form"); }} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <button onClick={() => { setModalPlan(null); setStep("form"); }} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 z-10">
              <X className="w-5 h-5" />
            </button>

            {step === "done" ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">Payment Successful!</h2>
                <p className="text-slate-500 mb-6">Welcome to <strong>{modalPlan.name}</strong>! Your account is ready.</p>
                <button onClick={() => { setModalPlan(null); router.push("/dashboard"); }}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
                  Go to Dashboard
                </button>
              </div>
            ) : (
              <>
                <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
                  <h2 className="text-lg font-bold text-slate-900">Checkout — {modalPlan.name} Plan</h2>
                  <p className="text-sm text-slate-500">${price(modalPlan)}/user/mo · {billing === "yearly" ? "Billed annually" : "Billed monthly"}</p>
                </div>

                <div className="p-6 space-y-4">
                  <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                    <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="John Doe"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" /></div>
                  <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="john@company.com"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" /></div>
                  <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Card Number</label>
                    <input value={form.card} onChange={e => setForm(f => ({...f, card: e.target.value.replace(/\D/g,"").substring(0,16).replace(/(.{4})/g,"$1 ").trim()}))} placeholder="4242 4242 4242 4242"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono" /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Expiry</label>
                      <input value={form.exp} onChange={e => setForm(f => ({...f, exp: e.target.value}))} placeholder="MM/YY"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" /></div>
                    <div><label className="block text-sm font-medium text-slate-700 mb-1.5">CVC</label>
                      <input value={form.cvc} onChange={e => setForm(f => ({...f, cvc: e.target.value.replace(/\D/g,"").substring(0,3)}))} placeholder="123"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" /></div>
                  </div>
                  <p className="text-[11px] text-slate-400 text-center">🔒 Demo payment — no real charge. Use card 4242 4242 4242 4242.</p>
                </div>

                <div className="px-6 pb-6">
                  <button onClick={handlePay} disabled={paying || !form.name || !form.email || !form.card}
                    className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                    {paying ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</> : `Pay $${price(modalPlan)}/mo`}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
