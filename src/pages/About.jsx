import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const values = [
    { title: "Clean Ingredients", description: "We carefully select every ingredient for safety and effectiveness." },
    { title: "Science-Backed", description: "Our formulas are developed with dermatologists and backed by clinical research." },
    { title: "Cruelty-Free", description: "Beauty should never come at the cost of ethics." },
    { title: "Made with Love", description: "Crafted with care in small batches." },
    { title: "Award-Winning", description: "Recognized by leading beauty publications." },
    { title: "Sustainable", description: "Eco-friendly packaging and sustainable sourcing." },
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Mission Section */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-serif">Beauty That Does Good</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Our mission is to help you achieve your healthiest, most radiant skin while making choices that are good for you and the planet. 
            Because true beauty comes from within, and it starts with what you put on your skin.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="bg-slate-50 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <h3 className="font-semibold text-lg">{value.title}</h3>
              </div>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
