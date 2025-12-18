import React from 'react';
import { motion, useInView } from 'framer-motion';

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number = 1) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay: i * 0.1, type: "spring" as const, duration: 1.5, bounce: 0 },
      opacity: { delay: i * 0.1, duration: 0.01 }
    }
  })
};

const commonProps = {
    width: "32",
    height: "32",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round" as "round",
    strokeLinejoin: "round" as "round",
};

const AnimatedSVGWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    return (
        <motion.svg
            {...commonProps}
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            {children}
        </motion.svg>
    );
};


export const AnimatedSymptomsIcon = () => (
    <AnimatedSVGWrapper>
        <motion.circle cx="11" cy="11" r="8" variants={draw} custom={1} />
        <motion.line x1="21" y1="21" x2="16.65" y2="16.65" variants={draw} custom={1.5} />
    </AnimatedSVGWrapper>
);

export const AnimatedTypesIcon = () => (
    <AnimatedSVGWrapper>
        <motion.path d="M12 2a10 10 0 0 0-3.91 19.09" variants={draw} custom={1} />
        <motion.path d="M12 22a10 10 0 0 0 3.91-19.09" variants={draw} custom={1.2} />
        <motion.path d="M14 6h-4" variants={draw} custom={1.4} />
        <motion.path d="M14 18h-4" variants={draw} custom={1.6} />
        <motion.path d="M9.1 10h5.8" variants={draw} custom={1.8} />
        <motion.path d="M9.1 14h5.8" variants={draw} custom={2} />
    </AnimatedSVGWrapper>
);

export const AnimatedInvestigationsIcon = () => (
     <AnimatedSVGWrapper>
        <motion.path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V2" variants={draw} custom={1} />
        <motion.path d="M8.5 2h7" variants={draw} custom={1.5} />
        <motion.path d="M14.5 16h-5" variants={draw} custom={2} />
    </AnimatedSVGWrapper>
);

export const AnimatedTreatmentsIcon = () => (
    <AnimatedSVGWrapper>
        <motion.polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" variants={draw} custom={1} />
    </AnimatedSVGWrapper>
);

export const AnimatedScreeningIcon = () => (
    <AnimatedSVGWrapper>
        <motion.path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" variants={draw} custom={1} />
        <motion.path d="M12 2v4" variants={draw} custom={1.5} />
        <motion.path d="M9 14l2 2 4-4" variants={draw} custom={2} />
        <motion.rect x="8" y="2" width="8" height="4" rx="1" variants={draw} custom={1.2} />
    </AnimatedSVGWrapper>
);

export const AnimatedPreventionIcon = () => (
    <AnimatedSVGWrapper>
        <motion.path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" variants={draw} custom={1} />
        <motion.path d="m9 12 2 2 4-4" variants={draw} custom={1.8} />
    </AnimatedSVGWrapper>
);