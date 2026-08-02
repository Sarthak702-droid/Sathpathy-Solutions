import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, CheckCircle2, XCircle, FileText, Download, ChevronRight, 
  Search, FileCode, Code2, TrendingUp, Calendar, Video, Mail, Database, Check,
  Play, Pause, Volume2, VolumeX
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BUSINESS_DETAILS, PROCESS_STEPS, PROJECTS, RESOURCES } from '../content/siteContent';
import type { ResourceItem, ProcessStep } from '../types';
import CardStack, { type CardStackItem } from '../components/animata/card/card-stack';
import ProductFeatureCard from '../components/animata/hero/product-features';
import { InteractiveFeatureGrid } from '../components/common/InteractiveFeatureGrid';
import BentoGridEight from '../components/animata/bento-grid/eight';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onOpenLetsTalk: () => void;
  onOpenResource: (resource: ResourceItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenLetsTalk, onOpenResource }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const showreelRef = useRef<HTMLVideoElement | null>(null);
  const [isShowreelPlaying, setIsShowreelPlaying] = useState(true);
  const [isShowreelMuted, setIsShowreelMuted] = useState(true);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Hero element reveals
    gsap.from('.gsap-hero-left', {
      opacity: 0,
      x: -40,
      duration: 1,
      ease: 'power3.out'
    });

    // === HERO CARD PREMIUM ANIMATIONS ===
    const heroCards = gsap.utils.toArray<HTMLElement>('.gsap-hero-card');

    // 1. Cinematic staggered entrance with deblur
    heroCards.forEach((card, i) => {
      gsap.fromTo(card,
        {
          opacity: 0,
          x: 80,
          scale: 0.92,
          filter: 'blur(8px)',
          rotateY: -8,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          filter: 'blur(0px)',
          rotateY: 0,
          duration: 0.9,
          delay: 0.3 + i * 0.2,
          ease: 'back.out(1.2)',
        }
      );
    });

    // 2. Gentle floating levitation (continuous, after entrance)
    const floatAmplitudes = [6, 8, 5, 7];
    const floatDurations = [3.0, 3.5, 4.0, 3.2];

    heroCards.forEach((card, i) => {
      gsap.to(card, {
        y: floatAmplitudes[i % 4],
        duration: floatDurations[i % 4],
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5 + i * 0.2,
      });
    });

    // 3. Sequential golden shimmer sweep (repeating)
    const shimmerTimeline = gsap.timeline({ repeat: -1, delay: 3, repeatDelay: 5 });
    heroCards.forEach((card, i) => {
      const shimmer = card.querySelector('.card-shimmer') as HTMLElement;
      if (shimmer) {
        shimmerTimeline.fromTo(shimmer,
          { x: '-100%' },
          { x: '200%', duration: 0.8, ease: 'power2.inOut' },
          i * 0.3
        );
      }
    });

    // 4. Timeline connector draw animation
    gsap.fromTo('.hero-timeline-connector',
      { scaleY: 0, transformOrigin: 'top center' },
      { scaleY: 1, duration: 1.8, delay: 0.5, ease: 'power3.inOut' }
    );

    // 5. Timeline dots stagger in
    gsap.from('.timeline-dot', {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      stagger: 0.2,
      delay: 1.0,
      ease: 'back.out(2)',
    });

    // ScrollTrigger reveals
    gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((elem) => {
      gsap.from(elem, {
        scrollTrigger: {
          trigger: elem,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out'
      });
    });

    // Staged card scaling choreography
    gsap.utils.toArray<HTMLElement>('.gsap-staged-card').forEach((card) => {
      gsap.fromTo(
        card,
        { scale: 0.94, opacity: 0.7 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 0.5
          }
        }
      );
    });

  }, { scope: containerRef });

  const getProcessIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-6 h-6 text-[#E8C364]" />;
      case 'FileCode': return <FileCode className="w-6 h-6 text-[#E8C364]" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-[#E8C364]" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-[#E8C364]" />;
      default: return <Search className="w-6 h-6 text-[#E8C364]" />;
    }
  };

  return (
    <div ref={containerRef} className="space-y-28 pb-24 overflow-hidden">
      
      {/* HERO SECTION WITH FLOATING FEED & CONCENTRIC RADIAL GEOMETRY (MATCHING VIDEO FRAME 02) */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[85vh] flex flex-col justify-center">
        
        {/* Background Concentric Vector Lines */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none opacity-20 hidden lg:block">
          <svg viewBox="0 0 700 700" className="w-full h-full stroke-[#E8C364]" fill="none">
            <circle cx="500" cy="350" r="150" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="500" cy="350" r="280" strokeWidth="1" />
            <circle cx="500" cy="350" r="400" strokeWidth="1" strokeDasharray="6 6" />
            <line x1="100" y1="200" x2="500" y2="350" strokeWidth="1" />
            <line x1="100" y1="350" x2="500" y2="350" strokeWidth="1" />
            <line x1="100" y1="500" x2="500" y2="350" strokeWidth="1" />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6 gsap-hero-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16181E] border border-[#E8C364]/30 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-[#E8C364] font-semibold">{BUSINESS_DETAILS.registration.type}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300 font-mono">UDYAM: {BUSINESS_DETAILS.registration.udyamNo}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight text-white leading-[1.08]">
              Close bottlenecks. <span className="text-gold-gradient block">Satpathy handles the rest.</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
              Your own team of autonomous cloud systems — replacing manual data entry, spreadsheet chaos, and delayed updates with 100% precision.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenLetsTalk}
                className="px-8 py-4 rounded-full bg-[#D9794C] hover:bg-[#E8C364] text-white hover:text-black font-extrabold font-heading text-xs tracking-widest uppercase transition-all duration-300 hover:scale-105 shadow-xl shadow-[#D9794C]/25 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Start Now</span>
              </button>

              <button
                onClick={onOpenLetsTalk}
                className="px-6 py-4 rounded-full bg-[#16181E] border border-[#E8C364]/50 text-white hover:border-[#E8C364] font-bold font-heading text-xs tracking-wider uppercase transition-all flex items-center gap-2"
              >
                <span>Schedule Briefing (Let's Talk)</span>
                <ChevronRight className="w-4 h-4 text-[#E8C364]" />
              </button>
            </div>
          </div>

          {/* Right Hero Column: Animated Stacked Cards */}
          <div className="lg:col-span-5 space-y-4 relative">

            {/* Animated Timeline Connector */}
            <div className="hero-timeline-connector absolute left-[19px] top-[28px] bottom-[28px] w-[2px] bg-gradient-to-b from-[#E8C364]/40 via-[#E8C364]/20 to-[#E8C364]/40 rounded-full hidden sm:block" />

            {/* Timeline dots */}
            <div className="absolute left-[14px] top-[24px] w-3 h-3 rounded-full bg-[#E8C364] timeline-dot hidden sm:block" />
            <div className="absolute left-[14px] top-[calc(25%+12px)] w-3 h-3 rounded-full bg-[#E8C364] timeline-dot hidden sm:block" />
            <div className="absolute left-[14px] top-[calc(50%+6px)] w-3 h-3 rounded-full bg-[#E8C364] timeline-dot hidden sm:block" />
            <div className="absolute left-[14px] bottom-[24px] w-3 h-3 rounded-full bg-[#E8C364] timeline-dot hidden sm:block" />

            {/* Card 1: Meeting completed */}
            <div className="gsap-hero-card group relative overflow-hidden p-4 rounded-2xl bg-[#161822]/90 border border-[#E8C364]/20 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4" style={{ perspective: '800px' }}>
              <div className="card-shimmer absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(232,195,100,0.08) 50%, transparent 100%)', transform: 'translateX(-100%)' }} />
              <div className="flex items-center gap-3 relative z-[2]">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">9:02 AM</div>
                  <div className="text-sm font-bold text-white">Meeting completed</div>
                  <div className="text-xs text-slate-400">Product briefing with Acme MSME</div>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center relative z-[2]">
                <Check className="w-4 h-4" />
              </div>
            </div>

            {/* Card 2: Follow-up drafted */}
            <div className="gsap-hero-card group relative overflow-hidden p-4 rounded-2xl bg-[#161822]/90 border border-[#E8C364]/20 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4 ml-0 sm:ml-6" style={{ perspective: '800px' }}>
              <div className="card-shimmer absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(232,195,100,0.08) 50%, transparent 100%)', transform: 'translateX(-100%)' }} />
              <div className="flex items-center gap-3 relative z-[2]">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">9:03 AM</div>
                  <div className="text-sm font-bold text-white">Follow-up drafted</div>
                  <div className="text-xs text-slate-400">Automated WhatsApp & Email summary</div>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center relative z-[2]">
                <Check className="w-4 h-4" />
              </div>
            </div>

            {/* Card 3: CRM & Stock updated */}
            <div className="gsap-hero-card group relative overflow-hidden p-4 rounded-2xl bg-[#161822]/90 border border-[#E8C364]/20 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4 ml-0 sm:ml-12" style={{ perspective: '800px' }}>
              <div className="card-shimmer absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(232,195,100,0.08) 50%, transparent 100%)', transform: 'translateX(-100%)' }} />
              <div className="flex items-center gap-3 relative z-[2]">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">9:03 AM</div>
                  <div className="text-sm font-bold text-white">CRM & Stock updated</div>
                  <div className="text-xs text-slate-400">Discovery Call → Pro-Sale</div>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center relative z-[2]">
                <Check className="w-4 h-4" />
              </div>
            </div>

            {/* Card 4: Next step scheduled */}
            <div className="gsap-hero-card group relative overflow-hidden p-4 rounded-2xl bg-[#161822]/90 border border-[#E8C364]/20 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4 ml-0 sm:ml-16" style={{ perspective: '800px' }}>
              <div className="card-shimmer absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(232,195,100,0.08) 50%, transparent 100%)', transform: 'translateX(-100%)' }} />
              <div className="flex items-center gap-3 relative z-[2]">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">9:04 AM</div>
                  <div className="text-sm font-bold text-white">Next step scheduled</div>
                  <div className="text-xs text-slate-400">M365 Calendar synced for Aug 5</div>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center relative z-[2]">
                <Check className="w-4 h-4" />
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* THE EXECUTION GAP: BEFORE VS. AFTER COMPARISON GRID (MATCHING VIDEO FRAME 06) */}
      <section className="gsap-reveal px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-14 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-10">
          
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364] font-mono">
              <span>↖ The Execution Gap</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white max-w-3xl leading-tight">
              You didn't get into business to do <span className="text-[#D9794C] underline decoration-2">data entry</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Before Column */}
            <div className="space-y-6 bg-[#1A1D27]/80 p-6 sm:p-8 rounded-2xl border border-rose-500/20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/60 text-rose-400 border border-rose-500/30 text-xs font-bold font-heading">
                <span>Before Satpathy Solutions</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>You log into 8 tools to close a single customer order.</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>You spend 40 minutes after every call on manual reporting nobody built a tool to handle.</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>Your CRM is a spreadsheet to-do list your team silently agreed to ignore.</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>Your best employees spend half their week doing manual entry instead of growing revenue.</span>
                </div>
              </div>
            </div>

            {/* After Column */}
            <div className="space-y-6 bg-[#1A1D27]/80 p-6 sm:p-8 rounded-2xl border border-emerald-500/20">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 text-xs font-bold font-heading">
                <span>After Satpathy Solutions</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Every action logged automatically in real time. You didn't touch a thing.</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Follow-up WhatsApp & Email sent before you even finished the next call.</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Your team is executing. Not administrating.</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>A predictable cloud pipeline your leadership can defend to the board.</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* CINEMATIC SHOWREEL — WATCH US IN ACTION */}
      <section className="gsap-reveal px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-6 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364]">
            <Play className="w-4 h-4" />
            <span>See It In Action</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
            Watch How We <span className="text-gold-gradient">Transform Operations</span>
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            A glimpse into our technology-driven approach — real systems, real automation, real results.
          </p>
        </div>

        <div className="mt-8 relative rounded-3xl overflow-hidden border border-[#E8C364]/30 showreel-container group">
          <video
            ref={showreelRef}
            src="/assets/showreel.mp4"
            muted={isShowreelMuted}
            loop
            playsInline
            autoPlay
            className="w-full aspect-video object-cover"
          />

          {/* Bottom gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E12]/60 via-transparent to-transparent pointer-events-none" />

          {/* Controls */}
          <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
            {/* Play / Pause */}
            <button
              onClick={() => {
                const vid = showreelRef.current;
                if (!vid) return;
                if (vid.paused) {
                  vid.play();
                  setIsShowreelPlaying(true);
                } else {
                  vid.pause();
                  setIsShowreelPlaying(false);
                }
              }}
              className="w-10 h-10 rounded-full bg-[#0D0E12]/70 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-[#E8C364] hover:text-black hover:border-[#E8C364] transition-all duration-300"
              aria-label={isShowreelPlaying ? 'Pause video' : 'Play video'}
            >
              {isShowreelPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            {/* Mute / Unmute */}
            <button
              onClick={() => {
                const vid = showreelRef.current;
                if (!vid) return;
                vid.muted = !vid.muted;
                setIsShowreelMuted(vid.muted);
              }}
              className="w-10 h-10 rounded-full bg-[#0D0E12]/70 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-[#E8C364] hover:text-black hover:border-[#E8C364] transition-all duration-300"
              aria-label={isShowreelMuted ? 'Unmute video' : 'Mute video'}
            >
              {isShowreelMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Brand watermark */}
          <div className="absolute bottom-4 left-6 z-10 flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <img src="/assets/Logo_S_gold.svg" alt="" className="h-5 w-auto" />
            <span className="text-[10px] font-heading font-bold text-white/80 tracking-wider uppercase">Satpathy Solutions</span>
          </div>
        </div>
      </section>


      {/* STAGED NUMBERED FEATURE CARDS (/ 01 TO / 06) (MATCHING VIDEO FRAME 12 & FRAME 20) */}
      <section id="services" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        
        <div className="gsap-reveal space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364] font-mono">
            <span>💡 Built Different</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
            Why Satpathy is different from <span className="text-gold-gradient">everything else</span>
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Most sales and IT tools wait to be used. Satpathy is the cloud system that never stops working.
          </p>
        </div>

        {/* 6 Staged Interactive Cards Grid */}
        <InteractiveFeatureGrid />

      </section>


      {/* ENTERPRISE BENTO GRID EIGHT SHOWCASE */}
      <section className="gsap-reveal px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364] font-mono">
            <span>⚡ Enterprise Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
            Built for Scale & <span className="text-gold-gradient">Zero Downtime</span>
          </h2>
          <p className="text-sm text-slate-400">
            A 360° overview of our cloud stack, verified SLA performance, autonomous AI engines, and daily metrics.
          </p>
        </div>

        <BentoGridEight />
      </section>


      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="gsap-reveal px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364]">
              <Code2 className="w-4 h-4" />
              <span>Proven Outcomes</span>
            </div>
            <h2 className="text-3xl font-extrabold font-heading text-white">
              Featured Systems & Case Studies
            </h2>
          </div>

          <Link
            to="/projects"
            className="text-xs font-bold uppercase tracking-wider text-[#E8C364] hover:underline flex items-center gap-1"
          >
            <span>View All Products & Shipped Systems</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((proj) => (
            <ProductFeatureCard
              key={proj.slug}
              project={proj}
              onOpenLetsTalk={onOpenLetsTalk}
            />
          ))}
        </div>
      </section>


      {/* PROCESS SECTION WITH ANIMATA CARD STACK */}
      <section className="gsap-reveal px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364]">
            <TrendingUp className="w-4 h-4" />
            <span>Our Thought Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
            4-Step Engineering Journey
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            From empirical bottleneck diagnosis to live continuous cloud operation. Click any card to step through the stack.
          </p>
        </div>

        <div className="pt-4">
          <CardStack<ProcessStep & CardStackItem>
            items={PROCESS_STEPS.map((step) => ({ id: `step-${step.stepNumber}`, ...step }))}
            depth={3}
            autoplay={true}
            autoplayInterval={5000}
          >
            <CardStack.Viewport className="min-h-[320px] max-w-2xl mx-auto">
              <CardStack.List<ProcessStep & CardStackItem>>
                {(step: ProcessStep & CardStackItem) => (
                  <CardStack.Card
                    key={step.id}
                    className="p-6 sm:p-8 rounded-3xl bg-[#14161F] border border-[#E8C364]/30 shadow-2xl space-y-5 cursor-pointer backdrop-blur-xl transition-shadow hover:shadow-[0_0_40px_rgba(232,195,100,0.15)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#E8C364]/10 border border-[#E8C364]/30 flex items-center justify-center">
                          {getProcessIcon(step.iconName)}
                        </div>
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#E8C364] font-bold">
                            Phase 0{step.stepNumber}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      <span className="text-4xl font-black font-heading text-[#E8C364]/20">
                        0{step.stepNumber}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-[#E8C364] font-mono">
                        {step.subtitle}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#2A2F3D] flex items-center justify-between text-xs">
                      <div className="text-slate-400">
                        <span className="font-semibold text-slate-300">Target Duration: </span>
                        <span className="text-[#E8C364] font-mono font-bold">{step.duration}</span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1 group-hover:text-[#E8C364]">
                        <span>Click to next step</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </CardStack.Card>
                )}
              </CardStack.List>
              <CardStack.Trigger full aria-label="Next step" />
            </CardStack.Viewport>
          </CardStack>
        </div>
      </section>


      {/* TRUST & COMPLIANCE SECTION */}
      <section className="gsap-reveal px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#161822] via-[#14161F] to-[#0D0E12] border border-[#E8C364]/30 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Legitimate, Compliant, and Ready</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                Registered for Government & Enterprise Contracting
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Satpathy Solutions operates under full Indian regulatory compliance, supplying verified cloud and software services to regional MSMEs, government vendors, and commercial enterprises.
              </p>
            </div>

            <div className="space-y-3 bg-[#1A1D27] p-5 rounded-2xl border border-[#2A2F3D] text-xs font-mono">
              <div className="text-[#E8C364] font-bold font-sans text-sm">{BUSINESS_DETAILS.registration.type}</div>
              <div>UDYAM NO: <span className="text-white font-bold">{BUSINESS_DETAILS.registration.udyamNo}</span></div>
              <div>GSTIN NO: <span className="text-white font-bold">{BUSINESS_DETAILS.registration.gstin}</span></div>
              <div className="text-[11px] text-emerald-400 font-sans font-semibold pt-1">
                ✓ Verified Business & Tax Compliance Status
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* RESOURCE VAULT / FOUNDER'S TOOLKIT */}
      <section id="resources" className="gsap-reveal px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8C364]">
            <FileText className="w-4 h-4" />
            <span>Stop Guessing. Start Optimizing.</span>
          </div>
          <h2 className="text-3xl font-extrabold font-heading text-white">
            The Founder’s Toolkit & Resource Vault
          </h2>
          <p className="text-xs text-slate-400 max-w-xl">
            Free diagnostic checklists, automation blueprints, and regional compliance guides for business owners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESOURCES.map((res) => (
            <div
              key={res.key}
              className="p-6 rounded-2xl bg-[#14161F] border border-[#2A2F3D] space-y-5 hover:border-[#E8C364]/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#E8C364]/10 text-[#E8C364] border border-[#E8C364]/30 inline-block">
                  {res.badge}
                </span>

                <h3 className="text-lg font-bold text-white font-heading">
                  {res.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {res.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#2A2F3D] space-y-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>{res.format}</span>
                  <span>{res.fileSize}</span>
                </div>

                <button
                  onClick={() => onOpenResource(res)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#1C202B] hover:bg-[#E8C364] text-white hover:text-black font-bold text-xs font-heading transition-colors flex items-center justify-center gap-2 border border-[#2A2F3D]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unlock & Download</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
