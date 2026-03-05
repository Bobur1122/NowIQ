'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/language';
import { useTheme } from '@/lib/theme';
import { Globe, Moon, Sun, User, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { getProfile, Profile, isAuthenticated } from '@/lib/profile-store';

type NavbarProps = {
  onAuthClick?: () => void;
};

export function Navbar({ onAuthClick }: NavbarProps = {}) {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [authed, setAuthed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const refresh = () => {
      const stored = getProfile();
      setProfile(stored);
      setAuthed(isAuthenticated());
    };
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('nowiq-auth', refresh as EventListener);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('nowiq-auth', refresh as EventListener);
    };
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'uz' : 'en');
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-6 sm:pt-6"
    >
      <div className="mx-auto max-w-4xl">
        <div 
          className="glass-panel rounded-[1.5rem] px-5 py-3.5 sm:px-6 sm:py-4"
        >
            <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5">
              <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/logo.png"
                  alt="Now IQ logo"
                  fill
                  sizes="96px"
                  priority
                  className="object-contain"
                />
              </div>
            </Link>

            {/* Desktop inline menu */}
            <div className="hidden items-center gap-3 sm:flex whitespace-nowrap">
              {onAuthClick && !authed && (
                <button
                  onClick={onAuthClick}
                  className="glass-pill rounded-xl px-3 py-2 text-sm font-semibold text-foreground hover:bg-white/25 dark:hover:bg-white/15"
                >
                  {`${t('auth.signup')} / ${t('auth.signin')}`}
                </button>
              )}
              <Link
                href="/"
                className="glass-pill rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 transition-all hover:bg-white/25 dark:hover:bg-white/15"
              >
                {t('nav.home')}
              </Link>
              {profile && (
                <Link
                  href="/profile"
                  className="glass-pill rounded-xl px-3 py-2 text-sm font-semibold text-primary transition-all hover:bg-white/25 dark:hover:bg-white/15"
                >
                  <span className="inline-flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{profile.name.split(' ')[0]}</span>
                  </span>
                </Link>
              )}
              <button
                onClick={toggleTheme}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-foreground/70 backdrop-blur-xl transition-all hover:bg-white/25 hover:text-foreground active:scale-95 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm font-semibold text-foreground/80 backdrop-blur-xl transition-all hover:bg-white/25 hover:text-foreground active:scale-95 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <Globe className="h-4 w-4" />
                {language === 'en' ? 'EN' : 'UZ'}
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-foreground/80 backdrop-blur-xl transition-all hover:bg-white/25 active:scale-95 sm:hidden"
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <div className="mt-3 flex flex-col gap-2 sm:hidden">
              {onAuthClick && !authed && (
                <button
                  onClick={() => { onAuthClick(); setMenuOpen(false); }}
                  className="glass-pill rounded-xl px-3 py-2 text-sm font-semibold text-foreground hover:bg-white/25 dark:hover:bg-white/15"
                >
                  {`${t('auth.signup')} / ${t('auth.signin')}`}
                </button>
              )}
              <Link
                href="/"
                className="glass-pill rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 transition-all hover:bg-white/25 dark:hover:bg-white/15"
                onClick={() => setMenuOpen(false)}
              >
                {t('nav.home')}
              </Link>
              {profile && (
                <Link
                  href="/profile"
                  className="glass-pill rounded-xl px-3 py-2 text-sm font-semibold text-primary transition-all hover:bg-white/25 dark:hover:bg-white/15"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="inline-flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{profile.name.split(' ')[0]}</span>
                  </span>
                </Link>
              )}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-foreground/70 backdrop-blur-xl transition-all hover:bg-white/25 hover:text-foreground active:scale-95 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                  aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                >
                  {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                </button>
                <button
                  onClick={toggleLanguage}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm font-semibold text-foreground/80 backdrop-blur-xl transition-all hover:bg-white/25 hover:text-foreground active:scale-95 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <Globe className="h-4 w-4" />
                  {language === 'en' ? 'EN' : 'UZ'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
