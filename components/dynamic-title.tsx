'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/lib/language';

export function DynamicTitle() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = t('meta.title');
  }, [language, t]);

  return null;
}
