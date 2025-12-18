import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ArrowUp } from 'lucide-react';
import { useAppContext } from '../App';

const ScrollToTopButton: React.FC = () => {
  const { playTick } = useAppContext();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const winHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      
      // Visibility threshold: Show after 100px
      setIsVisible(scrolled > 100);

      // Calculate percentage manually for accuracy
      if (winHeight > 0) {
        const percent = Math.min(100, Math.max(0, Math.round((scrolled / winHeight) * 100)));
        setProgressPercent(percent);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    playTick();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // SVG Configuration for Progress Ring
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  const isAtBottom = progressPercent > 98;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ 
            opacity: 1, 
            scale: isAtBottom ? 1.1 : 1, 
            y: 0 
          }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          whileHover={{ scale: 1.15, y: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          onMouseEnter={() => { setIsHovered(true); playTick(); }}
          onMouseLeave={() => setIsHovered(false)}
          // Enhanced styles for better contrast in both themes
          className={`fixed bottom-6 left-4 md:bottom-8 md:left-8 z-[90] w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-xl border transition-all duration-500 group overflow-hidden ${
            isAtBottom 
              ? 'bg-gradient-to-br from-gold-400 to-gold-600 text-white border-gold-300 animate-nudge-pulse'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 text-royal-900 dark:text-gold-400 shadow-xl shadow-royal-900/10 dark:shadow-black/50'
          }`}
          aria-label="Scroll to top"
        >
          {/* Glass Reflection Shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

          {/* Progress Ring SVG */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 transform p-1" viewBox="0 0 60 60">
             {/* Gradient Definition for the Ring */}
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {/* Track Circle */}
            <circle
              cx="30"
              cy="30"
              r={radius}
              stroke="currentColor"
              strokeWidth="3"
              fill="transparent"
              className="opacity-10 dark:opacity-20"
            />
            
            {/* Progress Circle */}
            <motion.circle
              cx="30"
              cy="30"
              r={radius}
              stroke={isAtBottom ? "white" : "currentColor"}
              strokeWidth="3"
              fill="transparent"
              strokeLinecap="round"
              style={{ strokeDasharray: circumference, strokeDashoffset }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.1, ease: "linear" }}
              className={isAtBottom ? "" : "text-royal-600 dark:text-gold-500"} 
            />
          </svg>

          {/* Icon / Percentage Switcher */}
          <div className="relative z-10 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {isHovered && !isAtBottom ? (
                <motion.span
                  key="percent"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                  className="text-[10px] md:text-xs font-black font-mono tracking-tighter"
                >
                  {progressPercent}%
                </motion.span>
              ) : (
                <motion.div
                  key="icon"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  {isAtBottom ? (
                    <ArrowUp size={24} className="animate-bounce" />
                  ) : (
                    <ChevronUp size={24} strokeWidth={2.5} />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Removed: Subtle Pulse Effect at Bottom, replaced by animate-nudge-pulse on button itself */}
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;