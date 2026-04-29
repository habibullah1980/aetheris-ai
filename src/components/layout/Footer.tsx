import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl tracking-tight text-slate-900">Aetheris AI</span>
        </div>
        <nav className="flex gap-6">
          <Link href="/privacy" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Terms of Service</Link>
          <Link href="/contact" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Contact Us</Link>
        </nav>
        <div className="text-sm text-slate-400">
          &copy; {new Date().getFullYear()} Aetheris AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
