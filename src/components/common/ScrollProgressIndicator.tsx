import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export const ScrollProgressIndicator: React.FC = () => {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  const [scrollPosition, setScrollPosition] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    const unsubY = scrollY.on("change", (latest) => {
      setScrollPosition(latest);
    });

    const unsubProgress = scrollYProgress.on("change", (latest) => {
      setProgressPercent(Math.round(latest * 100));
    });

    return () => {
      unsubY();
      unsubProgress();
    };
  }, [scrollY, scrollYProgress]);

  const handleScrollAction = () => {
    if (scrollPosition > 300) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollBy({ top: 650, behavior: 'smooth' });
    }
  };

  const isScrolled = scrollPosition > 300;
  const strokeDashoffset = 100 - progressPercent;

  return (
    <>
      {/* Top Fixed Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E8C364] via-amber-400 to-[#D9794C] z-[100] origin-left shadow-[0_0_12px_rgba(232,195,100,0.8)]"
        style={{ scaleX }}
      />

      {/* Bottom Right Floating Scroll Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <motion.button
          type="button"
          onClick={handleScrollAction}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-12 h-12 rounded-full bg-[#14161F]/90 border border-[#E8C364]/40 shadow-2xl backdrop-blur-md flex items-center justify-center text-[#E8C364] hover:bg-[#E8C364] hover:text-black transition-all group cursor-pointer"
          aria-label={isScrolled ? "Scroll to top" : "Scroll down"}
        >
          {/* Circular Progress Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
            <path
              className="text-[#2A2F3D]"
              strokeWidth="2.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-[#E8C364] group-hover:text-black transition-colors"
              strokeDasharray="100, 100"
              strokeDashoffset={strokeDashoffset}
              strokeWidth="2.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>

          {isScrolled ? (
            <ChevronUp className="w-5 h-5 relative z-10 transition-transform group-hover:-translate-y-0.5" />
          ) : (
            <ChevronDown className="w-5 h-5 relative z-10 transition-transform group-hover:translate-y-0.5" />
          )}
        </motion.button>
      </div>
    </>
  );
};

export default ScrollProgressIndicator;
