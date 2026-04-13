"use client";

import { use } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { comparisonsData } from '@/lib/best-tools-data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Swords, Trophy, Info, ChevronLeft, Quote, Terminal, Zap, MessageSquare, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function ComparisonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const comparison = comparisonsData.find(c => c.id === id);

  if (!comparison) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="container mx-auto px-4 py-12 text-white">
          <Link href="/best-tools" className="inline-flex items-center text-sm text-gray-400 hover:text-orange-500 mb-8 transition-colors text-orange-500">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Comparisons
          </Link>

          {/* The Boxing Ring Header */}
          <div className="relative glass-effect rounded-[3rem] p-8 md:p-12 border-orange-500/20 mb-12 overflow-hidden bg-white/5">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
            
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
              {/* Tool A */}
              <div className="flex flex-col items-center text-center space-y-4 flex-1">
                <div className="h-32 w-32 md:h-40 md:w-40 rounded-[2.5rem] bg-white/5 p-8 flex items-center justify-center border-2 border-white/10 shadow-2xl shadow-purple-500/10 scale-105">
                  <img src={comparison.toolA.logo} alt={comparison.toolA.name} className="h-full w-full object-contain" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white uppercase italic">{comparison.toolA.name}</h2>
                <p className="text-gray-400 text-sm max-w-xs">{comparison.toolA.description}</p>
              </div>

              {/* VS CENTER */}
              <div className="flex flex-col items-center gap-4">
                <div className="h-20 w-20 flex items-center justify-center bg-orange-600 rounded-full shadow-2xl shadow-orange-500/50 border-4 border-background z-20 animate-pulse">
                  <Swords className="h-10 w-10 text-white" />
                </div>
                <Badge variant="outline" className="border-orange-500/50 text-orange-500 font-mono text-lg px-6 py-1 rounded-full uppercase tracking-widest italic">
                  Versus
                </Badge>
              </div>

              {/* Tool B */}
              <div className="flex flex-col items-center text-center space-y-4 flex-1">
                <div className="h-32 w-32 md:h-40 md:w-40 rounded-[2.5rem] bg-white/5 p-8 flex items-center justify-center border-2 border-white/10 shadow-2xl shadow-blue-500/10 scale-105">
                  <img src={comparison.toolB.logo} alt={comparison.toolB.name} className="h-full w-full object-contain" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white uppercase italic">{comparison.toolB.name}</h2>
                <p className="text-gray-400 text-sm max-w-xs">{comparison.toolB.description}</p>
              </div>
            </div>

            <div className="mt-12 text-center">
               <h1 className="text-3xl md:text-5xl font-black text-white max-w-4xl mx-auto leading-tight italic uppercase">
                 {comparison.title}
               </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Case Study */}
            <div className="lg:col-span-2 space-y-16">
              {/* The Scorecard Section */}
              <section className="space-y-8">
                <h3 className="text-2xl font-bold flex items-center gap-3 text-white border-l-4 border-orange-500 pl-4 uppercase tracking-tighter italic">
                  The Lab Results
                </h3>
                
                <div className="space-y-10">
                  {comparison.criteria.map((item, index) => (
                    <div key={index} className="space-y-4 bg-white/5 p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
                      <div className="flex justify-between items-end mb-2">
                         <h4 className="text-lg font-bold text-white uppercase italic">{item.label}</h4>
                         <div className="flex items-center gap-4">
                           <div className="text-right">
                             <span className="text-[10px] text-purple-400 font-black block uppercase tracking-widest">Tool A</span>
                             <span className="text-xl font-black text-white">{item.scoreA}/10</span>
                           </div>
                           <div className="h-8 w-px bg-white/10" />
                           <div className="text-right">
                             <span className="text-[10px] text-blue-400 font-black block uppercase tracking-widest">Tool B</span>
                             <span className="text-xl font-black text-white">{item.scoreB}/10</span>
                           </div>
                         </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 h-2 shadow-inner">
                        <div className="relative overflow-hidden rounded-full bg-white/5">
                          <div 
                            className="absolute right-0 top-0 bottom-0 bg-gradient-to-l from-purple-500 to-purple-800 transition-all duration-1000" 
                            style={{ width: `${item.scoreA * 10}%` }}
                          />
                        </div>
                        <div className="relative overflow-hidden rounded-full bg-white/5">
                          <div 
                            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-blue-500 to-blue-800 transition-all duration-1000" 
                            style={{ width: `${item.scoreB * 10}%` }}
                          />
                        </div>
                      </div>

                      <p className="text-gray-400 text-sm italic leading-relaxed pt-2">
                        <Quote className="h-4 w-4 text-orange-500/50 mb-1 inline mr-2" />
                        {item.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Real-World Case Study Section */}
              <section className="space-y-8 pb-12">
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-purple-500 pl-4">
                   <h3 className="text-2xl font-bold text-white uppercase tracking-tighter italic">
                     Real-World Test Case
                   </h3>
                   <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-1 self-start md:self-auto uppercase font-black text-[10px] tracking-widest">
                     Actual Performance Data
                   </Badge>
                 </div>

                 <Card className="bg-background/40 backdrop-blur-xl border-white/10 rounded-[2.5rem] overflow-hidden">
                   <div className="p-6 md:p-8 space-y-8">
                     {/* The Prompt */}
                     <div className="space-y-4">
                       <div className="flex items-center gap-2 text-purple-400 font-black text-[10px] uppercase tracking-widest">
                         <MessageSquare className="h-4 w-4" />
                         The Experimental Prompt
                       </div>
                       <div className="bg-white/5 p-6 rounded-2xl border border-white/5 font-mono text-sm leading-relaxed text-gray-300">
                         {comparison.caseStudy.prompt}
                       </div>
                     </div>

                     {/* Head to Head Responses */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                       <div className="absolute hidden md:flex left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
                       
                       {/* Response A */}
                       <div className="space-y-6">
                         <div className="flex items-center justify-between">
                           <div className="flex items-center gap-2">
                              <img src={comparison.toolA.logo} alt="" className="h-6 w-6 object-contain" />
                              <span className="font-black text-xs text-white uppercase italic">{comparison.toolA.name}</span>
                           </div>
                           <div className="flex items-center gap-1.5 text-[10px] font-black text-green-400">
                             <Zap className="h-3 w-3" />
                             {comparison.caseStudy.speedA}
                           </div>
                         </div>
                         <div className="bg-purple-500/5 p-6 rounded-2xl border border-purple-500/10 min-h-[200px] relative overflow-hidden group">
                           <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                              <CheckCircle2 className="h-5 w-5 text-purple-400" />
                           </div>
                           <p className="text-xs text-gray-400 leading-relaxed font-medium">
                             {comparison.caseStudy.responseA}
                           </p>
                         </div>
                       </div>

                       {/* Response B */}
                       <div className="space-y-6">
                         <div className="flex items-center justify-between">
                           <div className="flex items-center gap-2">
                              <img src={comparison.toolB.logo} alt="" className="h-6 w-6 object-contain" />
                              <span className="font-black text-xs text-white uppercase italic">{comparison.toolB.name}</span>
                           </div>
                           <div className="flex items-center gap-1.5 text-[10px] font-black text-orange-400">
                             <Zap className="h-3 w-3" />
                             {comparison.caseStudy.speedB}
                           </div>
                         </div>
                         <div className="bg-blue-500/5 p-6 rounded-2xl border border-blue-500/10 min-h-[200px] relative overflow-hidden group">
                           <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                              <CheckCircle2 className="h-5 w-5 text-blue-400" />
                           </div>
                           <p className="text-xs text-gray-400 leading-relaxed font-medium">
                             {comparison.caseStudy.responseB}
                           </p>
                         </div>
                       </div>
                     </div>

                     {/* Insights Footer */}
                     <div className="pt-6 border-t border-white/5 flex items-start gap-4">
                        <div className="h-10 w-10 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0 animate-pulse">
                           <Terminal className="h-5 w-5 text-orange-500" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-black text-white uppercase tracking-widest italic">Technician's Note</h4>
                          <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                            This test was conducted under controlled network conditions. Note how the complexity of the response correlates with the generation speed in both cases.
                          </p>
                        </div>
                     </div>
                   </div>
                 </Card>
              </section>
            </div>

            {/* Verdict Sidebar */}
            <aside className="space-y-8">
              <div className="sticky top-24 space-y-8">
                <Card className="bg-orange-600/90 backdrop-blur-md text-white border-none rounded-[2.5rem] overflow-hidden shadow-2xl shadow-orange-500/20">
                  <CardHeader className="text-center pb-2">
                    <Trophy className="h-16 w-16 mx-auto mb-4 text-white drop-shadow-lg animate-bounce" />
                    <CardTitle className="text-4xl font-black uppercase tracking-tighter italic">Honest Verdict</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-6 bg-black/20 rounded-2xl border border-white/10 backdrop-blur-sm">
                      <p className="text-sm leading-relaxed font-bold italic text-white/90">
                        {comparison.verdict}
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/70 block text-center">Unanimous Winner</span>
                      <div className="bg-white text-orange-600 rounded-2xl py-4 text-center font-black text-2xl shadow-2xl uppercase italic px-4 leading-none">
                        {comparison.winnerId.toUpperCase()}
                      </div>
                    </div>
                  </CardContent>
                  <div className="p-6 bg-orange-700/50 flex items-center justify-between text-[10px] font-black px-8">
                     <span>LAB TESTED: {comparison.date}</span>
                     <Badge className="bg-white text-orange-700 border-none px-3 py-1 font-black">100% HONEST</Badge>
                  </div>
                </Card>

                <div className="glass-effect rounded-[2rem] p-6 border-white/10 space-y-4 bg-white/5">
                   <h4 className="font-black text-white text-xs uppercase tracking-widest flex gap-2 items-center italic">
                     <Info className="h-4 w-4 text-orange-500" />
                     Methodology
                   </h4>
                   <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                     Our comparisons are based on 100+ hours of professional usage. We don't accept sponsorships for these tests—only raw data and honest feelings from our creative lab.
                   </p>
                </div>

                <Button className="w-full rounded-[1.5rem] h-14 bg-gradient-to-r from-orange-500 to-red-600 hover:from-purple-600 hover:to-purple-700 text-white font-black uppercase italic tracking-widest shadow-lg shadow-orange-500/30 transition-all duration-300">
                  Share The Fight
                </Button>
              </div>
            </aside>
          </div>
      </main>

      <Footer />
    </div>
  );
}
