"use client";

import { use } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { toolsData } from '@/lib/tools-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ExternalLink, Package, Zap, Lightbulb, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function ToolDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const tool = toolsData.find(t => t.id === id);

  if (!tool) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <Link href="/tools" className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-8 transition-colors group">
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Tools
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <section className="flex flex-col md:flex-row gap-8 items-start">
              <div className="h-24 w-24 md:h-32 md:w-32 rounded-2xl bg-white/5 p-4 flex-shrink-0">
                <img src={tool.image} alt={tool.name} className="w-full h-full object-contain" />
              </div>
              <div className="flex-grow">
                <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20">
                  {tool.category}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{tool.name}</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-background/20 backdrop-blur-md border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-400">
                    <Zap className="h-5 w-5" />
                    How to Use
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300 leading-relaxed">
                  {tool.howToUse}
                </CardContent>
              </Card>

              <Card className="bg-background/20 backdrop-blur-md border-white/10 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-pink-400">
                    <Lightbulb className="h-5 w-5" />
                    Best Way to Use
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300 leading-relaxed">
                  {tool.bestWayToUse}
                </CardContent>
              </Card>
            </div>

            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <LinkIcon className="h-6 w-6 text-purple-500" />
                Resources & Similar Guides
              </h2>
              <Link href={tool.similarBlockLink}>
                <div className="p-6 rounded-xl bg-purple-600/10 border border-purple-500/20 hover:bg-purple-600/20 transition-all flex items-center justify-between group">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-purple-400 transition-colors">{tool.similarBlockTitle}</h3>
                    <p className="text-muted-foreground text-sm">Read our detailed guide on how to master this tool.</p>
                  </div>
                  <ExternalLink className="h-5 w-5 text-purple-500 group-hover:scale-110 transition-transform" />
                </div>
              </Link>
            </section>
          </div>

          {/* Pricing/Packages Sidebar */}
          <div className="space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Package className="h-6 w-6 text-purple-500" />
              Packages
            </h2>
            <div className="space-y-4">
              {tool.packages.map((pkg, index) => (
                <Card key={index} className={`bg-background/30 backdrop-blur-md border-white/10 transition-all ${index === 1 ? 'border-purple-500/40 ring-1 ring-purple-500/20 shadow-purple-500/10 shadow-lg' : ''}`}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">{pkg.name}</CardTitle>
                      <span className="text-xl font-bold text-purple-400">{pkg.price}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/30">
              Visit Official Website
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
