'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/language';

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const { t } = useLanguage();
  const progress = (current / total) * 100;
  
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-foreground/70">
          {t('test.question')} {current} {t('test.of')} {total}
        </span>
        <span className="text-foreground/50">{Math.round(progress)}%</span>
      </div>
      <div 
        className="h-2.5 w-full overflow-hidden rounded-full border border-white/20 bg-white/20 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5"
        style={{ WebkitBackdropFilter: 'blur(32px)' }}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
