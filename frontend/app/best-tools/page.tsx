"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { comparisonsData, BEST_TOOLS_CATEGORIES } from '@/lib/best-tools-data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Swords, 
  Trophy, 
  ChevronRight, 
  LayoutGrid, 
  Filter, 
  Info,
  TrendingUp,
  Zap
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from 'next/link';

export default function BestToolsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredComparisons = comparisonsData.filter(comp => {
    const matchesSearch = comp.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          comp.toolA.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          comp.toolB.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || comp.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const CategoryList = ({ className = "" }: { className?: string }) => (
    <div className={`space-y-1 ${className}`}>
      {BEST_TOOLS_CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center justify-between group ${
            selectedCategory === category
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/20"
              : "text-gray-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          <span className="text-sm font-medium">{category}</span>
          <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
            selectedCategory === category ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
          }`} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.1),transparent_70%)]" />
        <div className="container relative mx-auto px-4 text-center space-y-6">
          <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20 px-4 py-1 text-xs uppercase tracking-[0.2em] font-black">
            The Boxing Ring
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase">
            Best Tools: <span className="text-orange-500">The Fight</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg font-medium">
            "We put the world's most popular tools head-to-head in our lab. Here are the honest, unbiased results."
          </p>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Desktop Sidebar (Sticky) */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 italic">
                  <LayoutGrid className="w-5 h-5 text-purple-500" />
                  Divisions
                </h3>
                <CategoryList />
              </div>

              <div className="p-6 rounded-3xl bg-orange-500/5 border border-orange-500/20 space-y-4">
                 <div className="flex items-center gap-2 text-orange-500">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Weight Class</span>
                 </div>
                 <h4 className="font-bold text-white text-sm">Heavyweight Battles</h4>
                 <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                   Explore our most intense comparisons where industry giants clash for the title.
                 </p>
                 <Link href="/best-tools/claude-vs-chatgpt">
                   <Button variant="link" className="p-0 h-auto text-orange-500 text-[10px] font-black uppercase tracking-widest gap-1">
                     View Rankings <ChevronRight className="w-3 h-3" />
                   </Button>
                 </Link>
              </div>
            </div>
          </aside>

          {/* Main Content Column */}
          <div className="flex-1 space-y-8">
            {/* Top Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:max-w-md group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                <Input 
                  type="text" 
                  placeholder="Search matchups (e.g. ChatGPT vs...)" 
                  className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:ring-orange-500 transition-all text-sm italic"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Mobile Category Trigger */}
              <div className="lg:hidden w-full md:w-auto">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full md:w-auto h-14 rounded-2xl border-white/10 bg-white/5 gap-2 px-6 font-bold uppercase tracking-widest text-xs italic">
                      <Filter className="w-4 h-4" />
                      Division: {selectedCategory}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="bg-background border-r-white/10 w-80">
                    <SheetHeader className="mb-8">
                      <SheetTitle className="text-left flex items-center gap-2 text-white italic">
                        <LayoutGrid className="w-5 h-5 text-purple-500" />
                        Matchup Divisions
                      </SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="h-full pr-4 pb-20">
                      <CategoryList />
                    </ScrollArea>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Comparisons Grid */}
            {filteredComparisons.length > 0 ? (
              <div className="grid grid-cols-1 gap-8">
                {filteredComparisons.map(comparison => (
                  <Link href={`/best-tools/${comparison.id}`} key={comparison.id}>
                    <Card className="group relative bg-background/40 backdrop-blur-xl border-white/10 hover:border-orange-500/50 transition-all duration-500 overflow-hidden rounded-[2.5rem] hover:shadow-2xl hover:shadow-orange-500/10">
                      {/* Decorative background element */}
                      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-3xl -mr-32 -mt-32 group-hover:bg-orange-500/10 transition-all duration-500" />
                      
                      <CardContent className="p-8 md:p-12 relative flex flex-col md:flex-row items-center gap-12">
                        {/* Tool A */}
                        <div className="flex-1 text-center md:text-right space-y-4">
                          <div className="h-20 w-20 bg-white/5 rounded-2xl p-4 mx-auto md:ml-auto md:mr-0 border border-white/5 group-hover:border-orange-500/30 transition-all">
                            <img src={comparison.toolA.logo} alt={comparison.toolA.name} className="h-full w-full object-contain" />
                          </div>
                          <h3 className="text-xl font-black text-white italic">{comparison.toolA.name}</h3>
                          <p className="text-xs text-gray-500 font-medium line-clamp-2">{comparison.toolA.description}</p>
                        </div>

                        {/* VS Section */}
                        <div className="flex flex-col items-center gap-4">
                          <div className="h-16 w-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 ring-8 ring-orange-500/10 group-hover:scale-110 transition-transform">
                            <Swords className="h-8 w-8 text-black" />
                          </div>
                          <Badge variant="outline" className="bg-orange-500/10 text-orange-500 border-orange-500/20 font-black italic">
                            VS
                          </Badge>
                        </div>

                        {/* Tool B */}
                        <div className="flex-1 text-center md:text-left space-y-4">
                          <div className="h-20 w-20 bg-white/5 rounded-2xl p-4 mx-auto md:mr-auto md:ml-0 border border-white/5 group-hover:border-orange-500/30 transition-all">
                            <img src={comparison.toolB.logo} alt={comparison.toolB.name} className="h-full w-full object-contain" />
                          </div>
                          <h3 className="text-xl font-black text-white italic">{comparison.toolB.name}</h3>
                          <p className="text-xs text-gray-500 font-medium line-clamp-2">{comparison.toolB.description}</p>
                        </div>

                        {/* Winner/CTA Section (Desktop Only) */}
                        <div className="hidden xl:flex flex-col items-center gap-6 pl-12 border-l border-white/5">
                           <div className="text-center">
                              <p className="text-[10px] uppercase tracking-widest font-black text-gray-500 mb-2">Decision</p>
                              <div className="flex items-center gap-2 text-green-500">
                                 <Trophy className="w-4 h-4" />
                                 <span className="text-sm font-black italic uppercase">Verdict Ready</span>
                              </div>
                           </div>
                           <Button className="bg-orange-500 hover:bg-purple-600 text-black hover:text-white font-black uppercase text-xs px-8 h-12 rounded-xl italic transition-all duration-300">
                              View Battle
                           </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center glass-effect rounded-[3rem] border-white/5 bg-white/5">
                <div className="h-20 w-20 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Swords className="w-10 h-10 text-orange-500/50" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2 italic">No Heavyweights Here...</h2>
                <p className="text-gray-400 max-w-sm mx-auto">
                  We haven't indexed any comparisons in the "{selectedCategory}" division yet. Check back soon for more battles!
                </p>
                <Button 
                  variant="link" 
                  className="mt-4 text-orange-500 font-bold italic"
                  onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                >
                  Return to all divisions
                </Button>
              </div>
            )}

            {/* Bottom Info Banner */}
            <div className="p-8 rounded-[2.5rem] bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/20 flex flex-col md:flex-row items-center gap-6">
               <div className="h-12 w-12 rounded-2xl bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <Zap className="h-6 w-6 text-black" />
               </div>
               <div className="text-center md:text-left">
                  <p className="text-white font-bold italic">Request a Matchup</p>
                  <p className="text-xs text-gray-400">Want us to test two tools head-to-head? Let us know in the lab.</p>
               </div>
               <Link href="/contact">
               <Button className="md:ml-auto h-12 px-8 bg-white text-black hover:bg-purple-600 hover:text-white font-black uppercase text-xs italic rounded-xl transition-all duration-300">
                  Contact The Lab
               </Button>
               </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
