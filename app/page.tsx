'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/navbar';
import { Background } from '@/components/background';
import { useLanguage } from '@/lib/language';
import { getTopScores, TopScore } from '@/lib/test-store';
import { getProfileByEmail, registerUser, loginUser, restoreSession } from '@/lib/profile-store';
import { 
  Brain, 
  Lightbulb, 
  Target, 
  Sparkles, 
  BarChart3, 
  Clock, 
  Trophy,
  ChevronRight,
  CheckCircle2,
  Zap,
  GraduationCap,
  Briefcase,
  TrendingUp,
  Users,
  Award,
  HelpCircle,
  ChevronDown,
  Star
} from 'lucide-react';

export default function HomePage() {
  const { t } = useLanguage();
  const [topScores, setTopScores] = useState<TopScore[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'signin'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authNote, setAuthNote] = useState('');

  useEffect(() => {
    setTopScores(getTopScores());
    // auto restore session
    restoreSession();
  }, []);

  const handleAuthSubmit = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedPassword = password.trim();
    const trimmedConfirm = confirmPassword.trim();
    const emailValid = trimmedEmail.includes('@') && trimmedEmail.includes('.');
    const phoneValid = true; // optional
    const passwordValid = trimmedPassword.length >= 4;
    if (!emailValid || !passwordValid) {
      setAuthError(t('auth.error'));
      return;
    }
    if (authMode === 'signup' && trimmedPassword !== trimmedConfirm) {
      setAuthError(t('auth.passwordMismatch'));
      return;
    }
    try {
      if (authMode === 'signin') {
        loginUser(trimmedEmail, trimmedPassword);
        setAuthError('');
        setAuthNote(t('auth.welcome'));
        setAuthOpen(false);
        if (typeof window !== 'undefined') window.dispatchEvent(new Event('nowiq-auth'));
        return;
      }

      // signup
      const existing = getProfileByEmail(trimmedEmail);
      if (existing) {
        setAuthError(t('auth.exists'));
        setAuthMode('signin');
        setPassword('');
        setConfirmPassword('');
        return;
      }

      registerUser(trimmedName || 'User', trimmedEmail, trimmedPhone, trimmedPassword);
      setAuthError('');
      setAuthNote(t('auth.success'));
      setAuthOpen(false);
      if (typeof window !== 'undefined') window.dispatchEvent(new Event('nowiq-auth'));
    } catch (e) {
      console.error(e);
      setAuthError('Local storage error. Iltimos, brauzer sozlamalarini tekshiring.');
    }
  };

  return (
    <main className="relative min-h-screen">
      <Background />
      <Navbar
        onAuthClick={() => {
          setAuthOpen(true);
          setAuthMode('signin'); // headerdan odatda kirish
          setAuthError('');
          setAuthNote('');
          setName('');
          setEmail('');
          setPhone('');
          setPassword('');
          setConfirmPassword('');
        }}
      />
      
      {/* Hero Section */}
      <section className="flex min-h-screen flex-col items-center justify-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center"
        >
         
          
          <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            {t('hero.title')}
          </h1>
          <p className="mt-3 text-xl font-medium text-primary sm:text-2xl">
            {t('hero.subtitle')}
          </p>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
            {t('hero.description')}
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-6"
        >
          <Link href="/test">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-2 rounded-[1.25rem] bg-gradient-to-r from-primary to-accent px-8 py-4 text-lg font-semibold text-white dark:text-foreground transition-all hover:opacity-90 active:scale-[0.98] dark:text-foreground"
            >
              {t('hero.startTest')}
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </motion.button>
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-foreground/60">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary/70" />
              {t('hero.questionsCount')}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary/70" />
              {t('hero.time')}
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-primary/70" />
              {t('hero.accurate')}
            </span>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <div className="h-8 w-5 rounded-full border-2 border-foreground/20 p-1">
              <div className="h-2 w-1.5 rounded-full bg-foreground/30" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[2rem] p-8 sm:p-10"
          >
            <h2 className="mb-8 text-center text-lg font-semibold text-foreground/70">
              {t('stats.title')}
            </h2>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
              <StatItem value="50K+" label={t('stats.tests')} />
              <StatItem value="112" label={t('stats.avgIQ')} />
              <StatItem value="98%" label={t('stats.accuracy')} />
              <StatItem value="45+" label={t('stats.countries')} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Top 5 Scores Section */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-8 text-center"
          >
            <div 
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/20 dark:border-white/10 dark:bg-white/5 px-5 py-2.5 backdrop-blur-2xl"
              style={{ WebkitBackdropFilter: 'blur(40px)' }}
            >
              <Trophy className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium text-foreground/80">{t('topScores.title')}</span>
            </div>
          </motion.div>

          <div 
            className="glass-panel rounded-[2rem] p-6 sm:p-8"
          >
            {topScores.length > 0 ? (
              <div className="space-y-3">
                {topScores.map((score, index) => (
                  <motion.div
                    key={score.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-panel flex items-center justify-between rounded-[1.5rem] p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-2xl font-bold ${
                        index === 0 ? 'bg-gradient-to-br from-amber-200/80 to-amber-300/60 text-amber-700' :
                        index === 1 ? 'bg-gradient-to-br from-slate-200/80 to-slate-300/60 text-slate-600' :
                        index === 2 ? 'bg-gradient-to-br from-orange-200/80 to-orange-300/60 text-orange-700' :
                        'bg-gradient-to-br from-blue-100/80 to-blue-200/60 text-blue-600'
                      }`}>
                        {index === 0 ? <Trophy className="h-5 w-5" /> : `#${index + 1}`}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{t('topScores.anonymous')}</p>
                        <p className="text-sm text-foreground/50">
                          {new Date(score.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-foreground">{score.iq}</p>
                      <p className="text-sm font-medium text-primary/80">
                        {score.category === 'Genius' ? t('category.genius') :
                         score.category === 'Gifted' ? t('category.gifted') :
                         score.category === 'Above Average' ? t('category.aboveAverage') :
                         score.category === 'Average' ? t('category.average') :
                         t('category.belowAverage')}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <Trophy className="mx-auto mb-4 h-12 w-12 text-foreground/20" />
                <p className="text-foreground/50">{t('topScores.empty')}</p>
              </div>
            )}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              {t('features.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-foreground/60">
              {t('features.subtitle')}
            </p>
          </motion.div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Brain className="h-6 w-6" />}
              title={t('features.advanced.title')}
              description={t('features.advanced.description')}
              delay={0}
            />
            <FeatureCard
              icon={<Sparkles className="h-6 w-6" />}
              title={t('features.noRepeat.title')}
              description={t('features.noRepeat.description')}
              delay={0.1}
            />
            <FeatureCard
              icon={<Target className="h-6 w-6" />}
              title={t('features.realScore.title')}
              description={t('features.realScore.description')}
              delay={0.2}
            />
            <FeatureCard
              icon={<BarChart3 className="h-6 w-6" />}
              title={t('features.categories.title')}
              description={t('features.categories.description')}
              delay={0.3}
            />
            <FeatureCard
              icon={<Lightbulb className="h-6 w-6" />}
              title={t('features.analysis.title')}
              description={t('features.analysis.description')}
              delay={0.4}
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title={t('features.instant.title')}
              description={t('features.instant.description')}
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                {t('about.title')}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-foreground/70">
                {t('about.description')}
              </p>
              <div className="mt-6 space-y-3">
                {['about.feature1', 'about.feature2', 'about.feature3', 'about.feature4'].map((key, index) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="text-foreground/80">{t(key)}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div 
                className="glass-panel rounded-[1.5rem] p-6 text-center"
              >
                <Brain className="mx-auto mb-3 h-8 w-8 text-primary" />
                <p className="text-2xl font-bold text-foreground">90</p>
                <p className="text-xs text-foreground/50">{t('test.math')}</p>
              </div>
              <div 
                className="glass-panel rounded-[1.5rem] p-6 text-center"
              >
                <Lightbulb className="mx-auto mb-3 h-8 w-8 text-primary" />
                <p className="text-2xl font-bold text-foreground">25</p>
                <p className="text-xs text-foreground/50">{t('test.verbal')}</p>
              </div>
              <div 
                className="glass-panel rounded-[1.5rem] p-6 text-center"
              >
                <Target className="mx-auto mb-3 h-8 w-8 text-primary" />
                <p className="text-2xl font-bold text-foreground">20</p>
                <p className="text-xs text-foreground/50">{t('test.pattern')}</p>
              </div>
              <div 
                className="glass-panel rounded-[1.5rem] p-6 text-center"
              >
                <Sparkles className="mx-auto mb-3 h-8 w-8 text-primary" />
                <p className="text-2xl font-bold text-foreground">20</p>
                <p className="text-xs text-foreground/50">{t('test.critical')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              {t('benefits.title')}
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            <BenefitCard
              icon={<Users className="h-6 w-6" />}
              title={t('benefits.item1.title')}
              description={t('benefits.item1.description')}
              delay={0}
            />
            <BenefitCard
              icon={<Briefcase className="h-6 w-6" />}
              title={t('benefits.item2.title')}
              description={t('benefits.item2.description')}
              delay={0.1}
            />
            <BenefitCard
              icon={<GraduationCap className="h-6 w-6" />}
              title={t('benefits.item3.title')}
              description={t('benefits.item3.description')}
              delay={0.2}
            />
            <BenefitCard
              icon={<TrendingUp className="h-6 w-6" />}
              title={t('benefits.item4.title')}
              description={t('benefits.item4.description')}
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              {t('howItWorks.title')}
            </h2>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-3">
            <StepCard
              number={1}
              title={t('howItWorks.step1.title')}
              description={t('howItWorks.step1.description')}
              delay={0}
            />
            <StepCard
              number={2}
              title={t('howItWorks.step2.title')}
              description={t('howItWorks.step2.description')}
              delay={0.1}
            />
            <StepCard
              number={3}
              title={t('howItWorks.step3.title')}
              description={t('howItWorks.step3.description')}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <div 
              className="glass-pill mb-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5"
            >
              <HelpCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground/80">{t('faq.badge')}</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              {t('faq.title')}
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[1, 2, 3, 4].map((num) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: num * 0.1 }}
                className="glass-panel overflow-hidden rounded-[1.5rem]"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === num ? null : num)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-foreground">{t(`faq.q${num}`)}</span>
                  <ChevronDown className={`h-5 w-5 text-foreground/50 transition-transform ${openFaq === num ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === num && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="border-t border-white/20 px-5 py-4"
                  >
                    <p className="text-foreground/70">{t(`faq.a${num}`)}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[2.5rem] bg-gradient-to-br from-primary/5 via-white/30 to-white/25 p-10 text-center sm:p-16"
          >
            <Award className="mx-auto mb-6 h-12 w-12 text-primary" />
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              {t('cta.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-foreground/60">
              {t('cta.description')}
            </p>
            <Link href="/test" className="mt-8 inline-block">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-primary/90"
              >
                {t('cta.button')}
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <div className="flex items-center gap-2">
                <div className="relative h-8 aspect-square rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src="/logo.png"
                    alt="Now IQ logo"
                    fill
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="mt-3 max-w-sm text-sm text-foreground/50">
                {t('footer.description')}
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-semibold text-foreground">{t('nav.about')}</h4>
              <div className="space-y-2 text-sm text-foreground/50">
                <p>{t('footer.privacy')}</p>
                <p>{t('footer.terms')}</p>
              </div>
            </div>
            <div>
              <h4 className="mb-3 font-semibold text-foreground">{t('footer.contact')}</h4>
              <div className="space-y-2 text-sm text-foreground/50">
                <p>support@nowiq.com</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {authOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur" />
          <div className="glass-panel relative w-full max-w-md rounded-[1.5rem] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-foreground">
                {authMode === 'signup' ? t('auth.signup') : t('auth.signin')}
              </div>
              <button
                type="button"
                onClick={() => setAuthOpen(false)}
                className="rounded-full p-1 text-foreground/60 hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-1 dark:bg-white/5">
              {(['signup', 'signin'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => { setAuthMode(mode); setAuthError(''); setAuthNote(''); }}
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

            <div className="mt-4 space-y-3">
              {authMode === 'signup' && (
                <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                  {t('auth.name')}
                  <input
                    className="rounded-xl bg-white/10 px-3 py-2 text-foreground outline-none dark:bg-white/5"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
              )}
              <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                {t('auth.email')}
                <input
                  className="rounded-xl bg-white/10 px-3 py-2 text-foreground outline-none dark:bg-white/5"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              {authMode === 'signup' && (
                <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                  {t('profile.phone')}
                  <input
                    className="rounded-xl bg-white/10 px-3 py-2 text-foreground outline-none dark:bg-white/5"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
              )}
              <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                {t('auth.password')}
                <input
                  className="rounded-xl bg-white/10 px-3 py-2 text-foreground outline-none dark:bg-white/5"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              {authMode === 'signup' && (
                <label className="flex flex-col gap-1 text-sm font-medium text-foreground/70">
                  {t('auth.passwordConfirm')}
                  <input
                    className="rounded-xl bg-white/10 px-3 py-2 text-foreground outline-none dark:bg-white/5"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </label>
              )}
            </div>

            {authError && <p className="mt-3 text-sm font-semibold text-rose-500">{authError}</p>}
            {authNote && <p className="mt-3 text-sm font-semibold text-primary">{authNote}</p>}

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setAuthOpen(false)}
                className="glass-pill rounded-xl px-4 py-2 text-sm font-semibold text-foreground/70 hover:bg-white/10"
              >
                {t('profile.cancel')}
              </button>
              <button
                type="button"
                onClick={handleAuthSubmit}
                className="glass-pill rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
              >
                {t('auth.submit')}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <p className="text-3xl font-bold text-foreground sm:text-4xl">{value}</p>
      <p className="mt-1 text-sm text-foreground/50">{label}</p>
    </motion.div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className="glass-panel rounded-[2rem] p-6 transition-all hover:-translate-y-1 active:scale-[0.98]"
    >
      <div className="glass-pill mb-4 inline-flex rounded-2xl p-3.5 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-foreground/60">{description}</p>
    </motion.div>
  );
}

function BenefitCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className="glass-panel flex gap-4 rounded-[2rem] p-6"
    >
      <div className="glass-pill flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-primary">
        {icon}
      </div>
      <div>
        <h3 className="mb-1 font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-foreground/60">{description}</p>
      </div>
    </motion.div>
  );
}

function StepCard({
  number,
  title,
  description,
  delay,
}: {
  number: number;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className="glass-panel text-center rounded-[1.75rem] p-6"
    >
      <div className="glass-pill mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-[1.25rem] text-2xl font-bold text-primary">
        {number}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-foreground/60">{description}</p>
    </motion.div>
  );
}
