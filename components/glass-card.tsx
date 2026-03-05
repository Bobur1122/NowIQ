'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  blur?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  intensity?: 'light' | 'medium' | 'strong';
}

export function GlassCard({ 
  children, 
  className, 
  blur = '3xl', 
  intensity = 'light',
  ...props 
}: GlassCardProps) {
  const blurClasses = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl',
    '2xl': 'backdrop-blur-2xl',
    '3xl': 'backdrop-blur-3xl',
  };

  const intensityClasses = {
    light: 'bg-white/20 border-white/20 dark:bg-white/5 dark:border-white/10',
    medium: 'bg-white/25 border-white/25 dark:bg-white/8 dark:border-white/12',
    strong: 'bg-white/30 border-white/30 dark:bg-white/10 dark:border-white/15',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        'rounded-[2rem] border p-8',
        blurClasses[blur],
        intensityClasses[intensity],
        className
      )}
      style={{
        WebkitBackdropFilter: blur === '3xl' ? 'blur(64px)' : undefined,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
