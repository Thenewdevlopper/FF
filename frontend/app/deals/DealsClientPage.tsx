"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { dealsData, DEALS_CATEGORIES } from '@/lib/deals-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Filter, Tag, LayoutGrid, Globe } from 'lucide-react';
import Link from 'next/link';

export default function DealsClientPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDeals = dealsData.filter(deal => {
    const matchesSearch = deal.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          deal.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || deal.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categoryList = (
    <div className="space-y-2">
      {DEALS_CATEGORIES.map(category => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${
            selectedCategory === category 
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/20 active:scale-95" 
              : "text-gray-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          <Tag className={`h-4 w-4 ${selectedCategory === category ? "text-white" : "text-purple-500"}`} />
          <span className="font-medium">{category}</span>
          {selectedCategory === category && (
            <div className="ml-auto h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          )}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="flex flex-col items-center mb-12 text-center">
          <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-1 flex items-center gap-2">
            <Globe className="h-4 w-4" /> Global Access - Instant Delivery
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Premium Digital Marketplace
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg px-4 italic">
            "Your trusted global destination for the best premium digital assets, tools, and subscriptions worldwide. No VPN Required."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block space-y-8 sticky top-24 self-start">
            <div className="glass-effect rounded-3xl p-6 border-purple-500/10">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                <LayoutGrid className="h-5 w-5 text-purple-500" />
                Categories
              </h2>
              <ScrollArea className="h-[calc(100vh-350px)] pr-4">
                {categoryList}
              </ScrollArea>
            </div>
            
            <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/20 rounded-3xl overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg text-white">Need Help?</CardTitle>
                <CardDescription className="text-gray-300">Contact our 24/7 global support team for any inquiries.</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/contact">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Contact Us</Button>
                </Link>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* Search and Mobile Filters */}
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative flex-grow w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  type="text" 
                  placeholder="Search assets, tools, games..." 
                  className="pl-12 h-14 bg-background/50 backdrop-blur-sm border-white/10 focus:ring-purple-500 rounded-2xl text-lg w-full text-white placeholder:text-gray-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Mobile Filter Trigger */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden h-14 w-full sm:w-auto px-6 rounded-2xl border-white/10 gap-2 font-semibold">
                    <Filter className="h-5 w-5 text-purple-500" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="bg-background border-white/10 text-white w-80">
                  <SheetHeader className="mb-8">
                    <SheetTitle className="text-2xl font-bold flex items-center gap-2 text-white">
                       <LayoutGrid className="h-6 w-6 text-purple-500" />
                       Categories
                    </SheetTitle>
                  </SheetHeader>
                  <ScrollArea className="h-[calc(100vh-150px)]">
                    {categoryList}
                  </ScrollArea>
                </SheetContent>
              </Sheet>
            </div>

            {/* Product Grid */}
            {filteredDeals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredDeals.map(deal => (
                  <Card key={deal.id} className="bg-background/20 backdrop-blur-md border-white/10 overflow-hidden hover:border-purple-500/50 transition-all group flex flex-col hover:shadow-2xl hover:shadow-purple-500/10">
                    <div className="relative h-48 w-full bg-white/5 p-8 flex items-center justify-center overflow-hidden">
                      <img 
                        src={deal.image} 
                        alt={`${deal.name} Logo`} 
                        className="h-full w-auto object-contain transition-transform duration-500 group-hover:scale-110" 
                      />
                      {deal.originalPrice && (
                        <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg z-10">
                          Save {Math.round((1 - parseFloat(deal.price.replace(/[^0-9.]/g, '')) / parseFloat(deal.originalPrice?.replace(/[^0-9.]/g, '') || '1')) * 100)}%
                        </div>
                      )}
                    </div>
                    
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start mb-1">
                        <Badge variant="secondary" className="bg-purple-500/10 text-purple-400 border-purple-500/20 text-[10px] px-2 py-0">
                          {deal.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg group-hover:text-purple-400 transition-colors line-clamp-1 text-white">
                        {deal.name}
                      </CardTitle>
                      <p className="text-sm text-gray-400 line-clamp-2 mt-2 leading-relaxed">
                          {deal.description}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="flex-grow flex flex-col justify-end mt-2">
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-2xl font-bold text-white">{deal.price}</span>
                        {deal.originalPrice && (
                          <span className="text-xs text-gray-500 line-through">{deal.originalPrice}</span>
                        )}
                      </div>
                      <Link href={`/deals/${deal.id}`} className="block">
                        <Button className="w-full h-11 bg-white/5 hover:bg-purple-600 text-white font-semibold rounded-xl transition-all group-hover:shadow-lg group-hover:shadow-purple-500/20">
                          View Details
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center glass-effect rounded-3xl">
                <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">No items found</h3>
                <p className="text-muted-foreground max-w-xs mx-auto mb-8">
                  Try adjusting your search or category filters.
                </p>
                <Button 
                  className="rounded-full px-8 bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
