import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Calendar } from 'lucide-react';
import { PROJECTS } from '../content/siteContent';

interface ProjectDetailPageProps {
  onOpenLetsTalk: () => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ onOpenLetsTalk }) => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white font-heading">Project Not Found</h1>
        <p className="text-xs text-slate-400">The requested project case study could not be located.</p>
        <Link to="/projects" className="inline-block px-4 py-2 bg-[#E8C364] text-black font-bold rounded-lg text-xs">
          Return to Projects Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12">
      
      {/* Back Link */}
      <Link to="/projects" className="inline-flex items-center gap-2 text-xs text-[#E8C364] font-semibold hover:underline">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Projects</span>
      </Link>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30 text-xs font-bold font-mono">
            {project.status}
          </span>
          <span className="text-xs text-slate-400 font-mono">{project.clientType}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black font-heading text-white">
          {project.title}
        </h1>

        <p className="text-base text-slate-300 leading-relaxed">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="text-xs font-mono px-3 py-1 rounded-lg bg-[#16181E] border border-[#2A2F3D] text-[#E8C364]">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Impact Box */}
      <div className="p-6 rounded-2xl bg-[#14161F] border border-[#E8C364]/40 space-y-2">
        <span className="text-xs font-bold text-[#E8C364] uppercase tracking-wider block font-heading">
          Measured Outcome & Business Impact
        </span>
        <p className="text-lg font-bold text-white">
          {project.impact}
        </p>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-3">
          <h3 className="text-lg font-bold text-white font-heading">The Core Problem</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{project.problem}</p>
        </div>

        <div className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-3">
          <h3 className="text-lg font-bold text-white font-heading">Our Engineering Solution</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{project.solution}</p>
        </div>
      </div>

      {/* Architecture */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white font-heading">System Architecture Highlights</h3>
        <div className="space-y-3">
          {project.architecture.map((arch, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#14161F] border border-[#2A2F3D] text-xs text-slate-200 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#E8C364]/10 text-[#E8C364] flex items-center justify-center font-bold font-mono shrink-0">
                {i + 1}
              </span>
              <span className="pt-0.5">{arch}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Key Results */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white font-heading">Key Quantified Results</h3>
        <div className="space-y-2">
          {project.keyResults.map((res, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-xs text-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{res}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Call Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#161822] to-[#14161F] border border-[#E8C364]/30 text-center space-y-4">
        <h3 className="text-xl font-bold text-white font-heading">
          Need a Custom System Built for Your MSME?
        </h3>
        <p className="text-xs text-slate-300 max-w-md mx-auto">
          Book a 30-minute strategy session to outline your architecture, timeline, and fixed-cost proposal.
        </p>
        <button
          onClick={onOpenLetsTalk}
          className="px-8 py-3.5 rounded-full bg-[#E8C364] text-black font-extrabold font-heading text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-[#E8C364]/20 inline-flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Schedule Briefing (Let's Talk)</span>
        </button>
      </div>

    </div>
  );
};
