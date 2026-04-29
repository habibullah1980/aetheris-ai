import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { ProjectsClient } from "./projects/ProjectsClient";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session) {
    redirect("/login");
  }

  const firstName = session.user?.name?.split(" ")[0] || "User";

  return <ProjectsClient firstName={firstName} />;
}
