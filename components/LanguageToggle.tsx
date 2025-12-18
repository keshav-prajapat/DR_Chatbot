import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../App';

interface LanguageToggleProps {
  variant?: 'default' | 'mobile';
  className?: string;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ variant = 'default', className = '' }) => {
  const { language, toggleLanguage } = useAppContext();
  const isEn = language === 'en';

  const sizeClasses = variant === 'mobile' 
    ? 'w-[80px] h-10 p-1.5' // Increased size for mobile variant
    : 'w-[60px] h-8 p-1';
    
  const circleSize = variant === 'mobile' ? 'w-7 h-7' : 'w-6 h-6'; // Increased circle size for mobile variant
  const textSize = variant === 'mobile' ? 'text-sm' : 'text-xs'; // Increased text size for mobile variant

  return (
    <button
      onClick={toggleLanguage}
      className={`relative flex items-center rounded-full transition-colors duration-300 ${isEn ? 'bg-royal-100 dark:bg-royal-900' : 'bg-gold-100 dark:bg-gold-500/20'} ${sizeClasses} ${className}`}
      aria-label="Toggle language"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`absolute z-0 bg-white dark:bg-slate-800 rounded-full shadow-md ${circleSize}`}
        style={{ left: isEn ? '4px' : 'auto', right: isEn ? 'auto' : '4px' }}
      />
      <div className={`relative z-10 w-full flex justify-between items-center px-1.5 font-bold ${textSize}`}>
        <span className={`transition-colors ${isEn ? 'text-royal-800 dark:text-royal-200' : 'text-slate-400'}`}>EN</span>
        <span className={`transition-colors ${!isEn ? 'text-gold-600 dark:text-gold-300' : 'text-slate-400'}`}>HI</span>
      </div>
    </button>
  );
};

export default LanguageToggle;