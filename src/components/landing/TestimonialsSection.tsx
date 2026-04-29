import { Star } from "lucide-react";

const testimonials = [
  {
    content: "Aetheris doesn't just track our work; it actively helps us accomplish it faster. The predictive risk modeling alone saved our Q3 launch.",
    author: "David Chen",
    role: "CTO, Nexus Dynamics",
    avatar: "https://ui-avatars.com/api/?name=David+Chen&background=ffbd2e&color=fff",
  },
  {
    content: "The AI task generation feels like magic. We've reduced administrative overhead by 40%, allowing our engineers to focus entirely on building.",
    author: "Sarah Rodriguez",
    role: "VP Engineering, QuantumFlow",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Rodriguez&background=ff5f56&color=fff",
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h3 className="text-slate-600 text-sm font-medium tracking-wide mb-2 uppercase">Trusted by Visionaries</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-[#f8fafc] p-8 rounded-3xl border border-slate-100">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-[1.1rem] text-slate-700 mb-8 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img src={testimonial.avatar} alt={testimonial.author} className="w-10 h-10 rounded-full" />
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{testimonial.author}</div>
                  <div className="text-xs text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
