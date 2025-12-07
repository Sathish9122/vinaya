const HeritageSection = () => {
  return (
    <section id="heritage" className="py-24 bg-secondary/50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 opacity-0 animate-fade-in-up">
            <div className="space-y-4">
              <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
                Our Heritage
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight">
                Four Decades of
                <br />
                <span className="text-gradient-gold">Preserving Tradition</span>
              </h2>
            </div>

            <p className="text-muted-foreground text-lg font-body leading-relaxed">
              Born in the temple towns of Tamil Nadu, our craft draws from generations 
              of skilled artisans who have dedicated their lives to preserving the 
              sacred art of wood carving. Each piece carries the spirit of ancient 
              temples, the grace of classical dance, and the wisdom of our ancestors.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-card rounded-xl border border-border/50">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                  <span className="text-gold text-xl">🪔</span>
                </div>
                <h4 className="font-display text-lg text-foreground mb-2">Sacred Craft</h4>
                <p className="text-muted-foreground text-sm font-body">
                  Temple-inspired designs blessed with traditional rituals
                </p>
              </div>
              <div className="p-6 bg-card rounded-xl border border-border/50">
                <div className="w-12 h-12 rounded-full bg-emerald/10 flex items-center justify-center mb-4">
                  <span className="text-emerald text-xl">🌿</span>
                </div>
                <h4 className="font-display text-lg text-foreground mb-2">Sustainable Wood</h4>
                <p className="text-muted-foreground text-sm font-body">
                  Ethically sourced teak and rosewood from certified forests
                </p>
              </div>
            </div>
          </div>

          {/* Visual Grid */}
          <div className="relative opacity-0 animate-fade-in-up animation-delay-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-wood-medium rounded-xl flex items-center justify-center">
                  <span className="font-display text-6xl text-gold/30">॥</span>
                </div>
                <div className="h-64 bg-gradient-to-br from-maroon to-maroon-deep rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-5xl text-cream/90">40+</p>
                    <p className="text-cream/60 text-sm font-body">Years of Mastery</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 bg-gradient-to-br from-emerald to-emerald-light rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-5xl text-cream/90">500+</p>
                    <p className="text-cream/60 text-sm font-body">Unique Designs</p>
                  </div>
                </div>
                <div className="h-48 bg-gold/20 rounded-xl flex items-center justify-center border border-gold/30">
                  <span className="font-display text-4xl text-gold">கலை</span>
                </div>
              </div>
            </div>

            {/* Floating Accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeritageSection;
