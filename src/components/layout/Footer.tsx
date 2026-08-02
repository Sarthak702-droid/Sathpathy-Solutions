import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, Calendar, ArrowUpRight, CheckCircle } from 'lucide-react';
import { BUSINESS_DETAILS } from '../../content/siteContent';

interface FooterProps {
  onOpenLetsTalk: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLetsTalk }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(BUSINESS_DETAILS.founder.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer className="bg-[#0A0B0E] border-t border-[#2A2F3D] text-slate-300 pt-16 pb-12 relative overflow-hidden z-10">
      
      {/* Decorative Top Line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#E8C364]/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand & Registration */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/assets/Logo_S_gold.svg"
                alt="Satpathy Solutions emblem"
                className="h-10 w-auto"
              />
              <div>
                <span className="font-heading font-black text-lg tracking-wider text-white">
                  SATPATHY SOLUTIONS
                </span>
                <p className="text-xs text-[#E8C364] font-semibold">{BUSINESS_DETAILS.tagline}</p>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {BUSINESS_DETAILS.positioning} turning manual operational bottlenecks into profit engines, growth systems, clear wins, and complete autonomy for Indian MSMEs and SMBs.
            </p>

            <div className="p-4 rounded-xl bg-[#14161F] border border-[#2A2F3D] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>{BUSINESS_DETAILS.registration.type}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-400 font-mono">
                <div>UDYAM: <span className="text-slate-200">{BUSINESS_DETAILS.registration.udyamNo}</span></div>
                <div>GSTIN: <span className="text-slate-200">{BUSINESS_DETAILS.registration.gstin}</span></div>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E8C364] font-heading">
              Public Routes
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/" className="hover:text-[#E8C364] transition-colors flex items-center gap-1.5">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E8C364] transition-colors flex items-center gap-1.5">
                  <span>About Us & Founder</span>
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#E8C364] transition-colors flex items-center gap-1.5">
                  <span>Projects & Products</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#E8C364] transition-colors flex items-center gap-1.5">
                  <span>Blog & Insights</span>
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-[#E8C364] transition-colors flex items-center gap-1.5">
                  <span>Articles & Whitepapers</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E8C364] transition-colors flex items-center gap-1.5">
                  <span>Initiate Contact Protocol</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E8C364] font-heading">
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E8C364] shrink-0 mt-0.5" />
                <div>
                  <button
                    onClick={copyEmail}
                    className="hover:text-[#E8C364] transition-colors text-left flex items-center gap-1 font-mono"
                    title="Click to copy email"
                  >
                    <span>{BUSINESS_DETAILS.founder.email}</span>
                    {copiedEmail && <CheckCircle className="w-3 h-3 text-emerald-400" />}
                  </button>
                  <span className="text-[10px] text-slate-500 block">Click to copy email</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 font-mono">
                <Phone className="w-4 h-4 text-[#E8C364] shrink-0" />
                <a href={`tel:${BUSINESS_DETAILS.founder.phone}`} className="hover:text-[#E8C364]">
                  {BUSINESS_DETAILS.founder.phone}
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-[11px] leading-relaxed text-slate-400">
                <MapPin className="w-4 h-4 text-[#E8C364] shrink-0 mt-0.5" />
                <span>{BUSINESS_DETAILS.founder.address}</span>
              </div>
            </div>
          </div>

          {/* Let's Talk Persistent CTA Box */}
          <div className="bg-[#14161F] p-5 rounded-2xl border border-[#E8C364]/30 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#E8C364]">
                <Calendar className="w-3.5 h-3.5" />
                <span>Executive Access</span>
              </div>
              <h5 className="font-bold text-white text-sm font-heading">
                Ready to Automate Your Business?
              </h5>
              <p className="text-[11px] text-slate-400">
                Book a 30-min strategy briefing directly with {BUSINESS_DETAILS.founder.name} ({BUSINESS_DETAILS.founder.role}).
              </p>
            </div>

            <button
              onClick={onOpenLetsTalk}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E8C364] to-[#C49733] text-black font-bold font-heading text-xs tracking-wider uppercase transition-all duration-300 hover:brightness-110 flex items-center justify-center gap-2 shadow-lg shadow-[#E8C364]/20"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Large AUTOMATE Interactive Typography Section */}
        <div className="pt-8 border-t border-[#1C202B] text-center select-none">
          <span className="font-heading font-black text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-[#2A2F3D] to-[#12141A] tracking-tighter hover:from-[#E8C364]/30 hover:to-[#12141A] transition-all duration-500 block">
            AUTOMATE
          </span>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 border-t border-[#1C202B]">
          <p>© {new Date().getFullYear()} Satpathy Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6 text-[11px]">
            <Link to="/contact" className="hover:text-slate-300">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-slate-300">Terms of Engagement</Link>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E8C364] transition-colors"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
