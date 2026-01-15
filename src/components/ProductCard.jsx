import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

export default function ProductCard({ product, addToCart }) {
  const { name, category, price, originalPrice, rating, reviews, image, labels } = product;

  return (
    <Card className="group overflow-hidden border-none shadow-none hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0 relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {labels && labels.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-2">
            {labels.map((label) => (
              <Badge key={label} variant={label === 'Sale' ? 'destructive' : 'secondary'} className="uppercase tracking-wider text-[10px]">
                {label}
              </Badge>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-2 p-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{category}</p>
            <h3 className="font-semibold leading-tight mt-1">{name}</h3>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Star className="h-3 w-3 fill-primary text-primary" />
          <span className="text-sm font-medium">{rating}</span>
          <span className="text-xs text-muted-foreground">({reviews} reviews)</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-semibold">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">${originalPrice.toFixed(2)}</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full gap-2 rounded-full" onClick={() => addToCart(product)}>
          <ShoppingBag className="h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
