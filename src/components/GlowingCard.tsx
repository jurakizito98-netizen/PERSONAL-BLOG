import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import Tilt from 'react-parallax-tilt';

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'red' | 'yellow' | 'flame';
}

export function GlowingCard({ children, className, glowColor = 'flame' }: GlowingCardProps) {
  const glowClasses = {
    red: 'hover:shadow-[0_0_30px_rgba(239,68,68,0.4)] border-red-500/20',
    yellow: 'hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] border-yellow-500/20',
    flame: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] border-flame-500/20',
  };

  return (
    <Tilt
      perspective={1000}
      glareEnable={true}
      glareMaxOpacity={0.1}
      glareColor="#ffffff"
      glarePosition="all"
      scale={1.02}
      className="h-full"
    >
      <motion.div
        whileHover={{ y: -5 }}
        className={cn(
          'relative h-full p-8 rounded-3xl bg-white dark:bg-zinc-900 border transition-all duration-500 overflow-hidden group',
          glowClasses[glowColor],
          className
        )}
      >
        {/* Animated Gradient Background on Hover */}
        <div className={cn(
          'absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none bg-gradient-to-br',
          glowColor === 'red' ? 'from-red-500 to-orange-600' : 
          glowColor === 'yellow' ? 'from-yellow-400 to-orange-500' : 
          'from-flame-400 to-red-600'
        )}></div>
        
        <div className="relative z-10">
          {children}
        </div>
      </motion.div>
    </Tilt>
  );
}
