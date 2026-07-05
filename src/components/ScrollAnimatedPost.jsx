import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollAnimatedPost = ({ children, className, style }) => {
  const ref = useRef(null);
  
  // Track the scroll position of this specific element relative to the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Scale: Starts at 0.85 when entering, hits 1.0 in the center, and shrinks to 0.85 when leaving.
  const scale = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.95, 1, 1, 0.95]);
  
  // Opacity: Fades in from 0.3 to 1.0, and fades out to 0.3
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.4, 1, 1, 0.4]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        opacity,
        ...style
      }}
      className={`${className} glassmorphism-post`}
    >
      {children}
      <div className="fast-scroll-lane" aria-hidden="true"></div>
    </motion.div>
  );
};

export default ScrollAnimatedPost;
