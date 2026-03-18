import { useState, useMemo } from 'react';
import { Search, Filter, Star, ExternalLink } from 'lucide-react';

interface Tool {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  rating: number;
  price: string;
  features: string[];
  link: string;
}

const TOOLS_DATA: Tool[] = [
  {
    id: '1',
    name: 'Lumina AI',
    category: 'AI Writing',
    description: 'Advanced AI writing assistant for content creation and editing',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_1_d0514739.png',
    rating: 4.8,
    price: '$29/month',
    features: ['AI Writing', 'Content Generation', 'SEO Optimization'],
    link: '#'
  },
  {
    id: '2',
    name: 'Flux Flow',
    category: 'Automation',
    description: 'Streamline your workflow with intelligent automation tools',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_2_db009f9f.png',
    rating: 4.9,
    price: '$49/month',
    features: ['Workflow Automation', 'Integration', 'Analytics'],
    link: '#'
  },
  {
    id: '3',
    name: 'CodeAssist Pro',
    category: 'Development',
    description: 'AI-powered code completion and debugging assistant',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_1_d0514739.png',
    rating: 4.7,
    price: '$39/month',
    features: ['Code Completion', 'Debugging', 'Multi-Language'],
    link: '#'
  },
  {
    id: '4',
    name: 'DataViz Studio',
    category: 'Analytics',
    description: 'Create stunning data visualizations and dashboards',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_2_db009f9f.png',
    rating: 4.6,
    price: '$59/month',
    features: ['Data Visualization', 'Real-time Analytics', 'Dashboards'],
    link: '#'
  },
  {
    id: '5',
    name: 'VoiceSync',
    category: 'Audio',
    description: 'Professional audio editing and voice synthesis platform',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_1_d0514739.png',
    rating: 4.5,
    price: '$19/month',
    features: ['Voice Synthesis', 'Audio Editing', 'Noise Reduction'],
    link: '#'
  },
  {
    id: '6',
    name: 'ImagePro AI',
    category: 'Design',
    description: 'AI-powered image generation and editing suite',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_2_db009f9f.png',
    rating: 4.9,
    price: '$34/month',
    features: ['Image Generation', 'AI Editing', 'Background Removal'],
    link: '#'
  }
];

const CATEGORIES = ['All', 'AI Writing', 'Automation', 'Development', 'Analytics', 'Audio', 'Design'];

export default function ToolsComparison() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  const filteredTools = useMemo(() => {
    let filtered = TOOLS_DATA;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(tool => tool.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(tool =>
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'price') {
      filtered.sort((a, b) => {
        const priceA = parseInt(a.price);
        const priceB = parseInt(b.price);
        return priceA - priceB;
      });
    }

    return filtered;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <section id="tools" className="py-20 bg-gradient-to-b from-background to-background/50">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Compare <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Premium Tools</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Explore and compare the best AI and tech tools available. Find the perfect solution for your needs.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-6 mb-12">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search tools by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                    : 'bg-white/5 text-gray-300 border border-white/10 hover:border-purple-500/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white focus:outline-none focus:border-purple-500/50 transition-all duration-300"
            >
              <option value="rating">Sort by Rating</option>
              <option value="price">Sort by Price</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map(tool => (
            <div
              key={tool.id}
              className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 hover:scale-105"
            >
              {/* Logo and Header */}
              <div className="flex items-start justify-between mb-4">
                <img src={tool.logo} alt={tool.name} className="w-12 h-12 rounded-lg" />
                <span className="text-xs px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">
                  {tool.category}
                </span>
              </div>

              {/* Title and Rating */}
              <h3 className="text-xl font-bold text-white mb-2">{tool.name}</h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(tool.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-400">{tool.rating}</span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4">{tool.description}</p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {tool.features.map((feature, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 rounded bg-white/5 text-gray-300">
                    {feature}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="font-semibold text-purple-400">{tool.price}</span>
                <a
                  href={tool.link}
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <span className="text-sm">Learn More</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No tools found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
