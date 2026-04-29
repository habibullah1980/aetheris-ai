import { FileText, Download, DollarSign, Calendar } from "lucide-react";

const mockInvoices = [
  { id: "INV-2025-04", date: "Apr 1, 2025", amount: "$129.00", status: "Paid", plan: "Pro Plan (Monthly)" },
  { id: "INV-2025-03", date: "Mar 1, 2025", amount: "$129.00", status: "Paid", plan: "Pro Plan (Monthly)" },
  { id: "INV-2025-02", date: "Feb 1, 2025", amount: "$129.00", status: "Paid", plan: "Pro Plan (Monthly)" },
  { id: "INV-2025-01", date: "Jan 1, 2025", amount: "$129.00", status: "Paid", plan: "Pro Plan (Monthly)" },
];

export default function InvoiceBreakdownPage() {
  return (
    <div className="p-6 lg:p-8 max-w-[1000px] mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">Invoice Breakdown</h1>
        <p className="text-slate-500 text-sm">Review your billing history and download past invoices.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-3">
            <DollarSign className="w-6 h-6" />
          </div>
          <p className="text-slate-500 text-sm font-medium">Next Payment</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">$129.00</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mb-3">
            <Calendar className="w-6 h-6" />
          </div>
          <p className="text-slate-500 text-sm font-medium">Billing Date</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">May 1, 2025</p>
        </div>
        <div className="bg-[#1e2329] p-6 rounded-2xl shadow-sm flex flex-col items-center justify-center text-center text-white">
          <p className="text-slate-300 text-sm font-medium mb-3">Current Plan</p>
          <p className="text-2xl font-bold mt-1 mb-4">Pro</p>
          <button className="px-4 py-2 bg-white text-slate-900 rounded-lg text-sm font-bold hover:bg-slate-100 transition-colors">
            Upgrade Plan
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-[#f8fafc]">
          <h2 className="font-semibold text-slate-800 text-[15px]">Billing History</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {mockInvoices.map((invoice) => (
            <div key={invoice.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{invoice.id}</div>
                  <div className="text-slate-500 text-[13px] mt-0.5">{invoice.plan} • {invoice.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="font-bold text-slate-900 text-sm">{invoice.amount}</div>
                  <div className="text-emerald-600 text-[12px] font-semibold mt-0.5">{invoice.status}</div>
                </div>
                <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Download PDF">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
