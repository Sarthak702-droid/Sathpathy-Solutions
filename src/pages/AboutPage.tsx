import React from 'react';
import { ShieldCheck, Calendar, Cpu, Code2, Server, Globe, MapPin } from 'lucide-react';
import { BUSINESS_DETAILS } from '../content/siteContent';

interface AboutPageProps {
  onOpenLetsTalk: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenLetsTalk }) => {
  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8C364]/10 border border-[#E8C364]/30 text-[#E8C364] text-xs font-semibold">
          <span>EST. {BUSINESS_DETAILS.established}</span>
          <span>•</span>
          <span>Cloud-Native Operations</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">
          Who We Are: <span className="text-gold-gradient">Satpathy Solutions</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          We are a premium IT and AI consultancy dedicated to turning manual operational bottlenecks into autonomous profit engines for Indian MSMEs, SMBs, and scaling technology startups.
        </p>
      </div>

      {/* Founder Profile */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#14161F] border border-[#2A2F3D] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <div className="lg:col-span-4 text-center space-y-4">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-[#E8C364] mx-auto shadow-2xl gold-glow relative group">
            <img
              src="/assets/founder-portrait.jpeg"
              alt="Soumyajeet Satpathy — Founder & Fractional CTO"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white font-heading">
              {BUSINESS_DETAILS.founder.name}
            </h2>
            <p className="text-xs font-bold text-[#E8C364] font-mono mt-1">
              {BUSINESS_DETAILS.founder.role}
            </p>
          </div>

          <div className="pt-2 flex items-center justify-center gap-2 text-xs text-slate-400 font-mono">
            <MapPin className="w-3.5 h-3.5 text-[#E8C364]" />
            <span>Cuttack, Odisha, IN</span>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-5 border-t lg:border-t-0 lg:border-l border-[#2A2F3D] pt-6 lg:pt-0 lg:pl-8">
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#E8C364] font-heading">
              Leadership Philosophy
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              "{BUSINESS_DETAILS.founder.bio}"
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#2A2F3D] text-xs">
            <div className="space-y-1">
              <span className="text-slate-400 block font-semibold">Direct Email:</span>
              <a href={`mailto:${BUSINESS_DETAILS.founder.email}`} className="text-[#E8C364] font-mono hover:underline">
                {BUSINESS_DETAILS.founder.email}
              </a>
            </div>

            <div className="space-y-1">
              <span className="text-slate-400 block font-semibold">Direct Phone:</span>
              <a href={`tel:${BUSINESS_DETAILS.founder.phone}`} className="text-[#E8C364] font-mono hover:underline">
                {BUSINESS_DETAILS.founder.phone}
              </a>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenLetsTalk}
              className="px-6 py-3 rounded-xl bg-[#E8C364] text-black font-bold font-heading text-xs uppercase tracking-wider hover:brightness-110 transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Strategic Session with {BUSINESS_DETAILS.founder.name}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Technology Arsenal */}
      <div className="space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364]">
            <Code2 className="w-4 h-4" />
            <span>Built for Modern Scale</span>
          </div>
          <h2 className="text-3xl font-extrabold font-heading text-white">
            Our Technology Arsenal
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-3">
            <Globe className="w-6 h-6 text-[#E8C364]" />
            <h3 className="text-base font-bold text-white font-heading">Frontend & UI</h3>
            <p className="text-xs text-slate-300">React 18+, TypeScript, Tailwind CSS v4, GSAP 3 scroll animations, TanStack Router.</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-3">
            <Server className="w-6 h-6 text-[#E8C364]" />
            <h3 className="text-base font-bold text-white font-heading">Server & Cloud</h3>
            <p className="text-xs text-slate-300">Node.js, Python FastAPI, Serverless Webhooks, AWS Lambda, PostgreSQL, Supabase.</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-3">
            <Cpu className="w-6 h-6 text-[#E8C364]" />
            <h3 className="text-base font-bold text-white font-heading">AI & LLM Ops</h3>
            <p className="text-xs text-slate-300">LangChain, OpenAI API, Private Vector DBs, Local Retrieval-Augmented Generation (RAG).</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#E8C364]" />
            <h3 className="text-base font-bold text-white font-heading">Security & Governance</h3>
            <p className="text-xs text-slate-300">Role-Based Access Control, Encrypted Backups, UDYAM & GST Compliance Data Governance.</p>
          </div>
        </div>
      </div>

      {/* Compliance & Registration */}
      <div className="p-8 rounded-3xl bg-[#161822] border border-[#E8C364]/30 space-y-4">
        <div className="flex items-center gap-3 text-emerald-400">
          <ShieldCheck className="w-6 h-6" />
          <h2 className="text-xl font-bold font-heading text-white">
            Official Regulatory Identifiers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-slate-300 pt-2">
          <div className="p-4 rounded-xl bg-[#1A1D27] border border-[#2A2F3D]">
            <span className="text-slate-400 block text-[10px] uppercase">Entity Classification</span>
            <span className="text-white font-bold">{BUSINESS_DETAILS.registration.type}</span>
          </div>

          <div className="p-4 rounded-xl bg-[#1A1D27] border border-[#2A2F3D]">
            <span className="text-slate-400 block text-[10px] uppercase">UDYAM Number</span>
            <span className="text-[#E8C364] font-bold">{BUSINESS_DETAILS.registration.udyamNo}</span>
          </div>

          <div className="p-4 rounded-xl bg-[#1A1D27] border border-[#2A2F3D]">
            <span className="text-slate-400 block text-[10px] uppercase">GSTIN Identifier</span>
            <span className="text-[#E8C364] font-bold">{BUSINESS_DETAILS.registration.gstin}</span>
          </div>
        </div>
      </div>

    </div>
  );
};
