import React, { ElementType, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { LocalizedString } from '../types';
import { useAppContext } from '../App';
import Reveal from './Reveal';

interface PageHeaderProps {
  icon: ElementType;
  title: LocalizedString;
  subtitle: LocalizedString;
  bgClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  iconClassName?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  icon: Icon,
  title,
  subtitle,
  bgClassName = 'bg-slate-900',
  titleClassName = 'text-white text-shadow-lg',
  subtitleClassName = 'text-white/80',
  iconClassName = 'text-white/5',
}) => {
  const { language } = useAppContext();
  const headerRef = useRef(null);
  // This hook will return `false` when the header is scrolled mostly out of view,
  // triggering the appearance of the sticky header.
  const isInView = useInView(headerRef, { margin: "0px 0px -70% 0px" });

  return (
    <>
      {/* The main, full-height header. The ref is used to track its visibility. */}
      <header ref={headerRef} className={`relative text-center py-12 sm:py-16 md:py-20 overflow-hidden ${bgClassName}`}>
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
              <Icon className={`w-48 h-48 sm:w-56 sm:h-56 md:w-80 md:h-80 transform-gpu animate-spin-slow ${iconClassName}`} />
          </div>
          <div className="container mx-auto px-4 relative z-10">
              <Reveal>
                  <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 leading-tight ${titleClassName}`}>
                      {title[language]}
                  </h1>
              </Reveal>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                className="h-1 bg-gradient-to-r from-gold-500/0 via-gold-500 to-gold-500/0 mx-auto my-4 rounded-full"
              />

              <Reveal delay={0.2}>
                  <div className={`max-w-3xl mx-auto mt-6 bg-black/5 dark:bg-white/5 p-4 sm:p-6 rounded-2xl backdrop-blur-sm border border-black/10 dark:border-white/10`}>
                      <p className={`text-base sm:text-lg leading-relaxed font-medium ${subtitleClassName}`}>
                          {subtitle[language]}
                      </p>
                  </div>
              </Reveal>
          </div>
      </header>

      {/* The compact, sticky header that appears on scroll */}
      <AnimatePresence>
        {!isInView && (
          <motion.div
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-md border-b border-slate-200 dark:border-slate-800"
          >
            <div className="container mx-auto px-4 flex justify-center items-center h-16">
              <h2 className="text-xl font-serif font-bold text-slate-900 dark:text-white truncate text-center max-w-[60vw] sm:max-w-sm md:max-w-md">
                {title[language]}
              </h2>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PageHeader;
