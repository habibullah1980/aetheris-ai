"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import {
  Project, Task,
  INITIAL_PROJECTS, INITIAL_TASKS,
  ProjectStatus, TaskStatus, Priority,
} from "@/lib/projectData";

// ─── Context Shape ──────────────────────────────────────────────────────────────
interface ProjectContextType {
  projects: Project[];
  tasks: Task[];
  // Project CRUD
  createProject: (p: Omit<Project, "id" | "lastUpdated">) => void;
  updateProject: (id: string, p: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  // Task CRUD
  createTask: (t: Omit<Task, "id">) => void;
  updateTask: (id: string, t: Partial<Task>) => void;
  deleteTask: (id: string) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

// ─── Provider ───────────────────────────────────────────────────────────────────
export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [tasks,    setTasks]    = useState<Task[]>(INITIAL_TASKS);

  // ── Projects ──────────────────────────────────────────────────────────────────
  const createProject = (p: Omit<Project, "id" | "lastUpdated">) => {
    const newProject: Project = { ...p, id: `proj-${Date.now()}`, lastUpdated: "just now" };
    setProjects(prev => [...prev, newProject]);
  };

  const updateProject = (id: string, data: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...data, lastUpdated: "just now" } : p));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    setTasks(prev => prev.filter(t => t.projectId !== id)); // cascade delete tasks
  };

  // ── Tasks ─────────────────────────────────────────────────────────────────────
  const createTask = (t: Omit<Task, "id">) => {
    const newTask: Task = { ...t, id: `task-${Date.now()}` };
    setTasks(prev => [...prev, newTask]);
    // update project's lastUpdated
    setProjects(prev => prev.map(p => p.id === t.projectId ? { ...p, lastUpdated: "just now" } : p));
  };

  const updateTask = (id: string, data: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ProjectContext.Provider value={{
      projects, tasks,
      createProject, updateProject, deleteProject,
      createTask, updateTask, deleteTask,
    }}>
      {children}
    </ProjectContext.Provider>
  );
}

// ─── Hook ───────────────────────────────────────────────────────────────────────
export function useProjects() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error("useProjects must be used within ProjectProvider");
  return ctx;
}
