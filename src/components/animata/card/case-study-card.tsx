import { Link } from 'react-router-dom';
import { Clock, User, ArrowRight } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface CaseStudyCardProps {
  title: string;
  category: string;
  summary: string;
  readTime: string;
  author: string;
  link: string;
  className?: string;
}

export function CaseStudyCard({
  title,
  category,
  summary,
  readTime,
  author,
  link,
  className,
}: CaseStudyCardProps) {
  return (
    <div className={cn("group/study relative h-[340px] w-full perspective-[1200px]", className)}>
      {/* Back layer / base stack depth card */}
      <div className="absolute inset-0 h-full w-full rounded-2xl bg-[#0F1118] border border-[#2A2F3D] shadow-lg" />

      {/* Main Card Front (Book opening 3D effect on hover) */}
      <div className="relative z-20 h-full w-full origin-left transition-transform duration-500 ease-out transform-3d group-hover/study:transform-[rotateY(-16deg)_scale(0.98)]">
        <div className="h-full w-full rounded-2xl bg-[#14161F] border border-[#2A2F3D] p-6 flex flex-col justify-between shadow-xl group-hover/study:border-[#E8C364]/50 group-hover/study:shadow-[0_0_30px_rgba(232,195,100,0.12)] transition-all">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="text-[#E8C364] font-bold font-mono text-[11px] uppercase tracking-wider">{category}</span>
              <span className="flex items-center gap-1 font-mono text-[11px]">
                <Clock className="w-3 h-3 text-[#E8C364]" />
                {readTime}
              </span>
            </div>

            <h3 className="text-lg font-bold text-white font-heading line-clamp-2 leading-snug group-hover/study:text-[#E8C364] transition-colors">
              {title}
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
              {summary}
            </p>
          </div>

          <div className="pt-4 border-t border-[#2A2F3D] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-400">
              <User className="w-3.5 h-3.5 text-[#E8C364]" />
              <span className="text-slate-300 font-medium">{author}</span>
            </div>

            <span className="text-[#E8C364] font-bold flex items-center gap-1 text-[11px] group-hover/study:translate-x-1 transition-transform">
              <span>Read Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Sliding Gold Tab coming out from behind on hover */}
      <div className="z-10 absolute bottom-3 right-0 flex h-48 w-12 -translate-x-6 transform items-center justify-center rounded-r-xl bg-[#E8C364] text-black font-extrabold text-[10px] tracking-widest shadow-xl transition-all duration-300 ease-in-out group-hover/study:translate-x-5 group-hover/study:rotate-[4deg]">
        <div className="-rotate-90 whitespace-nowrap font-heading uppercase text-black font-black">
          READ ARTICLE →
        </div>
      </div>

      {/* Full Card Click Target */}
      <Link to={link} className="absolute inset-0 z-30 focus:outline-none" aria-label={`Read article: ${title}`} />
    </div>
  );
}

export default CaseStudyCard;
