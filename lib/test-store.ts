'use client';

import { Question, getRandomQuestions, calculateIQ } from './questions';

const USED_QUESTIONS_KEY = 'nowiq_used_questions';
const TEST_STATE_KEY = 'nowiq_test_state';
const TOP_SCORES_KEY = 'nowiq_top_scores';
const VERSION_KEY = 'nowiq_version';
const CURRENT_VERSION = '2.0'; // Bilingual version

export interface TopScore {
  iq: number;
  category: string;
  date: string;
  id: string;
}

export interface TestState {
  questions: Question[];
  currentIndex: number;
  answers: { questionId: number; selectedAnswer: number; timeSpent: number }[];
  startTime: number;
  questionStartTime: number;
}

export interface TestResult {
  iq: number;
  category: string;
  strengths: { math: number; verbal: number; pattern: number; critical: number };
  totalTime: number;
  correctAnswers: number;
  totalQuestions: number;
}

// Check and migrate old data
function checkAndMigrate(): void {
  if (typeof window === 'undefined') return;
  const storedVersion = localStorage.getItem(VERSION_KEY);
  if (storedVersion !== CURRENT_VERSION) {
    // Clear old test state that might have old question format
    localStorage.removeItem(TEST_STATE_KEY);
    localStorage.removeItem(USED_QUESTIONS_KEY);
    localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
  }
}

export function getUsedQuestionIds(): number[] {
  if (typeof window === 'undefined') return [];
  checkAndMigrate();
  const stored = localStorage.getItem(USED_QUESTIONS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveUsedQuestionIds(ids: number[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USED_QUESTIONS_KEY, JSON.stringify(ids));
}

export function startNewTest(): TestState {
  const usedIds = getUsedQuestionIds();
  const questions = getRandomQuestions(25, usedIds);
  
  const state: TestState = {
    questions,
    currentIndex: 0,
    answers: [],
    startTime: Date.now(),
    questionStartTime: Date.now(),
  };
  
  saveTestState(state);
  return state;
}

export function saveTestState(state: TestState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TEST_STATE_KEY, JSON.stringify(state));
}

export function getTestState(): TestState | null {
  if (typeof window === 'undefined') return null;
  checkAndMigrate();
  const stored = localStorage.getItem(TEST_STATE_KEY);
  if (!stored) return null;
  
  const state = JSON.parse(stored);
  // Validate that questions have the new bilingual format
  if (state.questions && state.questions.length > 0) {
    const firstQ = state.questions[0];
    if (typeof firstQ.question === 'string' || !firstQ.question?.en) {
      // Old format detected, clear and return null
      localStorage.removeItem(TEST_STATE_KEY);
      return null;
    }
  }
  return state;
}

export function clearTestState(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TEST_STATE_KEY);
}

export function getTopScores(): TopScore[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(TOP_SCORES_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveTopScore(iq: number, category: string): void {
  if (typeof window === 'undefined') return;
  
  const scores = getTopScores();
  const newScore: TopScore = {
    iq,
    category,
    date: new Date().toISOString(),
    id: Math.random().toString(36).substring(2, 9),
  };
  
  scores.unshift(newScore);
  // Keep only top 5 by IQ score
  scores.sort((a, b) => b.iq - a.iq);
  const topFive = scores.slice(0, 5);
  
  localStorage.setItem(TOP_SCORES_KEY, JSON.stringify(topFive));
}

export function submitAnswer(state: TestState, selectedAnswer: number): TestState {
  const currentQuestion = state.questions[state.currentIndex];
  const timeSpent = Math.round((Date.now() - state.questionStartTime) / 1000);
  
  const newAnswers = [
    ...state.answers,
    {
      questionId: currentQuestion.id,
      selectedAnswer,
      timeSpent,
    },
  ];
  
  const newState: TestState = {
    ...state,
    answers: newAnswers,
    currentIndex: state.currentIndex + 1,
    questionStartTime: Date.now(),
  };
  
  saveTestState(newState);
  return newState;
}

export function finishTest(state: TestState): TestResult {
  // Save used question IDs to prevent repetition
  const usedIds = getUsedQuestionIds();
  const newUsedIds = [...new Set([...usedIds, ...state.questions.map(q => q.id)])];
  saveUsedQuestionIds(newUsedIds);

  const totalTime = Math.round((Date.now() - state.startTime) / 1000);
  
  // Calculate results
  const { iq, category, strengths } = calculateIQ(
    state.questions,
    state.answers,
    totalTime
  );
  
  // Count correct answers
  let correctAnswers = 0;
  state.answers.forEach(answer => {
    const question = state.questions.find(q => q.id === answer.questionId);
    if (question && answer.selectedAnswer === question.correctAnswer) {
      correctAnswers++;
    }
  });
  
  // Save to top scores
  saveTopScore(iq, category);
  
  clearTestState();
  
  return {
    iq,
    category,
    strengths,
    totalTime,
    correctAnswers,
    totalQuestions: state.questions.length,
  };
}
