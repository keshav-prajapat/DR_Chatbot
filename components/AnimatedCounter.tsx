import React, { useEffect, useRef } from 'react';
import { useInView, animate } from 'framer-motion';

interface AnimatedCounterProps {
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ to, from = 0, prefix = '', suffix = '', duration = 1.5, decimals = 0 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  // Trigger animation when it's slightly into view
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  useEffect(() => {
    if (isInView) {
      const node = ref.current;
      if (node) {
        const controls = animate(from, to, {
          duration,
          ease: 'easeOut',
          onUpdate(value) {
            node.textContent = prefix + value.toFixed(decimals) + suffix;
          }
        });
        return () => controls.stop();
      }
    }
  }, [isInView, from, to, prefix, suffix, duration, decimals]);

  return (
    <span ref={ref}>
      {prefix}{from.toFixed(decimals)}{suffix}
    </span>
  );
};

export default AnimatedCounter;
