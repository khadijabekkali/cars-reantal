import { Button } from "./ui/button";
import { Download, Mail, MapPin, User } from "lucide-react";
import profileImage from "@/assets/profile.png";

const details = [
  { icon: User, label: "Name", value: "Khadija Bekkali" },
  { icon: Mail, label: "Email", value: "khadijabekkali44@gmail.com" },
  { icon: MapPin, label: "From", value: "Morocco" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16 relative">
          About Me
          <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-primary rounded-full" />
        </h2>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* About Image */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden hover-glow border-2 border-primary/20">
              <img 
                src={profileImage} 
                alt="Khadija Bekkali" 
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
            </div>
          </div>

          {/* About Text */}
          <div className="flex-1 space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm a passionate web developer with experience creating modern web
              applications. I specialize in front-end development but also have
              strong back-end skills.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              My approach combines technical expertise with an eye for design,
              resulting in websites that are both functional and beautiful.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex items-center gap-3 group"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <detail.icon size={20} />
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">
                      {detail.label}
                    </span>
                    <p className="font-medium text-foreground">{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg">
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
