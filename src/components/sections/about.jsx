import { Code, Palette, Zap, Target } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Design",
    description:
      "Logo design, brand identity, and visual systems that make you stand out.",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with modern tech.",
  },
  {
    icon: Target,
    title: "Digital Strategy",
    description:
      "Data-driven strategies to grow your online presence and conversions.",
  },
  {
    icon: Zap,
    title: "Product Design",
    description: "User-centered product design that delights and converts.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[linear-gradient(180deg,oklch(0.08_0.03_285)_0%,oklch(0.1_0.05_290)_50%,oklch(0.08_0.03_285)_100%)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12 animate-fade-in">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            About <span className="text-primary">Us</span>
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in animation-delay-1000">
            <p className="text-muted-foreground leading-relaxed text-lg">
              Nova Studio is a team of passionate designers, developers, and
              strategists dedicated to creating digital experiences that matter.
              We believe in the power of design to transform businesses and
              connect brands with their audiences.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Our collaborative approach brings together diverse expertise to
              solve complex challenges. From startups to enterprise clients, we
              partner with ambitious teams ready to make an impact.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Figma",
                "Framer",
                "Webflow",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-6 bg-card rounded-xl border border-border hover:border-primary transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${2000 + index * 1000}ms` }}
              >
                <service.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-foreground font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
