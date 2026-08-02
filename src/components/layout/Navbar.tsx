import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_DETAILS } from '../../content/siteContent';

interface NavbarProps {
  onOpenLetsTalk: () => void;
  onLogoClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenLetsTalk, onLogoClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'How It Works', path: '/#services' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Blog', path: '/blog' },
    { label: 'Articles', path: '/articles' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path.startsWith('/#')) return location.hash === path.substring(1);
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#E8C364] text-black font-bold rounded-md shadow-lg"
      >
        Skip to main content
      </a>

      <header className="fixed top-0 left-0 right-0 z-40 py-4 px-4 sm:px-6 lg:px-8">
        <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 p-2.5 sm:px-6 rounded-full ${
          scrolled
            ? 'bg-[#14161F]/90 backdrop-blur-xl border border-[#E8C364]/30 shadow-2xl'
            : 'bg-[#14161F]/60 backdrop-blur-md border border-[#2A2F3D]'
        }`}>
          
          {/* Logo */}
          <Link to="/" onClick={() => onLogoClick?.()} className="flex items-center gap-2.5 group focus:outline-none">
            <img
              src="/assets/Logo_S_gold.svg"
              alt="Satpathy Solutions Emblem"
              className="h-7 w-auto transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-xs sm:text-sm tracking-wider text-white group-hover:text-[#E8C364] transition-colors">
                SATPATHY
              </span>
            </div>
          </Link>

          {/* Centered Floating Pill Navigation (Matching Video Frame 02) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#1C202B]/80 px-4 py-1.5 rounded-full border border-[#2A2F3D]">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`px-3 py-1 rounded-full text-xs font-medium tracking-wide transition-all ${
                    active
                      ? 'bg-[#E8C364] text-black font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons (Matching Video Frame 02) */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={onOpenLetsTalk}
              className="px-4 py-2 rounded-full border border-[#E8C364]/60 text-[#E8C364] hover:bg-[#E8C364] hover:text-black font-bold font-heading text-xs tracking-wider transition-all"
            >
              Book a Demo
            </button>

            <button
              onClick={onOpenLetsTalk}
              className="px-4 py-2 rounded-full bg-[#D9794C] hover:bg-[#E8C364] text-white hover:text-black font-bold font-heading text-xs tracking-wider uppercase transition-all shadow-md flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Let's Talk</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenLetsTalk}
              className="px-3 py-1.5 rounded-full bg-[#D9794C] text-white font-bold text-xs uppercase font-heading flex items-center gap-1"
            >
              <span>Talk</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white bg-[#1A1D27] border border-[#2A2F3D] rounded-full transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#E8C364]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Sheet */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-4 top-[75px] bg-[#0D0E12]/95 backdrop-blur-xl border border-[#2A2F3D] rounded-2xl px-6 py-6 space-y-4 animate-fade-in shadow-2xl z-40">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold tracking-wide flex items-center justify-between ${
                      active
                        ? 'bg-[#E8C364] text-black font-bold'
                        : 'text-slate-200 hover:bg-[#1C202B] hover:text-[#E8C364]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#2A2F3D] space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLetsTalk();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-[#D9794C] text-white font-bold font-heading text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Briefing (Let's Talk)</span>
              </button>

              <div className="p-3 rounded-xl bg-[#16181E] border border-[#2A2F3D] text-[11px] text-slate-400 space-y-1">
                <div className="flex items-center gap-1.5 text-[#E8C364] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{BUSINESS_DETAILS.registration.type}</span>
                </div>
                <p>UDYAM: {BUSINESS_DETAILS.registration.udyamNo}</p>
                <p>GSTIN: {BUSINESS_DETAILS.registration.gstin}</p>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
