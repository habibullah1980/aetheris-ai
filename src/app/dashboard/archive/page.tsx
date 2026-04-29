import { Archive as ArchiveIcon, Search, History, RefreshCcw, MoreVertical } from "lucide-react";

const archivedProjects = [
  { id: 1, name: "Beta Release", desc: "Initial MVP launch for private testers", date: "Archived on Aug 15, 2025", members: 4, tasks: 128 },
  { id: 2, name: "Marketing Q2", desc: "Social media and content pipeline", date: "Archived on Jul 02, 2025", members: 6, tasks: 45 },
  { id: 3, name: "Old Website", desc: "Legacy codebase before Next.js migration", date: "Archived on Jan 10, 2025", members: 8, tasks: 310 },
  { id: 4, name: "Onboarding v1", desc: "First iteration of user tutorials", date: "Archived on Nov 22, 2024", members: 2, tasks: 24 }
];

export default function ArchivePage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto h-full flex flex-col">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[1.75rem] font-bold text-slate-900 mb-1 tracking-tight">Archived Projects</h1>
          <p className="text-slate-500 text-[15px]">View and restore past projects that are no longer active.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
               <Search className="h-4 w-4 text-slate-400" />
             </div>
             <input
               type="text"
               className="block w-64 pl-9 pr-3 py-2 border border-slate-200 rounded-lg bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200 transition-all text-sm text-slate-700"
               placeholder="Search archives..."
             />
          </div>
        </div>
      </div>

      {/* Warning/Info Banner */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex gap-3 mb-8">
        <History className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-slate-800">About Archived Projects</h4>
          <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">
            Archived projects are read-only. Tasks inside these projects do not appear in your daily views or AI suggestions. You can restore a project at any time to resume work.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {archivedProjects.map(project => (
          <div key={project.id} className="bg-white border border-slate-200 rounded-2xl p-5 group relative overflow-hidden flex flex-col h-full opacity-80 hover:opacity-100 transition-opacity">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 shadow-sm border border-slate-200">
                <ArchiveIcon className="w-5 h-5" />
              </div>
              <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            
            <h3 className="font-semibold text-slate-900 text-[16px] mb-1">{project.name}</h3>
            <p className="text-slate-500 text-[13px] mb-6 line-clamp-2 flex-1">{project.desc}</p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="text-[12px] font-medium text-slate-400">
                {project.date}
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-[12px] font-semibold hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm">
                <RefreshCcw className="w-3.5 h-3.5" />
                Restore
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
