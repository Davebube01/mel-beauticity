import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Check, ChevronLeft, CreditCard, Truck, Package } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Checkout({ cartItems, onClearCart }) {
  const [step, setStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState('standard');
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  const shippingCost = shippingMethod === 'express' ? 12.99 : 0;
  const tax = subtotal * 0.08; // Approx 8% tax
  const total = subtotal + shippingCost + tax;

  const STEPS = [
    { id: 1, label: 'Contact & Shipping' },
    { id: 2, label: 'Delivery' },
    { id: 3, label: 'Payment' },
    { id: 4, label: 'Confirmation' },
  ];

  const handleNext = () => {
    if (step === 3) {
      onClearCart(); // Clear cart on successful order logic
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (step === 1) return;
    setStep(prev => prev - 1);
  };

  // Order Summary Component
  const OrderSummary = () => (
    <div className="bg-slate-50 p-6 rounded-lg h-fit space-y-6">
      <h3 className="font-serif font-bold text-lg">Order Summary</h3>
      <div className="space-y-4">
        {cartItems.map((item, idx) => (
          <div key={`${item.id}-${idx}`} className="flex gap-4">
            <div className="relative h-16 w-16 bg-white rounded border overflow-hidden shrink-0">
               <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
               <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                 {item.quantity || 1}
               </span>
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium">{item.name}</h4>
              <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
            </div>
            <p className="text-sm font-medium">${(item.price * (item.quantity || 1)).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div className="border-t pt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
      </div>
      <div className="border-t pt-4 flex justify-between items-center font-bold text-lg">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  );

  if (step === 4) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-2xl text-center space-y-8">
        {/* Progress Bar (Completed) */}
         <div className="flex items-center justify-center gap-4 mb-12">
            {STEPS.map((s, i) => (
              <React.Fragment key={s.id}>
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                     'bg-pink-500 text-white'
                  }`}>
                    {s.id === 4 ? 4 : <Check className="w-4 h-4" />}
                  </div>
                  <span className="text-xs font-medium text-pink-500">{s.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`h-[2px] w-12 sm:w-24 bg-pink-500`} />
                )}
              </React.Fragment>
            ))}
        </div>

        <div className="bg-slate-50 p-12 rounded-lg space-y-6">
           <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto text-pink-500">
             <Check className="w-8 h-8" />
           </div>
           <h1 className="text-3xl font-serif font-bold">Thank You for Your Order!</h1>
           <p className="text-muted-foreground">Your order has been placed successfully. You will receive a confirmation email shortly.</p>
           
           <div className="bg-white p-4 rounded border max-w-sm mx-auto">
             <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Order Number</p>
             <p className="font-mono font-bold text-lg">#ORD-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
           </div>

           <Button asChild className="bg-pink-500 hover:bg-pink-600 px-8">
             <Link to="/shop">Continue Shopping</Link>
           </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 mb-24">
      
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-2xl font-bold font-serif">GLOW</h1>
        <div className="text-sm text-muted-foreground flex items-center gap-1">
          <Check className="w-4 h-4" /> Secure Checkout
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center gap-4 mb-12 overflow-x-auto pb-4">
        {STEPS.map((s, i) => (
          <React.Fragment key={s.id}>
             <div className="flex flex-col items-center gap-2 min-w-[60px]">
               <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                 step >= s.id ? 'bg-pink-500 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'
               }`}>
                 {step > s.id ? <Check className="w-4 h-4" /> : s.id}
               </div>
               <span className={`text-xs font-medium whitespace-nowrap ${step >= s.id ? 'text-pink-500' : 'text-muted-foreground'}`}>
                 {s.label}
               </span>
             </div>
             {i < STEPS.length - 1 && (
               <div className={`h-[2px] w-12 sm:w-24 transition-colors ${step > s.id ? 'bg-pink-500' : 'bg-slate-200'}`} />
             )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {/* Main Form Area */}
        <div className="lg:col-span-2 space-y-8">
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
               <h2 className="text-xl font-bold font-serif">Contact & Shipping Information</h2>
               
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                   <label className="text-sm font-medium">First Name</label>
                   <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="John" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-medium">Last Name</label>
                   <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="Doe" />
                 </div>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-medium">Email</label>
                 <input type="email" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="john@example.com" />
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-medium">Phone Number</label>
                 <input type="tel" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="+1 (555) 000-0000" />
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-medium">Street Address</label>
                 <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="123 Main Street" />
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-medium">Apartment, suite, etc. (optional)</label>
                 <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="Apt 4B" />
               </div>

               <div className="grid grid-cols-3 gap-4">
                 <div className="space-y-2">
                   <label className="text-sm font-medium">City</label>
                   <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="New York" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-medium">State</label>
                   <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="NY" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-medium">ZIP Code</label>
                   <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="10001" />
                 </div>
               </div>
            </div>
          )}

          {step === 2 && (
             <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
               <h2 className="text-xl font-bold font-serif">Delivery Method</h2>
               
               <div className="space-y-4">
                  <div 
                    className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${shippingMethod === 'standard' ? 'border-pink-500 bg-pink-50/50 ring-1 ring-pink-500' : 'hover:bg-slate-50'}`}
                    onClick={() => setShippingMethod('standard')}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === 'standard' ? 'border-pink-500' : 'border-slate-300'}`}>
                        {shippingMethod === 'standard' && <div className="w-2 h-2 rounded-full bg-pink-500" />}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium">Standard Shipping</span>
                        <span className="text-sm text-muted-foreground">5-7 business days</span>
                      </div>
                    </div>
                    <span className="font-medium text-pink-600">Free</span>
                  </div>

                  <div 
                    className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${shippingMethod === 'express' ? 'border-pink-500 bg-pink-50/50 ring-1 ring-pink-500' : 'hover:bg-slate-50'}`}
                    onClick={() => setShippingMethod('express')}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === 'express' ? 'border-pink-500' : 'border-slate-300'}`}>
                        {shippingMethod === 'express' && <div className="w-2 h-2 rounded-full bg-pink-500" />}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium">Express Shipping</span>
                        <span className="text-sm text-muted-foreground">2-3 business days</span>
                      </div>
                    </div>
                    <span className="font-medium">$12.99</span>
                  </div>
               </div>
             </div>
          )}

          {step === 3 && (
             <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
               <h2 className="text-xl font-bold font-serif">Payment Details</h2>
               
               <div className="space-y-4 rounded-lg border p-6">
                 <div className="space-y-2">
                   <label className="text-sm font-medium">Card Number</label>
                   <div className="relative">
                     <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background pl-3 pr-10 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="1234 5678 9012 3456" />
                     <CreditCard className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground" />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-sm font-medium">Name on Card</label>
                   <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="John Doe" />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                     <label className="text-sm font-medium">Expiry Date</label>
                     <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="MM/YY" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-medium">CVC</label>
                     <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500/20 outline-none" placeholder="123" />
                   </div>
                 </div>
               </div>
             </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t mt-8">
            {step === 1 ? (
              <Button variant="ghost" asChild className="gap-2">
                <Link to="/shop"><ChevronLeft className="w-4 h-4" /> Back to Shop</Link>
              </Button>
            ) : (
              <Button variant="ghost" onClick={handleBack} className="gap-2">
                 <ChevronLeft className="w-4 h-4" /> Back
              </Button>
            )}

            <Button onClick={handleNext} className="bg-pink-500 hover:bg-pink-600 px-8 min-w-[150px]">
              {step === 3 ? 'Place Order' : 'Continue'}
            </Button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
