
import { GraduationCap, Calendar, Award } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get to know more about my background, education, and journey in technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              My Journey
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm a passionate Computer Science Engineering student focused on full stack development 
              and AI technologies. I love creating innovative solutions that bridge the gap between 
              complex technical concepts and user-friendly applications.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              As a fresher in the tech industry, I've been dedicating my time to building practical 
              projects that showcase my skills in modern web technologies and AI tools. I'm always 
              eager to learn new technologies and take on challenging problems.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-background p-6 rounded-lg border">
              <div className="flex items-center mb-4">
                <GraduationCap className="text-primary mr-3" size={24} />
                <h4 className="text-lg font-semibold text-foreground">Education</h4>
              </div>
              <div className="space-y-2">
                <p className="text-foreground font-medium">
                  Bachelor of Engineering - Computer Science & Engineering
                </p>
                <p className="text-muted-foreground">
                  Dr. Bhimrao Ambedkar University
                </p>
                <div className="flex items-center text-muted-foreground">
                  <Calendar size={16} className="mr-2" />
                  <span>July 2022 - July 2026</span>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Award size={16} className="mr-2" />
                  <span>CGPA: 7.82</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
