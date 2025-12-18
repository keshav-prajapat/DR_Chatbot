import React from 'react';
import { useAppContext } from '../App';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  onClick,
  ...props 
}) => {
  const { playTick } = useAppContext();

  // Base styles including responsive padding and hover lift/scale
  const baseStyles = "relative overflow-hidden font-bold py-2 px-4 sm:py-3 sm:px-5 md:py-3 md:px-6 rounded-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 group tracking-wide hover:-translate-y-1 hover:scale-[1.03]";
  
  // Enhanced variants with better hover shadows
  const variants = {
    primary: "bg-gradient-to-br from-royal-900 via-royal-800 to-royal-900 text-white shadow-lg shadow-royal-900/20 hover:shadow-xl hover:shadow-royal-900/30 border border-royal-700/50",
    secondary: "bg-gradient-to-br from-gold-500 via-gold-400 to-gold-600 text-white shadow-lg shadow-gold-500/20 hover:shadow-xl hover:shadow-gold-500/30 border border-gold-400/50",
    outline: "bg-transparent border-2 border-royal-900/10 dark:border-gold-500/30 text-royal-900 dark:text-gold-400 hover:bg-royal-50 dark:hover:bg-slate-800 hover:border-royal-900 dark:hover:border-gold-500 hover:shadow-lg hover:shadow-royal-900/10 dark:hover:shadow-gold-500/10"
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playTick();
    if (onClick) onClick(e);
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {/* Luxury Shimmer Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10 pointer-events-none" />
      
      {/* Button Content */}
      <span className="relative z-20 flex items-center gap-2">
        {children}
      </span>
    </button>
  );
};

export default Button;