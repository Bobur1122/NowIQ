'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Background } from '@/components/background';
import { Navbar } from '@/components/navbar';
import { useLanguage } from '@/lib/language';
import { logoutUser, getProfile, Profile, updateProfileDetails } from '@/lib/profile-store';
import { motion } from 'framer-motion';
import { Calendar, Mail, Medal, Sparkles, Save, Edit3, LogOut, X } from 'lucide-react';

export default function ProfilePage() {
  const { t, language } = useLanguage();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    const stored = getProfile();
    if (!stored) {
      router.push('/');
      return;
    }
    setProfile(stored);
    setName(stored.name);
    setPhone(stored.phone || '');
  }, [router]);

  if (!profile) {
    return null;
  }

  const handleSave = () => {
    const phoneValid = phone.trim().length >= 7 || phone.trim().length === 0;
    if (name.trim().length < 2 || !phoneValid) {
      setNote(t('profile.invalid'));
      return;
    }
    const updated = updateProfileDetails(name, phone);
    if (updated) {
      setProfile(updated);
      setNote(t('profile.saved'));
      setEditMode(false);
    }
  };

  const handleLogout = () => {
    logoutUser();
    router.push('/');
  };

  const formatDate = (iso: string) => {
    const date = new Date(iso);
    return date.toLocaleDateString(language === 'uz' ? 'uz-UZ' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const translateCategory = (category: string) => {
    const map: Record<string, string> = {
      'Genius': t('category.genius'),
      'Gifted': t('category.gifted'),
      'Above Average': t('category.aboveAverage'),
      'Average': t('category.average'),
      'Below Average': t('category.belowAverage'),
    };
    return map[category] || category;
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Background />
      <Navbar />
      <div className="flex min-h-screen items-start justify-center px-4 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel w-full max-w-2xl rounded-[2rem] p-8"
        >
          <div className="flex items-center gap-3">
            <div className="glass-pill flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
              <Medal className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t('profile.title')}
              </p>
              <h1 className="text-2xl font-bold text-foreground">{profile.name}</h1>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {!editMode && (
                <button
                  onClick={() => { setEditMode(true); setNote(''); setName(profile.name); setPhone(profile.phone || ''); }}
                  className="glass-pill flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-foreground hover:bg-white/30 dark:hover:bg-white/10"
                >
                  <Edit3 className="h-4 w-4" />
                  {t('profile.edit')}
                </button>
              )}
            {editMode && (
              <>
                <button
                  onClick={handleSave}
                  className="glass-pill flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/20"
                >
                  <Save className="h-4 w-4" />
                  {t('profile.save')}
                </button>
                <button
                  onClick={() => { setEditMode(false); setName(profile.name); setEmail(profile.email); setNote(''); }}
                  className="glass-pill flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-foreground/70 hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                  {t('profile.cancel')}
                </button>
              </>
            )}
            <button
              onClick={handleLogout}
              className="glass-pill flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-rose-500 hover:bg-rose-500/15"
            >
              <LogOut className="h-4 w-4" />
              {t('profile.logout')}
            </button>
          </div>

          {note && <p className="mt-3 text-sm font-semibold text-primary">{note}</p>}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="glass-panel rounded-2xl p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground/70">
                <Mail className="h-4 w-4" />
                {t('profile.email')}
              </div>
              <p className="mt-1 text-foreground">{profile.email}</p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground/70">
                <Calendar className="h-4 w-4" />
                {t('profile.memberSince')}
              </div>
              <p className="mt-1 text-foreground">{formatDate(profile.createdAt)}</p>
            </div>
          </div>

          {profile.phone && (
            <div className="mt-4 glass-panel rounded-2xl p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground/70">
                {t('profile.phone')}
              </div>
              <p className="mt-1 text-foreground">{profile.phone}</p>
            </div>
          )}

          <div className="mt-6 glass-panel rounded-2xl p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">{t('profile.lastResult')}</h2>
            </div>
              {profile.lastResult ? (
                <div className="mt-4 flex flex-wrap items-center gap-4 text-foreground">
                  <span className="rounded-xl bg-primary/15 px-3 py-1 text-sm font-semibold text-primary">
                    IQ {profile.lastResult.iq}
                  </span>
                  <span className="text-sm font-medium text-foreground/80">
                    {translateCategory(profile.lastResult.category)}
                  </span>
                  <span className="text-sm text-foreground/60">{formatDate(profile.lastResult.date)}</span>
                </div>
              ) : (
                <p className="mt-3 text-sm text-foreground/60">{t('profile.noResult')}</p>
              )}
          </div>

          {/* Edit modal */}
          {editMode && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <div className="absolute inset-0 bg-slate-900/60" />
              <div className="relative w-full max-w-md rounded-[1.25rem] p-6 bg-slate-900/90 text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">{t('profile.edit')}</h3>
                  <button
                    onClick={() => { setEditMode(false); setName(profile.name); setPhone(profile.phone || ''); setNote(''); }}
                    className="rounded-full p-1 text-foreground/60 hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-4 space-y-3">
                  <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                    {t('auth.name')}
                    <input
                      className="rounded-xl bg-white/10 px-3 py-2 text-foreground outline-none dark:bg-white/5"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                    {t('profile.phone')}
                    <input
                      className="rounded-xl bg-white/10 px-3 py-2 text-foreground outline-none dark:bg-white/5"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                    {t('profile.email')}
                    <input
                      className="rounded-xl bg-white/5 px-3 py-2 text-foreground outline-none dark:bg-white/5 cursor-not-allowed opacity-70"
                      value={profile.email}
                      readOnly
                    />
                  </label>
                </div>
                {note && <p className="mt-3 text-sm font-semibold text-primary">{note}</p>}
                <div className="mt-5 flex justify-end gap-3">
                  <button
                    onClick={() => { setEditMode(false); setName(profile.name); setPhone(profile.phone || ''); setNote(''); }}
                    className="glass-pill rounded-xl px-4 py-2 text-sm font-semibold text-foreground/70 hover:bg-white/10"
                  >
                    {t('profile.cancel')}
                  </button>
                  <button
                    onClick={handleSave}
                    className="glass-pill rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
                  >
                    {t('profile.save')}
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
