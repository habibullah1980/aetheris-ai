import { SidebarNav } from "@/components/dashboard/SidebarNav";
import Link from "next/link";
import { Bot, Plus, Headphones, Archive } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { UserProvider } from "@/components/dashboard/UserContext";
import { UserMenu } from "@/components/dashboard/UserMenu";
import { ProjectProvider } from "@/components/dashboard/ProjectContext";
import { NotificationPanel } from "@/components/dashboard/NotificationPanel";
import { SearchModal } from "@/components/dashboard/SearchModal";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();
  const initialUser = {
    name:  session?.user?.name  || "Alex Admin",
    email: session?.user?.email || "admin@aetheris.com",
    image: session?.user?.image || null,
  };

  return (
    <ProjectProvider>
      <UserProvider initialUser={initialUser}>
        <div className="min-h-screen bg-white flex font-sans">
          {/* Sidebar */}
          <aside className="w-[280px] bg-[#f8fafc] border-r border-slate-200 hidden md:flex flex-col">
            {/* Project Selector */}
            <div className="h-[88px] flex items-center px-6 border-b border-slate-200">
              <Link href="/dashboard" className="flex items-center gap-4 w-full hover:opacity-80 transition-opacity">
                <div className="w-12 h-12 rounded-[14px] bg-[#2525bd] flex items-center justify-center text-white font-bold text-[16px] shadow-sm">
                  PA
                </div>
                <div className="text-left flex-1 min-w-0">
                  <div className="font-bold text-[17px] tracking-tight text-slate-900 truncate">Project Alpha</div>
                  <div className="text-[13px] text-slate-500 truncate mt-0.5">High-Performance Team</div>
                </div>
              </Link>
            </div>

            {/* Main Navigation */}
            <SidebarNav />

            {/* Bottom Actions */}
            <div className="p-4 border-t border-slate-200 space-y-1">
              <Link href="/dashboard/support" className="flex items-center gap-4 px-5 py-2.5 text-slate-700 hover:bg-[#f1f5f9] rounded-xl font-medium text-[15px] transition-colors">
                <Headphones className="w-5 h-5 text-slate-500" strokeWidth={2} />
                Support
              </Link>
              <Link href="/dashboard/archive" className="flex items-center gap-4 px-5 py-2.5 text-slate-700 hover:bg-[#f1f5f9] rounded-xl font-medium text-[15px] transition-colors mb-4">
                <Archive className="w-5 h-5 text-slate-500" strokeWidth={2} />
                Archive
              </Link>
              <Link href="/dashboard" className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1e2329] text-white rounded-lg text-sm font-medium hover:bg-black transition-all">
                <Plus className="w-4 h-4" />
                New Project
              </Link>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 flex flex-col min-w-0 bg-white">
            {/* Topbar */}
            <header className="h-[72px] bg-white border-b border-slate-200 flex items-center justify-between px-6 gap-4">
              {/* Brand */}
              <div className="font-semibold text-lg text-slate-900 hidden md:block shrink-0">Aetheris AI</div>

              {/* Search — takes remaining space */}
              <div className="flex-1 max-w-xl">
                <SearchModal />
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-2 shrink-0">
                <Link href="/dashboard/ai-assistant"
                  className="w-9 h-9 flex items-center justify-center bg-[#f3f4f6] border border-slate-200 rounded-full text-[#4f46e5] hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
                  title="AI Assistant">
                  <Bot className="h-4 w-4" />
                </Link>

                <NotificationPanel />

                <UserMenu />
              </div>
            </header>

            {/* Page Content */}
            <div className="flex-1 overflow-auto">
              {children}
            </div>
          </main>
        </div>
      </UserProvider>
    </ProjectProvider>
  );
}
