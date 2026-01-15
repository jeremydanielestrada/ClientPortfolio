import { Github, Linkedin, Twitter, Instagram, Heart } from "lucide-react";
import Button from "../common/button";

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Github, href: "https://github.com", label: "GitHub" },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="py-16 bg-[linear-gradient(180deg,oklch(0.07_0.02_285)_0%,oklch(0.04_0.01_285)_100%)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 animate-fade-in">
            Let's Create Something <span className="text-primary">Amazing</span>
          </h2>
          <p className="text-muted-foreground max-w-md mb-8 animate-fade-in animation-delay-1000">
            Ready to bring your vision to life? Let's discuss how Nova Studio
            can help transform your digital presence.
          </p>
          <Button size="lg" className="animate-fade-in animation-delay-2000">
            <a href="mailto:hello@novastudio.co">Start a Project</a>
          </Button>

          <div className="flex items-center gap-6 mb-12 mt-5 animate-fade-in animation-delay-3000">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

          <p className="text-muted-foreground text-sm flex items-center gap-2">
            Crafted with{" "}
            <Heart size={14} className="text-primary fill-primary" /> by Nova
            Studio
            <span className="mx-2">•</span>© {new Date().getFullYear()} All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
