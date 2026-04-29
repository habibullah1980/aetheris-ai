import { getServerSession } from "next-auth/next";
import { SettingsContent } from "./SettingsContent";

export default async function SettingsPage() {
  const session = await getServerSession();
  
  const initialUser = {
    name: session?.user?.name || "Alex Admin",
    email: session?.user?.email || "admin@aetheris.com",
    image: session?.user?.image || null,
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1200px] mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-[1.75rem] font-bold text-slate-900 mb-1 tracking-tight">Settings</h1>
        <p className="text-slate-500 text-[15px]">Manage your account preferences, notifications, and team settings.</p>
      </div>

      <SettingsContent initialUser={initialUser} />
    </div>
  );
}
