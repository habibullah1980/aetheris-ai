// ─── Types ─────────────────────────────────────────────────────────────────────
export type TaskStatus = "To Do" | "In Progress" | "AI Review" | "Done";
export type Priority   = "Low" | "Medium" | "High";
export type ProjectStatus = "In Progress" | "Planning" | "Review" | "Completed";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  type: string;
  priority: Priority;
  isAiSuggested?: boolean;
}

export interface Project {
  id: string;
  name: string;
  desc: string;
  status: ProjectStatus;
  progress: number;
  members: number;
  lastUpdated: string;
  color: string;
}

// ─── Initial Data ───────────────────────────────────────────────────────────────
export const INITIAL_PROJECTS: Project[] = [
  { id: "proj-1", name: "Project Alpha",  desc: "High-Performance Team Platform",  status: "In Progress", progress: 75, members: 12, lastUpdated: "2 hours ago",  color: "bg-indigo-500" },
  { id: "proj-2", name: "Nexus Rebrand",  desc: "Corporate identity redesign",      status: "Planning",    progress: 15, members: 4,  lastUpdated: "1 day ago",    color: "bg-purple-500" },
  { id: "proj-3", name: "Q3 Marketing",   desc: "Campaign launch deliverables",     status: "Review",      progress: 90, members: 8,  lastUpdated: "5 hours ago",  color: "bg-teal-500"   },
  { id: "proj-4", name: "Mobile App v2",  desc: "React Native migration",           status: "In Progress", progress: 45, members: 6,  lastUpdated: "3 days ago",   color: "bg-blue-500"   },
];

export const INITIAL_TASKS: Task[] = [
  // Project Alpha
  { id: "t1",  projectId: "proj-1", title: "Finalize UI component library documentation", status: "To Do",       type: "High Priority", priority: "High"   },
  { id: "t2",  projectId: "proj-1", title: "Generate variation options for login screen",  status: "To Do",       type: "Design",        priority: "Medium", isAiSuggested: true },
  { id: "t3",  projectId: "proj-1", title: "Implement fluid grid layout for dashboard",    status: "In Progress", type: "Development",   priority: "High"   },
  { id: "t4",  projectId: "proj-1", title: "Review generated copy for onboarding flow",   status: "AI Review",   type: "Content",       priority: "Low"    },
  { id: "t5",  projectId: "proj-1", title: "Deploy staging environment to Vercel",         status: "Done",        type: "DevOps",        priority: "Medium" },

  // Nexus Rebrand
  { id: "t6",  projectId: "proj-2", title: "Audit existing brand assets and guidelines",   status: "Done",        type: "Research",      priority: "High"   },
  { id: "t7",  projectId: "proj-2", title: "Create new logo concepts (3 directions)",      status: "In Progress", type: "Design",        priority: "High"   },
  { id: "t8",  projectId: "proj-2", title: "Develop typography & color system",            status: "To Do",       type: "Design",        priority: "Medium" },
  { id: "t9",  projectId: "proj-2", title: "Write brand voice and tone guide",             status: "To Do",       type: "Content",       priority: "Low"    },

  // Q3 Marketing
  { id: "t10", projectId: "proj-3", title: "Finalize landing page copy",                   status: "Done",        type: "Content",       priority: "High"   },
  { id: "t11", projectId: "proj-3", title: "Export final SVG assets for campaign",         status: "In Progress", type: "Design",        priority: "High"   },
  { id: "t12", projectId: "proj-3", title: "Schedule social media posts for launch week",  status: "To Do",       type: "Marketing",     priority: "Medium" },
  { id: "t13", projectId: "proj-3", title: "QA check all email templates",                 status: "AI Review",   type: "QA",            priority: "Medium" },

  // Mobile App v2
  { id: "t14", projectId: "proj-4", title: "Migrate authentication to React Native",       status: "In Progress", type: "Development",   priority: "High"   },
  { id: "t15", projectId: "proj-4", title: "Build bottom tab navigation component",        status: "To Do",       type: "Development",   priority: "High"   },
  { id: "t16", projectId: "proj-4", title: "Write unit tests for API service layer",        status: "To Do",       type: "QA",            priority: "Medium" },
  { id: "t17", projectId: "proj-4", title: "Create onboarding flow screens",               status: "AI Review",   type: "Design",        priority: "Low", isAiSuggested: true },
];
