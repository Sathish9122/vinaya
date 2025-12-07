import ProductCard from "./ProductCard";
import kathakaliImg from "@/assets/product-kathakali.jpg";
import elephantImg from "@/assets/product-elephant.jpg";
import dancerImg from "@/assets/product-dancer.jpg";
import lampImg from "@/assets/product-lamp.jpg";

const products = [
  {
    image: kathakaliImg,
    title: "Kathakali Mask",
    category: "Wall Art",
    price: "₹18,500",
  },
  {
    image: elephantImg,
    title: "Royal Elephant",
    category: "Sculpture",
    price: "₹32,000",
  },
  {
    image: dancerImg,
    title: "Bharatanatyam Dancer",
    category: "Figurine",
    price: "₹24,500",
  },
  {
    image: lampImg,
    title: "Temple Vilakku",
    category: "Traditional Lamp",
    price: "₹15,800",
  },
];

const FeaturedProducts = () => {
  return (
    <section id="collections" className="py-24 bg-background relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-40 h-40 border border-gold rounded-full" />
        <div className="absolute bottom-20 right-20 w-60 h-60 border border-gold rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            Curated Selection
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground">
            Featured <span className="text-gradient-gold">Masterpieces</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body">
            Each sculpture is a testament to the skill of our master artisans, 
            carved from premium teak and rosewood with meticulous attention to detail.
          </p>
        </div>

        {/* Products Grid: 2x2 on desktop/tablet, 1 per row on mobile */}
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl">
          {products.map((product, index) => (
            <ProductCard
              key={product.title}
              {...product}
              delay={`animation-delay-${(index + 1) * 200}`}
            />
          ))}
        </div>

        {/* View All Button */}
        {/* 'View All Collections' button removed, layout auto-adjusts */}
      </div>
    </section>
  );
};

export default FeaturedProducts;
