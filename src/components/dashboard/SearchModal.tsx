"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Folder, CheckSquare, X, ArrowRight, Hash, LayoutGrid } from "lucide-react";
import { useRouter } from "next/navigation";
import { useProjects } from "@/components/dashboard/ProjectContext";

export function SearchModal() {
  const [open,  setOpen]  = useState(false);
  const [query, setQuery] = useState("");
  const inputRef          = useRef<HTMLInputElement>(null);
  const router            = useRouter();
  const { projects, tasks } = useProjects();

  // Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Auto-focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    else setQuery("");
  }, [open]);

  const q = query.trim().toLowerCase();

  const filteredProjects = q
    ? projects.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
    : [];

  const filteredTasks = q
    ? tasks.filter(t => t.title.toLowerCase().includes(q) || t.type.toLowerCase().includes(q))
    : [];

  const navigate = (href: string) => {
    router.push(href);
    setOpen(false);
  };

  const totalResults = filteredProjects.length + filteredTasks.length;

  // Quick nav items (shown when no query)
  const quickNav = [
    { label: "Projects Overview", href: "/dashboard",           icon: LayoutGrid  },
    { label: "Messages",          href: "/dashboard/messages",  icon: Hash        },
    { label: "Settings",          href: "/dashboard/settings",  icon: Folder      },
    { label: "AI Assistant",      href: "/dashboard/ai-assistant", icon: Search   },
  ];

  return (
    <>
      {/* Trigger input (in topbar) */}
      <div className="w-full relative cursor-pointer" onClick={() => setOpen(true)}>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-slate-400" />
        </div>
        <div className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-[#f8fafc] text-slate-400 text-sm select-none">
          Search across Alpha...
          <span className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-[11px] text-slate-400 font-medium bg-white border border-slate-200 px-1.5 py-0.5 rounded-md">
            ⌘K
          </span>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-100">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search projects, tasks, pages..."
                className="flex-1 text-[15px] text-slate-900 placeholder-slate-400 bg-transparent border-none outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              )}
              <button onClick={() => setOpen(false)} className="text-[11px] text-slate-400 font-medium border border-slate-200 px-1.5 py-0.5 rounded-md hover:bg-slate-50 transition-colors">
                Esc
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[420px] overflow-y-auto py-2">
              {!q && (
                <>
                  <p className="px-4 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Quick Navigation</p>
                  {quickNav.map(item => {
                    const Icon = item.icon;
                    return (
                      <button key={item.href} onClick={() => navigate(item.href)}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left group">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[14px] font-medium text-slate-700">{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 ml-auto group-hover:text-indigo-400 transition-colors" />
                      </button>
                    );
                  })}
                </>
              )}

              {q && totalResults === 0 && (
                <div className="flex flex-col items-center py-10 text-slate-400">
                  <Search className="w-8 h-8 mb-2 opacity-30" />
                  <p className="text-sm font-medium">No results for "{query}"</p>
                  <p className="text-xs mt-1">Try searching for a project or task name</p>
                </div>
              )}

              {filteredProjects.length > 0 && (
                <>
                  <p className="px-4 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Projects</p>
                  {filteredProjects.map(p => (
                    <button key={p.id} onClick={() => navigate(`/dashboard/tasks/${p.id}`)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left group">
                      <div className={`w-8 h-8 rounded-lg ${p.color} flex items-center justify-center text-white shrink-0`}>
                        <Folder className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[14px] font-medium text-slate-800 truncate">{p.name}</p>
                        <p className="text-[12px] text-slate-400 truncate">{p.desc}</p>
                      </div>
                      <span className={`ml-auto text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${p.status === "In Progress" ? "bg-blue-50 text-blue-700" : p.status === "Review" ? "bg-teal-50 text-teal-700" : "bg-slate-100 text-slate-600"}`}>
                        {p.status}
                      </span>
                    </button>
                  ))}
                </>
              )}

              {filteredTasks.length > 0 && (
                <>
                  <p className="px-4 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Tasks</p>
                  {filteredTasks.map(t => {
                    const project = projects.find(p => p.id === t.projectId);
                    return (
                      <button key={t.id} onClick={() => navigate(`/dashboard/tasks/${t.projectId}`)}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left group">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                          <CheckSquare className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[14px] font-medium text-slate-800 truncate">{t.title}</p>
                          <p className="text-[12px] text-slate-400 truncate">{project?.name} · {t.status}</p>
                        </div>
                        <span className="ml-auto text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full shrink-0">{t.type}</span>
                      </button>
                    );
                  })}
                </>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center gap-4 px-4 py-2.5 border-t border-slate-100 text-[11px] text-slate-400">
              <span>↵ to select</span>
              <span>↑↓ to navigate</span>
              <span className="ml-auto">esc to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
