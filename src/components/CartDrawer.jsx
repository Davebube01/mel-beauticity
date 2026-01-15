import React, { useEffect } from 'react';
import { ShoppingBag, X, Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose, cartItems = [], updateQuantity, removeFromCart }) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  const totalItems = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div 
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex h-full w-full flex-col bg-background shadow-xl transition-transform duration-300 ease-in-out sm:max-w-md",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <h2 className="text-xl font-bold font-serif flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" /> Shopping Cart ({totalItems})
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-transparent">
            <X className="h-6 w-6 text-muted-foreground" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
              <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center">
                <ShoppingBag className="h-8 w-8 text-black/20" />
              </div>
              <p className="text-lg font-medium text-muted-foreground">Your cart is empty.</p>
              <Button onClick={onClose} variant="outline" className="min-w-[150px]">Continue Shopping</Button>
            </div>
          ) : (
            <ul className="space-y-6">
               {cartItems.map((item, index) => (
                 <li key={`${item.id}-${index}`} className="flex gap-4 p-4 rounded-xl bg-slate-50 items-start">
                   <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border bg-white">
                     <img 
                      src={item.image} 
                      alt={item.name} 
                      className="h-full w-full object-cover"
                    />
                   </div>
                   <div className="flex flex-1 flex-col justify-between min-h-[96px]">
                     <div>
                       <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-base leading-tight pr-4">{item.name}</h3>
                       </div>
                       <p className="text-muted-foreground mt-1">${item.price.toFixed(2)}</p>
                     </div>
                     
                     <div className="flex items-center justify-between mt-4">
                       <div className="flex items-center gap-3 bg-white border rounded-md px-2 py-1">
                          <button 
                            className="p-1 hover:text-primary transition-colors disabled:opacity-50"
                            onClick={() => updateQuantity(item.id, -1)}
                            disabled={(item.quantity || 1) <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity || 1}</span>
                          <button 
                            className="p-1 hover:text-primary transition-colors"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                       </div>
                       <button 
                         className="text-muted-foreground hover:text-red-500 transition-colors p-2"
                         onClick={() => removeFromCart(item.id)}
                       >
                         <Trash2 className="h-5 w-5" />
                       </button>
                     </div>
                   </div>
                 </li>
               ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="px-6 py-6 space-y-4 bg-background">
            <div className="bg-slate-50 p-4 rounded-lg space-y-4">
               <div className="flex justify-between items-center text-lg font-bold">
                 <p>Subtotal</p>
                 <p>${subtotal.toFixed(2)}</p>
               </div>
               <p className="text-xs text-center text-muted-foreground">Shipping and taxes calculated at checkout</p>
            </div>
            
            <div className="space-y-3">
              <Button asChild className="w-full bg-[#D65F5F] hover:bg-[#b54b4b] text-white h-12 text-base rounded-lg shadow-sm" onClick={onClose}>
                <Link to="/checkout">Proceed to Checkout</Link>
              </Button>
              <Button variant="outline" className="w-full h-12 text-base rounded-lg border-slate-200" onClick={onClose}>
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
