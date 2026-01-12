import { ExternalLink, Github } from "lucide-react";
import { Button } from "./ui/button";

interface Project {
  title: string;
  description: string;
  tech: string[];
  image?: string;
}

const projects: Project[] = [
  {
    title: "E-commerce Platform",
    description:
      "A full-featured online store with cart functionality, user authentication, and payment processing.",
    tech: ["HTML/CSS", "JavaScript", "React", "PHP", "SQL"],
  },
  {
    title: "Task Management App",
    description:
      "A productivity application for organizing tasks with drag-and-drop functionality and team collaboration.",
    tech: ["HTML/CSS", "JavaScript", "PHP", "SQL"],
  },
  {
    title: "Artist Portfolio",
    description:
      "A responsive portfolio website for a visual artist with gallery and contact form functionality.",
    tech: ["HTML/CSS", "JavaScript", "PHP"],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 relative">
          My Projects
          <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-primary rounded-full" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-secondary/50 rounded-2xl overflow-hidden border border-border hover-glow"
            >
              {/* Project Image/Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-300" />
                <span className="text-4xl font-display font-bold text-muted-foreground/50 group-hover:text-primary/50 transition-colors duration-300">
                  {project.title.charAt(0)}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-display font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="default" size="sm">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                  <Button variant="outline" size="sm">
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};
