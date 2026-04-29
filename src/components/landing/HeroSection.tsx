import Link from "next/link";
import { Sparkles, PlayCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-white">
      {/* Background Gradients */}
      <div className="absolute top-0 inset-x-0 h-[800px] bg-gradient-to-b from-purple-100/50 via-blue-50/30 to-transparent pointer-events-none" />
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80%] h-[80%] rounded-full bg-purple-300/30 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200/60 shadow-sm mb-8">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-slate-700">Introducing Aetheris 2.0</span>
        </div>

        {/* Headline & Subtext */}
        <h1 className="text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
          Your AI Project Manager That <span className="text-blue-600">Thinks For You</span>
        </h1>
        <p className="text-lg text-slate-600 mb-10 max-w-3xl leading-relaxed">
          Automate complex workflows, anticipate bottlenecks, and get intelligent insights in real-time. Stop managing work and start orchestrating success.
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-4 mb-20">
          <Link href="/login" className="px-8 py-3.5 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">
            Start for Free
          </Link>
          <button className="flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-all shadow-sm">
            <PlayCircle className="w-4 h-4 text-slate-700" />
            Watch Demo
          </button>
        </div>

        {/* Dashboard Mockup */}
        <div className="w-full max-w-4xl mx-auto">
          <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-200/50">
            <div className="rounded-xl border border-slate-100 bg-[#1e2329] overflow-hidden">
              {/* Fake browser header */}
              <div className="h-10 bg-white flex items-center px-4 gap-2 border-b border-slate-100">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="mx-auto text-xs text-slate-400 font-medium">Aetheris Workspace</div>
              </div>
              {/* Fake dashboard content - dark mode */}
              <div className="aspect-[16/10] bg-[#1a1d21] relative p-8 flex gap-6">
                 {/* Mock Sidebar */}
                 <div className="w-48 bg-[#22252a] rounded-xl border border-white/5 p-4 flex flex-col gap-4 hidden sm:flex">
                    <div className="h-4 w-32 bg-white/10 rounded-md"></div>
                    <div className="h-8 w-full bg-blue-600/20 rounded-md border border-blue-500/30"></div>
                    <div className="h-8 w-full bg-white/5 rounded-md"></div>
                    <div className="h-8 w-full bg-white/5 rounded-md"></div>
                    <div className="h-8 w-full bg-white/5 rounded-md mt-8"></div>
                 </div>
                 {/* Mock Main Area */}
                 <div className="flex-1 bg-[#22252a] rounded-xl border border-white/5 p-6 flex flex-col gap-6">
                    <div className="h-6 w-48 bg-white/10 rounded-md"></div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 bg-white/5 rounded-xl border border-white/5"></div>
                      <div className="h-24 bg-white/5 rounded-xl border border-white/5"></div>
                      <div className="h-24 bg-white/5 rounded-xl border border-white/5"></div>
                    </div>
                    <div className="flex-1 bg-white/5 rounded-xl border border-white/5 mt-4"></div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
