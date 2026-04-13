"use client";

import { use } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { dealsData } from '@/lib/deals-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  MessageCircle, 
  CreditCard, 
  CheckCircle2, 
  Star, 
  ShieldCheck, 
  Gem, 
  BookOpen,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function DealDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const deal = dealsData.find(d => d.id === id);

  if (!deal) {
    notFound();
  }

  const whatsappUrl = `https://wa.me/447933029092?text=${encodeURIComponent(`Hello! I want to buy the *${deal.name}* offer.\n\n*Price:* ${deal.price}\n*Info:* ${deal.description}`)}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <Link href="/deals" className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-8 transition-colors group">
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Deals
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div className="relative aspect-video lg:aspect-square bg-white/5 rounded-3xl overflow-hidden p-12 flex items-center justify-center border border-white/10 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img 
              src={deal.image} 
              alt={deal.name} 
              className="h-full w-auto object-contain transition-transform duration-700 group-hover:scale-105" 
            />
            {deal.originalPrice && (
              <div className="absolute top-6 left-6 bg-purple-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-xl">
                - {Math.round((1 - parseFloat(deal.price.replace(/[^0-9.]/g, '')) / parseFloat(deal.originalPrice?.replace(/[^0-9.]/g, '') || '1')) * 100)}% DISCOUNT
              </div>
            )}
          </div>

          <div className="space-y-6">
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-1">
              {deal.category}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">{deal.name}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {deal.description}
            </p>
            
            <div className="flex items-center gap-4 py-4">
              <span className="text-5xl font-bold text-white leading-none">{deal.price}</span>
              {deal.originalPrice && (
                <div className="flex flex-col">
                  <span className="text-xl text-gray-500 line-through leading-none">{deal.originalPrice}</span>
                  <span className="text-xs text-green-400 font-semibold mt-1">Limited Time Offer</span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href={whatsappUrl} target="_blank" className="flex-1">
                <Button className="w-full h-16 bg-purple-600 hover:bg-purple-700 text-white text-lg font-bold rounded-2xl shadow-lg shadow-purple-500/20 transition-all active:scale-95 group">
                  <CreditCard className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  Buy Now
                </Button>
              </Link>
              <Link href={whatsappUrl} target="_blank" className="flex-1">
                <Button variant="outline" className="w-full h-16 border-white/10 hover:bg-green-500/10 hover:border-green-500/30 text-lg font-bold rounded-2xl transition-all active:scale-95 group text-green-400">
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  WhatsApp Help
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Features */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Gem className="h-6 w-6 text-purple-500" />
                Product Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {deal.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/20 transition-all group">
                    <CheckCircle2 className="h-5 w-5 text-purple-500 mt-0.5 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* After-Sale Advantages */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-green-500" />
                After-Sale Advantages
              </h2>
              <div className="space-y-4">
                {deal.advantages.map((adv, idx) => (
                  <Card key={idx} className="bg-background/20 backdrop-blur-md border-white/10">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg text-white">{adv.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{adv.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Reviews */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Star className="h-6 w-6 text-yellow-500" />
                Customer Reviews
              </h2>
              <div className="space-y-6">
                {deal.reviews.map((rev, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">{rev.user}</span>
                      <div className="flex gap-1">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-400 italic">"{rev.comment}"</p>
                    <span className="text-xs text-muted-foreground">{rev.date}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-purple-500" />
                Learn How to Use
              </h2>
              <Link href={deal.blogLink}>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 hover:shadow-xl hover:shadow-purple-500/10 transition-all group">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-purple-400 transition-colors">Master {deal.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">Read our comprehensive guide and leverage this product like a pro.</p>
                  <div className="flex items-center text-purple-400 font-semibold text-sm">
                    Read Blog Post
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </section>

            <Card className="bg-purple-600/5 backdrop-blur-md border-purple-500/20 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
              <CardHeader>
                <CardTitle className="text-xl">Safe Payment</CardTitle>
                <CardDescription>We accept multiple payment methods including Credit Cards and PayPal.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <ShieldCheck className="h-5 w-5 text-green-500" />
                  SSL Encrypted Payment
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <ShieldCheck className="h-5 w-5 text-green-500" />
                  100% Secure Checkout
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
