import { getServerSession } from "next-auth/next";
import { MessagesClient } from "./MessagesClient";

export default async function MessagesPage() {
  const session = await getServerSession();
  
  const initialUser = {
    name: session?.user?.name || "Maria Joyce",
    avatar: session?.user?.image || null,
    initials: (session?.user?.name || "Maria Joyce").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
  };

  return <MessagesClient initialUser={initialUser} />;
}
