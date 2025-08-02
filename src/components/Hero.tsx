import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Photo */}
        <div className="mb-8">
          <img
            src="/govindphoto.png"
            alt="Govind Chaubey"
            className="w-32 h-32 mx-auto mb-6 rounded-full object-top object-cover shadow-lg border-4 border-primary"
          />

        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
          Hi, I'm <span className="text-primary">Govind Chaubey</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Full Stack Engineer & AI Generalist
        </p>

        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
          Passionate about building innovative web applications and exploring AI solutions.
          Currently pursuing Computer Science Engineering at Dr. Bhimrao Ambedkar University.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" onClick={scrollToAbout}>
            Learn More About Me
            <ArrowDown className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="/Govind_Chaubey_Resume.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
