import { Zap, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { dealsData } from '@/lib/deals-data';

// Helper: compute discount percentage from original and current price strings
function getDiscount(original: string | undefined, current: string): string {
  if (!original) return 'DEAL';
  const parse = (s: string) => parseFloat(s.replace(/[^0-9.]/g, ''));
  const orig = parse(original);
  const curr = parse(current);
  if (!orig || !curr) return 'DEAL';
  return `${Math.round(((orig - curr) / orig) * 100)}% OFF`;
}

const BADGES = ['Limited Time', 'Hot Deal', 'Best Value', 'Popular', 'Flash Sale', 'Trending'];

export default function DealsSection() {
  // Take the first 6 deals from the canonical data source
  const displayDeals = dealsData.slice(0, 6);

  return (
    <section id="deals" className="py-20 bg-gradient-to-b from-background to-background/50">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/30 mb-4">
            <Zap className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-300">Exclusive Offers</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Best <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Deals &amp; Discounts</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Save big on premium tools with our curated collection of the best deals and limited-time offers.
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayDeals.map((deal, idx) => (
            <Link href={`/deals/${deal.id}`} key={deal.id} className="block group">
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 overflow-hidden h-full flex flex-col">
                {/* Background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Badge */}
                <div className="relative z-10 inline-block mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-xs font-semibold text-red-300">
                    <TrendingUp className="w-3 h-3" />
                    {BADGES[idx % BADGES.length]}
                  </span>
                </div>

                {/* Discount Badge */}
                <div className="absolute z-20 top-6 right-6 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  {getDiscount(deal.originalPrice, deal.price)}
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-4 flex-1 flex flex-col">
                  {/* Logo + Name */}
                  <div className="flex items-center gap-3 pr-20">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 p-2 flex items-center justify-center shrink-0">
                      <img src={deal.image} alt={deal.name} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{deal.name}</h3>
                  </div>

                  <p className="text-gray-400 text-sm">{deal.description}</p>

                  {/* Pricing */}
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      {deal.originalPrice && (
                        <span className="text-gray-500 line-through text-sm">{deal.originalPrice}</span>
                      )}
                      <span className="text-2xl font-bold text-purple-400">{deal.price}</span>
                    </div>
                  </div>

                  {/* Expiry mock */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 pt-2">
                    <Clock className="w-4 h-4" />
                    <span>Limited availability</span>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full mt-auto bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50">
                    Claim Deal
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Deals */}
        <div className="text-center mt-12">
          <Link href="/deals">
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-purple-500/50 text-purple-400 hover:bg-purple-500/10 font-semibold transition-all duration-300">
              View All Deals
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
