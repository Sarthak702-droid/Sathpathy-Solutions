import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Calendar, Copy, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_DETAILS } from '../content/siteContent';
import { sendBriefingEmail } from '../lib/resend';

interface ContactPageProps {
  onOpenLetsTalk: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenLetsTalk }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [briefing, setBriefing] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your name or organization.');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    if (!briefing.trim() || briefing.length < 10) {
      setStatus('error');
      setErrorMessage('Please provide a brief description of your project or bottleneck (min 10 chars).');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // Trigger Resend email dispatch
    await sendBriefingEmail({ name, email, briefing });

    setTimeout(() => {
      setStatus('success');
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore
      }
    }, 800);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setBriefing('');
    setStatus('idle');
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(BUSINESS_DETAILS.founder.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8C364]/10 border border-[#E8C364]/30 text-[#E8C364] text-xs font-semibold">
          <Send className="w-3.5 h-3.5" />
          <span>Initiate Contact Protocol</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black font-heading text-white">
          Start The <span className="text-gold-gradient">Conversation</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300">
          Transmit your project briefing below or schedule a direct strategy session on Cal.com.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Contact Details & Business Parameters */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Executive Direct Contacts */}
          <div className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-6">
            <h2 className="text-lg font-bold text-white font-heading uppercase tracking-wider">
              Direct Access & Coordinates
            </h2>

            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E8C364]/10 border border-[#E8C364]/30 flex items-center justify-center text-[#E8C364] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-mono">Executive Email</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-white font-bold">{BUSINESS_DETAILS.founder.email}</span>
                    <button
                      onClick={copyEmail}
                      className="p-1 text-slate-400 hover:text-[#E8C364] transition-colors"
                      title="Copy email"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {copied && <span className="text-[10px] text-emerald-400 font-semibold">Email copied to clipboard!</span>}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E8C364]/10 border border-[#E8C364]/30 flex items-center justify-center text-[#E8C364] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-mono">Executive Phone</span>
                  <a href={`tel:${BUSINESS_DETAILS.founder.phone}`} className="font-mono text-white font-bold hover:text-[#E8C364] block mt-0.5">
                    {BUSINESS_DETAILS.founder.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#E8C364]/10 border border-[#E8C364]/30 flex items-center justify-center text-[#E8C364] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-mono">Headquarters Location</span>
                  <p className="text-slate-300 leading-relaxed mt-0.5">{BUSINESS_DETAILS.founder.address}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A2F3D]">
              <button
                onClick={onOpenLetsTalk}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E8C364] to-[#C49733] text-black font-bold font-heading text-xs uppercase tracking-wider hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#E8C364]/20"
              >
                <Calendar className="w-4 h-4" />
                <span>Prefer Live Call? Open Cal.com</span>
              </button>
            </div>
          </div>

          {/* Regulatory Badges */}
          <div className="p-6 rounded-2xl bg-[#161822] border border-[#E8C364]/30 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Government Registered Enterprise</span>
            </div>

            <div className="text-xs font-mono text-slate-300 space-y-1">
              <div>UDYAM: <span className="text-[#E8C364]">{BUSINESS_DETAILS.registration.udyamNo}</span></div>
              <div>GSTIN: <span className="text-[#E8C364]">{BUSINESS_DETAILS.registration.gstin}</span></div>
            </div>
          </div>

        </div>

        {/* Project Briefing Form */}
        <div className="lg:col-span-7">
          <div className="p-8 rounded-3xl bg-[#14161F] border border-[#2A2F3D] space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white font-heading">
                Project Briefing Transmission
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Fill out the technical parameters below. Transmitted directly via Resend email notification.
              </p>
            </div>

            {status === 'error' && (
              <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {status !== 'success' ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Identity / Organization Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Somu / Apex Logistics MSME"
                    className="w-full p-3 bg-[#1A1D27] border border-[#2A2F3D] rounded-xl text-sm text-white focus:border-[#E8C364]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Comms Channel (Work Email) *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. founder@company.com"
                    className="w-full p-3 bg-[#1A1D27] border border-[#2A2F3D] rounded-xl text-sm text-white focus:border-[#E8C364]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Briefing / System Parameters *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={briefing}
                    onChange={(e) => setBriefing(e.target.value)}
                    placeholder="Describe your current manual bottleneck, desired automated workflow, or custom software requirements..."
                    className="w-full p-3 bg-[#1A1D27] border border-[#2A2F3D] rounded-xl text-sm text-white focus:border-[#E8C364]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#E8C364] to-[#C49733] text-black font-bold font-heading text-xs uppercase tracking-wider hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#E8C364]/20 disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    <span>Encrypting & Transmitting via Resend...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Briefing</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white font-heading">
                    Briefing Transmitted via Resend!
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
                    Transmission ID: <span className="text-[#E8C364] font-mono font-bold">SAT-{Math.floor(100000 + Math.random() * 900000)}</span>. Our technical leads are reviewing your parameters and will respond to <span className="text-white font-semibold">{email}</span> within 24 hours.
                  </p>
                </div>

                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-[#2A2F3D] text-white text-xs font-semibold hover:bg-[#E8C364] hover:text-black transition-colors"
                >
                  Transmit Another Briefing
                </button>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
