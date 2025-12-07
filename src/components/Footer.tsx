const Footer = () => {
  return (
    <footer id="contact" className="bg-wood-dark border-t border-border/30">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1A120B]">
                <img
                  src="src/assets/vinayaga logo.jpg"
                  alt="Vinayaga Wooden Art Logo"
                  className="w-8 h-8 object-contain"
                  style={{ display: 'block' }}
                />
              </div>
              <span className="font-display text-2xl font-semibold" style={{ color: '#D4A93F', letterSpacing: '0.5px' }}>
                Vinayaga
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-body">
              Preserving South Indian heritage through the timeless art of wood carving.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Collections</h4>
            <ul className="space-y-2">
              {["Temple Art", "Dance Sculptures", "Traditional Lamps", "Wall Decor"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-gold transition-colors text-sm font-body">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              {["Our Story", "Artisans", "Sustainability", "Press"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-gold transition-colors text-sm font-body">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-foreground mb-4">Connect</h4>
            <ul className="space-y-2 text-muted-foreground text-sm font-body">
              <li>vinayaga@gmail.com</li>
              <li>+91 63743 66678</li>
              <li>Kumbakonam, Thanjavur – 612402</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm font-body">
            © 2024 Vinayaga. Crafted with devotion.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Facebook", "Pinterest"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-muted-foreground hover:text-gold transition-colors text-sm font-body"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
