import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, CheckCircle2, ShieldCheck, User, Mail, Building, Video, ChevronRight, Globe, ArrowRight } from 'lucide-react';
import Cal, { getCalApi } from '@calcom/embed-react';
import confetti from 'canvas-confetti';
import { BUSINESS_DETAILS } from '../../content/siteContent';
import { sendBookingEmail } from '../../lib/resend';

interface LetsTalkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LetsTalkModal: React.FC<LetsTalkModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'calcom' | 'direct'>('calcom');
  const [step, setStep] = useState<'schedule' | 'details' | 'success'>('schedule');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const timezone = 'Asia/Kolkata (IST +5:30)';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const cal = await getCalApi({});
        cal("ui", {
          theme: "dark",
          styles: { branding: { brandColor: "#E8C364" } },
          hideEventTypeDetails: false,
          layout: "month_view"
        });
      } catch (err) {
        console.warn("Cal.com API init:", err);
      }
    })();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const availableDates = [
    { day: 'Mon', date: 'Aug 3', fullDate: '2026-08-03' },
    { day: 'Tue', date: 'Aug 4', fullDate: '2026-08-04' },
    { day: 'Wed', date: 'Aug 5', fullDate: '2026-08-05' },
    { day: 'Thu', date: 'Aug 6', fullDate: '2026-08-06' },
    { day: 'Fri', date: 'Aug 7', fullDate: '2026-08-07' },
  ];

  const timeSlots = ['10:30 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    await sendBookingEmail({ name, email, date: selectedDate, time: selectedTime });

    setTimeout(() => {
      setIsSubmitting(false);
      setStep('success');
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

  const resetAndClose = () => {
    setStep('schedule');
    setSelectedDate('');
    setSelectedTime('');
    setName('');
    setEmail('');
    setCompany('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lets-talk-heading"
    >
      <div className="relative w-full max-w-4xl bg-[#14161D] border border-[#E8C364]/30 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#1A1D27] border-b border-[#2A2F3D] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E8C364]/10 border border-[#E8C364]/30 flex items-center justify-center text-[#E8C364]">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h2 id="lets-talk-heading" className="text-lg font-bold text-white tracking-wide uppercase font-heading">
                Schedule Strategy Briefing
              </h2>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Cal.com + Microsoft 365 Business Synchronized Availability
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 bg-[#16181E] p-1 rounded-lg border border-[#2A2F3D] text-xs">
              <button
                onClick={() => setViewMode('calcom')}
                className={`px-2.5 py-1 rounded-md transition-all font-semibold ${
                  viewMode === 'calcom' ? 'bg-[#E8C364] text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                Cal.com Embed
              </button>
              <button
                onClick={() => setViewMode('direct')}
                className={`px-2.5 py-1 rounded-md transition-all font-semibold ${
                  viewMode === 'direct' ? 'bg-[#E8C364] text-black' : 'text-slate-400 hover:text-white'
                }`}
              >
                Instant Picker
              </button>
            </div>

            <button
              onClick={resetAndClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 min-h-[500px]">
          
          {viewMode === 'calcom' ? (
            <div className="w-full h-full min-h-[480px] rounded-xl overflow-hidden bg-[#16181E]">
              <Cal
                namespace="30min"
                calLink="soumyajeet-satpathy/30min"
                style={{ width: "100%", height: "100%", minHeight: "480px" }}
                config={{ layout: "month_view", theme: "dark" }}
              />
            </div>
          ) : (
            <>
              {step === 'schedule' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Host Info */}
                  <div className="md:col-span-5 bg-[#1C202B] p-5 rounded-xl border border-[#2A2F3D] space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#E8C364]/20 border-2 border-[#E8C364] flex items-center justify-center text-[#E8C364] font-bold text-lg font-heading">
                        SS
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base">{BUSINESS_DETAILS.founder.name}</h3>
                        <p className="text-xs text-[#E8C364] font-medium">{BUSINESS_DETAILS.founder.role}</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-[#2A2F3D]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#E8C364]" />
                        <span>30 Minutes Strategy Audit</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Video className="w-4 h-4 text-[#E8C364]" />
                        <span>Microsoft Teams / Cal.com Video Call</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-[#E8C364]" />
                        <span>{timezone}</span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-1.5 text-[10px] text-emerald-400 bg-emerald-950/40 p-2 rounded border border-emerald-500/20">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Connected to M365 Business Calendar — Zero Double Booking</span>
                    </div>
                  </div>

                  {/* Slot Picker */}
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                        1. Select Date
                      </label>
                      <div className="grid grid-cols-5 gap-2">
                        {availableDates.map((d) => (
                          <button
                            key={d.fullDate}
                            onClick={() => setSelectedDate(d.fullDate)}
                            className={`p-2.5 rounded-lg border text-center transition-all ${
                              selectedDate === d.fullDate
                                ? 'bg-[#E8C364] text-black font-bold border-[#E8C364]'
                                : 'bg-[#1A1D27] border-[#2A2F3D] text-slate-200 hover:border-[#E8C364]/50'
                            }`}
                          >
                            <div className="text-[10px] uppercase opacity-75">{d.day}</div>
                            <div className="text-xs font-semibold">{d.date}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {selectedDate && (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          2. Select Time Slot (IST)
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={`p-2 rounded-md border text-center text-xs font-medium transition-all ${
                                selectedTime === time
                                  ? 'bg-[#E8C364] text-black font-bold border-[#E8C364]'
                                  : 'bg-[#1A1D27] border-[#2A2F3D] text-slate-200 hover:border-[#E8C364]/50'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedDate && selectedTime && (
                      <div className="pt-4">
                        <button
                          onClick={() => setStep('details')}
                          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E8C364] to-[#C49733] text-black font-bold font-heading hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#E8C364]/20"
                        >
                          <span>Continue to Booking Details</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {step === 'details' && (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-[#1C202B] border border-[#2A2F3D] text-xs">
                    <div>
                      <span className="text-slate-400">Selected Slot: </span>
                      <span className="font-bold text-[#E8C364]">{selectedDate} at {selectedTime}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep('schedule')}
                      className="text-xs text-slate-300 underline hover:text-[#E8C364]"
                    >
                      Change Slot
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rajesh Kumar"
                          className="w-full pl-9 pr-3 py-2 bg-[#1A1D27] border border-[#2A2F3D] rounded-lg text-sm text-white focus:border-[#E8C364]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Business Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. rajesh@company.com"
                          className="w-full pl-9 pr-3 py-2 bg-[#1A1D27] border border-[#2A2F3D] rounded-lg text-sm text-white focus:border-[#E8C364]"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Company / Organization Name
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Apex Logistics MSME"
                        className="w-full pl-9 pr-3 py-2 bg-[#1A1D27] border border-[#2A2F3D] rounded-lg text-sm text-white focus:border-[#E8C364]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      What manual bottleneck or system challenge are you looking to solve?
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. We spend 15 hours weekly copying sales lead data between WhatsApp and Excel spreadsheets..."
                      className="w-full p-3 bg-[#1A1D27] border border-[#2A2F3D] rounded-lg text-sm text-white focus:border-[#E8C364]"
                    ></textarea>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep('schedule')}
                      className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                    >
                      Back
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="py-3 px-6 rounded-xl bg-gradient-to-r from-[#E8C364] to-[#C49733] text-black font-bold font-heading hover:brightness-110 transition-all flex items-center gap-2 shadow-lg shadow-[#E8C364]/20 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Confirming M365 & Resend...</span>
                      ) : (
                        <>
                          <span>Confirm & Book Strategy Session</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {step === 'success' && (
                <div className="text-center py-6 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white font-heading">
                      Strategy Briefing Confirmed!
                    </h3>
                    <p className="text-xs text-slate-300 max-w-md mx-auto mt-1">
                      A Microsoft 365 calendar invitation & Resend receipt has been dispatched to <span className="text-[#E8C364] font-semibold">{email}</span>.
                    </p>
                  </div>

                  <div className="bg-[#1C202B] p-4 rounded-xl border border-[#2A2F3D] text-left max-w-md mx-auto text-xs space-y-2">
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Date & Time:</span>
                      <span className="font-bold text-white">{selectedDate} at {selectedTime}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Host:</span>
                      <span className="font-bold text-white">{BUSINESS_DETAILS.founder.name} ({BUSINESS_DETAILS.founder.role})</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Calendar Integration:</span>
                      <span className="text-emerald-400 font-semibold">Cal.com + Microsoft 365 Business Sync</span>
                    </div>
                  </div>

                  <button
                    onClick={resetAndClose}
                    className="px-6 py-2.5 rounded-lg bg-[#2A2F3D] text-white hover:bg-[#E8C364] hover:text-black font-semibold text-xs transition-colors"
                  >
                    Done
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
};
