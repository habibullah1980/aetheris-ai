import { Users, MoreHorizontal, UserPlus, Mail, Shield } from "lucide-react";

const mockUsers = [
  { id: 1, name: "Alex Admin", email: "admin@aetheris.com", role: "Super Admin", status: "Active" },
  { id: 2, name: "Maria Garcia", email: "maria@company.com", role: "Editor", status: "Active" },
  { id: 3, name: "James Smith", email: "james@company.com", role: "Viewer", status: "Inactive" },
  { id: 4, name: "Sarah Connor", email: "sarah@company.com", role: "Admin", status: "Active" },
];

export default function ManageUsersPage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1200px] mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Manage Users</h1>
          <p className="text-slate-500 text-sm">View and manage team access permissions.</p>
        </div>
        <button className="flex items-center gap-2 bg-[#1e2329] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-black transition-all">
          <UserPlus className="w-4 h-4" />
          Invite User
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f8fafc] border-b border-slate-200">
              <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 uppercase tracking-wider">User</th>
              <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-[13px] font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm">{user.name}</div>
                      <div className="text-slate-500 text-[13px] flex items-center gap-1 mt-0.5">
                        <Mail className="w-3 h-3" /> {user.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
                    <Shield className="w-4 h-4 text-slate-400" />
                    {user.role}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                    user.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-100 transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
