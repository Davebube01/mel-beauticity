import React from 'react';
import { Button } from './ui/button';
import product from "@/assets/product.png"

export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Natural skincare background"
          className="h-full w-full object-cover brightness-[0.85]"
          src={product}
        />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-[800px] space-y-6 text-white drop-shadow-md">
           <p className="text-sm font-bold tracking-[0.2em] uppercase opacity-90">Natural Skincare</p>
           <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl font-serif leading-tight">
            Reveal Your Natural <br /> Glow
          </h1>
          <p className="text-lg md:text-xl max-w-[600px] opacity-90 leading-relaxed">
            Discover premium skincare formulated with clean, effective ingredients for radiant, healthy-looking skin.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-[#D65F5F] hover:bg-[#b54b4b] text-white border-none rounded-md px-10 h-12 text-base">
              Shop Now <span className="ml-2">→</span>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white rounded-md px-10 h-12 text-base backdrop-blur-sm">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
