import { Headphones, Book, MessageCircle, FileText, ArrowRight, ExternalLink } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1200px] mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[1.75rem] font-bold text-slate-900 mb-1 tracking-tight">Support Center</h1>
        <p className="text-slate-500 text-[15px]">How can we help you today? Browse resources or contact our team.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Support Cards */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <Book className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-slate-900 text-[16px] mb-2">Documentation</h3>
          <p className="text-slate-500 text-sm mb-4 leading-relaxed">
            Read our detailed guides and API references to get the most out of Aetheris AI.
          </p>
          <div className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:text-blue-700">
            Read Docs <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
            <MessageCircle className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-slate-900 text-[16px] mb-2">Community Forum</h3>
          <p className="text-slate-500 text-sm mb-4 leading-relaxed">
            Join the conversation. Ask questions, share tips, and connect with other users.
          </p>
          <div className="flex items-center gap-1.5 text-sm font-semibold text-purple-600 group-hover:text-purple-700">
            Visit Forums <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1e2329] to-[#0f1215] text-white border border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5 backdrop-blur-sm group-hover:scale-110 transition-transform">
            <Headphones className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-[16px] mb-2">Priority Support</h3>
          <p className="text-slate-300 text-sm mb-4 leading-relaxed">
            Open a direct ticket with our engineering team for critical bugs or billing issues.
          </p>
          <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
            Create Ticket <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-5 h-5 text-slate-400" />
          <h2 className="text-lg font-semibold text-slate-900">Frequently Asked Questions</h2>
        </div>
        
        <div className="divide-y divide-slate-100">
          <div className="py-4">
            <h4 className="text-[15px] font-medium text-slate-900 mb-1">How do I invite team members to my project?</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Navigate to the Settings tab, select "Team Members" from the sidebar, and click the "Invite Member" button. You can assign them specific roles (Admin, Member, Viewer).
            </p>
          </div>
          <div className="py-4">
            <h4 className="text-[15px] font-medium text-slate-900 mb-1">Can I export my tasks to a CSV file?</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Yes. On the Tasks page, click the three-dot menu icon in the top right corner and select "Export to CSV". This will download all tasks matching your current filters.
            </p>
          </div>
          <div className="py-4">
            <h4 className="text-[15px] font-medium text-slate-900 mb-1">Is Aetheris AI strictly for software development?</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              While optimized for technical teams, Aetheris AI's flexible Kanban and task schemas can be adapted for marketing, design, and general operations.
            </p>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-slate-100 text-center">
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View all 42 FAQs</button>
        </div>
      </div>
    </div>
  );
}
