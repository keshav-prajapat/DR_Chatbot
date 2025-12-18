import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useAppContext } from '../App';

interface ThemeToggleProps {
  variant?: 'default' | 'mobile';
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ variant = 'default', className = '' }) => {
  const { theme, toggleTheme } = useAppContext();
  const isDark = theme === 'dark';

  const sizeClasses = variant === 'mobile' 
    ? 'w-[80px] h-10 p-1.5' // Increased size for mobile variant
    : 'w-[60px] h-8 p-1';
    
  const circleSize = variant === 'mobile' ? 'w-7 h-7' : 'w-6 h-6'; // Increased circle size for mobile variant
  const iconSize = variant === 'mobile' ? 20 : 16; // Increased icon size for mobile variant

  return (
    <button
      onClick={toggleTheme}
      className={`relative flex items-center rounded-full transition-colors duration-300 ${isDark ? 'bg-slate-800' : 'bg-blue-200'} ${sizeClasses} ${className}`}
      aria-label="Toggle theme"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`absolute z-0 bg-white dark:bg-slate-950 rounded-full shadow-md ${circleSize}`}
        style={{ left: isDark ? 'auto' : '4px', right: isDark ? '4px' : 'auto' }}
      />
      <div className="relative z-10 w-full flex justify-between items-center px-1.5">
        <Sun size={iconSize} className={`transition-colors ${!isDark ? 'text-yellow-500' : 'text-slate-400'}`} />
        <Moon size={iconSize} className={`transition-colors ${isDark ? 'text-blue-300' : 'text-slate-400'}`} />
      </div>
    </button>
  );
};

export default ThemeToggle;