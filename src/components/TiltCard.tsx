import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import BorderGlow from '@/components/BorderGlow';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function TiltCard({ children, className = '', delay = 0 }: TiltCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96, filter: 'blur(8px)' }}
      // A lingering filter on this ancestor would disable the card's backdrop blur.
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`flex rounded-3xl ${className}`}
    >
      <BorderGlow
        className="w-full backdrop-blur-md"
        backgroundColor="rgba(255, 255, 255, 0.03)"
        borderRadius={24}
        glowColor="270 80 85"
        colors={['#c4b5fd', '#f0abfc', '#fde68a']}
        glowRadius={36}
        edgeSensitivity={25}
      >
        <div className="grid flex-1 p-6 sm:p-8">{children}</div>
      </BorderGlow>
    </motion.section>
  );
}
