import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-background to-background pointer-events-none" />
      
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 w-fit">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Discover Premium Tools</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Find Your Perfect
                <span className="block bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                  AI & Tech Tool
                </span>
              </h1>
              <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                Compare tools, read in-depth guides, discover exclusive deals, and find the best software for your workflow. All in one place.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/best-tools">
                <button className="group w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50">
                  Explore Tools
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/blog">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-purple-500/50 hover:border-purple-400 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-purple-500/10">
                  Read Blog
                </button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div>
                <p className="text-2xl font-bold text-purple-400">500+</p>
                <p className="text-sm text-gray-500">Tools Compared</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-400">50+</p>
                <p className="text-sm text-gray-500">In-Depth Guides</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-400">100+</p>
                <p className="text-sm text-gray-500">Active Deals</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/product_hero_1_30bfba9a.png"
                alt="AI Dashboard"
                className="w-full rounded-2xl shadow-2xl shadow-purple-500/20 border border-purple-500/20"
              />
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent rounded-2xl blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
