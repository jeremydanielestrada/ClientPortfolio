import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with real-time inventory, Stripe payments, and admin dashboard.",
    image: "/modern-e-commerce-dashboard-dark-theme-purple-acce.jpg",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates, drag-and-drop, and team features.",
    image: "/task-management-kanban-board-dark-theme-purple.jpg",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "AI Content Generator",
    description:
      "AI-powered application for generating marketing copy, blog posts, and social media content.",
    image: "/ai-writing-assistant-interface-dark-purple-gradien.jpg",
    tags: ["Next.js", "OpenAI", "Vercel AI SDK", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time analytics platform with customizable widgets, data visualization, and export features.",
    image: "/analytics-dashboard-charts-graphs-dark-theme-purpl.jpg",
    tags: ["React", "D3.js", "GraphQL", "AWS"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-[linear-gradient(135deg,oklch(0.06_0.01_285)_0%,oklch(0.12_0.06_295)_50%,oklch(0.08_0.02_285)_100%)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16 animate-fade-in">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-500 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${1000 + index * 1000}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
