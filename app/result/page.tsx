'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Background } from '@/components/background';
import { useLanguage } from '@/lib/language';
import { TestResult } from '@/lib/test-store';
import { Brain, BookOpen, Shapes, Lightbulb, Share2, RotateCcw, Lock } from 'lucide-react';
import { attachResultToProfile, getProfile, Profile, upsertProfile, getProfileByEmail, getCurrentUserEmail, setCurrentUserEmail } from '@/lib/profile-store';

export default function ResultPage() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const [result, setResult] = useState<TestResult | null>(null);
  const [displayedIQ, setDisplayedIQ] = useState(70);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [requireAuth, setRequireAuth] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [authError, setAuthError] = useState('');
  const [authNote, setAuthNote] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup');
  const [phone, setPhone] = useState('');
  
  useEffect(() => {
    const storedResult = sessionStorage.getItem('nowiq_result');
    if (storedResult) {
      const parsed = JSON.parse(storedResult) as TestResult;
      setResult(parsed);
      const storedProfile = getProfile();
      const currentEmail = getCurrentUserEmail();
      if (storedProfile && currentEmail && storedProfile.email === currentEmail) {
        const updated = attachResultToProfile(parsed) ?? storedProfile;
        setProfile(updated);
        setRequireAuth(false);
      } else {
        setRequireAuth(true);
      }
      
      const duration = 2000;
      const start = 70;
      const end = parsed.iq;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayedIQ(Math.round(start + (end - start) * eased));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    } else {
      router.push('/');
    }
  }, [router]);

  const handleProfileSubmit = () => {
    if (!result) return;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const emailValid = trimmedEmail.includes('@') && trimmedEmail.includes('.');
    const phoneValid = trimmedPhone.length >= 7 || authMode === 'signin';
    if (!emailValid || (authMode === 'signup' && (trimmedName.length < 2 || !phoneValid))) {
      setAuthError(t('auth.error'));
      return;
    }
    setIsSavingProfile(true);

    if (authMode === 'signin') {
      const existing = getProfileByEmail(trimmedEmail);
      if (!existing) {
        setAuthError(t('auth.notFound'));
        setIsSavingProfile(false);
        return;
      }
      setCurrentUserEmail(trimmedEmail);
      const updated = attachResultToProfile(result) ?? existing;
      setProfile(updated);
      setRequireAuth(false);
      setAuthError('');
      setAuthNote(t('auth.welcome'));
      setIsSavingProfile(false);
      return;
    }

    const { profile: newProfile } = upsertProfile(trimmedName, trimmedEmail, result, trimmedPhone);
    setCurrentUserEmail(trimmedEmail);
    setProfile(newProfile);
    setRequireAuth(false);
    setAuthError('');
    setAuthNote(t('auth.success'));
    setIsSavingProfile(false);
  };

  const getCategoryTranslation = (category: string) => {
    const categoryMap: Record<string, string> = {
      'Genius': t('category.genius'),
      'Gifted': t('category.gifted'),
      'Above Average': t('category.aboveAverage'),
      'Average': t('category.average'),
      'Below Average': t('category.belowAverage'),
    };
    return categoryMap[category] || category;
  };
  
  const handleShare = async () => {
    if (!result) return;
    
    const shareTitle = language === 'uz' ? 'Mening Now IQ natijam' : 'My Now IQ Result';
    const shareText = t('result.shareText')
      .replace('{score}', result.iq.toString())
      .replace('{category}', getCategoryTranslation(result.category));
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: window.location.origin,
        });
      } catch {
        // User cancelled or share failed
      }
    } else {
      await navigator.clipboard.writeText(shareText + ` ${window.location.origin}`);
      alert(t('result.copied'));
    }
  };
  
  if (!result) {
    return (
      <main className="relative min-h-screen">
        <Background />
        <Navbar />
        <div className="flex min-h-screen items-center justify-center pt-20">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="mx-auto mb-4 h-8 w-8 rounded-full border-2 border-primary border-t-transparent"
            />
            <p className="text-foreground/60">{t('result.loading')}</p>
          </div>
        </div>
      </main>
    );
  }
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Genius':
        return 'text-amber-500';
      case 'Gifted':
        return 'text-emerald-500';
      case 'Above Average':
        return 'text-blue-500';
      case 'Average':
        return 'text-slate-500';
      default:
        return 'text-slate-400';
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return language === 'uz' ? `${mins} daq ${secs} s` : `${mins}m ${secs}s`;
  };
  
  const strengthLabels = {
    math: { label: t('test.math'), icon: Brain },
    verbal: { label: t('test.verbal'), icon: BookOpen },
    pattern: { label: t('test.pattern'), icon: Shapes },
    critical: { label: t('test.critical'), icon: Lightbulb },
  };
  
  return (
    <main className="relative min-h-screen">
      <Background />
      <Navbar />

      {requireAuth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-900/55 backdrop-blur-2xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel relative w-full max-w-md rounded-[1.75rem] p-8"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/15 via-white/50 to-white/30 px-3 py-1 text-sm font-semibold text-primary backdrop-blur-xl dark:from-primary/25 dark:via-white/10 dark:to-white/10">
              <Lock className="h-4 w-4" />
              {t('auth.loginHint')}
            </div>
            <h3 className="text-2xl font-semibold text-foreground">{t('auth.title')}</h3>
            <p className="mt-2 text-sm text-foreground/60">
              {t('auth.subtitle')}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-1 dark:bg-white/5">
              {(['signup', 'signin'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setAuthMode(mode)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                    authMode === mode
                      ? 'bg-white/60 text-foreground shadow-md dark:bg-white/15'
                      : 'text-foreground/60'
                  }`}
                >
                  {mode === 'signup' ? t('auth.signup') : t('auth.signin')}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {authMode === 'signup' && (
                <label className="flex flex-col gap-2 text-sm font-medium text-foreground/70">
                  {t('auth.name')}
                  <input
                    className="glass-pill rounded-xl px-4 py-3 text-base text-foreground placeholder:text-foreground/40"
                    placeholder={language === 'uz' ? 'Ism Familiya' : 'John Appleseed'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
              )}
              <label className="flex flex-col gap-2 text-sm font-medium text-foreground/70">
                {t('auth.email')}
                <input
                  className="glass-pill rounded-xl px-4 py-3 text-base text-foreground placeholder:text-foreground/40"
                  type="email"
                  placeholder={language === 'uz' ? 'siz@example.com' : 'you@example.com'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              {authMode === 'signup' && (
                <label className="flex flex-col gap-2 text-sm font-medium text-foreground/70">
                  {t('profile.phone')}
                  <input
                    className="glass-pill rounded-xl px-4 py-3 text-base text-foreground placeholder:text-foreground/40"
                    type="tel"
                    placeholder={language === 'uz' ? '+998 90 123 45 67' : '+1 555 123 4567'}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
              )}
            </div>

            {authError && (
              <p className="mt-3 text-sm font-semibold text-rose-500">{authError}</p>
            )}
            {authNote && (
              <p className="mt-3 text-sm font-semibold text-emerald-500">{authNote}</p>
            )}
            <p className="mt-3 text-xs text-foreground/50">
              {authMode === 'signup' ? t('auth.loginHint') : t('auth.signupHint')}
            </p>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleProfileSubmit}
              disabled={isSavingProfile}
              className="glass-button mt-6 w-full rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-3 text-base font-semibold text-white shadow-lg dark:text-foreground disabled:opacity-70"
            >
              {isSavingProfile ? t('test.loading') : t('auth.cta')}
            </motion.button>
          </motion.div>
        </div>
      )}
      
      <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-32 pb-10">
        <div className="w-full max-w-lg">
          {profile && (
            <div className="glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-foreground/80">
              <span>{profile.name}</span>
              <span className="text-foreground/40">·</span>
              <span className="text-primary">{t('result.yourScore')}</span>
            </div>
          )}
          {/* Main Result Card */}
          <div 
            className="glass-panel mb-6 rounded-[2.5rem] p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="mb-2 text-sm font-medium uppercase tracking-wider text-foreground/50">
                {t('result.yourScore')}
              </p>
              <motion.p
                className="text-7xl font-bold tracking-tight text-foreground sm:text-8xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {displayedIQ}
              </motion.p>
              <p className={`mt-4 text-2xl font-semibold ${getCategoryColor(result.category)}`}>
                {getCategoryTranslation(result.category)}
              </p>
            </motion.div>
            
            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-6 dark:border-white/10">
              <div className="text-center">
                <p className="text-2xl font-semibold text-foreground">
                  {result.correctAnswers}/{result.totalQuestions}
                </p>
                <p className="text-xs text-foreground/50">{t('result.correct')}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-foreground">
                  {Math.round((result.correctAnswers / result.totalQuestions) * 100)}%
                </p>
                <p className="text-xs text-foreground/50">{t('result.accuracy')}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-foreground">
                  {formatTime(result.totalTime)}
                </p>
                <p className="text-xs text-foreground/50">{t('result.time')}</p>
              </div>
            </div>
          </div>
          
          {/* Strength Analysis */}
          <div 
            className="glass-panel mb-6 rounded-[2rem] p-6"
          >
            <h3 className="mb-6 text-lg font-semibold text-foreground">
              {t('result.strengths')}
            </h3>
            <div className="space-y-4">
              {(Object.entries(result.strengths) as [keyof typeof strengthLabels, number][]).map(
                ([key, value], index) => {
                  const { label, icon: Icon } = strengthLabels[key];
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-foreground/50" />
                          <span className="text-sm font-medium text-foreground">{label}</span>
                        </div>
                        <span className="text-sm font-semibold text-foreground">{value}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full border border-white/20 bg-white/20 dark:border-white/10 dark:bg-white/5">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          animate={{ width: `${value}%` }}
                          transition={{ duration: 0.8, delay: 0.7 + index * 0.1, ease: 'easeOut' }}
                        />
                      </div>
                    </motion.div>
                  );
                }
              )}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-4">
            <Link href="/test" className="flex-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glass-panel flex w-full items-center justify-center gap-2 rounded-[1.25rem] border px-6 py-4 font-semibold text-foreground transition-all hover:bg-white/40 active:scale-[0.98] dark:hover:bg-white/10"
              >
                <RotateCcw className="h-5 w-5" />
                {t('result.retake')}
              </motion.button>
            </Link>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleShare}
              className="flex flex-1 items-center justify-center gap-2 rounded-[1.25rem] bg-gradient-to-r from-primary to-accent px-6 py-4 font-semibold text-white transition-all active:scale-[0.98] dark:text-foreground"
            >
              <Share2 className="h-5 w-5" />
              {t('result.share')}
            </motion.button>
          </div>
        </div>
      </div>
    </main>
  );
}
