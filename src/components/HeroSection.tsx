import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import heroKids from "@/assets/hero-kids.jpg";
import heroDevotional from "@/assets/hero-devotional.jpg";
import heroDecor from "@/assets/hero-decor.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: heroKids,
    label: "Kids Collection",
    title: "Joyful",
    highlight: "Wooden Toys",
    subtitle: "for Little Ones",
    description: "Handcrafted wooden elephants, peacocks & traditional toys that bring smiles and cultural connection to your children.",
  },
  {
    image: heroDevotional,
    label: "Devotional Prime",
    title: "Sacred",
    highlight: "Temple Art",
    subtitle: "Divine Elegance",
    description: "Exquisite wooden temples, Nataraja sculptures & spiritual pieces that bring divine blessings to your sacred space.",
  },
  {
    image: heroDecor,
    label: "House Decor",
    title: "Elegant",
    highlight: "Home Decor",
    subtitle: "Modern Heritage",
    description: "Premium wooden name boards, kolam coasters & décor pieces that blend tradition with contemporary style.",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => setCurrentSlide(index);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.label}
            className="w-full h-full object-cover"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        </div>
      ))}

      {/* Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[400px] bg-gold/10 rounded-full blur-3xl animate-glow-pulse" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="min-h-[calc(100vh-200px)] flex items-center">
          <div className="max-w-2xl space-y-8">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  index === currentSlide
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8 absolute pointer-events-none"
                }`}
              >
                {index === currentSlide && (
                  <>
                    <div className="space-y-4 animate-fade-in-up">
                      <span className="inline-block text-gold font-body text-sm tracking-[0.3em] uppercase border border-gold/30 px-4 py-1 rounded-full">
                        {slide.label}
                      </span>
                      <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight text-foreground">
                        {slide.title}{" "}
                        <span className="text-gradient-gold">{slide.highlight}</span>
                        <br />
                        <span className="text-4xl md:text-5xl lg:text-6xl opacity-80">{slide.subtitle}</span>
                      </h1>
                    </div>
                    
                    <p className="text-muted-foreground text-lg md:text-xl max-w-xl font-body leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                      {slide.description}
                    </p>

                     <div className="flex flex-wrap pt-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                       <Button variant="hero" size="xl">
                         Shop {slide.label}
                       </Button>
                     </div>
                  </>
                )}
              </div>
            ))}

            {/* Statistics Section removed, layout will auto-adjust */}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
        {/* Navigation Arrows removed */}

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? "w-12 h-2 bg-gold rounded-full"
                : "w-2 h-2 bg-foreground/30 rounded-full hover:bg-gold/50"
            }`}
            aria-label={`Go to ${slide.label}`}
          />
        ))}
      </div>

      {/* Slide Labels */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-8">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`text-sm font-body tracking-wider transition-all ${
              index === currentSlide
                ? "text-gold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {slide.label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
