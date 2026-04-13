"use client";

import { Award, ArrowRight, Sword, Swords } from 'lucide-react';
import Link from 'next/link';
import { comparisonsData } from '@/lib/best-tools-data';

export default function ToolsComparison() {
  // Take the most recent 2-3 comparisons for the home page
  const latestComparisons = comparisonsData.slice(0, 2);

  return (
    <section id="tools" className="py-24 bg-background relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
              <Sword className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">The Boxing Ring</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white italic uppercase tracking-tighter">
              Battle of the <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Premium Tools</span>
            </h2>
            <p className="text-gray-400 mt-4 text-lg">
              We take the world's most powerful tools and put them head-to-head in our lab. 
              Only one walks away with the title.
            </p>
          </div>
          <Link href="/best-tools">
            <button className="group flex items-center gap-2 text-purple-400 font-bold uppercase italic hover:text-purple-300 transition-colors">
              Enter the Arena
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {latestComparisons.map((battle) => (
            <Link href={`/best-tools/${battle.id}`} key={battle.id} className="group">
              <div className="relative h-full bg-white/5 border border-white/10 rounded-[2.5rem] p-8 hover:border-purple-500/30 transition-all duration-500 hover:bg-white/[0.07] overflow-hidden">
                {/* Winner Badge (Top Left) */}
                <div className="absolute top-6 left-6 z-20">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                    <Award className="w-3 h-3 text-purple-400" />
                    <span className="text-[10px] font-bold text-purple-400 uppercase">Verdict Ready</span>
                  </div>
                </div>

                {/* Matchup Layout */}
                <div className="flex flex-col h-full justify-between">
                  <div className="flex items-center justify-between gap-4 mb-8 pt-8">
                    {/* Tool A */}
                    <div className="flex flex-col items-center text-center space-y-3 flex-1">
                      <div className="w-20 h-20 rounded-2xl bg-white/5 p-4 border border-white/10 group-hover:border-purple-500/30 transition-colors flex items-center justify-center overflow-hidden">
                        <img src={battle.toolA.logo} alt={battle.toolA.name} className="max-w-full max-h-full object-contain" />
                      </div>
                      <span className="text-sm font-black text-white uppercase italic">{battle.toolA.name}</span>
                    </div>

                    {/* VS — Swords icon (matches best-tools page) */}
                    <div className="flex flex-col items-center gap-2 shrink-0">
                      <div className="h-16 w-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30 ring-8 ring-orange-500/10 group-hover:scale-110 transition-transform">
                        <Swords className="h-8 w-8 text-black" />
                      </div>
                      <span className="text-[10px] font-black italic text-orange-500 border border-orange-500/30 bg-orange-500/10 px-2 py-0.5 rounded-full">VS</span>
                    </div>

                    {/* Tool B */}
                    <div className="flex flex-col items-center text-center space-y-3 flex-1">
                      <div className="w-20 h-20 rounded-2xl bg-white/5 p-4 border border-white/10 group-hover:border-purple-500/30 transition-colors flex items-center justify-center overflow-hidden">
                        <img src={battle.toolB.logo} alt={battle.toolB.name} className="max-w-full max-h-full object-contain" />
                      </div>
                      <span className="text-sm font-black text-white uppercase italic">{battle.toolB.name}</span>
                    </div>
                  </div>

                  {/* Battle Title & Info */}
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-black text-white italic uppercase leading-none group-hover:text-purple-400 transition-colors">
                      {battle.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                       {battle.verdict}
                    </p>
                    <div className="pt-4 flex items-center justify-center gap-4">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-3 py-1 rounded-full border border-white/5">
                        {battle.category}
                      </span>
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-3 py-1 rounded-full border border-white/5">
                        Lab Tested
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom View Battle Button (Mobile friendly) */}
                <div className="mt-8">
                   <div className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-center font-black uppercase text-xs italic group-hover:bg-purple-600 group-hover:text-white transition-all">
                      View Full Battle Results
                   </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
