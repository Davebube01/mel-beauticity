import React from 'react';
import ProductCard from './ProductCard';

export default function FeaturedProducts({ addToCart }) {
  // Hardcoded product data as per analysis
  const products = [
    {
      id: 1,
      name: "Vitamin C Brightening Serum",
      category: "Serum",
      price: 48.00,
      rating: 4.8,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop",
      labels: ["Bestseller"]
    },
    {
      id: 2,
      name: "Hydrating Cloud Cream",
      category: "Moisturizer",
      price: 42.00,
      originalPrice: 52.00,
      rating: 4.9,
      reviews: 456,
      image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=1000&auto=format&fit=crop",
      labels: ["New", "Sale"]
    },
    {
      id: 3,
      name: "Gentle Foaming Cleanser",
      category: "Cleanser",
      price: 28.00,
      rating: 4.7,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1556228720-1987df6b0485?q=80&w=1000&auto=format&fit=crop",
      labels: []
    },
    {
      id: 4,
      name: "Rose Petal Toner Essence",
      category: "Toner",
      price: 36.00,
      rating: 4.6,
      reviews: 312,
      image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1000&auto=format&fit=crop",
      labels: ["Bestseller"]
    }
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight font-serif mb-4">Featured Products</h2>
          <p className="text-lg text-slate-500">Discover our most loved skincare essentials</p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}
