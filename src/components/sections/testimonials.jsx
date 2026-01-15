import { Quote, User } from "lucide-react";

const testimonials = [
  {
    quote:
      "Nova Studio transformed our brand completely. Their strategic approach and creative execution exceeded all expectations.",
    author: "Jennifer Walsh",
    role: "CEO, TechForward",
  },
  {
    quote:
      "Working with the Nova team was seamless. They delivered a world-class website that's driving real business results.",
    author: "Marcus Johnson",
    role: "Founder, GrowthLab",
  },
  {
    quote:
      "The attention to detail and creative vision from Nova Studio helped us stand out in a crowded market. Highly recommend!",
    author: "Amanda Chen",
    role: "CMO, Innovate Inc",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-[linear-gradient(135deg,oklch(0.06_0.015_285)_0%,oklch(0.1_0.05_300)_50%,oklch(0.07_0.02_285)_100%)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16 animate-fade-in">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Client <span className="text-primary">Testimonials</span>
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="group relative p-8 bg-card rounded-xl border border-border hover:border-primary transition-all duration-500 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${1000 + index * 1000}ms` }}
            >
              <Quote className="w-10 h-10 text-primary/30 mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-8 italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12">
                  <div className="absolute inset-0 rounded-full bg-primary/30 blur-md" />
                  <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                    <User className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Decorative gradient */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
