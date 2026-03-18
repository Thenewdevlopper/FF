import { Zap, TrendingUp, Clock } from 'lucide-react';

interface Deal {
  id: string;
  toolName: string;
  discount: string;
  originalPrice: string;
  discountedPrice: string;
  description: string;
  expiresIn: string;
  badge: string;
}

const DEALS: Deal[] = [
  {
    id: '1',
    toolName: 'Lumina AI Pro',
    discount: '40% OFF',
    originalPrice: '$99/year',
    discountedPrice: '$59/year',
    description: 'Premium AI writing assistant with unlimited credits',
    expiresIn: 'Expires in 2 days',
    badge: 'Limited Time'
  },
  {
    id: '2',
    toolName: 'Flux Flow Enterprise',
    discount: '50% OFF',
    originalPrice: '$199/month',
    discountedPrice: '$99/month',
    description: 'Full automation suite for teams and enterprises',
    expiresIn: 'Expires in 5 days',
    badge: 'Hot Deal'
  },
  {
    id: '3',
    toolName: 'CodeAssist Bundle',
    discount: '35% OFF',
    originalPrice: '$149/year',
    discountedPrice: '$97/year',
    description: 'Code completion + debugging + multi-language support',
    expiresIn: 'Expires in 3 days',
    badge: 'Best Value'
  },
  {
    id: '4',
    toolName: 'DataViz Studio Pro',
    discount: '30% OFF',
    originalPrice: '$299/year',
    discountedPrice: '$209/year',
    description: 'Advanced analytics and real-time dashboard creation',
    expiresIn: 'Expires in 7 days',
    badge: 'Popular'
  },
  {
    id: '5',
    toolName: 'VoiceSync Premium',
    discount: '60% OFF',
    originalPrice: '$79/year',
    discountedPrice: '$31/year',
    description: 'Professional voice synthesis and audio editing',
    expiresIn: 'Expires in 1 day',
    badge: 'Flash Sale'
  },
  {
    id: '6',
    toolName: 'ImagePro AI Suite',
    discount: '45% OFF',
    originalPrice: '$129/year',
    discountedPrice: '$71/year',
    description: 'AI image generation, editing, and background removal',
    expiresIn: 'Expires in 4 days',
    badge: 'Trending'
  }
];

export default function DealsSection() {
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
            Best <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Deals & Discounts</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Save big on premium tools with our curated collection of the best deals and limited-time offers.
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEALS.map(deal => (
            <div
              key={deal.id}
              className="group relative bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 overflow-hidden"
            >
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Badge */}
              <div className="relative z-10 inline-block mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-xs font-semibold text-red-300">
                  <TrendingUp className="w-3 h-3" />
                  {deal.badge}
                </span>
              </div>

              {/* Discount Badge */}
              <div className="absolute z-20 top-6 right-6 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                {deal.discount}
              </div>

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <h3 className="text-xl font-bold text-white pr-20">{deal.toolName}</h3>

                <p className="text-gray-400 text-sm">
                  {deal.description}
                </p>

                {/* Pricing */}
                <div className="space-y-2 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500 line-through text-sm">{deal.originalPrice}</span>
                    <span className="text-2xl font-bold text-purple-400">{deal.discountedPrice}</span>
                  </div>
                </div>

                {/* Expiry */}
                <div className="flex items-center gap-2 text-xs text-gray-500 pt-2">
                  <Clock className="w-4 h-4" />
                  <span>{deal.expiresIn}</span>
                </div>

                {/* CTA Button */}
                <button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-3 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50">
                  Claim Deal
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Deals */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-purple-500/50 text-purple-400 hover:bg-purple-500/10 font-semibold transition-all duration-300">
            View All Deals
          </button>
        </div>
      </div>
    </section>
  );
}
