import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, PanInfo } from 'framer-motion';

const learnPages = [
  "/symptoms",
  "/types",
  "/investigations",
  "/treatments",
  "/screening",
  "/prevention",
  "/diet",
  "/survivorship",
  "/facts",
  "/myths"
];

// Thresholds for swipe detection
const SWIPE_CONFIDENCE_THRESHOLD = 10000;
const DRAG_OFFSET_THRESHOLD_PERCENT = 0.25; // 25% of the screen width

const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

const SwipeablePageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = learnPages.indexOf(location.pathname);

  // This wrapper should not do anything for non-learn pages.
  if (currentIndex === -1) {
    return <>{children}</>;
  }

  const onDragEnd = (
    e: MouseEvent | TouchEvent | PointerEvent,
    { offset, velocity }: PanInfo
  ) => {
    const power = swipePower(offset.x, velocity.x);
    const dragOffsetThreshold = window.innerWidth * DRAG_OFFSET_THRESHOLD_PERCENT;

    if (power < -SWIPE_CONFIDENCE_THRESHOLD || offset.x < -dragOffsetThreshold) {
      // Swipe left (to next page)
      if (currentIndex < learnPages.length - 1) {
        navigate(learnPages[currentIndex + 1]);
      }
    } else if (power > SWIPE_CONFIDENCE_THRESHOLD || offset.x > dragOffsetThreshold) {
      // Swipe right (to previous page)
      if (currentIndex > 0) {
        navigate(learnPages[currentIndex - 1]);
      }
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.15} // A bit less bounce
      onDragEnd={onDragEnd}
      // The key ensures the component remounts on route change, resetting drag state.
      key={location.pathname}
      // Prevent text selection while dragging
      style={{ userSelect: 'none' }}
    >
      {children}
    </motion.div>
  );
};

export default SwipeablePageWrapper;