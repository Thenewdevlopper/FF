"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BLOG_POSTS, BLOG_CATEGORIES } from '@/lib/blog-data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Calendar, 
  Clock, 
  User, 
  Filter, 
  ChevronRight,
  LayoutGrid,
  BookOpen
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

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const CategoryList = ({ className = "" }: { className?: string }) => (
    <div className={`space-y-1 ${className}`}>
      {BLOG_CATEGORIES.map((category) => (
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
                  Categories
                </h3>
                <CategoryList />
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-white/10">
                <h4 className="font-bold text-white mb-2">Newsletter</h4>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                  Get the latest AI insights and tools delivered to your inbox weekly.
                </p>
                <div className="space-y-2">
                  <Input 
                    placeholder="email@example.com" 
                    className="bg-black/20 border-white/10 h-10 text-xs"
                  />
                  <Button className="w-full h-10 bg-purple-600 hover:bg-purple-700 text-xs font-bold text-white shadow-lg shadow-purple-500/20">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Column */}
          <div className="flex-1 space-y-8">
            {/* Top Toolbar: Search & Mobile Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:max-w-md group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-purple-500 transition-colors" />
                <Input 
                  type="text" 
                  placeholder="Search articles..." 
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
                      Filter: {selectedCategory}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="bg-background border-r-white/10 w-80">
                    <SheetHeader className="mb-8">
                      <SheetTitle className="text-left flex items-center gap-2 text-white">
                        <LayoutGrid className="w-5 h-5 text-purple-500" />
                        Explore Categories
                      </SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="h-full pr-4 pb-20">
                      <CategoryList />
                    </ScrollArea>
                  </SheetContent>
                </Sheet>
              </div>

              <div className="hidden md:flex items-center gap-2 text-xs text-gray-500 font-medium bg-white/5 px-4 py-2 rounded-full border border-white/5">
                <BookOpen className="w-3.5 h-3.5" />
                Showing {filteredPosts.length} Articles
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <Link href={`/blog/${post.id}`} key={post.id} className="group h-full">
                  <Card className="bg-background/40 backdrop-blur-xl border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300 h-full flex flex-col group/card hover:shadow-2xl hover:shadow-purple-500/10">
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-purple-600 text-white border-none px-3 py-1 shadow-lg">
                          {post.category}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <Button className="bg-white text-black hover:bg-white/90 rounded-full font-bold">
                           Read Article
                         </Button>
                      </div>
                    </div>

                    <CardContent className="p-8 flex-1 flex flex-col">
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-medium">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold text-white mb-4 line-clamp-2 group-hover:text-purple-400 transition-colors tracking-tight">
                        {post.title}
                      </h2>

                      <p className="text-gray-400 text-sm mb-8 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                         <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                              <User className="w-4 h-4 text-purple-400" />
                            </div>
                            <span className="text-xs font-semibold text-gray-300">{post.author}</span>
                         </div>
                         <div className="flex gap-1.5">
                            {post.tags.slice(0, 2).map(tag => (
                              <span key={tag} className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">#{tag}</span>
                            ))}
                         </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}

              {filteredPosts.length === 0 && (
                <div className="col-span-full py-24 text-center glass-effect rounded-[3rem] border-white/5 bg-white/5">
                  <div className="h-20 w-20 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-10 h-10 text-purple-500/50" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2 italic">Ghost Town Here...</h2>
                  <p className="text-gray-400 max-w-sm mx-auto">
                    We couldn't find any articles matching your search. Try another category or different keywords!
                  </p>
                  <Button 
                    variant="link" 
                    className="mt-4 text-purple-500"
                    onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  >
                    Reset all filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
