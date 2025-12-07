import React from "react";


const expertise = [
  "Heritage Art Leadership",
  "Wooden Product Design & Quality",
  "Artisans Collaboration",
  "Culture & Craft Preservation",
];

export default function Founder() {
  return (
    <main className="min-h-screen bg-[#1A120B] text-[#EFE5D1] font-body">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12 animate-fade-in-up">
        <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center">
          <img
            src="src/assets/WhatsApp Image 2025-12-06 at 11.15.58 AM.png"
            alt="Vignesh – Founder & Creative Head, Vinayaga Wooden Art Studio"
            className="rounded-[16px] shadow-lg max-w-xs w-full h-auto object-cover mx-auto"
            style={{ maxWidth: '380px' }}
          />
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#D4A93F] mb-2">Vignesh</h1>
          <h2 className="font-display text-xl md:text-2xl font-semibold text-[#D4A93F] mb-2">Founder & Creative Head — Vinayaga Wooden Art Studio</h2>
          <p className="text-lg">Driven by passion and devotion, Vignesh has spent years working closely with skilled artisans to preserve and elevate South Indian wooden heritage. His vision is to bring divine craftsmanship into modern homes while empowering traditional sculptors.</p>
        </div>
      </section>

      {/* Experience & Expertise Section */}
      <section className="container mx-auto px-6 py-10 animate-fade-in-up">
        <h3 className="font-display text-2xl text-[#D4A93F] mb-4">Experience & Expertise</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-disc pl-5">
          {expertise.map(item => (
            <li key={item} className="text-lg font-medium flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-[#D4A93F] rounded-full mr-2"></span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Mission Statement */}
      <section className="container mx-auto px-6 py-10 animate-fade-in-up">
        <h3 className="font-display text-2xl text-[#D4A93F] mb-4">Mission Statement</h3>
        <blockquote className="text-xl md:text-2xl font-semibold text-[#D4A93F] bg-[#23170F] rounded-xl p-6 shadow-lg border-l-4 border-[#D4A93F]">
          “To bring sacred elegance from the roots of tradition to every space.”
        </blockquote>
      </section>

      {/* CTA Buttons */}
      <section className="container mx-auto px-6 py-10 flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up">
        <a href="/" className="bg-gradient-to-r from-[#D4A93F] to-[#B18430] text-[#23170F] font-display font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform text-center">
          Explore Collections
        </a>
        <a href="mailto:contact@vinayaga.com" className="bg-gradient-to-r from-[#D4A93F] to-[#B18430] text-[#23170F] font-display font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform text-center">
          Contact Founder
        </a>
      </section>
    </main>
  );
}
