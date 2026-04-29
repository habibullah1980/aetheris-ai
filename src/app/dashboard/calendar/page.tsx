import { ChevronLeft, ChevronRight, Plus, MoreHorizontal, Video, Clock } from "lucide-react";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// A simple mock for a 35-day grid (5 weeks)
const generateCalendarDays = () => {
  const days = [];
  // previous month padding
  days.push({ date: 28, isCurrentMonth: false }, { date: 29, isCurrentMonth: false }, { date: 30, isCurrentMonth: false });
  // current month (Oct)
  for (let i = 1; i <= 31; i++) {
    days.push({ date: i, isCurrentMonth: true, isToday: i === 12 });
  }
  // next month padding
  days.push({ date: 1, isCurrentMonth: false });
  return days;
};

export default function CalendarPage() {
  const calendarDays = generateCalendarDays();

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-[1.75rem] font-bold text-slate-900 mb-1 tracking-tight">Calendar</h1>
          <p className="text-slate-500 text-[15px]">Schedule meetings and view upcoming project deadlines.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm">
            <button className="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-l-lg border-r border-slate-200 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-4 py-2 font-semibold text-sm text-slate-800">October 2026</span>
            <button className="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-r-lg border-l border-slate-200 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors">
            <Plus className="w-4 h-4" />
            New Event
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-[600px]">
        {/* Main Calendar Grid */}
        <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col overflow-hidden">
          {/* Days Header */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
            {daysOfWeek.map((day, i) => (
              <div key={day} className={`py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider ${i !== 6 ? 'border-r border-slate-200' : ''}`}>
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar Grid */}
          <div className="flex-1 grid grid-cols-7 grid-rows-5">
            {calendarDays.map((day, idx) => {
              const isRightEdge = (idx + 1) % 7 === 0;
              const isBottomEdge = idx >= 28;

              return (
                <div 
                  key={idx} 
                  className={`min-h-[120px] p-2 transition-colors hover:bg-slate-50 cursor-pointer ${!isRightEdge ? 'border-r border-slate-100' : ''} ${!isBottomEdge ? 'border-b border-slate-100' : ''}`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-semibold ${
                      day.isToday 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : day.isCurrentMonth ? 'text-slate-700' : 'text-slate-300'
                    }`}>
                      {day.date}
                    </span>
                    {day.isCurrentMonth && day.date === 5 && (
                      <button className="text-slate-300 hover:text-slate-500"><MoreHorizontal className="w-4 h-4" /></button>
                    )}
                  </div>

                  {/* Mock Events */}
                  <div className="mt-2 space-y-1.5">
                    {day.isCurrentMonth && day.date === 12 && (
                      <div className="px-2 py-1 bg-blue-50 border border-blue-100 rounded text-xs font-medium text-blue-700 truncate">
                        10:00 AM - Design Sync
                      </div>
                    )}
                    {day.isCurrentMonth && day.date === 12 && (
                      <div className="px-2 py-1 bg-purple-50 border border-purple-100 rounded text-xs font-medium text-purple-700 truncate">
                        2:30 PM - Roadmap Review
                      </div>
                    )}
                    {day.isCurrentMonth && day.date === 15 && (
                      <div className="px-2 py-1 bg-emerald-50 border border-emerald-100 rounded text-xs font-medium text-emerald-700 truncate">
                        Alpha v1.2 Release
                      </div>
                    )}
                    {day.isCurrentMonth && day.date === 22 && (
                      <div className="px-2 py-1 bg-orange-50 border border-orange-100 rounded text-xs font-medium text-orange-700 truncate">
                        11:00 AM - Client Demo
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar Mini-Schedule */}
        <div className="w-[320px] hidden xl:flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Upcoming Schedule</h3>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 text-center shrink-0">
                  <div className="text-sm font-semibold text-slate-900">10:00</div>
                  <div className="text-xs text-slate-500">AM</div>
                </div>
                <div className="flex-1 bg-blue-50 border border-blue-100 rounded-xl p-3">
                  <h4 className="text-sm font-semibold text-blue-900 mb-1">Design Sync</h4>
                  <div className="flex items-center gap-3 text-xs text-blue-600 mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 45 min</span>
                    <span className="flex items-center gap-1"><Video className="w-3.5 h-3.5" /> Zoom</span>
                  </div>
                  <div className="flex -space-x-2">
                    <img src="https://ui-avatars.com/api/?name=Sam&background=1e293b&color=fff" className="w-6 h-6 rounded-full border-2 border-white" />
                    <img src="https://ui-avatars.com/api/?name=Alex&background=334155&color=fff" className="w-6 h-6 rounded-full border-2 border-white" />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 text-center shrink-0">
                  <div className="text-sm font-semibold text-slate-900">02:30</div>
                  <div className="text-xs text-slate-500">PM</div>
                </div>
                <div className="flex-1 bg-purple-50 border border-purple-100 rounded-xl p-3">
                  <h4 className="text-sm font-semibold text-purple-900 mb-1">Roadmap Review</h4>
                  <div className="flex items-center gap-3 text-xs text-purple-600 mb-3">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 1 hour</span>
                  </div>
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">+4</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
