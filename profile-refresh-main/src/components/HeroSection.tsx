import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ArrowDown } from "lucide-react";
import profileImage from "@/assets/profile.png";

export const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const fullText = "I'm Khadija Bekkali";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-hero pt-20"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
              Hi, <span className="text-gradient typing-cursor">{typedText}</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground mb-6 font-display">
              Web Developer
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mb-8 leading-relaxed">
              I craft exceptional digital experiences that are not only
              lightning-fast and accessible to all, but also designed to leave a
              lasting visual impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" asChild>
                <a href="#projects">
                  View My Work
                  <ArrowDown className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <a href="#contact">
                  Contact Me
                </a>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-in-right" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl transform scale-75" />
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/30 shadow-card animate-float">
                <img 
                  src={profileImage} 
                  alt="Khadija Bekkali" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
