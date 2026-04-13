import { Calendar, ArrowRight, User } from 'lucide-react';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/blog-data';

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Latest <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Blog Posts</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            In-depth guides, tutorials, and insights about AI and tech tools to help you master your workflow.
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center cursor-pointer group">
          <div className="relative">
            <Link href={`/blog/${BLOG_POSTS[0].id}`}>
              <img
                src={BLOG_POSTS[0].image}
                alt={BLOG_POSTS[0].title}
                className="w-full rounded-2xl shadow-2xl shadow-purple-500/20 border border-purple-500/20 group-hover:shadow-purple-500/40 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl pointer-events-none" />
            </Link>
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 w-fit">
              <span className="text-sm text-purple-300">{BLOG_POSTS[0].category}</span>
            </div>

            <Link href={`/blog/${BLOG_POSTS[0].id}`}>
              <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight group-hover:text-purple-400 transition-colors">
                {BLOG_POSTS[0].title}
              </h3>
            </Link>

            <p className="text-gray-400 text-lg leading-relaxed">
              {BLOG_POSTS[0].excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{BLOG_POSTS[0].author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{BLOG_POSTS[0].date}</span>
              </div>
              <span>{BLOG_POSTS[0].readTime}</span>
            </div>

            <Link href={`/blog/${BLOG_POSTS[0].id}`} className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold transition-colors group/btn">
              Read Full Article
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(1).map(post => (
            <Link href={`/blog/${post.id}`} key={post.id} className="block">
              <article
                className="group h-full bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48 flex-shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-xs text-purple-300">
                  {post.category}
                </div>

                <h4 className="text-lg font-bold text-white line-clamp-2 group-hover:text-purple-400 transition-colors">
                  {post.title}
                </h4>

                <p className="text-gray-400 text-sm line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <span>{post.author}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/blog">
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-purple-500/50 text-purple-400 hover:bg-purple-500/10 font-semibold transition-all duration-300">
              View All Articles
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
