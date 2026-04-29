import { Sparkles, CalendarDays, FileText, LineChart } from "lucide-react";

const features = [
  {
    icon: <Sparkles className="w-5 h-5 text-blue-600" />,
    title: "AI Task Generation",
    description: "Transform rough meeting notes or quick ideas into fully structured tasks, complete with sub-tasks, estimated effort, and assigned team members in seconds.",
    color: "bg-blue-50",
  },
  {
    icon: <CalendarDays className="w-5 h-5 text-blue-600" />,
    title: "Smart Scheduling",
    description: "Automatically aligns project timelines with team capacity and historical velocity metrics.",
    color: "bg-blue-50",
  },
  {
    icon: <FileText className="w-5 h-5 text-blue-600" />,
    title: "Auto-summaries",
    description: "Daily executive briefs generated from activity feeds, keeping stakeholders informed effortlessly.",
    color: "bg-blue-50",
  },
  {
    icon: <LineChart className="w-5 h-5 text-blue-600" />,
    title: "Real-time Analytics",
    description: "Predictive modeling identifies project risks before they occur, offering actionable mitigation strategies right in your dashboard.",
    color: "bg-blue-50",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-slate-600 text-sm font-medium tracking-wide mb-2 uppercase">Intelligence at Every Step</h3>
          <p className="text-[1.1rem] text-slate-500">
            Purpose-built AI tools that integrate seamlessly into your team's natural workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_2px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${feature.color}`}>
                {feature.icon}
              </div>
              <h4 className="text-lg font-medium text-slate-900 mb-2">{feature.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
