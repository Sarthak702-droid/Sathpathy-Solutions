import { Bot, Star, ShieldCheck, Sparkles, Server } from 'lucide-react';
import { cn } from '../../../lib/utils';

function BentoCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden rounded-3xl p-6 transition-all duration-300 border border-[#2A2F3D] hover:border-[#E8C364]/50 hover:shadow-[0_0_30px_rgba(232,195,100,0.12)]", className)}>
      {children}
    </div>
  );
}

function FeatureOne() {
  return (
    <BentoCard className="flex flex-col justify-between bg-gradient-to-br from-[#1E1B10] to-[#14161F] border-[#E8C364]/30">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold font-mono text-[#E8C364] uppercase tracking-wider">Client Rating</span>
        <Star className="w-4 h-4 text-[#E8C364] fill-[#E8C364]" />
      </div>
      <div className="mt-6 flex items-end justify-between">
        <div>
          <div className="text-4xl sm:text-6xl font-black font-heading text-white">4.9</div>
          <div className="text-[10px] text-slate-400 font-mono">100% Audit Verified</div>
        </div>
        <sup className="text-2xl text-[#E8C364] font-bold">★</sup>
      </div>
    </BentoCard>
  );
}

function FeatureTwo() {
  return (
    <BentoCard className="relative flex flex-col justify-between bg-gradient-to-br from-[#D9794C]/20 via-[#14161F] to-[#0D0E12] sm:col-span-2 border-[#D9794C]/40">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-bold text-[#D9794C] uppercase tracking-wider">Production Output</span>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#D9794C]/20 text-[#D9794C] border border-[#D9794C]/30">
          Live Systems
        </span>
      </div>
      <div className="mt-4 space-y-1">
        <div className="text-3xl sm:text-5xl font-black font-heading text-white">
          15+ Cloud Engines
        </div>
        <p className="text-xs text-slate-300">
          Shipped for regional MSMEs, government vendors, and enterprise clients across Odisha & Pan-India.
        </p>
      </div>
    </BentoCard>
  );
}

function FeatureThree() {
  return (
    <BentoCard className="flex flex-col justify-between bg-[#14161F]">
      <div className="flex items-center justify-between">
        <Bot className="w-6 h-6 text-[#E8C364]" />
        <span className="text-[10px] font-mono text-[#E8C364]">AI Engine</span>
      </div>
      <div className="mt-4 space-y-2">
        <div className="text-xs text-slate-400 font-mono">"Process today's leads"</div>
        <div className="p-2.5 rounded-xl bg-[#1A1D27] border border-[#2A2F3D] text-[11px] text-emerald-400 font-mono font-semibold">
          ✓ 12 Leads Qualified & CRM Synced
        </div>
      </div>
    </BentoCard>
  );
}

function FeatureFour() {
  return (
    <BentoCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#14161F] to-[#1A1D27] sm:col-span-2">
      <div className="space-y-1">
        <div className="text-xs font-mono text-[#E8C364] uppercase font-bold">Autonomous Reports</div>
        <div className="text-xl font-bold font-heading text-white">Daily Operational Audit</div>
        <p className="text-xs text-slate-300">Instant PDF & WhatsApp summary generated at 9:00 AM daily.</p>
      </div>
      <div className="p-3 rounded-2xl bg-[#0D0E12] border border-[#2A2F3D] text-xs font-mono text-emerald-400 shrink-0 flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <span>100% Accurate</span>
      </div>
    </BentoCard>
  );
}

function FeatureFive() {
  return (
    <BentoCard className="flex flex-col items-center justify-center bg-gradient-to-br from-[#161822] via-[#14161F] to-[#0D0E12] sm:col-span-2 border-[#E8C364]/30">
      <div className="text-2xl sm:text-5xl font-black font-heading uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#E8C364] via-amber-200 to-[#D9794C]">
        SATPATHY STACK
      </div>
      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-1">
        Autonomous Cloud Infrastructure
      </div>
    </BentoCard>
  );
}

function FeatureSix() {
  return (
    <BentoCard className="flex flex-col justify-between bg-[#14161F]">
      <div className="flex items-center justify-between">
        <Server className="w-5 h-5 text-[#38BDF8]" />
        <span className="text-[10px] font-mono text-[#38BDF8]">SLA 99.9%</span>
      </div>
      <div className="mt-4 space-y-2">
        <div className="text-sm font-bold text-white font-heading">Systems Performance</div>
        <div className="flex items-end gap-1.5 h-12 pt-2">
          <div className="flex-1 bg-[#38BDF8]/20 rounded-t h-[40%]" />
          <div className="flex-1 bg-[#38BDF8]/40 rounded-t h-[65%]" />
          <div className="flex-1 bg-[#38BDF8]/60 rounded-t h-[80%]" />
          <div className="flex-1 bg-[#38BDF8] rounded-t h-[100%]" />
        </div>
      </div>
    </BentoCard>
  );
}

function FeatureSeven() {
  return (
    <BentoCard className="flex flex-col justify-between bg-[#14161F]">
      <div className="text-xs font-mono text-[#E8C364] font-bold uppercase">Enterprise Tech</div>
      <div className="space-y-1.5 my-2">
        <div className="px-2.5 py-1 rounded-lg bg-[#0D0E12] text-xs font-mono text-slate-300 border border-[#2A2F3D]">React & Vite</div>
        <div className="px-2.5 py-1 rounded-lg bg-[#0D0E12] text-xs font-mono text-slate-300 border border-[#2A2F3D]">Python & AI</div>
        <div className="px-2.5 py-1 rounded-lg bg-[#0D0E12] text-xs font-mono text-slate-300 border border-[#2A2F3D]">AWS & Convex</div>
      </div>
    </BentoCard>
  );
}

function FeatureEight() {
  return (
    <BentoCard className="flex flex-col justify-between bg-gradient-to-br from-[#14161F] to-[#1A1D27] sm:col-span-2">
      <div className="flex items-center justify-between">
        <div className="text-xs font-mono font-bold text-emerald-400 uppercase">Automation Dispatcher</div>
        <Sparkles className="w-4 h-4 text-emerald-400" />
      </div>
      <div className="mt-3 space-y-1">
        <div className="text-lg font-bold font-heading text-white">Zero-Lag WhatsApp & Email Engine</div>
        <p className="text-xs text-slate-300">
          Dispatches follow-ups, quotes, and CRM record updates in under 45 seconds automatically.
        </p>
      </div>
    </BentoCard>
  );
}

export function BentoGridEight() {
  return (
    <div className="w-full min-w-0">
      <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-4">
        <FeatureOne />
        <FeatureTwo />
        <FeatureThree />
        <FeatureFour />
        <FeatureFive />
        <FeatureSix />
        <FeatureSeven />
        <FeatureEight />
      </div>
    </div>
  );
}

export default BentoGridEight;
