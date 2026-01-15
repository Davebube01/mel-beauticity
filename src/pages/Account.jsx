import React, { useState } from 'react'; // Added useState
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Package, Heart, Settings, LogOut, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Account() {
  const [isLogin, setIsLogin] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('orders');

  const handleSignIn = () => {
    setIsSignedIn(true);
  };

  const MOCK_ORDERS = [
    { id: 'ORD-ABC123', date: '1/15/2024', items: 3, price: 126.00, status: 'Delivered', statusColor: 'bg-pink-100 text-pink-700' },
    { id: 'ORD-DEF456', date: '1/10/2024', items: 1, price: 48.00, status: 'Shipped', statusColor: 'bg-slate-100 text-slate-700' },
    { id: 'ORD-GHI789', date: '1/5/2024', items: 2, price: 94.00, status: 'Processing', statusColor: 'bg-amber-100 text-amber-700' },
  ];

  if (isSignedIn) {
    return (
      <div className="container mx-auto px-4 py-8 md:px-6 min-h-[80vh]">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
             <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-xl font-serif text-slate-600">
               JD
             </div>
             <div>
               <h1 className="text-2xl font-serif font-bold">Welcome back, Jane</h1>
               <p className="text-muted-foreground">jane.doe@example.com</p>
             </div>
          </div>
          <Button variant="ghost" className="gap-2" onClick={() => setIsSignedIn(false)}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto border-b mb-8 justify-center">
          {[
            { id: 'orders', label: 'Orders', icon: Package },
            { id: 'favorites', label: 'Favorites', icon: Heart },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'orders' && (
          <div className="space-y-6 max-w-2xl mx-auto">
            <h2 className="text-xl font-bold font-serif">Order History</h2>
            <div className="space-y-4">
              {MOCK_ORDERS.map((order) => (
                <div key={order.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded bg-slate-100 flex items-center justify-center">
                      <Package className="h-5 w-5 text-slate-500" />
                    </div>
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.date} • {order.items} items</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="text-right">
                      <p className="font-medium">${order.price.toFixed(2)}</p>
                      <span className={`inline-block px-2 py-0.5 text-xs rounded-full ${order.statusColor}`}>
                        {order.status}
                      </span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
           <div className="text-center py-12 max-w-2xl mx-auto">
             <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
               <Heart className="h-8 w-8 text-slate-400" />
             </div>
             <h3 className="text-lg font-medium mb-2">No favorites yet</h3>
             <p className="text-muted-foreground mb-4">Save items you love to your favorites list.</p>
             <Button asChild>
               <Link to="/shop">Start Shopping</Link>
             </Button>
           </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl rounded-lg mx-auto bg-pink-50/50 p-6 border border-pink-200">
            <h2 className="text-xl font-bold font-serif mb-6">Account Settings</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium">First Name</label>
                  <input type="text" defaultValue="Jane" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <input type="text" defaultValue="Doe" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
              </div>
              
              <div className="grid gap-2">
                <label className="text-sm font-medium">Email</label>
                <input type="email" defaultValue="jane.doe@example.com" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>

              <div className="grid gap-2">
                <label className="text-sm font-medium">Phone</label>
                <input type="tel" defaultValue="+1 (555) 123-4567" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>

              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[140px] cursor-pointer">Save Changes</Button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-serif text-center">
            {isLogin ? 'Welcome Back' : 'Create an Account'}
          </CardTitle>
          <CardDescription className="text-center">
            {isLogin 
              ? 'Enter your email to sign in to your account' 
              : 'Enter your email below to create your account'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isLogin && (
             <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium leading-none">Name</label>
              <input 
                id="name" 
                type="text" 
                placeholder="John Doe"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          )}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium leading-none">Email</label>
            <input 
              id="email" 
              type="email" 
              placeholder="m@example.com"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium leading-none">Password</label>
              {isLogin && (
                <a href="#" className="text-xs text-muted-foreground underline-offset-4 hover:underline">
                  Forgot password?
                </a>
              )}
            </div>
            <input 
              id="password" 
              type="password"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" size="lg" onClick={handleSignIn}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </Button>
          <div className="text-center text-sm text-muted-foreground">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              className="font-medium text-primary underline-offset-4 hover:underline"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'Create one' : 'Sign in'}
            </button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
