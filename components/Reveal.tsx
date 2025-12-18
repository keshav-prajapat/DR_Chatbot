import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  width?: 'fit-content' | '100%';
  delay?: number; // in seconds
  className?: string;
}

const Reveal: React.FC<RevealProps> = ({ children, width = 'fit-content', delay = 0, className = '' }) => {
  const ref = useRef(null);
  // The 'once: true' ensures the animation only happens once.
  // The 'margin' triggers the animation a little before it's fully in view.
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  const variants = {
    hidden: { opacity: 0, y: 75 }, // A more noticeable, elegant slide-in
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ 
        type: "spring",
        stiffness: 120,
        damping: 25,
        delay,
      }}
      className={className}
      style={{ width }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;