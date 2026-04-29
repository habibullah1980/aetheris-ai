"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Plus, Trash2, Bot, X, Check, Loader2, Pencil, ChevronDown, ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { useProjects } from "@/components/dashboard/ProjectContext";
import { Task, TaskStatus, Priority } from "@/lib/projectData";

// ─── Constants ──────────────────────────────────────────────────────────────────
const COLUMNS: { id: TaskStatus; label: string; topColor: string; badge: string }[] = [
  { id: "To Do",       label: "To Do",       topColor: "border-t-slate-400",   badge: "bg-slate-200 text-slate-700"   },
  { id: "In Progress", label: "In Progress", topColor: "border-t-blue-500",    badge: "bg-blue-100 text-blue-700"     },
  { id: "AI Review",   label: "AI Review",   topColor: "border-t-indigo-500",  badge: "bg-indigo-100 text-indigo-700" },
  { id: "Done",        label: "Done",        topColor: "border-t-emerald-500", badge: "bg-emerald-100 text-emerald-700"},
];

const PRIORITY_COLOR: Record<Priority, string> = {
  Low:    "text-slate-500 bg-slate-100",
  Medium: "text-amber-600 bg-amber-50",
  High:   "text-red-600   bg-red-50",
};

const TYPE_OPTIONS = ["General", "Design", "Development", "Content", "QA", "High Priority", "Research", "Marketing", "DevOps"];
const PRIORITY_OPTIONS: Priority[] = ["Low", "Medium", "High"];
const BLANK_FORM = { title: "", type: "General", priority: "Medium" as Priority, status: "To Do" as TaskStatus };

// ─── Page ───────────────────────────────────────────────────────────────────────
export default function ProjectTasksPage() {
  const params    = useParams();
  const router    = useRouter();
  const projectId = params.projectId as string;

  const { projects, tasks, createTask, updateTask, deleteTask } = useProjects();

  const project    = projects.find(p => p.id === projectId);
  const projectTasks = tasks.filter(t => t.projectId === projectId);

  // ── Local UI State ────────────────────────────────────────────────────────────
  const [modalOpen,    setModalOpen]    = useState(false);
  const [editTarget,   setEditTarget]   = useState<Task | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [form,         setForm]         = useState(BLANK_FORM);
  const [saving,       setSaving]       = useState(false);
  const [dragId,       setDragId]       = useState<string | null>(null);
  const [dragOver,     setDragOver]     = useState<TaskStatus | null>(null);
  const [defaultCol,   setDefaultCol]   = useState<TaskStatus>("To Do");

  // Project not found
  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
        <p className="text-lg font-medium">Project not found.</p>
        <Link href="/dashboard" className="text-indigo-600 hover:underline text-sm">← Back to Projects</Link>
      </div>
    );
  }

  // ── Modal helpers ─────────────────────────────────────────────────────────────
  const openCreate = (status: TaskStatus = "To Do") => {
    setEditTarget(null);
    setForm({ ...BLANK_FORM, status });
    setDefaultCol(status);
    setModalOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditTarget(task);
    setForm({ title: task.title, type: task.type, priority: task.priority, status: task.status });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title.trim()) return;
    setSaving(true);
    setTimeout(() => {
      if (editTarget) {
        updateTask(editTarget.id, form);
      } else {
        createTask({ ...form, projectId, isAiSuggested: false });
      }
      setSaving(false);
      setModalOpen(false);
    }, 400);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteTask(deleteTarget.id);
    setDeleteTarget(null);
  };

  // ── Drag & Drop ───────────────────────────────────────────────────────────────
  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDragId(id);
    e.dataTransfer.effectAllowed = "move";
  };
  const handleDragOver = (e: React.DragEvent, col: TaskStatus) => {
    e.preventDefault();
    setDragOver(col);
  };
  const handleDrop = (e: React.DragEvent, col: TaskStatus) => {
    e.preventDefault();
    if (dragId) updateTask(dragId, { status: col });
    setDragId(null);
    setDragOver(null);
  };

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <div className="p-6 lg:p-8 h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Link href="/dashboard" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 mb-2 transition-colors w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Projects
          </Link>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg ${project.color} flex items-center justify-center`}>
              <span className="text-white text-xs font-bold">{project.name.substring(0, 2).toUpperCase()}</span>
            </div>
            <div>
              <h1 className="text-[1.75rem] font-medium text-slate-900 leading-tight">{project.name}</h1>
              <p className="text-slate-500 text-[14px]">{project.desc}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Stats */}
          <div className="hidden sm:flex items-center gap-4 text-sm text-slate-500 border border-slate-200 rounded-xl px-4 py-2.5">
            <span><strong className="text-slate-800">{projectTasks.length}</strong> tasks</span>
            <span className="w-px h-4 bg-slate-200" />
            <span><strong className="text-emerald-600">{projectTasks.filter(t => t.status === "Done").length}</strong> done</span>
          </div>
          <button
            onClick={() => openCreate()}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#1e2329] text-white rounded-lg text-sm font-medium hover:bg-black shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> New Task
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 flex gap-5 overflow-x-auto pb-4 min-h-0">
        {COLUMNS.map(col => {
          const colTasks = projectTasks.filter(t => t.status === col.id);
          const isOver   = dragOver === col.id;
          return (
            <div
              key={col.id}
              onDragOver={e => handleDragOver(e, col.id)}
              onDrop={e => handleDrop(e, col.id)}
              onDragLeave={() => setDragOver(null)}
              className={`w-[300px] shrink-0 flex flex-col rounded-2xl border-t-4 ${col.topColor} bg-slate-50/80 border border-slate-200 transition-all ${isOver ? "ring-2 ring-indigo-400 bg-indigo-50/30" : ""}`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between px-4 pt-4 pb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-[14px] text-slate-800">{col.label}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${col.badge}`}>
                    {colTasks.length}
                  </span>
                </div>
                <button
                  onClick={() => openCreate(col.id)}
                  className="w-6 h-6 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
                  title={`Add task to ${col.label}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Task Cards */}
              <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-2.5 min-h-[120px]">
                {colTasks.length === 0 && (
                  <button
                    onClick={() => openCreate(col.id)}
                    className="w-full h-20 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-xs font-medium cursor-pointer hover:border-indigo-300 hover:text-indigo-400 transition-colors"
                  >
                    + Add a task
                  </button>
                )}
                {colTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isDragging={dragId === task.id}
                    allColumns={COLUMNS}
                    onEdit={openEdit}
                    onDelete={t => setDeleteTarget(t)}
                    onMove={(id, status) => updateTask(id, { status })}
                    onDragStart={handleDragStart}
                    onDragEnd={() => { setDragId(null); setDragOver(null); }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Task Modal ─────────────────────────────────────────────────────────── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <h2 className="text-[17px] font-bold text-slate-900">{editTarget ? "Edit Task" : "Add Task"}</h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Task Title <span className="text-red-500">*</span></label>
                <textarea rows={2} value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="Describe the task..." autoFocus
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tag / Type</label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none">
                    {TYPE_OPTIONS.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Priority</label>
                  <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value as Priority }))}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none">
                    {PRIORITY_OPTIONS.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Column</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as TaskStatus }))}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none">
                  {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button onClick={() => setModalOpen(false)} className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={saving || !form.title.trim()}
                className="flex items-center gap-2 px-5 py-2 bg-[#4f46e5] text-white rounded-lg text-sm font-medium hover:bg-indigo-600 shadow-sm transition-all disabled:opacity-60 min-w-[130px] justify-center">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {saving ? "Saving..." : editTarget ? "Save Changes" : "Add Task"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm ────────────────────────────────────────────────────── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setDeleteTarget(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-[17px] font-bold text-slate-900 text-center mb-2">Delete Task?</h2>
            <p className="text-sm text-slate-500 text-center mb-6 leading-relaxed">
              "<span className="font-semibold text-slate-700">{deleteTarget.title}</span>" will be permanently removed.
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

// ─── Task Card Sub-Component ───────────────────────────────────────────────────
function TaskCard({
  task, isDragging, allColumns, onEdit, onDelete, onMove, onDragStart, onDragEnd
}: {
  task: Task;
  isDragging: boolean;
  allColumns: typeof COLUMNS;
  onEdit: (t: Task) => void;
  onDelete: (t: Task) => void;
  onMove: (id: string, status: TaskStatus) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragEnd: () => void;
}) {
  const [showMove, setShowMove] = useState(false);

  return (
    <div
      draggable
      onDragStart={e => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      className={`relative bg-white border rounded-xl p-3.5 shadow-sm group select-none transition-all ${
        task.isAiSuggested ? "border-indigo-200 bg-[#faf8ff]" : "border-slate-200"
      } ${isDragging ? "opacity-40 scale-95" : "hover:shadow-md cursor-grab active:cursor-grabbing"}`}
    >
      {task.isAiSuggested && (
        <div className="absolute left-0 top-3 bottom-3 w-0.5 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-r" />
      )}

      {/* Badge row + actions */}
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-semibold rounded">{task.type}</span>
          <span className={`px-2 py-0.5 text-[11px] font-semibold rounded ${PRIORITY_COLOR[task.priority]}`}>{task.priority}</span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          {/* Move dropdown */}
          <div className="relative">
            <button onClick={e => { e.stopPropagation(); setShowMove(v => !v); }}
              className="p-1 rounded text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors" title="Move to column">
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {showMove && (
              <div className="absolute right-0 top-7 bg-white border border-slate-200 rounded-xl shadow-lg z-30 py-1 w-36 overflow-hidden">
                {allColumns.filter(c => c.id !== task.status).map(c => (
                  <button key={c.id} onClick={e => { e.stopPropagation(); onMove(task.id, c.id); setShowMove(false); }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                    → {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={e => { e.stopPropagation(); onEdit(task); }}
            className="p-1 rounded text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button onClick={e => { e.stopPropagation(); onDelete(task); }}
            className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <p className="text-[13.5px] text-slate-800 font-medium leading-snug">{task.title}</p>

      {task.isAiSuggested && (
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 mt-3 pt-2.5 border-t border-indigo-100">
          <Bot className="w-3.5 h-3.5" /> AI Suggested
        </div>
      )}
    </div>
  );
}
