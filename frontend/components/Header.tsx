"use client";

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <nav className="flex items-center justify-between border mx-4 max-md:w-full max-md:justify-between border-slate-700 px-6 py-4 rounded-full text-white text-sm bg-background/50 backdrop-blur-sm">
        {/* Logo */}
        <a href="/" className="relative flex items-center gap-2 font-bold text-lg min-w-[150px]">
          <div className="absolute top-1/2 -translate-y-1/2 -left-2">
            <img 
              src="/images/find-faster-ai-blog-logo-usa-without-bg.png" 
              alt="Find Faster Logo" 
              className="h-[6rem] w-auto max-w-none origin-left transition-transform hover:scale-105 duration-300" 
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 ml-7">
          <a href="/" className="relative overflow-hidden h-6 group">
            <span className="block group-hover:-translate-y-full transition-transform duration-300">Home</span>
            <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Home</span>
          </a>
          <a href="/tools" className="relative overflow-hidden h-6 group">
            <span className="block group-hover:-translate-y-full transition-transform duration-300">Tools</span>
            <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Tools</span>
          </a>
          <a href="/blog" className="relative overflow-hidden h-6 group">
            <span className="block group-hover:-translate-y-full transition-transform duration-300">Blog</span>
            <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Blog</span>
          </a>
          <a href="/deals" className="relative overflow-hidden h-6 group">
            <span className="block group-hover:-translate-y-full transition-transform duration-300">Deals</span>
            <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Deals</span>
          </a>
          <a href="/best-tools" className="relative overflow-hidden h-6 group">
            <span className="block group-hover:-translate-y-full transition-transform duration-300">Best Tools</span>
            <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Best Tools</span>
          </a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden ml-14 md:flex items-center gap-4">
          <Link href="/contact">
            <button className="border border-slate-600 hover:bg-slate-800 px-4 py-2 rounded-full text-sm font-medium transition">
              Contact
            </button>
          </Link>
          <Link href="/blog">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm font-medium transition shadow-lg shadow-purple-500/30">
              Get Started
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-400 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-md border-b border-white/10 flex flex-col items-center gap-4 py-4">
          <a href="/" className="hover:text-purple-400 transition">Home</a>
          <a href="/tools" className="hover:text-purple-400 transition">Tools</a>
          <a href="/blog" className="hover:text-purple-400 transition">Blog</a>
          <a href="/best-tools" className="hover:text-purple-400 transition">Best Tools</a>
          <Link href="/contact">
            <button className="border border-slate-600 hover:bg-slate-800 px-4 py-2 rounded-full text-sm font-medium transition">
              Contact
            </button>
          </Link>
          <Link href="/blog">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm font-medium transition">
              Get Started
            </button>
          </Link>
        </div>
      )}
    </header>
  );
}
