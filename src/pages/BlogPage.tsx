import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '../content/siteContent';
import CaseStudyCard from '../components/animata/card/case-study-card';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI & Automation', 'MSME Strategy', 'Cloud Architecture'];

  const filteredPosts = BLOG_POSTS.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8C364]/10 border border-[#E8C364]/30 text-[#E8C364] text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Knowledge & Insights</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">
          Blog & Tech <span className="text-gold-gradient">Perspectives</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300">
          Practical digital strategy, cloud architecture insights, and automation blueprints for Indian business leaders.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 border-b border-[#2A2F3D] pb-4 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-heading whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-[#E8C364] text-black shadow-md'
                : 'bg-[#14161F] text-slate-400 border border-[#2A2F3D] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <CaseStudyCard
            key={post.slug}
            title={post.title}
            category={post.category}
            summary={post.summary}
            readTime={post.readTime}
            author={post.author}
            link={`/blog/${post.slug}`}
          />
        ))}
      </div>

    </div>
  );
};
