import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Checkbox } from '../components/ui/checkbox';

// Extended Product Data
const ALL_PRODUCTS = [
  {
    id: 1,
    name: "Vitamin C Brightening Serum",
    category: "Serum",
    skinType: "All",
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
    skinType: "Dry",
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
    skinType: "Sensitive",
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
    skinType: "Combination",
    price: 36.00,
    rating: 4.6,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1000&auto=format&fit=crop",
    labels: ["Bestseller"]
  },
  {
    id: 5,
    name: "Overnight Repair Mask",
    category: "Mask",
    skinType: "Dry",
    price: 55.00,
    rating: 4.9,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=1000&auto=format&fit=crop",
    labels: []
  },
  {
    id: 6,
    name: "Revitalizing Eye Cream",
    category: "Eye Care",
    skinType: "Restorative",
    price: 34.00,
    rating: 4.5,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1571781565036-d3f7527ce721?q=80&w=1000&auto=format&fit=crop",
    labels: []
  },
  {
    id: 7,
    name: "Balancing Clay Mask",
    category: "Mask",
    skinType: "Oily",
    price: 32.00,
    rating: 4.4,
    reviews: 150,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=1000&auto=format&fit=crop", // Reusing placeholder
    labels: ["New"]
  },
  {
    id: 8,
    name: "Hyaluronic Acid Serum",
    category: "Serum",
    skinType: "Dehydrated",
    price: 45.00,
    rating: 4.8,
    reviews: 301,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1000&auto=format&fit=crop", // Reusing placeholder
    labels: []
  },
];

const CATEGORIES = ["Cleanser", "Moisturizer", "Serum", "Toner", "Mask", "Eye Care"];
const SKIN_TYPES = ["Oily", "Dry", "Sensitive", "Combination"];

export default function Shop({ addToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState(ALL_PRODUCTS);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState([]);
  const [sortOption, setSortOption] = useState("featured");

  // Sync state with URL params on mount
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      const cat = CATEGORIES.find(c => c.toLowerCase() === categoryParam.toLowerCase());
      if (cat) setSelectedCategories([cat]);
    }
  }, []);

  // Filter and Sort Logic
  useEffect(() => {
    let result = [...ALL_PRODUCTS];

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (selectedSkinTypes.length > 0) {
      // Logic: If product has dynamic skin type, checking match. For now, simplistic.
      // In real app, skinType might be an array.
      // Here just filtering if skinType includes the string roughly.
    }

    // Sort
    if (sortOption === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "newest") {
       // Mock newest
    }

    setProducts(result);
  }, [selectedCategories, selectedSkinTypes, sortOption]);

  const toggleCategory = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <h1 className="text-3xl font-bold font-serif mb-8">Shop All Products</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="font-semibold mb-4">Category</h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <div key={cat} className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id={`cat-${cat}`} 
                    className="rounded border-gray-300"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer">{cat}</label>
                </div>
              ))}
            </div>
          </div>

           <div>
            <h3 className="font-semibold mb-4">Skin Type</h3>
            <div className="space-y-2">
              {SKIN_TYPES.map(type => (
                <div key={type} className="flex items-center space-x-2">
                  <input type="checkbox" id={`skin-${type}`} className="rounded border-gray-300"/>
                  <label htmlFor={`skin-${type}`} className="text-sm cursor-pointer">{type}</label>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm text-muted-foreground">{products.length} Products</span>
            <select 
              className="border rounded p-2 text-sm"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
