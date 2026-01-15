import { ArrowDown, Sparkles } from "lucide-react";
import { AnimatedBorderButton } from "../common/animated-button";
import Button from "../common/button";

export function Hero() {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[linear-gradient(135deg,oklch(0.05_0.02_285)_0%,oklch(0.12_0.08_290)_50%,oklch(0.08_0.03_285)_100%)]">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float animation-delay-400" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-primary/10 rounded-full blur-2xl animate-glow" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 animate-fade-in">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-primary font-mono text-sm tracking-widest">
            CREATIVE DIGITAL AGENCY
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-slide-up">
          We Build{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Digital Experiences
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up animation-delay-200 leading-relaxed">
          Nova Studio is a full-service digital agency crafting exceptional
          websites, brands, and digital products that drive growth and inspire
          audiences.
        </p>

        <div className="flex items-center justify-center gap-4 mb-12 animate-slide-up animation-delay-400">
          <Button size="lg">
            <a href="#projects">View Our Work</a>
          </Button>

          <AnimatedBorderButton>
            <a href="#contact">Start a Project</a>
          </AnimatedBorderButton>
        </div>

        <div className="flex items-center justify-center gap-12 animate-slide-up animation-delay-600">
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">150+</p>
            <p className="text-sm text-muted-foreground">Projects Delivered</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">50+</p>
            <p className="text-sm text-muted-foreground">Happy Clients</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">8+</p>
            <p className="text-sm text-muted-foreground">Years Experience</p>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll to About"
      >
        <ArrowDown size={28} />
      </a>
    </section>
  );
}
