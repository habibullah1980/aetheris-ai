import { Crown, Check, Zap, Shield } from "lucide-react";
import Link from "next/link";

export default function UpgradeAccountPage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1100px] mx-auto h-full flex flex-col items-center justify-center py-12">
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Crown className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Upgrade your workspace</h1>
        <p className="text-slate-500 text-[16px]">Unlock advanced AI features, unlimited projects, and enterprise-grade security for your entire team.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Current Plan */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900">Free Plan</h3>
            <div className="flex items-baseline gap-1 mt-2">
              <span className="text-4xl font-bold text-slate-900">$0</span>
              <span className="text-slate-500 font-medium">/month</span>
            </div>
          </div>
          <div className="space-y-4 flex-1">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Check className="w-5 h-5 text-emerald-500 shrink-0" /> Up to 3 projects
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Check className="w-5 h-5 text-emerald-500 shrink-0" /> Basic AI Assistant
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Check className="w-5 h-5 text-emerald-500 shrink-0" /> 7-day message history
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-100">
            <button disabled className="w-full py-3 bg-slate-100 text-slate-500 font-bold rounded-xl text-sm">
              Current Plan
            </button>
          </div>
        </div>

        {/* Pro Plan */}
        <div className="bg-[#1e2329] rounded-3xl p-8 shadow-xl relative overflow-hidden flex flex-col transform md:-translate-y-4">
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-[11px] font-bold px-4 py-1.5 rounded-bl-xl uppercase tracking-wider">
            Most Popular
          </div>
          <div className="mb-6 relative z-10">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              Aetheris Pro <Zap className="w-4 h-4 text-amber-400" />
            </h3>
            <div className="flex items-baseline gap-1 mt-2 text-white">
              <span className="text-4xl font-bold">$29</span>
              <span className="text-slate-400 font-medium">/user/month</span>
            </div>
          </div>
          <div className="space-y-4 flex-1 relative z-10">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Check className="w-5 h-5 text-blue-400 shrink-0" /> Unlimited active projects
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Check className="w-5 h-5 text-blue-400 shrink-0" /> Advanced AI Predictive Modeling
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Check className="w-5 h-5 text-blue-400 shrink-0" /> Unlimited message history
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Check className="w-5 h-5 text-blue-400 shrink-0" /> Custom role permissions
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Shield className="w-5 h-5 text-blue-400 shrink-0" /> Priority 24/7 Support
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-700/50 relative z-10">
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition-colors shadow-lg shadow-blue-900/20">
              Upgrade to Pro
            </button>
          </div>
          {/* Decorative background blur */}
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-600/20 blur-[80px] rounded-full pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
