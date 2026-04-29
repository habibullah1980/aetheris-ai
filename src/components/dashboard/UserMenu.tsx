"use client";

import Link from "next/link";
import { ChevronDown, User, Users, FileText, RefreshCw, HelpCircle, Crown } from "lucide-react";
import { useUser } from "./UserContext";

export function UserMenu() {
  const { name, email, image } = useUser();

  const userFirstName = name.split(" ")[0];
  const userInitial = name.split(" ")[1]?.[0] || "";
  const displayName = `${userFirstName} ${userInitial}.`;
  
  const initials = name.split(" ").filter(n => n.length > 0).map(n => n[0]).join("").substring(0, 2).toUpperCase() || "U";

  return (
    <details className="relative group cursor-pointer ml-1">
      <summary className="list-none flex items-center gap-2 px-1.5 py-1.5 bg-[#f3f4f6] border border-slate-200 rounded-full hover:bg-slate-200 transition-colors outline-none min-w-[120px]">
        {image ? (
          <img src={image} alt="Avatar" className="w-6 h-6 rounded-full object-cover" />
        ) : (
          <div className="w-6 h-6 rounded-full bg-[#fcd34d] text-amber-900 flex items-center justify-center text-[10px] font-bold">
            {initials}
          </div>
        )}
        <span className="text-[13px] font-semibold text-slate-700 whitespace-nowrap">{displayName}</span>
        <ChevronDown className="w-4 h-4 text-slate-500 mr-1" />
      </summary>
      
      {/* Dropdown Menu */}
      <div className="absolute right-0 mt-3 w-[260px] bg-white rounded-[24px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-slate-100 p-4 z-50">
        {/* Header */}
        <div className="flex flex-col items-center mb-4">
          {image ? (
            <img src={image} alt="Avatar" className="w-14 h-14 rounded-full object-cover mb-2 ring-4 ring-slate-50" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-[#fcd34d] text-amber-900 flex items-center justify-center text-xl font-bold mb-2 ring-4 ring-amber-50">
              {initials}
            </div>
          )}
          <h3 className="text-[15px] font-bold text-slate-800">{name}</h3>
          <p className="text-[12px] font-medium text-slate-500">{email}</p>
        </div>

        {/* Account Button */}
        <div className="mb-3">
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 bg-white border border-slate-200 rounded-full text-[13px] font-semibold text-slate-800 hover:border-slate-300 hover:shadow-sm transition-all">
            <User className="w-4 h-4 text-slate-500" />
            Account
          </Link>
        </div>

        {/* Gray Section */}
        <div className="bg-[#f8fafc] rounded-2xl py-2 mb-3">
          <Link href="/dashboard/manage-users" className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:text-slate-900 transition-colors">
            <Users className="w-4 h-4 text-slate-500" />
            Manage Users
          </Link>
          <Link href="/dashboard/invoice-breakdown" className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:text-slate-900 transition-colors">
            <FileText className="w-4 h-4 text-slate-500" />
            Invoice Breakdown
          </Link>
          <Link href="/dashboard/impersonate" className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:text-slate-900 transition-colors">
            <RefreshCw className="w-4 h-4 text-slate-500" />
            Impersonate Publisher
          </Link>
        </div>

        {/* White Section */}
        <div className="py-1 mb-4">
          <Link href="/dashboard/support" className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:text-slate-900 transition-colors">
            <HelpCircle className="w-4 h-4 text-slate-500" />
            Support
          </Link>
          <Link href="/dashboard/upgrade" className="flex items-center gap-3 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:text-slate-900 transition-colors">
            <Crown className="w-4 h-4 text-slate-500" />
            Upgrade Account
          </Link>
        </div>

        {/* Logout Button */}
        <Link href="/api/auth/signout" className="flex items-center justify-center w-full py-3 bg-white border border-slate-200 rounded-full text-[13px] font-bold text-slate-800 hover:bg-slate-50 transition-colors">
          Logout
        </Link>
      </div>
    </details>
  );
}
