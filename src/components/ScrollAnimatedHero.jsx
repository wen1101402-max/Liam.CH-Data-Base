import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollAnimatedHero = ({ children, id, className }) => {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // When scrolling down, scale down the hero background slightly and fade it out
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0, 0]);

  return (
    <motion.section
      id={id}
      className={className}
      ref={ref}
      style={{
        scale,
        opacity,
      }}
    >
      {children}
    </motion.section>
  );
};

export default ScrollAnimatedHero;
