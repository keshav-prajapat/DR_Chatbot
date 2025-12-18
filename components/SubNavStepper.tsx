import React, { useRef, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, Dna, TestTube2, Zap, ClipboardCheck, 
  ShieldCheck, Utensils, Sunrise, Lightbulb, ShieldX, 
  ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useAppContext } from '../App';

const learnPages = [
  { path: "/symptoms", label: { en: "Symptoms", hi: "लक्षण" }, icon: Search },
  { path: "/types", label: { en: "Types", hi: "प्रकार" }, icon: Dna },
  { path: "/investigations", label: { en: "Investigations", hi: "जांच" }, icon: TestTube2 },
  { path: "/treatments", label: { en: "Treatments", hi: "उपचार" }, icon: Zap },
  { path: "/screening", label: { en: "Screening", hi: "स्क्रीनिंग" }, icon: ClipboardCheck },
  { path: "/prevention", label: { en: "Prevention", hi: "बचाव" }, icon: ShieldCheck },
  { path: "/diet", label: { en: "Diet", hi: "आहार" }, icon: Utensils },
  { path: "/survivorship", label: { en: "Survivorship", hi: "उत्तरजीविता" }, icon: Sunrise },
  { path: "/facts", label: { en: "Facts", hi: "तथ्य" }, icon: Lightbulb },
  { path: "/myths", label: { en: "Myths", hi: "मिथक" }, icon: ShieldX }
];

const SubNavStepper: React.FC = () => {
  const { language } = useAppContext();
  const location = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll position to toggle arrows
  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  // Auto-scroll active item into view on route change
  useEffect(() => {
    if (scrollRef.current) {
      const activeElement = scrollRef.current.querySelector('[data-active="true"]');
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [location.pathname]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const currentIndex = learnPages.findIndex(p => p.path === location.pathname);
  if (currentIndex === -1) return null;

  return (
    <div className="sticky top-16 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl transition-colors duration-300">
      <div className="relative container mx-auto px-0 md:px-4 group">
        
        {/* Left Arrow Hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: canScrollLeft ? 1 : 0 }}
          className="absolute left-0 top-0 bottom-0 z-20 flex items-center bg-gradient-to-r from-white via-white/90 to-transparent dark:from-slate-950 dark:via-slate-950/90 w-12 md:w-20 pl-2 md:pl-4 pointer-events-none transition-opacity duration-300"
        >
          <button 
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-royal-600 dark:hover:text-gold-400 hover:scale-110 transition-all pointer-events-auto active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>
        </motion.div>

        {/* Scroll Container */}
        <div 
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex overflow-x-auto scrollbar-hide py-3 px-4 md:px-0 gap-3 md:gap-4 items-center snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {learnPages.map((page) => {
            const isActive = location.pathname === page.path;
            const Icon = page.icon;
            
            return (
              <Link
                key={page.path}
                to={page.path}
                data-active={isActive}
                className="flex-shrink-0 snap-center"
              >
                <div 
                  className={`
                    relative flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 group/item overflow-hidden
                    ${isActive 
                      ? 'bg-gradient-to-r from-royal-900 to-royal-800 dark:from-gold-500 dark:to-gold-600 border-transparent shadow-lg shadow-royal-900/20 dark:shadow-gold-500/20 scale-[1.02]' 
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-royal-300 dark:hover:border-gold-500/50 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }
                  `}
                >
                  {/* Shimmer for active item */}
                  {isActive && (
                    <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10 pointer-events-none" />
                  )}

                  <Icon 
                    size={16} 
                    className={`
                      relative z-20 transition-colors duration-300
                      ${isActive 
                        ? 'text-white dark:text-slate-900' 
                        : 'text-slate-400 dark:text-slate-500 group-hover/item:text-royal-600 dark:group-hover/item:text-gold-400'
                      }
                    `} 
                  />
                  <span 
                    className={`
                      relative z-20 text-sm font-bold whitespace-nowrap transition-colors duration-300
                      ${isActive 
                        ? 'text-white dark:text-slate-900' 
                        : 'text-slate-600 dark:text-slate-400 group-hover/item:text-royal-800 dark:group-hover/item:text-gold-400'
                      }
                    `}
                  >
                    {page.label[language]}
                  </span>
                </div>
              </Link>
            );
          })}
          {/* Spacer for right arrow visibility on mobile */}
          <div className="w-8 flex-shrink-0 md:hidden"></div>
        </div>

        {/* Right Arrow Hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: canScrollRight ? 1 : 0 }}
          className="absolute right-0 top-0 bottom-0 z-20 flex items-center justify-end bg-gradient-to-l from-white via-white/90 to-transparent dark:from-slate-950 dark:via-slate-950/90 w-12 md:w-20 pr-2 md:pr-4 pointer-events-none transition-opacity duration-300"
        >
          <button 
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-royal-600 dark:hover:text-gold-400 hover:scale-110 transition-all pointer-events-auto active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
        </motion.div>

      </div>
    </div>
  );
};

export default SubNavStepper;