import React from 'react';

const GlowWrapper: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <div className={`group relative ${className}`}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-gold-500 to-royal-800 rounded-xl opacity-0 group-hover:opacity-30 blur transition duration-500" />
      <div className="relative h-full">
        {children}
      </div>
    </div>
  );
};

export default GlowWrapper;