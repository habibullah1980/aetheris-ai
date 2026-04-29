"use client";

import { useState, useRef, useEffect } from "react";
import { Plus, Folder, Clock, MoreVertical, Users, Pencil, Trash2, X, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useProjects } from "@/components/dashboard/ProjectContext";
import { Project, ProjectStatus } from "@/lib/projectData";

// ─── Constants ──────────────────────────────────────────────────────────────────
const STATUS_OPTIONS: ProjectStatus[] = ["Planning", "In Progress", "Review", "Completed"];

const COLOR_OPTIONS = [
  { label: "Indigo",  value: "bg-indigo-500" },
  { label: "Purple",  value: "bg-purple-500" },
  { label: "Teal",    value: "bg-teal-500"   },
  { label: "Blue",    value: "bg-blue-500"   },
  { label: "Rose",    value: "bg-rose-500"   },
  { label: "Amber",   value: "bg-amber-500"  },
];

const STATUS_BADGE: Record<ProjectStatus, string> = {
  "In Progress": "text-blue-700 bg-blue-50",
  "Planning":    "text-purple-700 bg-purple-50",
  "Review":      "text-teal-700 bg-teal-50",
  "Completed":   "text-green-700 bg-green-50",
};

const EMPTY_FORM = {
  name: "", desc: "",
  status: "In Progress" as ProjectStatus,
  progress: 0, members: 1, color: "bg-indigo-500",
};

// ─── Component ──────────────────────────────────────────────────────────────────
export function ProjectsClient({ firstName }: { firstName: string }) {
  const { projects, tasks, createProject, updateProject, deleteProject } = useProjects();

  const [modalOpen,     setModalOpen]     = useState(false);
  const [editTarget,    setEditTarget]    = useState<Project | null>(null);
  const [deleteTarget,  setDeleteTarget]  = useState<Project | null>(null);
  const [form,          setForm]          = useState(EMPTY_FORM);
  const [saving,        setSaving]        = useState(false);
  const [openMenu,      setOpenMenu]      = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close context menu on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const openCreate = () => {
    setEditTarget(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setOpenMenu(null);
    setEditTarget(p);
    setForm({ name: p.name, desc: p.desc, status: p.status, progress: p.progress, members: p.members, color: p.color });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    setSaving(true);
    setTimeout(() => {
      if (editTarget) {
        updateProject(editTarget.id, form);
      } else {
        createProject(form);
      }
      setSaving(false);
      setModalOpen(false);
    }, 500);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteProject(deleteTarget.id);
    setDeleteTarget(null);
  };

  // Task count per project
  const getTaskCount = (projectId: string) => tasks.filter(t => t.projectId === projectId).length;

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[1.75rem] font-medium text-slate-900 mb-1 tracking-tight">Projects Overview</h1>
          <p className="text-slate-500 text-[15px]">Good morning, {firstName}. Here's what's happening with your projects today.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#1e2329] text-white rounded-lg text-sm font-medium hover:bg-black shadow-sm transition-colors w-fit"
        >
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map(project => {
          const taskCount = getTaskCount(project.id);
          return (
            <div key={project.id} className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-indigo-300 hover:shadow-md transition-all group relative overflow-visible">
              {/* Card Top Row */}
              <div className="flex justify-between items-start mb-4">
                <div className={`w-10 h-10 rounded-xl ${project.color} flex items-center justify-center text-white shadow-sm`}>
                  <Folder className="w-5 h-5" />
                </div>

                {/* ⋮ Context Menu */}
                <div className="relative" ref={openMenu === project.id ? menuRef : undefined}>
                  <button
                    onClick={e => { e.stopPropagation(); setOpenMenu(openMenu === project.id ? null : project.id); }}
                    className="text-slate-400 hover:text-slate-600 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {openMenu === project.id && (
                    <div className="absolute right-0 top-8 w-44 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                      <Link
                        href={`/dashboard/tasks/${project.id}`}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                        onClick={() => setOpenMenu(null)}
                      >
                        <Folder className="w-3.5 h-3.5 text-slate-400" />
                        View Tasks ({taskCount})
                      </Link>
                      <button
                        onClick={() => openEdit(project)}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5 text-slate-400" />
                        Edit Project
                      </button>
                      <hr className="my-1 border-slate-100" />
                      <button
                        onClick={() => { setOpenMenu(null); setDeleteTarget(project); }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete Project
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Clicking card body goes to that project's tasks */}
              <Link href={`/dashboard/tasks/${project.id}`} className="block">
                <h3 className="font-semibold text-slate-900 text-[16px] mb-1">{project.name}</h3>
                <p className="text-slate-500 text-[13px] mb-4 line-clamp-1">{project.desc}</p>

                <div className="mb-4">
                  <div className="flex justify-between text-[12px] font-medium mb-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_BADGE[project.status]}`}>
                      {project.status}
                    </span>
                    <span className="text-slate-500">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${project.color} transition-all duration-500`} style={{ width: `${project.progress}%` }} />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[12px] font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {project.lastUpdated}
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-500 text-[12px] font-medium">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {project.members}
                    </span>
                    <span className="flex items-center gap-1 text-indigo-600 font-semibold">
                      {taskCount} tasks
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}

        {/* Create New Card */}
        <button
          onClick={openCreate}
          className="bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-2xl p-5 flex flex-col items-center justify-center text-center hover:bg-slate-50 hover:border-indigo-300 transition-all cursor-pointer min-h-[220px]"
        >
          <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3 shadow-sm">
            <Plus className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-slate-900 text-[15px] mb-1">Create New Project</h3>
          <p className="text-slate-500 text-[13px]">Start tracking a new initiative</p>
        </button>
      </div>

      {/* ── Create / Edit Modal ─────────────────────────────────────────────────── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <h2 className="text-[17px] font-bold text-slate-900">{editTarget ? "Edit Project" : "Create New Project"}</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Project Name <span className="text-red-500">*</span></label>
                <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Q4 Launch Campaign"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                <input type="text" value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} placeholder="Brief summary of the project"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                  <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as ProjectStatus }))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none">
                    {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Team Members</label>
                  <input type="number" min={1} value={form.members} onChange={e => setForm(f => ({ ...f, members: Number(e.target.value) }))}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Progress — <span className="text-indigo-600 font-semibold">{form.progress}%</span></label>
                <input type="range" min={0} max={100} value={form.progress} onChange={e => setForm(f => ({ ...f, progress: Number(e.target.value) }))}
                  className="w-full accent-indigo-600" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Color</label>
                <div className="flex gap-2 flex-wrap">
                  {COLOR_OPTIONS.map(c => (
                    <button key={c.value} onClick={() => setForm(f => ({ ...f, color: c.value }))} title={c.label}
                      className={`w-8 h-8 rounded-full ${c.value} transition-all ${form.color === c.value ? "ring-2 ring-offset-2 ring-slate-700 scale-110" : "hover:scale-105"}`} />
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button onClick={() => setModalOpen(false)} className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving || !form.name.trim()}
                className="flex items-center gap-2 px-5 py-2 bg-[#2563eb] text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-all disabled:opacity-60 min-w-[130px] justify-center">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {saving ? "Saving..." : editTarget ? "Save Changes" : "Create Project"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ───────────────────────────────────────────────── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setDeleteTarget(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-[17px] font-bold text-slate-900 text-center mb-1">Delete Project?</h2>
            <p className="text-sm text-slate-500 text-center mb-6 leading-relaxed">
              Deleting <span className="font-semibold text-slate-700">"{deleteTarget.name}"</span> will also remove all its tasks. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors">Cancel</button>
              <button onClick={handleDelete} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

