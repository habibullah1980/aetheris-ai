"use client";

import { useState } from "react";
import { User, Bell, Shield, CreditCard, Users, Laptop, Check, Loader2, Eye, EyeOff, Trash2, Plus, ExternalLink } from "lucide-react";
import { useUser } from "@/components/dashboard/UserContext";

type TabType = "profile" | "security" | "notifications" | "team" | "billing" | "integrations";

const NAV_ITEMS = [
  { id: "profile",       label: "My Profile",    icon: User       },
  { id: "security",      label: "Security",       icon: Shield     },
  { id: "notifications", label: "Notifications",  icon: Bell       },
  { id: "team",          label: "Team Members",   icon: Users      },
  { id: "billing",       label: "Billing",        icon: CreditCard },
  { id: "integrations",  label: "Integrations",   icon: Laptop     },
] as const;

interface Props { initialUser: { name: string; email: string; image: string | null } }

export function SettingsContent({ initialUser }: Props) {
  const { updateUser } = useUser();
  const [tab, setTab] = useState<TabType>("profile");

  // ── Profile state ──────────────────────────────────────────────────────────
  const [saved, setSaved] = useState({ name: initialUser.name, email: initialUser.email, jobTitle: "Product Designer", timezone: "Pacific Time (US & Canada)", image: initialUser.image });
  const [name, setName]         = useState(saved.name);
  const [email, setEmail]       = useState(saved.email);
  const [jobTitle, setJobTitle] = useState(saved.jobTitle);
  const [timezone, setTimezone] = useState(saved.timezone);
  const [image, setImage]       = useState<string | null>(saved.image);
  const [saving, setSaving]     = useState(false);
  const [success, setSuccess]   = useState(false);

  const initials = name.split(" ").filter(Boolean).map(n => n[0]).join("").substring(0, 2).toUpperCase();

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaved({ name, email, jobTitle, timezone, image });
      updateUser({ name, email, image });
      setSaving(false); setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 800);
  };

  const handleCancel = () => { setName(saved.name); setEmail(saved.email); setJobTitle(saved.jobTitle); setTimezone(saved.timezone); setImage(saved.image); };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { const r = new FileReader(); r.onloadend = () => setImage(r.result as string); r.readAsDataURL(file); }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Nav */}
      <nav className="w-full md:w-[200px] shrink-0 flex flex-col space-y-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id as TabType)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-colors text-left ${tab === id ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}>
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </nav>

      {/* Content Area */}
      <div className="flex-1 min-w-0">
        {/* ── Profile ── */}
        {tab === "profile" && (
          <Card title="Profile Information" subtitle="Update your photo and personal details here.">
            <div className="flex items-center gap-6 mb-8">
              {image ? <img src={image} alt="Profile" className="w-20 h-20 rounded-full object-cover border-2 border-slate-200" />
                : <div className="w-20 h-20 rounded-full bg-[#4f46e5] flex items-center justify-center text-white text-2xl font-semibold">{initials}</div>}
              <div className="flex gap-3">
                <label className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 cursor-pointer shadow-sm">
                  Change photo <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
                <button onClick={() => setImage(null)} className="px-4 py-2 text-slate-500 hover:text-red-600 rounded-lg text-sm font-medium transition-colors">Remove</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Field label="Full Name"><input value={name} onChange={e => setName(e.target.value)} className={fieldCls} /></Field>
              <Field label="Email Address"><input type="email" value={email} onChange={e => setEmail(e.target.value)} className={fieldCls} /></Field>
              <Field label="Job Title"><input value={jobTitle} onChange={e => setJobTitle(e.target.value)} className={fieldCls} /></Field>
              <Field label="Timezone">
                <select value={timezone} onChange={e => setTimezone(e.target.value)} className={fieldCls + " appearance-none"}>
                  {["Pacific Time (US & Canada)", "Eastern Time (US & Canada)", "London (GMT)", "Central Europe (CET)"].map(t => <option key={t}>{t}</option>)}
                </select>
              </Field>
            </div>
            <Footer success={success} saving={saving} onCancel={handleCancel} onSave={handleSave} />
          </Card>
        )}

        {/* ── Security ── */}
        {tab === "security" && <SecurityTab />}

        {/* ── Notifications ── */}
        {tab === "notifications" && <NotificationsTab />}

        {/* ── Team ── */}
        {tab === "team" && <TeamTab />}

        {/* ── Billing ── */}
        {tab === "billing" && <BillingTab />}

        {/* ── Integrations ── */}
        {tab === "integrations" && <IntegrationsTab />}
      </div>
    </div>
  );
}

// ─── Shared helpers ─────────────────────────────────────────────────────────────
const fieldCls = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm";

function Card({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>{children}</div>;
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={e => onChange(e.target.checked)} />
      <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-slate-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full peer-checked:after:border-white" />
    </label>
  );
}

function Footer({ success, saving, onCancel, onSave }: { success: boolean; saving: boolean; onCancel: () => void; onSave: () => void }) {
  return (
    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-2 -mx-6 px-6 -mb-6 py-4 bg-slate-50">
      <div>{success && <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600"><Check className="w-4 h-4" /> Saved successfully</span>}</div>
      <div className="flex gap-3">
        <button onClick={onCancel} className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Cancel</button>
        <button onClick={onSave} disabled={saving}
          className="flex items-center gap-2 px-5 py-2 bg-[#2563eb] text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-all disabled:opacity-70 w-[140px] justify-center">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

// ─── Security Tab ────────────────────────────────────────────────────────────────
function SecurityTab() {
  const [current, setCurrent] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw]   = useState(false);
  const [twoFA, setTwoFA]     = useState(false);
  const [saving, setSaving]   = useState(false);
  const [success, setSuccess] = useState(false);

  const sessions = [
    { device: "Chrome on macOS",  location: "San Francisco, US", time: "Active now",   current: true  },
    { device: "Safari on iPhone", location: "San Francisco, US", time: "2 hours ago",  current: false },
    { device: "Firefox on Windows",location: "New York, US",    time: "3 days ago",   current: false },
  ];

  const handleSave = () => {
    if (!current || !newPass || newPass !== confirm) return;
    setSaving(true);
    setTimeout(() => { setSaving(false); setSuccess(true); setCurrent(""); setNewPass(""); setConfirm(""); setTimeout(() => setSuccess(false), 3000); }, 800);
  };

  return (
    <div className="space-y-6">
      <Card title="Change Password" subtitle="Choose a strong password to keep your account secure.">
        <div className="space-y-5">
          <Field label="Current Password">
            <div className="relative">
              <input type={showPw ? "text" : "password"} value={current} onChange={e => setCurrent(e.target.value)} placeholder="••••••••" className={fieldCls + " pr-10"} />
              <button onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </Field>
          <Field label="New Password"><input type={showPw ? "text" : "password"} value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="Min 8 characters" className={fieldCls} /></Field>
          <Field label="Confirm New Password">
            <input type={showPw ? "text" : "password"} value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat new password" className={`${fieldCls} ${confirm && confirm !== newPass ? "border-red-400 focus:border-red-500" : ""}`} />
            {confirm && confirm !== newPass && <p className="text-xs text-red-500 mt-1">Passwords do not match.</p>}
          </Field>
        </div>
        <Footer success={success} saving={saving} onCancel={() => { setCurrent(""); setNewPass(""); setConfirm(""); }} onSave={handleSave} />
      </Card>

      <Card title="Two-Factor Authentication" subtitle="Add an extra layer of security to your account.">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-900">Authenticator App</p>
            <p className="text-xs text-slate-500 mt-0.5">{twoFA ? "2FA is enabled on your account." : "Not yet configured."}</p>
          </div>
          <Toggle checked={twoFA} onChange={setTwoFA} />
        </div>
        {twoFA && <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700 flex items-center gap-2"><Check className="w-4 h-4" /> Two-factor authentication is active.</div>}
      </Card>

      <Card title="Active Sessions" subtitle="Manage devices currently logged into your account.">
        <div className="space-y-3">
          {sessions.map((s, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
              <div>
                <p className="text-sm font-medium text-slate-900">{s.device} {s.current && <span className="ml-2 text-[11px] font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Current</span>}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.location} · {s.time}</p>
              </div>
              {!s.current && <button className="text-xs font-medium text-red-500 hover:text-red-700 transition-colors">Revoke</button>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── Notifications Tab ───────────────────────────────────────────────────────────
function NotificationsTab() {
  const [prefs, setPrefs] = useState({ email: true, push: true, taskUpdates: true, mentions: true, weeklyDigest: false, marketing: false });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const toggle = (key: keyof typeof prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }));

  const items = [
    { key: "email",       label: "Email Notifications",   desc: "Receive task updates and mentions via email." },
    { key: "push",        label: "Push Notifications",    desc: "Instant alerts in your browser." },
    { key: "taskUpdates", label: "Task Status Changes",   desc: "Notified when a task is moved or updated." },
    { key: "mentions",    label: "@Mentions",             desc: "Get notified when someone mentions you." },
    { key: "weeklyDigest",label: "Weekly Digest",         desc: "A weekly summary of all project activity." },
    { key: "marketing",   label: "Product Updates",       desc: "News about new Aetheris features." },
  ] as const;

  return (
    <Card title="Notification Preferences" subtitle="Choose how and when you want to be notified.">
      <div className="space-y-4 mb-6">
        {items.map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
            <div><p className="text-sm font-medium text-slate-900">{label}</p><p className="text-xs text-slate-500 mt-0.5">{desc}</p></div>
            <Toggle checked={prefs[key]} onChange={() => toggle(key)} />
          </div>
        ))}
      </div>
      <Footer success={success} saving={saving} onCancel={() => {}} onSave={() => { setSaving(true); setTimeout(() => { setSaving(false); setSuccess(true); setTimeout(() => setSuccess(false), 3000); }, 600); }} />
    </Card>
  );
}

// ─── Team Tab ────────────────────────────────────────────────────────────────────
function TeamTab() {
  const [members, setMembers] = useState([
    { id: "1", name: "Alex Admin",     email: "admin@aetheris.com",  role: "Owner",     avatar: "bg-indigo-500" },
    { id: "2", name: "Sarah Jenkins",  email: "sarah@aetheris.com",  role: "Admin",     avatar: "bg-teal-500"   },
    { id: "3", name: "Mike Ross",      email: "mike@aetheris.com",   role: "Member",    avatar: "bg-slate-500"  },
    { id: "4", name: "Anna Chen",      email: "anna@aetheris.com",   role: "Member",    avatar: "bg-orange-500" },
  ]);
  const [invite, setInvite] = useState("");
  const [sent, setSent] = useState(false);

  const handleInvite = () => {
    if (!invite.trim()) return;
    setSent(true); setInvite("");
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="space-y-6">
      <Card title="Team Members" subtitle="Manage who has access to this workspace.">
        <div className="space-y-2 mb-6">
          {members.map(m => (
            <div key={m.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
              <div className={`w-9 h-9 rounded-full ${m.avatar} flex items-center justify-center text-white text-sm font-bold`}>
                {m.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900">{m.name}</p>
                <p className="text-xs text-slate-500">{m.email}</p>
              </div>
              <select value={m.role} onChange={e => setMembers(prev => prev.map(x => x.id === m.id ? { ...x, role: e.target.value } : x))}
                className="text-xs font-medium border border-slate-200 rounded-lg px-2 py-1 bg-white text-slate-700 focus:outline-none">
                {["Owner", "Admin", "Member", "Viewer"].map(r => <option key={r}>{r}</option>)}
              </select>
              {m.role !== "Owner" && (
                <button onClick={() => setMembers(prev => prev.filter(x => x.id !== m.id))}
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-all p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100">
          <p className="text-sm font-medium text-slate-700 mb-3">Invite a new member</p>
          <div className="flex gap-2">
            <input type="email" value={invite} onChange={e => setInvite(e.target.value)} placeholder="colleague@company.com" className={fieldCls + " flex-1"} />
            <button onClick={handleInvite} className="flex items-center gap-1.5 px-4 py-2 bg-[#2563eb] text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" /> Invite
            </button>
          </div>
          {sent && <p className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Invitation sent!</p>}
        </div>
      </Card>
    </div>
  );
}

// ─── Billing Tab ─────────────────────────────────────────────────────────────────
function BillingTab() {
  const [plan, setPlan] = useState<"free" | "pro" | "enterprise">("pro");

  const plans = [
    { id: "free",       name: "Free",       price: "$0",   desc: "Up to 3 projects, 5 members.",         features: ["3 projects", "5 members", "Basic analytics"] },
    { id: "pro",        name: "Pro",        price: "$12",  desc: "Unlimited projects, 20 members.",      features: ["Unlimited projects", "20 members", "AI Assistant", "Priority support"] },
    { id: "enterprise", name: "Enterprise", price: "$49",  desc: "Everything in Pro + SSO & custom SLA.", features: ["Unlimited everything", "SSO/SAML", "Custom SLA", "Dedicated CSM"] },
  ] as const;

  return (
    <div className="space-y-6">
      <Card title="Current Plan" subtitle="Manage your subscription and billing information.">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {plans.map(p => (
            <button key={p.id} onClick={() => setPlan(p.id)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${plan === p.id ? "border-indigo-500 bg-indigo-50" : "border-slate-200 hover:border-slate-300"}`}>
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold text-slate-900">{p.name}</p>
                {plan === p.id && <Check className="w-4 h-4 text-indigo-600" />}
              </div>
              <p className="text-2xl font-bold text-slate-900">{p.price}<span className="text-sm font-normal text-slate-500">/mo</span></p>
              <ul className="mt-3 space-y-1">
                {p.features.map(f => <li key={f} className="text-xs text-slate-600 flex items-center gap-1.5"><Check className="w-3 h-3 text-indigo-500" />{f}</li>)}
              </ul>
            </button>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <p className="text-sm font-semibold text-slate-700 mb-1">Payment Method</p>
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">•••• •••• •••• 4242 — Visa expires 12/26</p>
            <button className="text-xs font-medium text-indigo-600 hover:underline">Update</button>
          </div>
        </div>
      </Card>

      <Card title="Billing History" subtitle="Your recent invoices.">
        <div className="space-y-2">
          {[{ date: "Apr 1, 2025", amount: "$12.00", status: "Paid" }, { date: "Mar 1, 2025", amount: "$12.00", status: "Paid" }, { date: "Feb 1, 2025", amount: "$12.00", status: "Paid" }].map((inv, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center"><Check className="w-4 h-4 text-green-600" /></div>
                <div><p className="text-sm font-medium text-slate-900">Pro Plan — {inv.date}</p><p className="text-xs text-slate-500">{inv.amount}</p></div>
              </div>
              <button className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"><ExternalLink className="w-3 h-3" /> Download</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── Integrations Tab ─────────────────────────────────────────────────────────────
function IntegrationsTab() {
  const [connected, setConnected] = useState<Record<string, boolean>>({ slack: true, github: false, figma: true, notion: false, jira: false });

  const apps = [
    { id: "slack",  name: "Slack",  desc: "Send task notifications to Slack channels.",   color: "bg-purple-100 text-purple-700" },
    { id: "github", name: "GitHub", desc: "Link pull requests and commits to tasks.",      color: "bg-slate-100 text-slate-700"  },
    { id: "figma",  name: "Figma",  desc: "Embed Figma designs directly into tasks.",     color: "bg-pink-100 text-pink-700"    },
    { id: "notion", name: "Notion", desc: "Sync project notes with Notion pages.",        color: "bg-slate-100 text-slate-700"  },
    { id: "jira",   name: "Jira",   desc: "Import and sync issues from Jira boards.",     color: "bg-blue-100 text-blue-700"    },
  ];

  return (
    <Card title="Integrations" subtitle="Connect your favourite tools to Aetheris AI.">
      <div className="space-y-3">
        {apps.map(app => (
          <div key={app.id} className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${app.color} flex items-center justify-center font-bold text-sm`}>{app.name[0]}</div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{app.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{app.desc}</p>
              </div>
            </div>
            <button
              onClick={() => setConnected(p => ({ ...p, [app.id]: !p[app.id] }))}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${connected[app.id] ? "bg-green-100 text-green-700 hover:bg-red-50 hover:text-red-600" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
            >
              {connected[app.id] ? "Connected" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}
