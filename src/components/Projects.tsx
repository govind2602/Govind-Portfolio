import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Projects = () => {
  const projects = [

    {
      title: "TalkSphere",
      description:
        "A real-time chat application featuring secure authentication, live messaging, chat rooms, and a modern UI. Built with MERN stack and WebSocket integration for seamless communication.",
      technologies: ["React.js", "Node.js", "Express", "MongoDB", "WebSockets"],
      githubLink: "https://github.com/govind2602/TalkSphere",
      demoLink: "https://talksphere-w0v8.onrender.com/",
    },

    {
      title: "Pokemon Cards",
      description:
        "Interactive Pokemon card application built with React and Tailwind CSS, featuring API integration for dynamic content and smooth user experience.",
      technologies: ["React.js", "Tailwind CSS", "APIs", "JavaScript"],
      githubLink: "https://github.com/govind2602/Pokemon-_react.git",
      demoLink: "https://pokemon-cardsreact.netlify.app/",
    },
    {
      title: "College Website",
      description:
        "Modern and responsive college website developed using React and Tailwind CSS with API integration for dynamic content management.",
      technologies: ["React.js", "Tailwind CSS", "APIs", "Responsive Design"],
      githubLink: "https://github.com/govind2602/College-Website.git",
      demoLink: "https://college-website-liart.vercel.app/",
    },
    {
      title: "Resume Builder Platform",
      description:
        "Comprehensive resume building platform with comment functionality, allowing users to create professional resumes with an intuitive interface.",
      technologies: ["HTML", "CSS", "JavaScript", "DOM Manipulation"],
      githubLink: "https://github.com/govind2602/RESUME-BUILDER.git",
      demoLink: "#",
    },
    {
      title: "Restaurant Booking System",
      description:
        "A full-stack web app that allows users to reserve tables, view restaurant availability, and receive confirmations via email.",
      technologies: ["React.js", "Node.js", "Express", "MongoDB"],
      githubLink:
        "https://github.com/govind2602/RESTURANT-BOOKING-PLATFORM.git",
      demoLink: "https://mern-stack-restaurant-reservation.vercel.app/",
    },
    {
      title: "Employee Management System",
      description:
        "Web application for HR to manage employee data, assign roles, track attendance, and generate reports.",
      technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      githubLink: "#",
      demoLink: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-background/60 dark:bg-background/40 backdrop-blur-sm rounded-xl border border-border/50 dark:border-border/30 overflow-hidden hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-primary/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 dark:hover:bg-gradient-to-br dark:hover:from-background/80 dark:hover:to-primary/5"
            >
              {/* Glossy overlay for dark mode */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-white/5 dark:to-transparent opacity-0 dark:opacity-100 pointer-events-none" />

              {/* Content */}
              <div className="relative p-6 z-10">
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-primary/10 dark:bg-primary/20 text-primary px-2 py-1 rounded-full text-sm border border-primary/20 dark:border-primary/30 backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 dark:bg-background/50 dark:backdrop-blur-sm"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Button>
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:border-secondary transition-all duration-300 dark:bg-background/50 dark:backdrop-blur-sm"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                  </a>
                </div>
              </div>

              {/* Animated border */}
              <div
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 dark:from-primary/30 dark:via-secondary/30 dark:to-primary/30"
                style={{
                  background:
                    "linear-gradient(45deg, transparent, rgba(var(--primary), 0.1), transparent)",
                  backgroundSize: "200% 200%",
                  animation: "gradient 3s ease infinite",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
