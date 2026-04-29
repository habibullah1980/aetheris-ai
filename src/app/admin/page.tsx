"use client";
import { useState } from "react";
import { Users, CreditCard, BarChart3, ShieldCheck, Trash2, Pencil, Plus, Check, X, Crown, Loader2, Search, TrendingUp, DollarSign, UserCheck } from "lucide-react";

type Plan = "free" | "pro" | "enterprise";
type Role = "user" | "admin" | "super_admin";

interface User {
  id: string; name: string; email: string; plan: Plan; role: Role;
  status: "active" | "suspended"; joined: string; revenue: number;
}

const INITIAL_USERS: User[] = [
  { id: "u1", name: "Alex Admin",    email: "admin@aetheris.com",  plan: "enterprise", role: "super_admin", status: "active",    joined: "Jan 10, 2025", revenue: 49 },
  { id: "u2", name: "Sarah Jenkins", email: "sarah@demo.com",      plan: "pro",        role: "admin",       status: "active",    joined: "Feb 3, 2025",  revenue: 12 },
  { id: "u3", name: "Mike Ross",     email: "mike@demo.com",       plan: "pro",        role: "user",        status: "active",    joined: "Feb 18, 2025", revenue: 12 },
  { id: "u4", name: "Anna Chen",     email: "anna@demo.com",       plan: "free",       role: "user",        status: "active",    joined: "Mar 5, 2025",  revenue: 0  },
  { id: "u5", name: "Tom Harris",    email: "tom@demo.com",        plan: "enterprise", role: "user",        status: "active",    joined: "Mar 12, 2025", revenue: 49 },
  { id: "u6", name: "Emma Wilson",   email: "emma@demo.com",       plan: "free",       role: "user",        status: "suspended", joined: "Apr 1, 2025",  revenue: 0  },
  { id: "u7", name: "Pro Demo",      email: "pro@demo.com",        plan: "pro",        role: "user",        status: "active",    joined: "Apr 10, 2025", revenue: 12 },
  { id: "u8", name: "Free Demo",     email: "free@demo.com",       plan: "free",       role: "user",        status: "active",    joined: "Apr 15, 2025", revenue: 0  },
];

const PLAN_BADGE: Record<Plan, string> = {
  free:       "bg-slate-100 text-slate-600",
  pro:        "bg-indigo-100 text-indigo-700",
  enterprise: "bg-purple-100 text-purple-700",
};
const STATUS_BADGE = {
  active:    "bg-green-100 text-green-700",
  suspended: "bg-red-100 text-red-600",
};
const ROLE_BADGE: Record<Role, string> = {
  user:        "bg-slate-100 text-slate-500",
  admin:       "bg-blue-100 text-blue-700",
  super_admin: "bg-rose-100 text-rose-700",
};

type AdminTab = "overview" | "users" | "plans" | "revenue";

export default function AdminDashboard() {
  const [activeTab, setActiveTab]  = useState<AdminTab>("overview");
  const [users, setUsers]          = useState<User[]>(INITIAL_USERS);
  const [search, setSearch]        = useState("");
  const [planFilter, setPlanFilter]= useState<Plan | "all">("all");
  const [editUser, setEditUser]    = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [saving, setSaving]        = useState(false);

  const filtered = users.filter(u => {
    const q = search.toLowerCase();
    const matchQ = u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    const matchP = planFilter === "all" || u.plan === planFilter;
    return matchQ && matchP;
  });

  const totalRevenue = users.reduce((s, u) => s + u.revenue, 0);
  const activeUsers  = users.filter(u => u.status === "active").length;
  const proUsers     = users.filter(u => u.plan === "pro").length;
  const entUsers     = users.filter(u => u.plan === "enterprise").length;

  const updateUser = (id: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
  };
  const deleteUser = (id: string) => setUsers(prev => prev.filter(u => u.id !== id));

  const handleSaveEdit = () => {
    if (!editUser) return;
    setSaving(true);
    setTimeout(() => { updateUser(editUser.id, editUser); setSaving(false); setEditUser(null); }, 600);
  };

  const TABS: { id: AdminTab; label: string; icon: typeof Users }[] = [
    { id: "overview", label: "Overview",   icon: BarChart3   },
    { id: "users",    label: "Users",      icon: Users       },
    { id: "plans",    label: "Plans",      icon: CreditCard  },
    { id: "revenue",  label: "Revenue",    icon: DollarSign  },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top bar */}
      <header className="h-[64px] bg-white border-b border-slate-200 flex items-center justify-between px-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-[15px]">Aetheris Admin</span>
            <span className="ml-2 px-2 py-0.5 bg-rose-100 text-rose-700 text-[10px] font-bold rounded-full">SUPER ADMIN</span>
          </div>
        </div>
        <a href="/dashboard" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">← Back to App</a>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab Nav */}
        <div className="flex gap-1 bg-white border border-slate-200 rounded-xl p-1 w-fit mb-8 shadow-sm">
          {TABS.map(t => {
            const Icon = t.icon;
            return (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === t.id ? "bg-slate-900 text-white shadow" : "text-slate-600 hover:bg-slate-50"}`}>
                <Icon className="w-4 h-4" /> {t.label}
              </button>
            );
          })}
        </div>

        {/* ── Overview ── */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Users",    value: users.length,    icon: Users,      color: "bg-blue-500",   sub: `${activeUsers} active` },
                { label: "Monthly Revenue", value: `$${totalRevenue}`, icon: DollarSign, color: "bg-green-500",  sub: "this month" },
                { label: "Pro Accounts",   value: proUsers,        icon: TrendingUp, color: "bg-indigo-500", sub: `$${proUsers * 12}/mo` },
                { label: "Enterprise",     value: entUsers,        icon: Crown,      color: "bg-purple-500", sub: `$${entUsers * 49}/mo` },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-white mb-3`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                    <p className="text-sm font-medium text-slate-600">{s.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{s.sub}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-4">Recent Users</h3>
              <UserTable users={users.slice(0, 5)} onEdit={setEditUser} onDelete={setDeleteTarget} onToggle={id => updateUser(id, { status: users.find(u=>u.id===id)?.status === "active" ? "suspended" : "active" })} />
            </div>
          </div>
        )}

        {/* ── Users ── */}
        {activeTab === "users" && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 gap-4 flex-wrap">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 w-52" />
                </div>
                <select value={planFilter} onChange={e => setPlanFilter(e.target.value as Plan | "all")}
                  className="px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none appearance-none">
                  <option value="all">All Plans</option>
                  <option value="free">Free</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
              <span className="text-sm text-slate-500">{filtered.length} users</span>
            </div>
            <UserTable users={filtered} onEdit={setEditUser} onDelete={setDeleteTarget} onToggle={id => updateUser(id, { status: users.find(u=>u.id===id)?.status === "active" ? "suspended" : "active" })} />
          </div>
        )}

        {/* ── Plans ── */}
        {activeTab === "plans" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(["free","pro","enterprise"] as Plan[]).map(plan => {
              const planUsers = users.filter(u => u.plan === plan);
              const rev = planUsers.reduce((s,u) => s + u.revenue, 0);
              return (
                <div key={plan} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${PLAN_BADGE[plan]}`}>{plan.toUpperCase()}</span>
                    <span className="text-slate-400 text-sm">{planUsers.length} users</span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900 mb-1">${rev}<span className="text-sm font-normal text-slate-400">/mo</span></p>
                  <p className="text-sm text-slate-500 mb-4">Monthly revenue from this plan</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-slate-500">Price</span><span className="font-medium">${plan === "free" ? 0 : plan === "pro" ? 12 : 49}/user</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Active</span><span className="font-medium">{planUsers.filter(u=>u.status==="active").length}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Suspended</span><span className="font-medium text-red-500">{planUsers.filter(u=>u.status==="suspended").length}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── Revenue ── */}
        {activeTab === "revenue" && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4">Revenue by User</h3>
              <div className="space-y-2">
                {users.filter(u => u.revenue > 0).sort((a,b) => b.revenue - a.revenue).map(u => (
                  <div key={u.id} className="flex items-center gap-4 py-2 border-b border-slate-50 last:border-0">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                      {u.name.split(" ").map(n=>n[0]).join("").substring(0,2)}
                    </div>
                    <div className="flex-1"><p className="text-sm font-medium text-slate-800">{u.name}</p><p className="text-xs text-slate-400">{u.email}</p></div>
                    <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${PLAN_BADGE[u.plan]}`}>{u.plan}</span>
                    <span className="text-sm font-bold text-slate-900">${u.revenue}/mo</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="font-semibold text-slate-700">Total MRR</span>
                <span className="text-xl font-bold text-green-600">${totalRevenue}/mo</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Edit User Modal ── */}
      {editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setEditUser(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <h2 className="text-[17px] font-bold text-slate-900">Edit User</h2>
              <button onClick={() => setEditUser(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Name</label>
                <input value={editUser.name} onChange={e => setEditUser({...editUser, name: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" /></div>
              <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Plan</label>
                <select value={editUser.plan} onChange={e => setEditUser({...editUser, plan: e.target.value as Plan, revenue: e.target.value === "free" ? 0 : e.target.value === "pro" ? 12 : 49})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none appearance-none">
                  <option value="free">Free</option><option value="pro">Pro ($12/mo)</option><option value="enterprise">Enterprise ($49/mo)</option>
                </select></div>
              <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
                <select value={editUser.role} onChange={e => setEditUser({...editUser, role: e.target.value as Role})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none appearance-none">
                  <option value="user">User</option><option value="admin">Admin</option><option value="super_admin">Super Admin</option>
                </select></div>
              <div><label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                <select value={editUser.status} onChange={e => setEditUser({...editUser, status: e.target.value as "active"|"suspended"})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none appearance-none">
                  <option value="active">Active</option><option value="suspended">Suspended</option>
                </select></div>
            </div>
            <div className="px-6 pb-6 flex gap-3">
              <button onClick={() => setEditUser(null)} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors">Cancel</button>
              <button onClick={handleSaveEdit} disabled={saving} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors">
                {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Saving...</> : <><Check className="w-4 h-4" />Save</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setDeleteTarget(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4"><Trash2 className="w-5 h-5 text-red-600" /></div>
            <h2 className="text-[17px] font-bold text-slate-900 text-center mb-2">Delete User?</h2>
            <p className="text-sm text-slate-500 text-center mb-6">This will permanently remove <strong>{deleteTarget.name}</strong> and their data.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={() => { deleteUser(deleteTarget.id); setDeleteTarget(null); }} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function UserTable({ users, onEdit, onDelete, onToggle }: { users: User[]; onEdit: (u: User) => void; onDelete: (u: User) => void; onToggle: (id: string) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-slate-50 border-y border-slate-100">
          <tr>{["User","Plan","Role","Status","Joined","Revenue","Actions"].map(h => <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {users.map(u => (
            <tr key={u.id} className="hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold">{u.name.split(" ").map(n=>n[0]).join("").substring(0,2)}</div>
                  <div><p className="text-sm font-semibold text-slate-900">{u.name}</p><p className="text-xs text-slate-400">{u.email}</p></div>
                </div>
              </td>
              <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-[11px] font-bold ${PLAN_BADGE[u.plan]}`}>{u.plan}</span></td>
              <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-[11px] font-bold ${ROLE_BADGE[u.role]}`}>{u.role.replace("_"," ")}</span></td>
              <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-[11px] font-bold ${STATUS_BADGE[u.status]}`}>{u.status}</span></td>
              <td className="px-4 py-3 text-xs text-slate-500">{u.joined}</td>
              <td className="px-4 py-3 text-sm font-semibold text-slate-800">{u.revenue > 0 ? `$${u.revenue}/mo` : "—"}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                  <button onClick={() => onEdit(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                  <button onClick={() => onToggle(u.id)} className={`p-1.5 rounded-lg transition-colors ${u.status === "active" ? "text-slate-400 hover:text-amber-600 hover:bg-amber-50" : "text-slate-400 hover:text-green-600 hover:bg-green-50"}`}>
                    <UserCheck className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => onDelete(u)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
