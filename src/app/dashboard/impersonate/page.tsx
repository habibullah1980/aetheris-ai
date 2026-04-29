"use client";
import { useState } from "react";
import { RefreshCw, Search, ShieldAlert, CheckCircle2 } from "lucide-react";

const mockPublishers = [
  { id: 1, name: "Acme Corp", domain: "acme.com", status: "Active" },
  { id: 2, name: "Global News Media", domain: "globalnews.io", status: "Active" },
  { id: 3, name: "Tech Weekly", domain: "techweekly.net", status: "Review" },
];

export default function ImpersonatePublisherPage() {
  const [impersonating, setImpersonating] = useState<number | null>(null);

  const handleImpersonate = (id: number) => {
    setImpersonating(id);
    setTimeout(() => {
      alert("Simulating impersonation session start for publisher ID: " + id);
      setImpersonating(null);
    }, 1500);
  };

  return (
    <div className="p-6 lg:p-8 max-w-[900px] mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Impersonate Publisher</h1>
        <p className="text-slate-500 text-sm">Access the dashboard as another user to troubleshoot or verify configurations.</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-8 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-bold text-amber-800">Admin Privileges Required</h3>
          <p className="text-[13px] text-amber-700 mt-1">All actions performed while impersonating a publisher are logged and audited. Please ensure you have explicit permission to view their account.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search publishers by name, email, or ID..." 
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        <h3 className="font-semibold text-slate-800 text-[14px] mb-4">Recent Publishers</h3>
        <div className="grid gap-3">
          {mockPublishers.map((pub) => (
            <div key={pub.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#f8fafc] rounded-lg flex items-center justify-center text-slate-500 font-bold text-sm border border-slate-100">
                  {pub.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{pub.name}</div>
                  <div className="text-slate-500 text-[13px]">{pub.domain}</div>
                </div>
              </div>
              <button 
                onClick={() => handleImpersonate(pub.id)}
                disabled={impersonating !== null}
                className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors disabled:opacity-50"
              >
                {impersonating === pub.id ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                {impersonating === pub.id ? "Connecting..." : "Impersonate"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
