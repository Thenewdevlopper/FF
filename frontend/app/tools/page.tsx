"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { toolsData, TOOLS_CATEGORIES } from '@/lib/tools-data';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  LayoutGrid, 
  Info,
  ArrowUpRight,
  TrendingUp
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

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTools = toolsData.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const CategoryList = ({ className = "" }: { className?: string }) => (
    <div className={`space-y-1 ${className}`}>
      {TOOLS_CATEGORIES.map((category) => (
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
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Desktop Sidebar (Sticky) */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <LayoutGrid className="w-5 h-5 text-purple-500" />
                  Tool Categories
                </h3>
                <CategoryList />
              </div>

              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                 <div className="flex items-center gap-2 text-yellow-500">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-bold uppercase tracking-wider">Top Pick</span>
                 </div>
                 <h4 className="font-bold text-white leading-tight">Master AI Tooling In 2024</h4>
                 <p className="text-xs text-gray-400 leading-relaxed">
                   Check out our latest deep dive on how to automate your creative workflow.
                 </p>
                 <Link href="/blog/coding-assistants" className="block">
                   <Button variant="link" className="p-0 h-auto text-purple-400 text-xs font-bold gap-1">
                     Read Guide <ArrowUpRight className="w-3 h-3" />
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
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
                <Input 
                  type="text" 
                  placeholder="Search for tools, features, or tutorials..." 
                  className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:ring-purple-500 transition-all text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Mobile Category Trigger */}
              <div className="lg:hidden w-full md:w-auto">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="w-full md:w-auto h-14 rounded-2xl border-white/10 bg-white/5 gap-2 px-6">
                      <Filter className="w-5 h-5" />
                      Categories: {selectedCategory}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="bg-background border-r-white/10 w-80">
                    <SheetHeader className="mb-8">
                      <SheetTitle className="text-left flex items-center gap-2 text-white">
                        <LayoutGrid className="w-5 h-5 text-purple-500" />
                        Explore Tools
                      </SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="h-full pr-4 pb-20">
                      <CategoryList />
                    </ScrollArea>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Tools Grid */}
            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredTools.map(tool => (
                  <Card key={tool.id} className="bg-background/40 backdrop-blur-xl border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300 group flex flex-col hover:shadow-2xl hover:shadow-purple-500/10">
                    <CardHeader className="pb-4 space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="h-14 w-14 rounded-2xl bg-white/5 p-3 flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:border-purple-500/50 transition-all duration-300">
                          <img src={tool.image} alt={tool.name} className="h-full w-full object-contain" />
                        </div>
                        <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                          {tool.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl group-hover:text-purple-400 transition-colors tracking-tight font-bold">
                        {tool.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
                        {tool.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="pt-4 border-t border-white/5 mt-auto bg-white/5">
                      <Link href={`/tools/${tool.id}`} className="w-full">
                        <Button className="w-full bg-transparent hover:bg-purple-600 text-white font-bold transition-all rounded-xl h-11 border border-white/10 hover:border-purple-600 shadow-md">
                          Learn More
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center glass-effect rounded-[3rem] border-white/5 bg-white/5">
                <div className="h-20 w-20 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-purple-500/50" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2 italic">Nothing Found...</h2>
                <p className="text-gray-400 max-w-sm mx-auto">
                  We don't have any tools in the "{selectedCategory}" category matching your search.
                </p>
                <Button 
                  variant="link" 
                  className="mt-4 text-purple-500"
                  onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                >
                  Clear all filters
                </Button>
              </div>
            )}

            {/* Empty State Banner */}
            <div className="mt-12 p-10 rounded-[2.5rem] bg-gradient-to-br from-purple-600/10 to-transparent border border-purple-500/20 flex flex-col md:flex-row items-center gap-8">
               <div className="h-16 w-16 rounded-3xl bg-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
                  <Info className="h-8 w-8 text-white" />
               </div>
               <div className="space-y-2 text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">Can't find what you're looking for?</h3>
                  <p className="text-sm text-gray-400 max-w-xl">
                    Our team is constantly testing new tools. If you have a specific tool you want us to review, send us a message!
                  </p>
               </div>
               <Link href="/contact">
               <Button className="md:ml-auto rounded-2xl h-14 px-8 bg-white text-black hover:bg-white/90 font-bold whitespace-nowrap">
                  Contact Us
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
