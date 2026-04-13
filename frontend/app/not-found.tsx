"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center p-4 lg:p-12 relative overflow-hidden">

        {/* Subtle Background Glow similar to the Deals page */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[400px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="container relative mx-auto text-center z-10 glass-effect p-8 lg:p-16 rounded-[3rem] border border-white/5 max-w-4xl shadow-2xl shadow-purple-500/5">

          <div className="flex flex-col items-center gap-6 mb-12">
            <span className="inline-flex items-center rounded-full border border-purple-500/20 bg-purple-500/10 px-6 py-2 text-sm font-bold text-purple-400 uppercase tracking-widest shadow-inner">
              404 • Page Missing
            </span>

            {/* Massive Brand Logo */}
            <div className="relative group flex justify-center items-center h-48 sm:h-64 w-full">
              <img
                src="/images/find-faster-ai-blog-logo-usa-without-bg.png"
                alt="Find Faster Logo"
                className="h-full w-auto max-w-full object-contain drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-transparent ring-1 ring-white/5 rounded-full scale-150 animate-ping opacity-20 duration-1000" />
            </div>
          </div>

          <h1 className="text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white mb-6">
            Looks like you're{" "}
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              lost.
            </span>
          </h1>

          <p className="text-gray-400 max-w-xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic mb-12">
            "The digital asset you're looking for doesn't exist or has been moved to a new division."
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Button
              variant="outline"
              className="h-14 w-full sm:w-auto px-8 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 hover:border-purple-500/30 text-white font-bold transition-all active:scale-95 group"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform text-purple-400" />
              Go Back
            </Button>

            <Link href="/">
              <Button className="h-14 w-full sm:w-auto px-8 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl shadow-lg shadow-purple-500/30 transition-all active:scale-95 group">
                <Home className="mr-2 h-5 w-5 group-hover:-translate-y-1 transition-transform" />
                Return Home
              </Button>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
