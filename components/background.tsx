'use client';

import { useTheme } from '@/lib/theme';

export function Background() {
  const { theme } = useTheme();
  
  if (theme === 'dark') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Dark mode base */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950" />
        
        {/* Subtle ambient orbs for dark mode */}
        <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute -right-32 top-1/4 h-[450px] w-[450px] rounded-full bg-purple-900/15 blur-[100px]" />
        <div className="absolute -bottom-32 left-1/4 h-[480px] w-[480px] rounded-full bg-blue-900/20 blur-[110px]" />
        <div className="absolute right-1/3 top-2/3 h-[350px] w-[350px] rounded-full bg-violet-900/15 blur-[90px]" />
        
        {/* Center subtle glow */}
        <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-800/10 blur-[80px]" />
        
        {/* Noise texture overlay for premium feel */}
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.04\'/%3E%3C/svg%3E")' }} />
      </div>
    );
  }
  
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Light mode - Soft, calm gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/80" />
      
      {/* Subtle blur orbs - calmer colors */}
      <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="absolute -right-32 top-1/4 h-[450px] w-[450px] rounded-full bg-indigo-200/30 blur-[100px]" />
      <div className="absolute -bottom-32 left-1/4 h-[480px] w-[480px] rounded-full bg-violet-200/25 blur-[110px]" />
      <div className="absolute right-1/3 top-2/3 h-[350px] w-[350px] rounded-full bg-sky-200/30 blur-[90px]" />
      
      {/* Center soft glow */}
      <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 blur-[80px]" />
    </div>
  );
}
