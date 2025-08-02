
import { Code, Brain, Smartphone, Globe } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description: "Full-stack web development using modern technologies like React, Node.js, and databases to create responsive and scalable applications.",
      features: ["Frontend Development", "Backend Development", "Database Design", "API Integration"]
    },
    {
      icon: Brain,
      title: "AI Generalist",
      description: "AI solutions and integration services, helping businesses leverage artificial intelligence tools and technologies for improved efficiency.",
      features: ["AI Tool Integration", "Process Automation", "Data Analysis", "AI Consulting"]
    }
  ];

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Services I Offer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional services to help bring your ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative text-center bg-background/60 dark:bg-background/40 backdrop-blur-sm p-8 rounded-xl border border-border/50 dark:border-border/30 hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-primary/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 dark:hover:bg-gradient-to-br dark:hover:from-background/80 dark:hover:to-accent/5"
            >
              {/* Glossy overlay for dark mode */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-white/5 dark:to-transparent opacity-0 dark:opacity-100 pointer-events-none rounded-xl" />
              
              {/* Content */}
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="text-primary group-hover:text-primary-foreground transition-colors duration-300" size={32} />
                </div>
                
                <h3 className="text-2xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                  {service.description}
                </p>

                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:bg-accent transition-colors duration-300"></div>
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{feature}</span>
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
