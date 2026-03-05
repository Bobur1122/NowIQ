'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TimerCircleProps {
  startTime: number;
  maxTime?: number;
}

export function TimerCircle({ startTime, maxTime = 120 }: TimerCircleProps) {
  const [elapsed, setElapsed] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const seconds = Math.floor((Date.now() - startTime) / 1000);
      setElapsed(seconds);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [startTime]);
  
  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  const progress = Math.min(elapsed / maxTime, 1);
  
  const circumference = 2 * Math.PI * 18;
  const strokeDashoffset = circumference * (1 - progress);
  
  const getColor = () => {
    if (progress < 0.5) return 'stroke-primary';
    if (progress < 0.75) return 'stroke-amber-500';
    return 'stroke-rose-500';
  };
  
  return (
    <div 
      className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/20 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5"
      style={{ WebkitBackdropFilter: 'blur(40px)' }}
    >
      <svg className="absolute h-14 w-14 -rotate-90" viewBox="0 0 40 40">
        <circle
          className="fill-none stroke-white/30 dark:stroke-white/15"
          cx="20"
          cy="20"
          r="17"
          strokeWidth="2.5"
        />
        <motion.circle
          className={`fill-none ${getColor()}`}
          cx="20"
          cy="20"
          r="17"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-semibold text-foreground tabular-nums">
          {minutes}:{seconds.toString().padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
