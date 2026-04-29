"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Paperclip, Send, ChevronDown, FileText, Activity, AlertCircle, Loader2, X, Plus, Folder } from "lucide-react";
import { useProjects } from "@/components/dashboard/ProjectContext";

interface AttachedFile { id: string; name: string; size: string; type: string; }
interface Message {
  id: string; role: "user" | "assistant";
  content: string | React.ReactNode; time: string;
  attachments?: AttachedFile[];
}

const QUICK_PROMPTS = [
  { label: "Summarize project",    desc: "Get a high-level overview.",         icon: FileText,    color: "text-cyan-500",   text: "Summarize the current project status and recent progress." },
  { label: "Find bottlenecks",     desc: "Analyze blocking issues.",           icon: AlertCircle, color: "text-red-500",    text: "Find bottlenecks" },
  { label: "Draft team update",    desc: "Generate stakeholder email.",        icon: FileText,    color: "text-purple-500", text: "Draft team update email" },
  { label: "Suggest next tasks",   desc: "AI-recommended next actions.",       icon: Activity,    color: "text-indigo-500", text: "Suggest the next 3 critical tasks for this project." },
];

const FILE_COLORS: Record<string, string> = {
  js: "text-yellow-500", ts: "text-blue-500", tsx: "text-blue-400",
  jsx: "text-cyan-500", css: "text-pink-500", json: "text-green-500",
  md: "text-slate-500", pdf: "text-red-500",
};

function getExt(name: string) { return name.split(".").pop()?.toLowerCase() || ""; }
function fileColor(name: string) { return FILE_COLORS[getExt(name)] || "text-slate-400"; }
function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AIAssistantPage() {
  const { projects } = useProjects();
  const [input, setInput]           = useState("");
  const [isTyping, setIsTyping]     = useState(false);
  const [attachments, setAttachments] = useState<AttachedFile[]>([]);
  const [refFiles, setRefFiles]     = useState<AttachedFile[]>([
    { id: "rf1", name: "auth_service.js", size: "14 KB", type: "js" },
    { id: "rf2", name: "App.tsx",         size: "8 KB",  type: "tsx" },
  ]);
  const [activeProject, setActiveProject] = useState(projects[0]?.id || "");
  const [showProjectDrop, setShowProjectDrop] = useState(false);
  const messagesEndRef  = useRef<HTMLDivElement>(null);
  const fileInputRef    = useRef<HTMLInputElement>(null);

  const currentProject = projects.find(p => p.id === activeProject) || projects[0];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1", role: "user", time: "10:24 AM",
      content: "Can you summarize the current status of Project Alpha and suggest the next critical tasks?",
    },
    {
      id: "2", role: "assistant", time: "10:25 AM",
      content: (
        <>
          <p className="mb-4">Based on the project context, Project Alpha is progressing well. Here's the summary and next steps.</p>
          <div className="bg-white border border-slate-200 rounded-xl p-4 mb-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2"><FileText className="w-4 h-4 text-indigo-500" /><h4 className="font-semibold text-slate-900">Project Status</h4></div>
            <p className="text-sm text-slate-600 mb-3">Frontend is 90% complete. Auth microservice has timeout issues in OAuth2 integration tests. Database schema is stable on staging.</p>
            <div className="flex gap-2 flex-wrap">
              <span className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded">Frontend: High</span>
              <span className="px-2 py-1 bg-red-50 text-red-600 text-xs font-semibold rounded">Auth: Blocked</span>
              <span className="px-2 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded">DB: Stable</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[{p:"P0",c:"bg-red-50 text-red-600",t:"Resolve OAuth2 timeout in integration tests"},{p:"P1",c:"bg-purple-50 text-purple-600",t:"Implement fallback UI for failed fetches"},{p:"P2",c:"bg-teal-50 text-teal-600",t:"Optimize Redis cache invalidation"},{p:"P2",c:"bg-teal-50 text-teal-600",t:"Review PR #442 for component library"}].map((i,idx)=>(
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:border-indigo-200 transition-colors cursor-pointer">
                <span className={`inline-block px-1.5 py-0.5 ${i.c} text-[11px] font-bold rounded mb-1`}>{i.p}</span>
                <p className="text-[13px] font-medium text-slate-800">{i.t}</p>
              </div>
            ))}
          </div>
        </>
      ),
    },
  ]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isTyping]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newAttachments: AttachedFile[] = files.map(f => ({
      id: Date.now().toString() + f.name,
      name: f.name,
      size: formatSize(f.size),
      type: getExt(f.name),
    }));
    setAttachments(prev => [...prev, ...newAttachments]);
    e.target.value = "";
  };

  const removeAttachment = (id: string) => setAttachments(prev => prev.filter(a => a.id !== id));
  const removeRefFile    = (id: string) => setRefFiles(prev => prev.filter(f => f.id !== id));

  const handleSend = (overrideText?: string) => {
    const text = overrideText || input;
    if (!text.trim() && attachments.length === 0) return;

    const userMsg: Message = {
      id: Date.now().toString(), role: "user",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      content: text, attachments: [...attachments],
    };

    // Also add uploaded files to referenced files panel
    if (attachments.length > 0) {
      setRefFiles(prev => {
        const existingNames = prev.map(f => f.name);
        const newOnes = attachments.filter(a => !existingNames.includes(a.name));
        return [...prev, ...newOnes];
      });
    }

    setMessages(prev => [...prev, userMsg]);
    setInput(""); setAttachments([]); setIsTyping(true);

    setTimeout(() => {
      const low = text.toLowerCase();
      let reply: React.ReactNode;

      if (low.includes("bottleneck")) {
        reply = "I've analyzed the open PRs. The main bottleneck is PR #450 (Auth Service Refactor), blocked by the security team for 3 days. I can draft a follow-up message if needed.";
      } else if (low.includes("draft") || low.includes("email") || low.includes("update")) {
        reply = (
          <div className="space-y-3">
            <p>Here's your drafted stakeholder update email:</p>
            <div className="p-4 bg-white border border-slate-200 rounded-xl font-mono text-sm text-slate-700 shadow-sm leading-relaxed">
              <strong>Subject:</strong> {currentProject?.name} — Weekly Update<br/><br/>
              Hi Team,<br/><br/>
              We're currently at {currentProject?.progress}% progress. {currentProject?.status === "In Progress" ? "Work is ongoing and we remain on track." : `Current status: ${currentProject?.status}.`}<br/><br/>
              Key blockers are being addressed. We'll follow up by end of week.<br/><br/>
              Best,<br/>[Your Name]
            </div>
          </div>
        );
      } else if (low.includes("summarize") || low.includes("summary") || low.includes("status")) {
        reply = (
          <div>
            <p className="mb-3">Here's the current summary for <strong>{currentProject?.name}</strong>:</p>
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">Progress</span>
                <span className="text-sm font-bold text-indigo-600">{currentProject?.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full mb-3">
                <div className={`h-2 rounded-full ${currentProject?.color}`} style={{width:`${currentProject?.progress}%`}} />
              </div>
              <p className="text-sm text-slate-600">{currentProject?.desc} — Status: <strong>{currentProject?.status}</strong>. Team size: {currentProject?.members} members.</p>
            </div>
          </div>
        );
      } else if (low.includes("task") || low.includes("suggest") || low.includes("next")) {
        reply = "Based on the project context, I suggest: 1) Complete the authentication flow, 2) Write integration tests for the new API endpoints, and 3) Run a final QA pass on the UI. Would you like me to create these as tasks automatically?";
      } else {
        reply = `I understand your question about "${text.substring(0, 60)}...". Based on the ${currentProject?.name || "project"} context, I'm analyzing the relevant files. Could you provide more details or should I pull from the referenced files?`;
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(), role: "assistant",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        content: reply,
      }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="h-full flex relative overflow-hidden">
      {/* ── Main Chat ── */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex justify-center">
            <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[11px] font-bold text-slate-500 tracking-wider uppercase shadow-sm">Today</span>
          </div>

          {messages.map(msg => msg.role === "user" ? (
            <div key={msg.id} className="flex justify-end gap-3 max-w-4xl mx-auto w-full">
              <div className="max-w-[80%]">
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="flex gap-2 flex-wrap mb-2 justify-end">
                    {msg.attachments.map(a => (
                      <div key={a.id} className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-200 rounded-lg px-3 py-1.5">
                        <FileText className={`w-3.5 h-3.5 ${fileColor(a.name)}`} />
                        <span className="text-xs font-medium text-slate-700">{a.name}</span>
                        <span className="text-[10px] text-slate-400">{a.size}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="bg-[#f1f5f9] rounded-2xl rounded-tr-none px-5 py-4">
                  <p className="text-[11px] font-semibold text-slate-400 mb-1">You · {msg.time}</p>
                  <p className="text-[15px] text-slate-800 leading-relaxed">{msg.content}</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white text-xs font-bold shrink-0">U</div>
            </div>
          ) : (
            <div key={msg.id} className="flex gap-3 max-w-4xl mx-auto w-full">
              <div className="w-8 h-8 rounded-full bg-[#2525bd] flex items-center justify-center text-white shrink-0 shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#f8fafc] rounded-2xl rounded-tl-none p-5 text-[15px] text-slate-800 leading-relaxed w-full border border-slate-100">
                <p className="text-[12px] font-bold text-indigo-600 mb-3">Aetheris AI ✨ · {msg.time}</p>
                {msg.content}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 max-w-4xl mx-auto w-full">
              <div className="w-8 h-8 rounded-full bg-[#2525bd] flex items-center justify-center text-white shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#f8fafc] border border-slate-100 rounded-2xl rounded-tl-none p-4 flex items-center gap-2 w-fit">
                <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                <span className="text-sm text-slate-500 font-medium">Aetheris is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-gradient-to-t from-white via-white to-transparent">
          <div className="max-w-4xl mx-auto">
            {/* Attachment preview strip */}
            {attachments.length > 0 && (
              <div className="flex gap-2 flex-wrap mb-2 px-1">
                {attachments.map(a => (
                  <div key={a.id} className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-xl px-3 py-2 text-sm">
                    <FileText className={`w-4 h-4 ${fileColor(a.name)}`} />
                    <span className="font-medium text-slate-800 max-w-[140px] truncate">{a.name}</span>
                    <span className="text-xs text-slate-400">{a.size}</span>
                    <button onClick={() => removeAttachment(a.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500/10 blur-xl rounded-full pointer-events-none" />
              <div className="relative bg-white border border-slate-200 rounded-2xl p-2 flex items-center shadow-lg shadow-indigo-500/5 gap-2">
                <button className="p-2 text-indigo-600 bg-indigo-50 rounded-xl shrink-0">
                  <Bot className="w-5 h-5" />
                </button>
                <input
                  type="text" value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleSend()}
                  placeholder="Message Aetheris AI or type '/' for commands..."
                  className="flex-1 bg-transparent border-none focus:outline-none text-[15px] text-slate-800 placeholder-slate-400 py-2 min-w-0"
                />
                {/* File attach button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors shrink-0"
                  title="Attach files"
                >
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  ref={fileInputRef} type="file" multiple className="hidden"
                  accept=".js,.ts,.tsx,.jsx,.css,.json,.md,.txt,.pdf,.png,.jpg"
                  onChange={handleFileUpload}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isTyping || (!input.trim() && attachments.length === 0)}
                  className="p-2.5 bg-[#1e2329] text-white rounded-xl hover:bg-black transition-colors disabled:opacity-40 shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
            <p className="text-center text-[11px] text-slate-400 font-medium mt-2">Aetheris AI can make mistakes. Verify critical information.</p>
          </div>
        </div>
      </div>

      {/* ── Right Sidebar ── */}
      <div className="w-[280px] border-l border-slate-200 bg-[#f8fafc] hidden lg:flex flex-col overflow-y-auto">
        <div className="p-5 space-y-6">
          {/* Project context selector */}
          <div>
            <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-3">Current Context</h3>
            <div className="relative">
              <button onClick={() => setShowProjectDrop(v => !v)}
                className="w-full bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-3 flex items-center justify-between shadow-sm transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg ${currentProject?.color || "bg-indigo-500"} flex items-center justify-center text-white text-xs font-bold`}>
                    {currentProject?.name?.substring(0,2) || "PA"}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-slate-900">{currentProject?.name || "Select Project"}</p>
                    <p className="text-[11px] text-slate-500">{currentProject?.status} · {currentProject?.progress}%</p>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
              {showProjectDrop && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1">
                  {projects.map(p => (
                    <button key={p.id} onClick={() => { setActiveProject(p.id); setShowProjectDrop(false); }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 transition-colors ${p.id === activeProject ? "bg-indigo-50" : ""}`}>
                      <div className={`w-6 h-6 rounded-md ${p.color} flex items-center justify-center text-white text-[10px] font-bold`}>{p.name.substring(0,2)}</div>
                      <span className="text-sm font-medium text-slate-800">{p.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Prompts */}
          <div>
            <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" /> Quick Prompts
            </h3>
            <div className="space-y-2">
              {QUICK_PROMPTS.map((qp, i) => {
                const Icon = qp.icon;
                return (
                  <button key={i} onClick={() => handleSend(qp.text)}
                    className="w-full bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-sm rounded-xl p-3 text-left transition-all">
                    <div className="flex items-center gap-2 mb-0.5">
                      <Icon className={`w-4 h-4 ${qp.color}`} />
                      <span className="text-[13px] font-semibold text-slate-800">{qp.label}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 pl-6">{qp.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Referenced Files */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Referenced Files</h3>
              <button onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                <Plus className="w-3 h-3" /> Add
              </button>
            </div>
            {refFiles.length === 0 ? (
              <button onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-slate-200 rounded-xl py-6 flex flex-col items-center gap-2 text-slate-400 hover:border-indigo-300 hover:text-indigo-400 transition-colors">
                <Paperclip className="w-5 h-5" />
                <span className="text-xs font-medium">Attach files for context</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {refFiles.map(f => (
                  <div key={f.id} className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col items-center gap-1.5 shadow-sm group relative">
                    <FileText className={`w-5 h-5 ${fileColor(f.name)}`} />
                    <span className="text-[11px] font-medium text-slate-700 text-center leading-tight break-all">{f.name}</span>
                    <span className="text-[10px] text-slate-400">{f.size}</span>
                    <button onClick={() => removeRefFile(f.id)}
                      className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                {/* Add more slot */}
                <button onClick={() => fileInputRef.current?.click()}
                  className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-3 flex flex-col items-center gap-1.5 hover:border-indigo-300 hover:bg-indigo-50 transition-colors">
                  <Plus className="w-5 h-5 text-slate-300" />
                  <span className="text-[11px] text-slate-400">Add file</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
