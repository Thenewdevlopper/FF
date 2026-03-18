import { ArrowLeft, User, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BLOG_POSTS, BlogPost } from '@/components/BlogSection';

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = BLOG_POSTS.find((p) => p.id === params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      
      <main className="flex-1 container max-w-4xl mx-auto py-12 px-4">
        {/* Back navigation */}
        <Link 
          href="/#blog" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to all articles
        </Link>
        
        <article>
          {/* Header Metadata */}
          <header className="space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 w-fit">
              <span className="text-sm font-medium text-purple-300">{post.category}</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              {post.title}
            </h1>
            
            <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
            
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/10 text-gray-400 text-sm">
              <div className="flex items-center gap-2 font-medium text-white">
                <div className="w-10 h-10 rounded-full bg-purple-500/30 flex items-center justify-center border border-purple-500/50">
                  <User className="w-5 h-5 text-purple-300" />
                </div>
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
            </div>
          </header>
          
          {/* Hero Image */}
          <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden mb-16 shadow-2xl shadow-purple-500/10 border border-white/5 group">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
          </div>
          
          {/* Mock Markdown Body Content matching UI visual hierarchy */}
          <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-gray-300 prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-img:rounded-xl">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-6">
              Introduction to the Next Era
            </h2>
            <p className="mb-6 leading-loose">
              If there’s one thing guaranteed in the software industry, it is change. Over the past twelve months, we have witnessed an incredible paradigm shift in how generative AI integrates inside developer tools. What used to be a niche gimmick has rapidly become a baseline requirement for developers everywhere. 
            </p>
            <p className="mb-8 leading-loose">
              With solutions like {post.title} setting a new standard, teams are reporting massive leaps in productivity. The challenge is no longer about finding ways to use AI, but rather selecting the right collection of tools to fit your existing pipeline.
            </p>
            
            <div className="my-12 p-8 rounded-2xl bg-white/5 border border-purple-500/20 shadow-inner">
               <h3 className="text-xl font-semibold text-purple-300 mb-4 flex items-center gap-3">
                 <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">1</span>
                 The Core Principle of Automation
               </h3>
               <p className="text-gray-300 leading-relaxed mb-0">
                 Efficiency isn't about working faster; it's about removing context switching. The most powerful feature of these new tools is their ability to embed seamlessly into environments you already work in, bringing insights directly to your cursor.
               </p>
            </div>

            <p className="mb-6 leading-loose">
              Whether you are an independent creator or managing a massive enterprise scale system, adapting early offers an undeniable competitive advantage. Time spent configuring environments is completely eliminated, allowing creative and complex problem-solving to take center stage.
            </p>
            
            <h2 className="text-2xl font-bold text-white mb-6 mt-12 border-b border-white/10 pb-4">
              Conclusion
            </h2>
            <p className="mb-6 leading-loose">
              Ultimately, {post.category} acts as a multiplier of human creativity rather than a replacement. The goal is to offload repetitive tasks so your team can focus on what they do best: building amazing products and creating meaningful connections. As we move further into 2024, the only risk is choosing to stand still!
            </p>
          </div>
        </article>
      </main>
      
      <Footer />
    </div>
  );
}
