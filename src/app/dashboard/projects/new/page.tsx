"use client";

import { useState } from "react";
import { ArrowLeft, Sparkles, Folder, Calendar, Users, Target } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NewProjectPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="p-6 lg:p-8 max-w-[800px] mx-auto h-full flex flex-col">
      <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8 w-fit">
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-[1.75rem] font-medium text-slate-900 mb-2 tracking-tight">Create New Project</h1>
        <p className="text-slate-500 text-[15px]">Set up a new workspace for your team to collaborate.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="space-y-6">
          
          {/* Project Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
              <Folder className="w-4 h-4 text-[#4f46e5]" />
              Project Name
            </label>
            <input 
              type="text" 
              required
              placeholder="e.g. Website Redesign Q4"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 text-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
              <Target className="w-4 h-4 text-[#4f46e5]" />
              Description & Goals
            </label>
            <textarea 
              rows={3}
              placeholder="What are we trying to achieve?"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 text-sm resize-none"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Due Date */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                <Calendar className="w-4 h-4 text-[#4f46e5]" />
                Target Date
              </label>
              <input 
                type="date" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm text-slate-700"
              />
            </div>

            {/* Team Size */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2">
                <Users className="w-4 h-4 text-[#4f46e5]" />
                Initial Team Size
              </label>
              <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm text-slate-700 appearance-none">
                <option>Just me (1)</option>
                <option>Small team (2-5)</option>
                <option>Medium team (6-15)</option>
                <option>Large team (16+)</option>
              </select>
            </div>
          </div>

          {/* AI Features Toggle */}
          <div className="bg-[#f5f3ff] border border-[#ede9fe] rounded-xl p-5 mt-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#4f46e5] flex items-center justify-center text-white shrink-0 mt-1 shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 text-sm mb-1">Enable Aetheris AI Assistant</h4>
                <p className="text-[13px] text-slate-600 mb-3">Allow AI to automatically generate tasks, summarize progress, and identify risks based on project activity.</p>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4f46e5]"></div>
                  <span className="ml-3 text-sm font-medium text-slate-700">Enabled for this project</span>
                </label>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-end gap-4">
          <Link href="/dashboard" className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Cancel
          </Link>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#1e2329] text-white rounded-xl text-sm font-medium hover:bg-black shadow-sm transition-all disabled:opacity-70"
          >
            {isSubmitting ? "Creating Project..." : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}
