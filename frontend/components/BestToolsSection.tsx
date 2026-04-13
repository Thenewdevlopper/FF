"use client";

import { Award, CheckCircle, ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';
import { toolsData } from '@/lib/tools-data';

export default function BestToolsSection() {
  // Take the first 3 tools from the global tools data
  const topTools = toolsData.slice(0, 3).map((tool, index) => ({
    ...tool,
    rank: index + 1,
    tagline: index === 0 ? "The World's Favorite AI" : index === 1 ? "The Design Standard" : "The Core of Dev Workflow",
    highlights: tool.packages[0]?.features.slice(0, 3) || ["Premium Features", "Free Updates", "Expert Support"],
    rating: 4.5 + (Math.random() * 0.4) // Mock rating for visual appeal
  }));

  return (
    <section id="best" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
            <Award className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-bold text-purple-300 uppercase tracking-widest">Our Top Recommendations</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white italic uppercase tracking-tighter">
            Best <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Tools Available</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-4">
            Our expert-curated selection of the most powerful and innovative tools that are transforming how people work.
          </p>
        </div>

        {/* Best Tools Cards */}
        <div className="space-y-8">
          {topTools.map(tool => (
            <div
              key={tool.id}
              className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-8 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 overflow-hidden"
            >
              {/* Rank Badge */}
              <div className="absolute top-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center font-black text-white text-xl shadow-lg border-2 border-white/10">
                #{tool.rank}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left: Logo and Basic Info (col-span-3) */}
                <div className="lg:col-span-3 space-y-4 text-center lg:text-left">
                  <div className="w-24 h-24 mx-auto lg:mx-0 rounded-2xl bg-white/5 p-4 border border-white/10 group-hover:border-purple-500/30 transition-colors flex items-center justify-center">
                    <img src={tool.image} alt={tool.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white italic uppercase">{tool.name}</h3>
                    <p className="text-purple-400 font-bold text-xs uppercase tracking-widest">{tool.tagline}</p>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2 pt-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[10px] font-bold text-purple-300 uppercase">
                      {tool.category}
                    </span>
                    <span className="text-yellow-400 font-black text-sm">{tool.rating.toFixed(1)}★</span>
                  </div>
                </div>

                {/* Middle: Description (col-span-1 lg:col-span-5) */}
                <div className="lg:col-span-5">
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {tool.description}
                  </p>
                </div>

                {/* Right: Highlights and CTA (col-span-1 lg:col-span-4) */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                       <Zap className="w-3 h-3 text-purple-400" />
                       Key Capabilities
                    </h4>
                    <ul className="space-y-2">
                      {tool.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs text-gray-400">
                          <CheckCircle className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={`/tools/${tool.id}`} className="block">
                    <button className="w-full inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-purple-600 hover:text-white transition-all duration-300 font-black uppercase text-xs italic py-4 rounded-xl shadow-lg shadow-purple-500/10">
                      Explore Tool Profile
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-br from-purple-900/40 via-purple-600/10 to-transparent border border-purple-500/30 rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full translate-x-[-20%] translate-y-[-20%]" />
          <div className="relative z-10">
            <h3 className="text-3xl font-black text-white italic uppercase tracking-tight mb-4">
              Ready to Upgrade Your Workflow?
            </h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Explore our full directory of AI-powered tools and find the perfect solutions for your creative or professional projects.
            </p>
            <Link href="/tools">
              <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-10 py-5 rounded-full font-black uppercase text-xs italic transition-all duration-300 shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95">
                Explore Full Directory
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
