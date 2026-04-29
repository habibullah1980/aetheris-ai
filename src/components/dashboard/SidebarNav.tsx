"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid, CheckCircle2, Bot, MessageSquare, Calendar, Settings, Users, FileText, RefreshCw, Crown } from "lucide-react";

export function SidebarNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "Projects", href: "/dashboard", icon: Grid },
    { name: "Tasks", href: "/dashboard/tasks", icon: CheckCircle2 },
    { name: "AI Assistant", href: "/dashboard/ai-assistant", icon: Bot },
    { name: "Messages", href: "/dashboard/messages", icon: MessageSquare },
    { name: "Calendar", href: "/dashboard/calendar", icon: Calendar },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
    { name: "Manage Users", href: "/dashboard/manage-users", icon: Users },
    { name: "Invoice Breakdown", href: "/dashboard/invoice-breakdown", icon: FileText },
    { name: "Impersonate Publisher", href: "/dashboard/impersonate", icon: RefreshCw },
    { name: "Upgrade Account", href: "/dashboard/upgrade", icon: Crown },
  ];

  return (
    <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
      {navItems.map((item) => {
        // We consider /dashboard to be active only if it's strictly /dashboard
        // and other paths check if they start with the href (or exact match).
        const isActive = item.href === "/dashboard" 
          ? pathname === "/dashboard" 
          : pathname?.startsWith(item.href);

        const Icon = item.icon;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-4 px-5 py-3.5 rounded-[20px] font-medium text-[16px] transition-all duration-200 ${
              isActive
                ? "bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] border border-slate-100 text-blue-600"
                : "text-slate-700 hover:bg-[#f1f5f9] border border-transparent"
            }`}
          >
            <Icon 
              className={`w-[22px] h-[22px] ${
                isActive 
                  ? "text-blue-600" 
                  : "text-slate-500"
              }`} 
              strokeWidth={isActive ? 2.5 : 2}
            />
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
