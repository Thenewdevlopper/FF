import React, { use } from 'react';
import { ArrowLeft, User, Calendar, Clock, Share2, Facebook, Twitter, Link as LinkIcon, BadgeCheck } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShareButtons from '@/components/ShareButtons';
import { BLOG_POSTS } from '@/lib/blog-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function parseHeading(children: React.ReactNode) {
  const childrenArray = React.Children.toArray(children);
  const lastChild = childrenArray[childrenArray.length - 1];
  let id = undefined;
  
  if (typeof lastChild === 'string') {
    const match = lastChild.match(/\{#([^}]+)\}\s*$/);
    if (match) {
      id = match[1];
      childrenArray[childrenArray.length - 1] = lastChild.replace(/\{#([^}]+)\}\s*$/, '').trim();
    }
  }
  
  return { id, parsedChildren: childrenArray.length > 0 ? childrenArray : children };
}

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = BLOG_POSTS.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  // Attempt to read markdown file
  let markdownContent = null;
  try {
    const filePath = path.join(process.cwd(), 'content', 'blog', `${id}.md`);
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { content } = matter(fileContents);
      markdownContent = content;
    }
  } catch (error) {
    console.error("Error reading markdown file:", error);
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      
      <main className="flex-1 pb-24">
        {/* Banner / Hero Section */}
        <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          
          {/* Breadcrumb / Category Overlay */}
          <div className="absolute bottom-12 left-0 right-0 z-10">
            <div className="container mx-auto px-4 space-y-6">
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors group mb-4"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to all articles
              </Link>
              
              <div className="space-y-4 max-w-4xl">
                <Badge className="bg-purple-600 text-white border-none px-4 py-1 text-xs uppercase tracking-widest font-bold">
                  {post.category}
                </Badge>
                <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight italic">
                  {post.title}
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed max-w-3xl font-medium">
                  {post.excerpt}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-12">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Article Content Column */}
            <article className="flex-1 max-w-4xl">
              {/* Post Metadata Strip */}
              <div className="flex flex-wrap items-center gap-8 py-6 mb-12 border-y border-white/5 text-gray-400 text-xs font-bold uppercase tracking-widest">
                <div className="flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30">
                    <User className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[10px] text-gray-500 block">Written by</span>
                     {post.author}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-500" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-500" />
                  {post.readTime}
                </div>
                <div className="ml-auto hidden sm:flex items-center gap-2 text-green-400">
                   <BadgeCheck className="w-4 h-4" />
                   Verified Content
                </div>
              </div>

              {/* Body Content */}
              <div className="max-w-none">
                {markdownContent ? (
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({node, children, ...props}) => {
                        const { id, parsedChildren } = parseHeading(children);
                        return <h1 id={id} className="text-4xl md:text-5xl font-black italic tracking-tight text-white mt-12 mb-8 scroll-mt-32" {...props}>{parsedChildren}</h1>;
                      },
                      h2: ({node, children, ...props}) => {
                        const { id, parsedChildren } = parseHeading(children);
                        return <h2 id={id} className="text-3xl md:text-4xl font-black italic tracking-tight text-white mt-16 mb-8 border-b border-white/10 pb-4 scroll-mt-32" {...props}>{parsedChildren}</h2>;
                      },
                      h3: ({node, children, ...props}) => {
                        const { id, parsedChildren } = parseHeading(children);
                        return <h3 id={id} className="text-2xl font-bold text-purple-400 mt-10 mb-4 tracking-tight scroll-mt-32" {...props}>{parsedChildren}</h3>;
                      },
                      p: ({node, ...props}) => <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc list-outside ml-6 space-y-4 mb-10 text-lg md:text-xl text-gray-300 marker:text-purple-500" {...props} />,
                      ol: ({node, ...props}) => <ol className="list-decimal list-outside ml-6 space-y-4 mb-10 text-lg md:text-xl text-gray-300 marker:text-purple-500 font-medium" {...props} />,
                      li: ({node, ...props}) => <li className="pl-2" {...props} />,
                      a: ({node, ...props}) => <a className="text-purple-400 hover:text-purple-300 underline underline-offset-4 decoration-purple-500/30 transition-colors font-medium cursor-pointer" {...props} />,
                      blockquote: ({node, ...props}) => (
                        <blockquote className="my-10 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-purple-500/10 to-transparent border-l-4 border-purple-500 relative">
                          <div className="text-xl md:text-2xl italic text-white font-medium leading-relaxed">
                            {props.children}
                          </div>
                        </blockquote>
                      ),
                      table: ({node, ...props}) => (
                        <div className="overflow-x-auto mb-10 rounded-2xl border border-white/10 bg-white/5">
                          <table className="w-full text-left border-collapse" {...props} />
                        </div>
                      ),
                      th: ({node, ...props}) => <th className="p-4 bg-white/5 font-bold text-white border-b border-white/10" {...props} />,
                      td: ({node, ...props}) => <td className="p-4 border-b border-white/5 text-gray-300 text-lg" {...props} />,
                      strong: ({node, ...props}) => <strong className="font-bold text-white" {...props} />,
                      hr: ({node, ...props}) => <hr className="my-12 border-white/10" {...props} />,
                    }}
                  >
                    {markdownContent}
                  </ReactMarkdown>
                ) : (
                  <div className="prose prose-invert prose-lg max-w-none">
                    <p>
                      Welcome to the definitive guide on <strong>{post.title}</strong>. In the rapidly evolving landscape of 2024, staying ahead of trends in <em>{post.category}</em> is no longer optional—it's essential for survival and growth.
                    </p>

                    <blockquote>
                      "The most powerful tool any creative has is the ability to adapt. AI isn't replacing talent; it's empowering it to reach heights previously unimaginable."
                    </blockquote>

                    <h2 className="text-3xl mt-12 mb-6">Breaking Down The Workflow</h2>
                    <p>
                      As an expert in the field, I've spent hundreds of hours testing various platforms. {post.title} stands out because it doesn't just offer features—it offers a philosophy. Whether you're a seasoned professional or just starting your journey, understanding the core mechanics of these systems will dramatically decrease your time-to-market.
                    </p>

                    <div className="my-12 p-8 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-all duration-700" />
                       <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3 italic">
                         <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-500/20">01</span>
                         Pro Technical Advice
                       </h3>
                       <p className="text-gray-300 leading-relaxed mb-0 text-sm">
                         Always prioritize clean data input. The quality of our outputs is directly proportional to how we structure the initial request. In 2024, context is king.
                       </p>
                    </div>

                    <h2 className="text-3xl mt-12 mb-6">Future Outlook</h2>
                    <p>
                      Looking forward, we expect even tighter integration between these tools and our existing operating systems. The friction between "thinking" and "doing" is rapidly approaching zero.
                    </p>

                    <p className="mt-12">
                      Stay tuned for more updates on <strong>{post.category}</strong>. If you found this helpful, feel free to share it with your network!
                    </p>
                  </div>
                )}
              </div>

              {/* Tags Section */}
              <div className="mt-16 flex flex-wrap gap-3">
                 {post.tags.map(tag => (
                   <span key={tag} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-gray-400 uppercase tracking-widest hover:border-purple-500/50 hover:text-white transition-all cursor-pointer">
                     #{tag}
                   </span>
                 ))}
              </div>
            </article>

            {/* Sticky Sidebar (Social / Related) */}
            <aside className="w-full lg:w-80 flex-shrink-0">
              <div className="sticky top-24 space-y-12">
                {/* Share Card */}
                <ShareButtons title={post.title} />

                {/* Newsletter Card */}
                <div className="p-8 rounded-[2rem] bg-gradient-to-br from-purple-600/20 to-transparent border border-purple-600/20 space-y-4 shadow-2xl shadow-purple-500/10">
                   <h4 className="font-bold text-white italic">Never Miss A Beat</h4>
                   <p className="text-xs text-gray-400 leading-relaxed">
                     Get the latest tool analysis and industry benchmarks delivered straight to your lab.
                   </p>
                   <input 
                     type="text" 
                     placeholder="Enter your email" 
                     className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs focus:ring-purple-500 transition-all outline-none" 
                   />
                   <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/20 italic">
                     Join The Newsletter
                   </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
