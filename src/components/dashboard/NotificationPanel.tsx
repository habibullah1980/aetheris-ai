"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, Check, CheckCheck, Folder, MessageSquare, AlertCircle, UserPlus, X } from "lucide-react";

type NotifType = "task" | "message" | "alert" | "member";

interface Notification {
  id: string;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFS: Notification[] = [
  { id: "n1", type: "task",    title: "Task Due Soon",        body: "Finalize UI component library documentation is due tomorrow.",    time: "5m ago",   read: false },
  { id: "n2", type: "message", title: "New message from Sarah", body: "Sarah Jenkins: 'Confirmed for Tuesday 9AM EST. Thanks!'",         time: "12m ago",  read: false },
  { id: "n3", type: "alert",   title: "Q3 Marketing at 90%",   body: "Project Q3 Marketing is nearly complete — time to review!",       time: "1h ago",   read: false },
  { id: "n4", type: "member",  title: "New team member",       body: "Mike Ross joined the Nexus Rebrand project.",                     time: "3h ago",   read: true  },
  { id: "n5", type: "task",    title: "Task completed",         body: "Deploy staging environment to Vercel was marked as Done.",        time: "5h ago",   read: true  },
];

const ICON_MAP: Record<NotifType, { icon: typeof Bell; bg: string; color: string }> = {
  task:    { icon: Folder,       bg: "bg-indigo-100", color: "text-indigo-600" },
  message: { icon: MessageSquare, bg: "bg-blue-100",   color: "text-blue-600"   },
  alert:   { icon: AlertCircle,  bg: "bg-amber-100",  color: "text-amber-600"  },
  member:  { icon: UserPlus,     bg: "bg-green-100",  color: "text-green-600"  },
};

export function NotificationPanel() {
  const [notifs, setNotifs] = useState<Notification[]>(INITIAL_NOTIFS);
  const [open, setOpen]     = useState(false);
  const panelRef            = useRef<HTMLDivElement>(null);

  const unread = notifs.filter(n => !n.read).length;

  // Close on outside click
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const markRead   = (id: string) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = ()          => setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  const dismiss    = (id: string) => setNotifs(prev => prev.filter(n => n.id !== id));

  return (
    <div className="relative" ref={panelRef}>
      <button
        onClick={() => setOpen(v => !v)}
        className="relative flex items-center justify-center w-9 h-9 bg-[#f3f4f6] border border-slate-200 rounded-full hover:bg-slate-200 transition-colors"
        title="Notifications"
      >
        <Bell className="h-4 w-4 text-slate-600" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-[360px] bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <h3 className="text-[14px] font-bold text-slate-900">Notifications</h3>
              {unread > 0 && (
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[11px] font-bold rounded-full">{unread} new</span>
              )}
            </div>
            {unread > 0 && (
              <button onClick={markAllRead} className="flex items-center gap-1 text-[12px] font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
                <CheckCheck className="w-3.5 h-3.5" /> Mark all read
              </button>
            )}
          </div>

          {/* Notification List */}
          <div className="max-h-[400px] overflow-y-auto divide-y divide-slate-50">
            {notifs.length === 0 ? (
              <div className="flex flex-col items-center py-10 text-slate-400">
                <Bell className="w-8 h-8 mb-2 opacity-30" />
                <p className="text-sm font-medium">All caught up!</p>
              </div>
            ) : (
              notifs.map(n => {
                const { icon: Icon, bg, color } = ICON_MAP[n.type];
                return (
                  <div
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={`flex gap-3 px-4 py-3.5 cursor-pointer hover:bg-slate-50 transition-colors relative ${!n.read ? "bg-indigo-50/30" : ""}`}
                  >
                    {!n.read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-500" />}
                    <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center shrink-0 mt-0.5`}>
                      <Icon className={`w-4 h-4 ${color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <p className={`text-[13px] font-semibold truncate ${!n.read ? "text-slate-900" : "text-slate-700"}`}>{n.title}</p>
                        <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">{n.time}</span>
                      </div>
                      <p className="text-[12px] text-slate-500 leading-relaxed line-clamp-2">{n.body}</p>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); dismiss(n.id); }}
                      className="text-slate-300 hover:text-slate-500 transition-colors self-start mt-1 shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          {notifs.length > 0 && (
            <div className="px-4 py-3 border-t border-slate-100 text-center">
              <button className="text-[12px] font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
                View all notifications
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
