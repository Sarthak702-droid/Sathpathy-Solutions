import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';
import { BLOG_POSTS } from '../content/siteContent';

interface BlogPostPageProps {
  onOpenLetsTalk: () => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ onOpenLetsTalk }) => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white font-heading">Post Not Found</h1>
        <p className="text-xs text-slate-400">The requested blog post could not be found.</p>
        <Link to="/blog" className="inline-block px-4 py-2 bg-[#E8C364] text-black font-bold rounded-lg text-xs">
          Return to Blog Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto space-y-10">
      
      <Link to="/blog" className="inline-flex items-center gap-2 text-xs text-[#E8C364] font-semibold hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Blog Directory</span>
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="px-3 py-1 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30 font-semibold">
            {post.category}
          </span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-heading text-white leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 pt-2 border-t border-[#2A2F3D]">
          <div className="w-10 h-10 rounded-full bg-[#E8C364]/20 border border-[#E8C364] flex items-center justify-center text-[#E8C364] font-bold text-xs font-heading">
            SS
          </div>
          <div>
            <div className="text-xs font-bold text-white">{post.author}</div>
            <div className="text-[10px] text-[#E8C364] font-mono">{post.authorRole}</div>
          </div>
        </div>
      </div>

      {/* Key Takeaways Box */}
      <div className="p-6 rounded-2xl bg-[#14161F] border border-[#E8C364]/40 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E8C364] uppercase tracking-wider font-heading">
          <Sparkles className="w-4 h-4" />
          <span>Key Executive Takeaways</span>
        </div>
        <ul className="space-y-2 text-xs text-slate-200">
          {post.keyTakeaways.map((takeaway, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#E8C364] shrink-0 mt-0.5" />
              <span>{takeaway}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Article Body */}
      <div className="space-y-6 text-sm text-slate-300 leading-relaxed font-sans border-t border-[#2A2F3D] pt-6">
        {post.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Author Footer & CTA */}
      <div className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-4 text-center">
        <h3 className="text-xl font-bold text-white font-heading">
          Need Guidance on Implementing This in Your Business?
        </h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Connect directly with {post.author} ({post.authorRole}) for a 30-minute operational audit.
        </p>
        <button
          onClick={onOpenLetsTalk}
          className="px-6 py-3 rounded-full bg-[#E8C364] text-black font-extrabold font-heading text-xs uppercase tracking-wider hover:brightness-110 transition-all inline-flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Schedule Briefing (Let's Talk)</span>
        </button>
      </div>

    </div>
  );
};
