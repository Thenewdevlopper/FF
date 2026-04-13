"use client";

import { Share2, Facebook, Twitter, Link as LinkIcon, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export default function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const shareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 space-y-6">
      <h4 className="text-lg font-bold text-white flex items-center gap-2 italic">
        <Share2 className="w-5 h-5 text-purple-500" />
        Share This Article
      </h4>
      <div className="grid grid-cols-1 gap-3">
        <Button onClick={shareTwitter} variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold gap-2 rounded-2xl text-white">
          <Twitter className="w-4 h-4 text-blue-400" />
          X / Twitter
        </Button>
        <Button onClick={shareFacebook} variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold gap-2 rounded-2xl text-white">
          <Facebook className="w-4 h-4 text-blue-600" />
          Facebook
        </Button>
        <Button onClick={copyLink} variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold gap-2 rounded-2xl text-white transition-all">
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <LinkIcon className="w-4 h-4 text-purple-400" />}
          {copied ? "Copied!" : "Copy Link"}
        </Button>
      </div>
    </div>
  );
}
