import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/ month",
    description: "Perfect for individuals exploring AI project management.",
    features: [
      "Up to 3 Projects",
      "Basic Task Generation",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/ seat / month",
    description: "Advanced AI features for high-performance professionals.",
    features: [
      "Unlimited Projects",
      "Smart Scheduling & Analytics",
      "Priority Support"
    ],
    cta: "Start A Free Trial",
    popular: true,
  },
  {
    name: "Team",
    price: "$99",
    period: "/ seat / month",
    description: "Enterprise-grade security and custom AI workflows.",
    features: [
      "Everything in Pro",
      "Custom AI Models",
      "SSO & Advanced Admin"
    ],
    cta: "Contact Sales",
    popular: false,
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-slate-600 text-sm font-medium tracking-wide mb-2 uppercase">Simple, Transparent Pricing</h3>
          <p className="text-[1.1rem] text-slate-500">
            Scale your intelligence as your team grows.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-3xl p-8 bg-white border flex flex-col ${plan.popular ? 'border-blue-600 shadow-lg shadow-blue-600/10' : 'border-slate-200'}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-semibold">
                  Most Popular
                </div>
              )}
              <h4 className="text-[1.1rem] font-medium text-slate-900 mb-2">{plan.name}</h4>
              <div className="mb-4">
                <span className="text-3xl font-semibold text-slate-900">{plan.price}</span>
                {plan.period && <span className="text-sm text-slate-500 ml-1">{plan.period}</span>}
              </div>
              <p className="text-slate-500 text-sm mb-8">{plan.description}</p>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-slate-700 text-sm">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href="/login" 
                className={`w-full py-2.5 px-4 rounded-full text-sm font-medium flex justify-center items-center transition-all ${
                  plan.popular 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
