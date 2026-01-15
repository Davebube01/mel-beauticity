import React from 'react';
import { Leaf, FlaskConical, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

export default function OurStory() {
  const pillars = [
    {
      icon: Leaf,
      title: "Clean Ingredients",
      description: "Free from parabens, sulfates, and artificial fragrances."
    },
    {
      icon: FlaskConical,
      title: "Science-Backed",
      description: "Formulated with proven active ingredients for real results."
    },
    {
      icon: Heart,
      title: "Cruelty-Free",
      description: "Never tested on animals, certified by Leaping Bunny."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Left Column: Text */}
          <div className="space-y-6">
            <span className="text-sm font-bold tracking-widest text-[#D65F5F] uppercase">Our Story</span>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl font-serif text-slate-900">Beauty That Does Good</h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                At Glow, we believe that effective skincare should never compromise on safety or sustainability. 
                Our products are thoughtfully crafted with clean, powerful ingredients that work in harmony with your skin.
              </p>
              <p>
                Founded by dermatologists and skincare enthusiasts, we combine cutting-edge science with nature's finest botanicals to create formulas that deliver visible results without harsh chemicals.
              </p>
            </div>
            <div className="pt-4">
               <Button asChild variant="outline" size="lg" className="rounded-md border-slate-300 px-8 hover:bg-slate-50">
                <Link to="/about">Read Our Story <span className="ml-2">→</span></Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Pillars */}
          <div className="space-y-6">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="border-none shadow-sm bg-slate-50/80 hover:bg-slate-50 transition-colors">
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="min-w-12 h-12 rounded-full bg-[#fce7e7] flex items-center justify-center text-[#D65F5F]">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1 text-slate-900">{pillar.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
