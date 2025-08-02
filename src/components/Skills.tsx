
import { Code, Database, Brain, Palette } from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Tailwind CSS"]
    },
    {
      title: "Backend Development", 
      icon: Database,
      skills: ["Node.js", "SQL", "MongoDB"]
    },
    {
      title: "Programming Languages",
      icon: Palette,
      skills: ["C++", "JavaScript", "TypeScript"]
    },
    {
      title: "AI & Tools",
      icon: Brain,
      skills: ["AI Tools", "Machine Learning Concepts", "API Integration"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="group relative bg-background/60 dark:bg-background/40 backdrop-blur-sm p-6 rounded-xl border border-border/50 dark:border-border/30 hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-primary/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 dark:hover:bg-gradient-to-br dark:hover:from-background/80 dark:hover:to-accent/5"
            >
              {/* Glossy overlay for dark mode */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-white/5 dark:to-transparent opacity-0 dark:opacity-100 pointer-events-none rounded-xl" />
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-lg flex items-center justify-center mr-3 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <category.icon size={24} className="text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="bg-muted/50 dark:bg-muted/30 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-muted-foreground inline-block mr-2 mb-2 border border-border/30 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/30 transition-all duration-300"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Animated border */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
