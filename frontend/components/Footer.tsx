import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-white/10">
      <div className="container py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="">
            <div className="flex items-center gap-1">
                <img
                  src="/images/find-faster-ai-blog-logo-usa-without-bg.png"
                  alt="Find Faster Logo"
                  className="h-[10rem] w-auto max-w-none origin-left transition-transform hover:scale-105 duration-300"
                />
            </div>
            <p className="text-gray-400 text-sm">
              Your ultimate destination for comparing AI and tech tools, reading in-depth guides, and discovering exclusive deals.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Tools Column */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Tools</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/tools?category=AI Tools" className="hover:text-purple-400 transition-colors">AI Writing</Link></li>
              <li><Link href="/tools?category=Productivity" className="hover:text-purple-400 transition-colors">Automation</Link></li>
              <li><Link href="/tools?category=Software" className="hover:text-purple-400 transition-colors">Development</Link></li>
              <li><Link href="/tools?category=Security" className="hover:text-purple-400 transition-colors">Security</Link></li>
              <li><Link href="/tools?category=Design" className="hover:text-purple-400 transition-colors">Design</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/blog" className="hover:text-purple-400 transition-colors">Blog</Link></li>
              <li><Link href="/blog?category=Guides" className="hover:text-purple-400 transition-colors">Guides</Link></li>
              <li><Link href="/deals" className="hover:text-purple-400 transition-colors">Deals</Link></li>
              <li><Link href="/best-tools" className="hover:text-purple-400 transition-colors">Tools Battle</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/privacy-policy" className="hover:text-purple-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-purple-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-12 pb-12 border-b border-white/10">
          <div className="max-w-md">
            <h4 className="font-semibold text-white mb-3">Subscribe to Our Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">
              Get the latest tool reviews, deals, and guides delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-all duration-300"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-full font-semibold transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>&copy; {currentYear} Find Faster. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-purple-400 transition-colors">Privacy</Link>
            <Link href="/terms-of-service" className="hover:text-purple-400 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
