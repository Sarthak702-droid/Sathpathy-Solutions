import React, { useRef, useState, useEffect, useCallback } from 'react';

interface SplashOverlayProps {
  onComplete: () => void;
}

export const SplashOverlay: React.FC<SplashOverlayProps> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const handleDismiss = useCallback(() => {
    if (isFadingOut) return;
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 800);
  }, [isFadingOut, onComplete]);

  useEffect(() => {
    // Lock body scroll while loader is visible
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      if (video.duration) {
        const pct = Math.min(100, Math.round((video.currentTime / video.duration) * 100));
        setProgress(pct);
      }
    };

    const onEnded = () => {
      handleDismiss();
    };

    const onCanPlay = () => {
      setIsVideoReady(true);
      video.play().catch(() => {
        // Fallback for autoplay policy
        setTimeout(handleDismiss, 1500);
      });
    };

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);
    video.addEventListener('canplaythrough', onCanPlay);

    // Fallback timer max 12s
    const fallbackTimer = setTimeout(handleDismiss, 12000);

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('canplaythrough', onCanPlay);
      clearTimeout(fallbackTimer);
    };
  }, [handleDismiss]);

  // Telemetry Log Text based on Progress
  const getTelemetryLog = () => {
    if (progress < 35) return "INITIALIZING AUTONOMOUS CLOUD ENGINE...";
    if (progress < 75) return "SYNCING CRM TELEMETRY & AI PIPELINE...";
    return "SATPATHY SYSTEMS ONLINE";
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0C10] transition-all duration-700 ${
        isFadingOut ? 'splash-fade-out pointer-events-none' : ''
      }`}
    >
      {/* Background Matrix Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-[#E8C364]/0.04_1px,transparent_1px] [background-size:24px_24px] pointer-events-none" />

      {/* Skip Action Button */}
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute top-6 right-6 z-[110] px-4 py-2 rounded-full bg-[#14161F]/80 backdrop-blur-md border border-[#E8C364]/30 text-xs font-semibold font-mono text-[#E8C364] hover:bg-[#E8C364] hover:text-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-lg"
      >
        <span>Skip Intro</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 2L10 10M10 2L2 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Central High-Tech Loader Portal */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-8">
        
        {/* Glowing HUD Ring Container */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          
          {/* Outer Rotating HUD Arc 1 */}
          <svg className="absolute inset-0 w-full h-full hud-spin-cw text-[#E8C364]/40 pointer-events-none" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="1" strokeDasharray="30 15 60 20" fill="none" />
            <circle cx="100" cy="100" r="88" stroke="rgba(232,195,100,0.15)" strokeWidth="1" strokeDasharray="4 8" fill="none" />
          </svg>

          {/* Inner Counter-Rotating HUD Arc 2 */}
          <svg className="absolute inset-0 w-full h-full hud-spin-ccw text-[#D9794C]/50 pointer-events-none" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1.5" strokeDasharray="40 30" fill="none" />
          </svg>

          {/* Masked Liquid Gold Video Energy Core */}
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-2 border-[#E8C364]/60 relative portal-glow-pulse flex items-center justify-center bg-[#14161F]">
            <video
              ref={videoRef}
              src="/assets/intro-splash.mp4"
              muted
              playsInline
              preload="auto"
              className={`w-full h-full object-cover scale-125 transition-opacity duration-700 ${
                isVideoReady ? 'opacity-90' : 'opacity-0'
              }`}
            />
            {/* Blend Overlay to synthesize video into energy core */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/80 via-transparent to-[#0B0C10]/40 pointer-events-none mix-blend-overlay" />
          </div>
        </div>

        {/* Live Loader Telemetry & Percentage Counter */}
        <div className="text-center space-y-2 max-w-sm">
          <div className="text-3xl sm:text-4xl font-black font-heading font-mono text-white tracking-tight flex items-center justify-center gap-1">
            <span className="text-[#E8C364]">{progress}</span>
            <span className="text-xs text-slate-500 font-normal">%</span>
          </div>

          <div className="text-xs font-mono text-[#E8C364] tracking-widest uppercase animate-pulse min-h-[18px]">
            {getTelemetryLog()}
          </div>

          {/* Sleek Progress Bar */}
          <div className="w-64 h-[3px] bg-white/10 rounded-full overflow-hidden mx-auto mt-2">
            <div
              className="h-full bg-gradient-to-r from-[#E8C364] via-amber-400 to-[#D9794C] rounded-full transition-all duration-200 ease-linear shadow-[0_0_8px_rgba(232,195,100,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

      </div>

      {/* Bottom Footer Watermark */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-1.5 opacity-60">
        <div className="text-[10px] font-heading font-bold text-white tracking-[0.25em] uppercase">
          Satpathy Solutions
        </div>
        <div className="text-[9px] font-mono text-slate-400 tracking-widest uppercase">
          Autonomous Cloud Systems · Executive Access
        </div>
      </div>
    </div>
  );
};

export default SplashOverlay;
