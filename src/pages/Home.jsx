import React from 'react';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import OurStory from '../components/OurStory';

export default function Home({ addToCart }) {
  return (
    <main>
      <Hero />
      <FeaturedProducts addToCart={addToCart} />
      <OurStory />
    </main>
  );
}
