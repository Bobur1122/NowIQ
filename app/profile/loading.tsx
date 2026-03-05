'use client';

import { useLanguage } from '@/lib/language';

export default function LoadingProfile() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      {t('profile.loading')}
    </div>
  );
}
