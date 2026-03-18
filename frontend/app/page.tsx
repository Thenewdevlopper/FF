"use client";

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ToolsComparison from '@/components/ToolsComparison';
import BlogSection from '@/components/BlogSection';
import DealsSection from '@/components/DealsSection';
import BestToolsSection from '@/components/BestToolsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <HeroSection />
      <ToolsComparison />
      <BlogSection />
      <DealsSection />
      <BestToolsSection />
      <Footer />
    </div>
  );
}
