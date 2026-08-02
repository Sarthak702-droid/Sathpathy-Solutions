import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import { ARTICLES_WHITEPAPERS, RESOURCES } from '../content/siteContent';
import type { ResourceItem } from '../types';

interface ArticleDetailPageProps {
  onOpenResource: (resource: ResourceItem) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({ onOpenResource }) => {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES_WHITEPAPERS.find((a) => a.slug === slug);
  const matchedResource = article ? RESOURCES.find((r) => r.key === article.downloadKey) : null;

  if (!article) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white font-heading">Publication Not Found</h1>
        <p className="text-xs text-slate-400">The requested article or whitepaper could not be found.</p>
        <Link to="/articles" className="inline-block px-4 py-2 bg-[#E8C364] text-black font-bold rounded-lg text-xs">
          Return to Articles Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      
      <Link to="/articles" className="inline-flex items-center gap-2 text-xs text-[#E8C364] font-semibold hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Articles & Whitepapers</span>
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30 text-xs font-bold font-mono">
            {article.type}
          </span>
          <span className="text-xs text-slate-400 font-mono">{article.category}</span>
          <span className="text-xs text-slate-400">• {article.date}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-heading text-white">
          {article.title}
        </h1>

        <p className="text-base text-slate-300 leading-relaxed">
          {article.summary}
        </p>

        {matchedResource && (
          <div className="pt-2">
            <button
              onClick={() => onOpenResource(matchedResource)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#E8C364] to-[#C49733] text-black font-bold font-heading text-xs uppercase tracking-wider hover:brightness-110 transition-all inline-flex items-center gap-2 shadow-lg shadow-[#E8C364]/20"
            >
              <Download className="w-4 h-4" />
              <span>Download Full {article.type} PDF</span>
            </button>
          </div>
        )}
      </div>

      {/* Abstract */}
      <div className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-2">
        <span className="text-xs font-bold text-[#E8C364] uppercase tracking-wider block font-heading">
          Executive Abstract
        </span>
        <p className="text-sm text-slate-200 leading-relaxed">
          {article.abstract}
        </p>
      </div>

      {/* Sections Breakdown */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-white font-heading">Publication Outline & Key Sections</h3>
        <div className="space-y-4">
          {article.sections.map((sec, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-2">
              <h4 className="text-base font-bold text-white font-heading">{sec.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Download Action Footer */}
      {matchedResource && (
        <div className="p-8 rounded-3xl bg-[#14161F] border border-[#E8C364]/40 text-center space-y-4">
          <h3 className="text-xl font-bold text-white font-heading">
            Get the Complete Publication & Implementation Workbook
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Unlock the official PDF document instantly with zero wait time.
          </p>
          <button
            onClick={() => onOpenResource(matchedResource)}
            className="px-8 py-3.5 rounded-full bg-[#E8C364] text-black font-extrabold font-heading text-xs uppercase tracking-wider hover:brightness-110 transition-all inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Unlock PDF Download</span>
          </button>
        </div>
      )}

    </div>
  );
};
