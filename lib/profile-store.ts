'use client';

import { TestResult } from './test-store';

const LEGACY_PROFILE_KEY = 'nowiq_profile';
const PROFILES_KEY = 'nowiq_profiles';
const CURRENT_USER_KEY = 'nowiq_current_user';

export interface Profile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  phone?: string;
   password?: string;
  lastResult?: {
    iq: number;
    category: string;
    date: string;
  };
}

function safeParse<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function loadProfiles(): Record<string, Profile> {
  if (typeof window === 'undefined') return {};

  // migrate legacy single profile
  const legacy = safeParse<Profile>(localStorage.getItem(LEGACY_PROFILE_KEY));
  if (legacy && legacy.email) {
    const map: Record<string, Profile> = { [legacy.email]: legacy };
    localStorage.setItem(PROFILES_KEY, JSON.stringify(map));
    localStorage.removeItem(LEGACY_PROFILE_KEY);
    return map;
  }

  const stored = safeParse<Record<string, Profile>>(localStorage.getItem(PROFILES_KEY));
  if (stored) return stored;

  // if parsing failed, clear corrupted data
  localStorage.removeItem(PROFILES_KEY);
  return {};
}

function saveProfiles(map: Record<string, Profile>) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PROFILES_KEY, JSON.stringify(map));
}

export function getProfile(): Profile | null {
  if (typeof window === 'undefined') return null;
  const email = getCurrentUserEmail();
  if (!email) return null;
  const map = loadProfiles();
  return map[email] ?? null;
}

export function saveProfile(profile: Profile): void {
  if (typeof window === 'undefined') return;
  const map = loadProfiles();
  map[profile.email] = profile;
  saveProfiles(map);
  // also keep a legacy copy for backward compatibility
  localStorage.setItem(LEGACY_PROFILE_KEY, JSON.stringify(profile));
}

export function clearProfile(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(PROFILES_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function createProfile(
  name: string,
  email: string,
  result?: TestResult,
  phone?: string,
  password?: string
): Profile {
  const id =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);
  const baseProfile: Profile = {
    id,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    createdAt: new Date().toISOString(),
    phone: phone?.trim(),
    password: password?.trim(),
    lastResult: result
      ? { iq: result.iq, category: result.category, date: new Date().toISOString() }
      : undefined,
  };
  saveProfile(baseProfile);
  return baseProfile;
}

export function getProfileByEmail(email: string): Profile | null {
  const map = loadProfiles();
  const key = email.trim().toLowerCase();
  if (map[key]) return map[key];
  // fallback to legacy single profile
  const legacy = safeParse<Profile>(localStorage.getItem(LEGACY_PROFILE_KEY));
  if (legacy && legacy.email === key) return legacy;
  return null;
}

export function upsertProfile(
  name: string,
  email: string,
  result?: TestResult,
  phone?: string,
  password?: string
): { profile: Profile; isNew: boolean } {
  if (typeof window === 'undefined') {
    throw new Error('LocalStorage unavailable');
  }
  const map = loadProfiles();
  const key = email.trim().toLowerCase();
  const existing = map[key];
  if (existing) {
    const updated: Profile = {
      ...existing,
      name: name.trim() || existing.name,
      phone: phone?.trim() || existing.phone,
      password: password?.trim() || existing.password,
      lastResult: result
        ? { iq: result.iq, category: result.category, date: new Date().toISOString() }
        : existing.lastResult,
    };
    map[key] = updated;
    saveProfiles(map);
    return { profile: updated, isNew: false };
  }
  const created = createProfile(name, email, result, phone, password);
  map[key] = created;
  saveProfiles(map);
  return { profile: created, isNew: true };
}

export function attachResultToProfile(result: TestResult): Profile | null {
  const existing = getProfile();
  if (!existing) return null;
  const updated: Profile = {
    ...existing,
    lastResult: {
      iq: result.iq,
      category: result.category,
      date: new Date().toISOString(),
    },
  };
  saveProfile(updated);
  return updated;
}

export function updateProfileDetails(name: string, phone?: string): Profile | null {
  const current = getProfile();
  if (!current) return null;
  const updated: Profile = {
    ...current,
    name: name.trim() || current.name,
    phone: phone?.trim() || current.phone,
  };
  saveProfile(updated);
  return updated;
}

export function verifyCredentials(email: string, password: string): Profile | null {
  const profile = getProfileByEmail(email);
  if (!profile) return null;
  const trimmed = password.trim();
  if (!profile.password) return null;
  if (profile.password !== trimmed) return null;
  return profile;
}

export function setCurrentUserEmail(email: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CURRENT_USER_KEY, email.trim().toLowerCase());
}

export function getCurrentUserEmail(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(CURRENT_USER_KEY);
}

export function isAuthenticated(): boolean {
  return !!getCurrentUserEmail();
}

export function clearCurrentUser() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(CURRENT_USER_KEY);
}

// New helpers for clearer auth flow
export function registerUser(name: string, email: string, phone: string, password: string): Profile {
  const existing = getProfileByEmail(email);
  if (existing) {
    throw new Error('exists');
  }
  const { profile } = upsertProfile(name || 'User', email, undefined, phone, password);
  setCurrentUserEmail(profile.email);
  return profile;
}

export function loginUser(email: string, password: string): Profile {
  const profile = verifyCredentials(email, password);
  if (!profile) throw new Error('invalid');
  setCurrentUserEmail(profile.email);
  return profile;
}

export function logoutUser() {
  clearCurrentUser();
}

export function restoreSession(): Profile | null {
  return getProfile();
}
