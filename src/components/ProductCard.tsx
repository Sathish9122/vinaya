import { cn } from "@/lib/utils";
import React, { useState } from "react";
import GetQuoteModal from "./GetQuoteModal";

interface ProductCardProps {
  image: string;
  title: string;
  category: string;
  price: string;
  className?: string;
  delay?: string;
}

const ProductCard = ({ image, title, category, price, className, delay }: ProductCardProps) => {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <div 
        className={cn(
          "group relative bg-card rounded-xl overflow-hidden cursor-pointer opacity-0 animate-fade-in-up",
          className,
          delay
        )}
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          {/* Get a Quote Button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            <button
              className="bg-gold text-primary-foreground px-6 py-2 rounded-full font-body text-sm font-medium hover:bg-gold-light transition-colors"
              onClick={e => { e.stopPropagation(); setModalOpen(true); }}
            >
              Get a Quote
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-2">
          <span className="text-gold/80 text-xs uppercase tracking-widest font-body">
            {category}
          </span>
          <h3 className="font-display text-xl text-foreground group-hover:text-gold transition-colors duration-300">
            {title}
          </h3>
            {/* Price removed, spacing auto-adjusts */}
        </div>

        {/* Border Glow on Hover */}
        <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-gold/30 transition-colors duration-500 pointer-events-none" />
      </div>
      <GetQuoteModal open={modalOpen} onClose={() => setModalOpen(false)} productTitle={title} />
    </>
  );
};

export default ProductCard;
