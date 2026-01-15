import { User, Linkedin, Twitter } from "lucide-react";

const team = [
  {
    name: "Sarah Mitchell",
    role: "Founder & Creative Director",
    bio: "15+ years leading award-winning creative teams.",
  },
  {
    name: "James Chen",
    role: "Lead Developer",
    bio: "Full-stack expert specializing in React & Node.js.",
  },
  {
    name: "Emma Rodriguez",
    role: "UX/UI Designer",
    bio: "Creating intuitive experiences for global brands.",
  },
  {
    name: "Michael Park",
    role: "Brand Strategist",
    bio: "Transforming brands through strategic storytelling.",
  },
  {
    name: "Lisa Thompson",
    role: "Project Manager",
    bio: "Keeping projects on track and clients happy.",
  },
  {
    name: "David Kim",
    role: "Motion Designer",
    bio: "Bringing brands to life through animation.",
  },
];

export function Team() {
  return (
    <section
      id="team"
      className="py-24 md:py-32 bg-[linear-gradient(135deg,oklch(0.06_0.02_290)_0%,oklch(0.11_0.06_295)_50%,oklch(0.07_0.025_290)_100%)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16 animate-fade-in">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Meet Our <span className="text-primary">Team</span>
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={member.name}
              className="group relative p-8 bg-card rounded-xl border border-border hover:border-primary transition-all duration-500 hover:-translate-y-2 text-center animate-fade-in"
              style={{ animationDelay: `${1000 + index * 1000}ms` }}
            >
              {/* Glowing purple background circle with user icon */}
              <div className="relative mx-auto mb-6 w-24 h-24">
                {/* Outer glow */}
                <div className="absolute inset-0 rounded-full bg-primary/40 blur-xl animate-pulse" />
                {/* Inner glow ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/60 via-accent/40 to-primary/60 animate-glow" />
                {/* Main circle */}
                <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.5),inset_0_0_20px_rgba(255,255,255,0.1)]">
                  <User className="w-10 h-10 text-primary-foreground" />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-primary text-sm font-medium mb-3">
                {member.role}
              </p>
              <p className="text-muted-foreground text-sm mb-6">{member.bio}</p>

              <div className="flex items-center justify-center gap-4">
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  aria-label={`${member.name}'s LinkedIn`}
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  aria-label={`${member.name}'s Twitter`}
                >
                  <Twitter size={18} />
                </a>
              </div>

              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
