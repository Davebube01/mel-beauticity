import React from 'react';
import { Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  // Placeholder state, assuming empty for now as per "Your wishlist is empty" req
  const wishlistItems = [];

  return (
    <div className="container mx-auto px-4 py-16 md:px-6 min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center mb-6">
        <Heart className="h-10 w-10 text-muted-foreground" />
      </div>
      <h1 className="text-3xl font-bold font-serif mb-4">Your Wishlist</h1>
      
      {wishlistItems.length === 0 ? (
        <div className="space-y-4">
          <p className="text-muted-foreground">Your wishlist is currently empty.</p>
          <Button asChild size="lg">
            <Link to="/shop">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-8">
           {/* Map items here later */}
        </div>
      )}
    </div>
  );
}
