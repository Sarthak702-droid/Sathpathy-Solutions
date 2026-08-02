import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Download, ArrowRight } from 'lucide-react';
import { ARTICLES_WHITEPAPERS, RESOURCES } from '../content/siteContent';
import type { ResourceItem } from '../types';

interface ArticlesPageProps {
  onOpenResource: (resource: ResourceItem) => void;
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({ onOpenResource }) => {
  const [filter, setFilter] = useState<'All' | 'Article' | 'Whitepaper'>('All');

  const filteredItems = ARTICLES_WHITEPAPERS.filter((item) => {
    if (filter === 'All') return true;
    return item.type === filter;
  });

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8C364]/10 border border-[#E8C364]/30 text-[#E8C364] text-xs font-semibold">
          <FileText className="w-3.5 h-3.5" />
          <span>Research & Executive Publications</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">
          Articles & <span className="text-gold-gradient">Whitepapers</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300">
          In-depth technical whitepapers, architectural blueprints, and executive guidance for enterprise digital transformation.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-[#2A2F3D] pb-4">
        {(['All', 'Whitepaper', 'Article'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-heading transition-all ${
              filter === t
                ? 'bg-[#E8C364] text-black shadow-md'
                : 'bg-[#14161F] text-slate-400 border border-[#2A2F3D] hover:text-white'
            }`}
          >
            {t}s ({ARTICLES_WHITEPAPERS.filter((i) => t === 'All' || i.type === t).length})
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredItems.map((item) => {
          const matchedResource = RESOURCES.find((r) => r.key === item.downloadKey);
          return (
            <div
              key={item.slug}
              className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-5 hover:border-[#E8C364]/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-[#E8C364] font-bold px-3 py-1 rounded-full border ${
                    item.type === 'Whitepaper'
                      ? 'bg-amber-950/60 text-amber-400 border-amber-500/30'
                      : 'bg-sky-950/60 text-sky-400 border-sky-500/30'
                  }`}>
                    {item.type}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">{item.category}</span>
                </div>

                <h2 className="text-xl font-bold text-white font-heading">
                  {item.title}
                </h2>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.summary}
                </p>

                <div className="p-4 rounded-xl bg-[#1A1D27] border border-[#2A2F3D] text-xs text-slate-300 space-y-1">
                  <span className="text-[10px] text-[#E8C364] uppercase font-bold block">Executive Abstract:</span>
                  <p className="text-[11px] leading-relaxed text-slate-400">{item.abstract}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-[#2A2F3D] flex items-center justify-between">
                <Link
                  to={`/articles/${item.slug}`}
                  className="text-xs font-bold text-[#E8C364] hover:underline flex items-center gap-1"
                >
                  <span>Read Full Executive Summary</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {matchedResource && (
                  <button
                    onClick={() => onOpenResource(matchedResource)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#E8C364] text-black font-bold text-xs hover:brightness-110 transition-all flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
