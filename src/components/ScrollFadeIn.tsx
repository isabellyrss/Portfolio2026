import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ScrollFadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  className?: string;
  id?: string;
}

export default function ScrollFadeIn({
  children,
  delay = 0,
  direction = 'up',
  duration = 0.7,
  className = '',
  id
}: ScrollFadeInProps) {
  const getInitialOffset = () => {
    switch (direction) {
      case 'up':
        return { y: 45 };
      case 'down':
        return { y: -45 };
      case 'left':
        return { x: 45 };
      case 'right':
        return { x: -45 };
      case 'none':
      default:
        return {};
    }
  };

  return (
    <motion.div
      id={id}
      initial={{
        opacity: 0,
        ...getInitialOffset()
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0
      }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.16, 1, 0.3, 1] // Custom easeOutExpo curve for premium fluidity
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
