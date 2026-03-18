import { Award, CheckCircle, ArrowRight } from 'lucide-react';

interface BestTool {
  id: string;
  rank: number;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  highlights: string[];
  rating: number;
  category: string;
  link: string;
}

const BEST_TOOLS: BestTool[] = [
  {
    id: '1',
    rank: 1,
    name: 'Lumina AI',
    tagline: 'The Best AI Writing Assistant',
    description: 'Lumina AI stands out as the most versatile and user-friendly AI writing tool available. It excels at content generation, editing, and SEO optimization with an intuitive interface.',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_1_d0514739.png',
    highlights: ['AI-powered writing', 'SEO optimization', 'Content templates', 'Multi-language support'],
    rating: 4.8,
    category: 'AI Writing',
    link: '#'
  },
  {
    id: '2',
    rank: 2,
    name: 'Flux Flow',
    tagline: 'Top Automation Platform',
    description: 'Flux Flow revolutionizes workflow automation with its powerful integration capabilities and intuitive workflow builder. Perfect for teams of all sizes.',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_2_db009f9f.png',
    highlights: ['500+ integrations', 'Visual workflow builder', 'Real-time analytics', 'Team collaboration'],
    rating: 4.9,
    category: 'Automation',
    link: '#'
  },
  {
    id: '3',
    rank: 3,
    name: 'ImagePro AI',
    tagline: 'Leading AI Image Generator',
    description: 'ImagePro AI delivers stunning, high-quality images with advanced AI algorithms. Whether for marketing, design, or creative projects, it\'s the industry leader.',
    logo: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663028842265/6r5AW49xtKsuJEpMfSSZsA/tool_logo_2_db009f9f.png',
    highlights: ['Advanced AI generation', 'Background removal', 'Style transfer', 'Batch processing'],
    rating: 4.9,
    category: 'Design',
    link: '#'
  }
];

export default function BestToolsSection() {
  return (
    <section id="best" className="py-20 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/20 border border-yellow-500/30 mb-4">
            <Award className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-yellow-300">Top Picks</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Best <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Tools Available</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our expert-curated selection of the most powerful and innovative tools that are transforming how people work.
          </p>
        </div>

        {/* Best Tools Cards */}
        <div className="space-y-8">
          {BEST_TOOLS.map(tool => (
            <div
              key={tool.id}
              className="group relative bg-gradient-to-r from-white/5 to-white/10 border border-white/10 rounded-2xl p-8 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 overflow-hidden"
            >
              {/* Rank Badge */}
              <div className="absolute top-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center font-bold text-white text-2xl shadow-lg">
                #{tool.rank}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Left: Logo and Basic Info */}
                <div className="space-y-4">
                  <img src={tool.logo} alt={tool.name} className="w-20 h-20 rounded-xl" />
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{tool.name}</h3>
                    <p className="text-purple-400 font-semibold text-sm">{tool.tagline}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-xs text-purple-300">
                      {tool.category}
                    </span>
                    <span className="text-yellow-400 font-bold">{tool.rating}★</span>
                  </div>
                </div>

                {/* Middle: Description */}
                <div className="lg:col-span-1">
                  <p className="text-gray-400 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                {/* Right: Highlights and CTA */}
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-white">Key Features</h4>
                    <ul className="space-y-2">
                      {tool.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-400">
                          <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={tool.link}
                    className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold transition-colors group/link"
                  >
                    Explore Tool
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-purple-600/20 to-purple-700/20 border border-purple-500/30 rounded-2xl p-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Upgrade Your Toolkit?
          </h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Explore all our recommended tools and find the perfect solutions for your workflow. Get started today and join thousands of professionals.
          </p>
          <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg shadow-purple-500/30">
            Explore All Tools
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
