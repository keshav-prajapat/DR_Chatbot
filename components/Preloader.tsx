import React from 'react';
import { motion } from 'framer-motion';
import { UI_TEXT } from '../constants';
import { Language } from '../types';

interface PreloaderProps {
  isUnmounting: boolean;
  language: Language;
}

const Preloader: React.FC<PreloaderProps> = ({ isUnmounting, language }) => {

  const svgVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.1,
        staggerChildren: 0.5, // 'R' starts when 'N' is halfway through
      },
    },
  };

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.42, 0, 0.58, 1] as const, // A nice ease-in-out
      },
    },
  };
  
  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 1.5, // Start fading in text after signature is mostly drawn
        staggerChildren: 0.2,
      },
    },
  };

  const textItemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };


  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-950 transition-opacity duration-500 ease-out ${isUnmounting ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* Animated Signature SVG */}
      <motion.svg
        width="200"
        height="200"
        viewBox="0 0 200 200"
        variants={svgVariants}
        initial="hidden"
        animate="visible"
        className="mb-4"
      >
        <motion.path
          d="M 50 150 C 50 50, 100 50, 100 150 V 50" // Stylized 'N'
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-royal-800 dark:text-gold-400"
          variants={pathVariants}
        />
        <motion.path
          d="M 120 150 V 50 H 150 A 25 25 0 0 1 150 100 H 120 L 160 150" // Stylized 'R'
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-royal-800 dark:text-gold-400"
          variants={pathVariants}
        />
        {/* Ink blot effect at the end of the 'R' */}
        <motion.circle
          cx="160"
          cy="150"
          r="0"
          className="fill-current text-royal-800 dark:text-gold-400"
          initial={{ r: 0, opacity: 0 }}
          animate={{ r: [0, 5, 4], opacity: [0, 1, 1] }}
          transition={{ delay: 1.6, duration: 0.4, ease: "circOut" }}
        />
      </motion.svg>

      <motion.div 
        className="text-center"
        variants={textContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
            className="text-3xl font-serif font-bold text-slate-800 dark:text-slate-100 mb-2"
            variants={textItemVariants}
        >
          Dr. Narendra Rathore
        </motion.h1>
        <motion.p 
            className="text-sm font-sans text-slate-500 dark:text-slate-400 tracking-widest uppercase"
            variants={textItemVariants}
        >
          {UI_TEXT.preloaderTagline[language]}
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Preloader;