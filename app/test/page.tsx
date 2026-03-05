'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Background } from '@/components/background';
import { ProgressBar } from '@/components/progress-bar';
import { TimerCircle } from '@/components/timer-circle';
import { useLanguage } from '@/lib/language';
import { Brain, Sparkles } from 'lucide-react';
import {
  TestState,
  startNewTest,
  getTestState,
  submitAnswer,
  finishTest,
} from '@/lib/test-store';

export default function TestPage() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const [testState, setTestState] = useState<TestState | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFinishing, setIsFinishing] = useState(false);
  
  useEffect(() => {
    const existingState = getTestState();
    if (existingState && existingState.currentIndex < existingState.questions.length) {
      setTestState(existingState);
    } else {
      const newState = startNewTest();
      setTestState(newState);
    }
    setIsLoading(false);
  }, []);
  
  const handleSelectAnswer = (index: number) => {
    setSelectedAnswer(index);
  };
  
  const handleNextQuestion = async () => {
    if (selectedAnswer === null || !testState) return;
    
    const newState = submitAnswer(testState, selectedAnswer);
    setSelectedAnswer(null);
    
    if (newState.currentIndex >= newState.questions.length) {
      // Show finishing animation
      setIsFinishing(true);
      
      // Wait for animation
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const result = finishTest(newState);
      sessionStorage.setItem('nowiq_result', JSON.stringify(result));
      router.push('/result');
    } else {
      setTestState(newState);
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return t('test.easy');
      case 'medium': return t('test.medium');
      case 'hard': return t('test.hard');
      default: return difficulty;
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'math': return t('test.math');
      case 'verbal': return t('test.verbal');
      case 'pattern': return t('test.pattern');
      case 'critical': return t('test.critical');
      default: return type;
    }
  };
  
  // Finishing animation
  if (isFinishing) {
    return (
      <main className="relative min-h-screen">
        <Background />
        <Navbar />
        <div className="flex min-h-screen items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel w-full max-w-md rounded-[1.75rem] p-8 text-left"
          >
            <div className="flex items-center gap-3">
              <div className="glass-pill flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('test.wait')}</p>
                <p className="text-xl font-semibold text-foreground">{t('test.calculating')}</p>
              </div>
            </div>
            <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/15 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary"
                initial={{ width: '10%' }}
                animate={{ width: ['25%', '85%', '60%', '95%'] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm text-foreground/60">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>{t('test.progress')}</span>
            </div>
            <p className="mt-3 text-sm text-foreground/60">{t('auth.subtitle')}</p>
          </motion.div>
        </div>
      </main>
    );
  }
  
  if (isLoading || !testState) {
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
            <p className="text-foreground/60">{t('test.loading')}</p>
          </div>
        </div>
      </main>
    );
  }
  
  const currentQuestion = testState.questions[testState.currentIndex];
  
  return (
    <main className="relative min-h-screen">
      <Background />
      <Navbar />
      
      <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-8">
        <div className="w-full max-w-2xl">
          {/* Progress and Timer */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex-1">
              <ProgressBar
                current={testState.currentIndex + 1}
                total={testState.questions.length}
              />
            </div>
            <TimerCircle startTime={testState.questionStartTime} />
          </div>
          
          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div 
                className="mb-6 rounded-[2rem] border border-white/20 bg-white/20 p-8 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5"
                style={{ WebkitBackdropFilter: 'blur(40px)' }}
              >
                {/* Difficulty Badge */}
                <div className="mb-4 flex items-center gap-2">
                  <span
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                      currentQuestion.difficulty === 'easy'
                        ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                        : currentQuestion.difficulty === 'medium'
                        ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                        : 'bg-rose-500/20 text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {getDifficultyText(currentQuestion.difficulty)}
                  </span>
                  <span className="rounded-xl bg-white/30 px-3.5 py-1.5 text-xs font-medium text-foreground/70 dark:bg-white/10">
                    {getTypeText(currentQuestion.type)}
                  </span>
                </div>
                
                {/* Question */}
                <h2 className="text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
                  {currentQuestion.question[language] || currentQuestion.question.en}
                </h2>
              </div>
              
              {/* Answer Options */}
              <div className="space-y-3">
                {(currentQuestion.options[language] || currentQuestion.options.en).map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleSelectAnswer(index)}
                    className={`w-full rounded-[1.5rem] border p-5 text-left transition-all backdrop-blur-2xl ${
                      selectedAnswer === index
                        ? 'border-primary/50 bg-primary/15 dark:bg-primary/20'
                        : 'border-white/20 bg-white/20 hover:border-white/30 hover:bg-white/30 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10'
                    }`}
                    style={{ WebkitBackdropFilter: 'blur(30px)' }}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[0.875rem] text-sm font-bold transition-all ${
                          selectedAnswer === index
                            ? 'bg-gradient-to-br from-primary to-accent text-white dark:text-foreground'
                            : 'bg-white/40 text-foreground/60 dark:bg-white/10'
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span
                        className={`text-base ${
                          selectedAnswer === index
                            ? 'font-medium text-foreground'
                            : 'text-foreground/80'
                        }`}
                      >
                        {option}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
              
              {/* Next Button */}
              <motion.button
                whileHover={{ scale: selectedAnswer !== null ? 1.02 : 1 }}
                whileTap={{ scale: selectedAnswer !== null ? 0.98 : 1 }}
                onClick={handleNextQuestion}
                disabled={selectedAnswer === null}
                className={`mt-6 w-full rounded-[1.25rem] py-4 text-lg font-semibold transition-all ${
                  selectedAnswer !== null
                    ? 'bg-gradient-to-r from-primary to-accent text-white dark:text-foreground active:scale-[0.98]'
                    : 'cursor-not-allowed border border-white/20 bg-white/20 text-foreground/30 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5'
                }`}
                style={selectedAnswer === null ? { WebkitBackdropFilter: 'blur(30px)' } : undefined}
              >
                {testState.currentIndex === testState.questions.length - 1
                  ? t('test.finish')
                  : t('test.next')}
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
