import React, { useState, useEffect } from 'react';
import { X, Download, CheckCircle2, FileText, Mail, Shield, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { ResourceItem } from '../../types';
import { sendResourceEmail } from '../../lib/resend';

interface ResourceUnlockModalProps {
  resource: ResourceItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ResourceUnlockModal: React.FC<ResourceUnlockModalProps> = ({ resource, isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !resource) return null;

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !consent) return;

    setIsDownloading(true);

    // Trigger Resend email receipt
    await sendResourceEmail({
      email,
      resourceTitle: resource.title,
      filename: resource.filename,
    });

    setTimeout(() => {
      setIsDownloading(false);
      setDownloadComplete(true);

      // Trigger automatic simulated file download
      const element = document.createElement('a');
      const fileContent = `SATPATHY SOLUTIONS — ${resource.title}\nFormat: ${resource.format}\nVersion: 2026.1\n\nThank you for requesting this resource. Our technical team is committed to helping Indian MSMEs and SMBs eliminate manual operational bottlenecks.`;
      const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
      element.href = URL.createObjectURL(blob);
      element.download = resource.filename;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore
      }
    }, 1000);
  };

  const handleClose = () => {
    setEmail('');
    setDownloadComplete(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-modal-title"
    >
      <div className="relative w-full max-w-lg bg-[#14161D] border border-[#E8C364]/30 rounded-2xl shadow-2xl overflow-hidden text-slate-100 p-6 space-y-5">
        
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Resource Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8C364]/10 border border-[#E8C364]/30 text-[#E8C364] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{resource.badge}</span>
          </div>

          <h2 id="resource-modal-title" className="text-xl font-bold text-white font-heading">
            Unlock {resource.title}
          </h2>

          <p className="text-xs text-slate-300">
            {resource.description}
          </p>

          <div className="flex items-center gap-4 text-[11px] text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-[#E8C364]" />
              {resource.format}
            </span>
            <span>•</span>
            <span>Size: {resource.fileSize}</span>
          </div>
        </div>

        {/* Form Body */}
        {!downloadComplete ? (
          <form onSubmit={handleUnlock} className="space-y-4 pt-2 border-t border-[#2A2F3D]">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Enter your work/business email to receive instant download
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. founder@company.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#1A1D27] border border-[#2A2F3D] rounded-xl text-sm text-white focus:border-[#E8C364]"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-slate-400">
              <input
                type="checkbox"
                id="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#E8C364]"
              />
              <label htmlFor="consent" className="cursor-pointer">
                I agree to receive <span className="text-slate-200">{resource.title}</span> and relevant digital transformation insights from Satpathy Solutions. No spam guarantee.
              </label>
            </div>

            <button
              type="submit"
              disabled={isDownloading || !consent}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E8C364] to-[#C49733] text-black font-bold font-heading hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#E8C364]/20 disabled:opacity-50"
            >
              {isDownloading ? (
                <span>Generating Controlled Download via Resend...</span>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Unlock & Download Now ({resource.fileSize})</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-center text-slate-500 flex items-center justify-center gap-1">
              <Shield className="w-3 h-3 text-emerald-400" />
              Direct file delivery. Protected by Satpathy Solutions Privacy Gate.
            </p>
          </form>
        ) : (
          <div className="text-center py-4 space-y-4 pt-2 border-t border-[#2A2F3D]">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white font-heading">
                Download Started!
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                <span className="text-[#E8C364] font-semibold">{resource.filename}</span> has been transferred to your device. Resend notification sent to <span className="text-slate-200 font-medium">{email}</span>.
              </p>
            </div>

            <button
              onClick={handleClose}
              className="px-6 py-2 rounded-lg bg-[#2A2F3D] text-white hover:bg-[#E8C364] hover:text-black text-xs font-semibold transition-colors"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
