'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'uz';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.language': 'UZ',
    
    // Hero
    'hero.title': 'Now IQ',
    'hero.subtitle': 'Discover Your Real Intelligence',
    'hero.description': 'Take our scientifically designed IQ test featuring advanced logical reasoning, pattern recognition, and critical thinking questions. Get your accurate IQ score in just 15 minutes.',
    'hero.startTest': 'Start Free Test',
    'hero.questionsCount': '25 Questions',
    'hero.time': '15 Minutes',
    'hero.accurate': 'Accurate Results',
    
    // Features
    'features.title': 'Why Choose Now IQ?',
    'features.subtitle': 'Our test is designed by cognitive scientists to measure your true intellectual potential',
    
    'features.advanced.title': 'Advanced Questions',
    'features.advanced.description': 'Carefully crafted questions that measure logical reasoning, spatial intelligence, and problem-solving abilities.',
    
    'features.noRepeat.title': 'No Repeated Questions',
    'features.noRepeat.description': 'Each test session presents unique questions you have not seen before for accurate measurement.',
    
    'features.realScore.title': 'Real IQ Scoring',
    'features.realScore.description': 'Get an accurate IQ score based on standardized testing methodology with detailed analysis.',
    
    'features.categories.title': 'Multiple Categories',
    'features.categories.description': 'Test covers mathematical logic, verbal reasoning, pattern recognition, and critical thinking.',
    
    'features.analysis.title': 'Detailed Analysis',
    'features.analysis.description': 'Receive comprehensive breakdown of your cognitive strengths and areas for improvement.',
    
    'features.instant.title': 'Instant Results',
    'features.instant.description': 'Get your IQ score immediately after completing the test with shareable results.',
    
    // Stats
    'stats.title': 'Trusted by Thousands',
    'stats.tests': 'Tests Completed',
    'stats.avgIQ': 'Average IQ',
    'stats.accuracy': 'Accuracy Rate',
    'stats.countries': 'Countries',
    
    // Top Scores
    'topScores.title': 'Top 5 Recent Scores',
    'topScores.empty': 'No scores yet. Be the first to take the test!',
    'topScores.anonymous': 'Anonymous',
    
    // How it works
    'howItWorks.title': 'How It Works',
    'howItWorks.step1.title': 'Start the Test',
    'howItWorks.step1.description': 'Click the button to begin your 25-question IQ assessment.',
    'howItWorks.step2.title': 'Answer Questions',
    'howItWorks.step2.description': 'Carefully answer each question. Take your time to think.',
    'howItWorks.step3.title': 'Get Your Score',
    'howItWorks.step3.description': 'Receive your IQ score with detailed cognitive analysis.',
    
    // About Section
    'about.title': 'About Our IQ Test',
    'about.description': 'Now IQ is a scientifically designed intelligence quotient test that measures cognitive abilities including logical reasoning, mathematical aptitude, verbal comprehension, and pattern recognition. Our test is based on established psychometric principles and provides accurate results comparable to professional IQ assessments.',
    'about.feature1': 'Based on scientific research',
    'about.feature2': 'Validated testing methodology',
    'about.feature3': 'Comprehensive cognitive assessment',
    'about.feature4': 'Detailed strength analysis',
    
    // Benefits Section
    'benefits.title': 'Benefits of Knowing Your IQ',
    'benefits.item1.title': 'Self-Awareness',
    'benefits.item1.description': 'Understand your cognitive strengths and identify areas for personal development.',
    'benefits.item2.title': 'Career Guidance',
    'benefits.item2.description': 'Make informed decisions about career paths that match your intellectual abilities.',
    'benefits.item3.title': 'Educational Planning',
    'benefits.item3.description': 'Tailor your learning approach based on your cognitive profile.',
    'benefits.item4.title': 'Personal Growth',
    'benefits.item4.description': 'Use insights to challenge yourself and continuously improve your mental abilities.',
    
    // FAQ Section
    'faq.title': 'Frequently Asked Questions',
    'faq.badge': 'FAQ',
    'faq.q1': 'How accurate is this IQ test?',
    'faq.a1': 'Our test uses standardized methodology and provides results comparable to professional assessments, with approximately 95% accuracy.',
    'faq.q2': 'How long does the test take?',
    'faq.a2': 'The test consists of 25 questions and typically takes 10-15 minutes to complete.',
    'faq.q3': 'Can I retake the test?',
    'faq.a3': 'Yes, you can retake the test anytime. Each session presents different questions to ensure accurate measurement.',
    'faq.q4': 'What do the IQ categories mean?',
    'faq.a4': 'IQ scores are categorized as: Below Average (70-89), Average (90-109), Above Average (110-119), Gifted (120-139), and Genius (140+).',
    
    // CTA
    'cta.title': 'Ready to Discover Your IQ?',
    'cta.description': 'Join thousands of people who have already tested their intelligence with Now IQ.',
    'cta.button': 'Take the Test Now',
    
    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.contact': 'Contact',
    'footer.description': 'Discover your true intellectual potential with our scientifically designed IQ test.',
    
    // Meta / title
    'meta.title': 'Now IQ — Premium IQ Test',
    
    // Test Page
    'test.loading': 'Loading your test...',
    'test.question': 'Question',
    'test.of': 'of',
    'test.easy': 'Easy',
    'test.medium': 'Medium',
    'test.hard': 'Hard',
    'test.math': 'Mathematical Logic',
    'test.verbal': 'Verbal Reasoning',
    'test.pattern': 'Pattern Recognition',
    'test.critical': 'Critical Thinking',
    'test.calculating': 'Calculating Results...',
    'test.wait': 'Please wait',
    'test.next': 'Next Question',
    'test.finish': 'Finish Test',
    'test.progress': 'Progress',
    'test.timeRemaining': 'Time',
    
    // Result Page
    'result.loading': 'Loading results...',
    'result.yourScore': 'Your IQ Score',
    'result.correct': 'Correct',
    'result.accuracy': 'Accuracy',
    'result.time': 'Time',
    'result.strengths': 'Cognitive Strengths',
    'result.retake': 'Retake Test',
    'result.share': 'Share Result',
    'result.shareText': 'I just scored {score} IQ on Now IQ! My intelligence category: {category}. Take the test yourself!',
    'result.copied': 'Result copied to clipboard!',
    'result.backHome': 'Back to Home',
    
    // Auth Gate
    'auth.title': 'Create a quick profile to view your IQ',
    'auth.subtitle': 'We save your score to your profile so you can return and track progress.',
    'auth.name': 'Full name',
    'auth.email': 'Email',
    'auth.cta': 'Continue to results',
    'auth.loginHint': 'Already registered? Enter the same email to sign in.',
    'auth.error': 'Please enter a valid name and email.',
    'auth.success': 'Profile saved. Loading your results...',
    'auth.notFound': 'Account not found. Please sign up first.',
    'auth.welcome': 'Welcome back! Loading your results...',
    'auth.signup': 'Sign up',
    'auth.signin': 'Sign in',
    'auth.signupHint': 'Prefer to sign in? Switch above.',
    'auth.password': 'Password',
    'auth.passwordConfirm': 'Confirm password',
    'auth.passwordMismatch': 'Passwords do not match.',
    'auth.wrongPassword': 'Incorrect email or password.',
    'auth.submit': 'Continue',
    'auth.exists': 'Account already exists. Please sign in instead.',
    
    // Profile
    'profile.title': 'Profile',
    'profile.subtitle': 'Your saved test details',
    'profile.email': 'Email',
    'profile.memberSince': 'Member since',
    'profile.lastResult': 'Latest result',
    'profile.noResult': 'You have not completed a test yet.',
    'profile.loading': 'Loading profile...',
    'profile.edit': 'Edit profile',
    'profile.save': 'Save changes',
    'profile.cancel': 'Cancel',
    'profile.logout': 'Log out',
    'profile.saved': 'Profile updated',
    'profile.invalid': 'Please enter a valid name and email.',
    'profile.phone': 'Phone number',
    
    // Categories
    'category.genius': 'Genius',
    'category.gifted': 'Gifted',
    'category.aboveAverage': 'Above Average',
    'category.average': 'Average',
    'category.belowAverage': 'Below Average',
    
    // IQ Descriptions
    'iq.genius.desc': 'Exceptional intellectual capacity. Top 0.1% of the population.',
    'iq.gifted.desc': 'Superior intelligence. Top 2% of the population.',
    'iq.aboveAverage.desc': 'Above average intelligence. Top 25% of the population.',
    'iq.average.desc': 'Average intelligence. Middle 50% of the population.',
    'iq.belowAverage.desc': 'Below average intelligence. Further development recommended.',
  },
  uz: {
    // Navbar
    'nav.home': 'Bosh sahifa',
    'nav.about': 'Haqida',
    'nav.language': 'EN',
    
    // Hero
    'hero.title': 'Now IQ',
    'hero.subtitle': 'Haqiqiy Intellektingizni Kashf Eting',
    'hero.description': 'Mantiqiy fikrlash, naqshlarni aniqlash va tanqidiy fikrlash savollarini o\'z ichiga olgan ilmiy asoslangan IQ testidan o\'ting. Atigi 15 daqiqada aniq IQ ballingizni bilib oling.',
    'hero.startTest': 'Bepul Testni Boshlash',
    'hero.questionsCount': '25 ta Savol',
    'hero.time': '15 Daqiqa',
    'hero.accurate': 'Aniq Natijalar',
    
    // Features
    'features.title': 'Nega Now IQ?',
    'features.subtitle': 'Testimiz kognitiv olimlar tomonidan sizning haqiqiy intellektual potentsialingizni o\'lchash uchun ishlab chiqilgan',
    
    'features.advanced.title': 'Ilg\'or Savollar',
    'features.advanced.description': 'Mantiqiy fikrlash, fazoviy intellekt va muammolarni hal qilish qobiliyatlarini o\'lchaydigan ehtiyotkorlik bilan tuzilgan savollar.',
    
    'features.noRepeat.title': 'Takrorlanmaydigan Savollar',
    'features.noRepeat.description': 'Har bir test sessiyasi aniq o\'lchash uchun siz avval ko\'rmagan noyob savollarni taqdim etadi.',
    
    'features.realScore.title': 'Haqiqiy IQ Ball',
    'features.realScore.description': 'Batafsil tahlil bilan standartlashtirilgan test metodologiyasiga asoslangan aniq IQ balini oling.',
    
    'features.categories.title': 'Ko\'p Kategoriyalar',
    'features.categories.description': 'Test matematik mantiq, og\'zaki fikrlash, naqshlarni aniqlash va tanqidiy fikrlashni qamrab oladi.',
    
    'features.analysis.title': 'Batafsil Tahlil',
    'features.analysis.description': 'Kognitiv kuchli tomonlaringiz va yaxshilash kerak bo\'lgan sohalaringiz bo\'yicha keng qamrovli tahlil oling.',
    
    'features.instant.title': 'Tezkor Natijalar',
    'features.instant.description': 'Testni tugatgandan so\'ng darhol IQ ballingizni ulashish imkoniyati bilan oling.',
    
    // Stats
    'stats.title': 'Minglab Odamlar Ishonadi',
    'stats.tests': 'Tugatilgan Testlar',
    'stats.avgIQ': 'O\'rtacha IQ',
    'stats.accuracy': 'Aniqlik Darajasi',
    'stats.countries': 'Davlatlar',
    
    // Top Scores
    'topScores.title': 'Top 5 So\'nggi Natijalar',
    'topScores.empty': 'Hali natijalar yo\'q. Birinchi bo\'lib testdan o\'ting!',
    'topScores.anonymous': 'Anonim',
    
    // How it works
    'howItWorks.title': 'Qanday Ishlaydi',
    'howItWorks.step1.title': 'Testni Boshlang',
    'howItWorks.step1.description': '25 savollik IQ baholashni boshlash uchun tugmani bosing.',
    'howItWorks.step2.title': 'Savollarga Javob Bering',
    'howItWorks.step2.description': 'Har bir savolga ehtiyotkorlik bilan javob bering. O\'ylash uchun vaqt ajrating.',
    'howItWorks.step3.title': 'Ballingizni Oling',
    'howItWorks.step3.description': 'Batafsil kognitiv tahlil bilan IQ ballingizni oling.',
    
    // About Section
    'about.title': 'IQ Testimiz Haqida',
    'about.description': 'Now IQ - bu mantiqiy fikrlash, matematik qobiliyat, og\'zaki tushunish va naqshlarni aniqlash kabi kognitiv qobiliyatlarni o\'lchaydigan ilmiy asoslangan intellekt koeffitsienti testi. Testimiz o\'rnatilgan psixometrik tamoyillarga asoslanadi va professional IQ baholashlariga solishtiriladigan aniq natijalarni taqdim etadi.',
    'about.feature1': 'Ilmiy tadqiqotlarga asoslangan',
    'about.feature2': 'Tasdiqlangan test metodologiyasi',
    'about.feature3': 'Keng qamrovli kognitiv baholash',
    'about.feature4': 'Batafsil kuchli tomonlar tahlili',
    
    // Benefits Section
    'benefits.title': 'IQ\'ingizni Bilishning Afzalliklari',
    'benefits.item1.title': 'O\'z-o\'zini Anglash',
    'benefits.item1.description': 'Kognitiv kuchli tomonlaringizni tushuning va shaxsiy rivojlanish sohalarini aniqlang.',
    'benefits.item2.title': 'Karyera Yo\'nalishi',
    'benefits.item2.description': 'Intellektual qobiliyatlaringizga mos keladigan karyera yo\'llari haqida ongli qarorlar qabul qiling.',
    'benefits.item3.title': 'Ta\'lim Rejalashtirish',
    'benefits.item3.description': 'Kognitiv profilingizga asoslanib o\'rganish yondashuvingizni moslashtiring.',
    'benefits.item4.title': 'Shaxsiy O\'sish',
    'benefits.item4.description': 'Tushunchalardan foydalanib o\'zingizni sinab ko\'ring va aqliy qobiliyatlaringizni doimiy ravishda yaxshilang.',
    
    // FAQ Section
    'faq.title': 'Ko\'p So\'raladigan Savollar',
    'faq.badge': 'Savollar',
    'faq.q1': 'Bu IQ test qanchalik aniq?',
    'faq.a1': 'Testimiz standartlashtirilgan metodologiyadan foydalanadi va professional baholashlarga solishtiriladigan natijalarni taqdim etadi, taxminan 95% aniqlik bilan.',
    'faq.q2': 'Test qancha vaqt oladi?',
    'faq.a2': 'Test 25 ta savoldan iborat va odatda tugatish uchun 10-15 daqiqa vaqt oladi.',
    'faq.q3': 'Testni qayta topshirishim mumkinmi?',
    'faq.a3': 'Ha, testni istalgan vaqtda qayta topshirishingiz mumkin. Har bir sessiya aniq o\'lchash uchun turli savollarni taqdim etadi.',
    'faq.q4': 'IQ kategoriyalari nimani anglatadi?',
    'faq.a4': 'IQ ballari quyidagicha kategoriyalanadi: O\'rtachadan Past (70-89), O\'rtacha (90-109), O\'rtachadan Yuqori (110-119), Iste\'dodli (120-139) va Daho (140+).',
    
    // CTA
    'cta.title': 'IQ\'ingizni Kashf Etishga Tayyormisiz?',
    'cta.description': 'Now IQ bilan intellektini sinab ko\'rgan minglab odamlarga qo\'shiling.',
    'cta.button': 'Hozir Testdan O\'ting',
    
    // Footer
    'footer.rights': 'Barcha huquqlar himoyalangan.',
    'footer.privacy': 'Maxfiylik Siyosati',
    'footer.terms': 'Foydalanish Shartlari',
    'footer.contact': 'Aloqa',
    'footer.description': 'Ilmiy asoslangan IQ testimiz bilan haqiqiy intellektual salohiyatingizni kashf eting.',
    
    // Meta / title
    'meta.title': 'Now IQ — Premium IQ Testi',
    
    // Test Page
    'test.loading': 'Testingiz yuklanmoqda...',
    'test.question': 'Savol',
    'test.of': 'dan',
    'test.easy': 'Oson',
    'test.medium': 'O\'rtacha',
    'test.hard': 'Qiyin',
    'test.math': 'Matematik Mantiq',
    'test.verbal': 'Og\'zaki Fikrlash',
    'test.pattern': 'Naqshlarni Aniqlash',
    'test.critical': 'Tanqidiy Fikrlash',
    'test.calculating': 'Natijalar hisoblanmoqda...',
    'test.wait': 'Iltimos, kuting',
    'test.next': 'Keyingi Savol',
    'test.finish': 'Testni Tugatish',
    'test.progress': 'Progress',
    'test.timeRemaining': 'Vaqt',
    
    // Result Page
    'result.loading': 'Natijalar yuklanmoqda...',
    'result.yourScore': 'Sizning IQ Balingiz',
    'result.correct': 'To\'g\'ri',
    'result.accuracy': 'Aniqlik',
    'result.time': 'Vaqt',
    'result.strengths': 'Kognitiv Kuchli Tomonlar',
    'result.retake': 'Qayta Topshirish',
    'result.share': 'Ulashish',
    'result.shareText': 'Men Now IQ da {score} IQ ball oldim! Mening intellekt kategoriyam: {category}. Siz ham testdan o\'ting!',
    'result.copied': 'Natija buferga nusxalandi!',
    'result.backHome': 'Bosh Sahifaga',
    
    // Auth Gate
    'auth.title': 'IQ natijani ko\'rish uchun ro\'yxatdan o\'ting',
    'auth.subtitle': 'Natijangiz profilga saqlanadi va keyinchalik ham ko\'ra olasiz.',
    'auth.name': 'To\'liq ism',
    'auth.email': 'Email',
    'auth.cta': 'Natijani ko\'rish',
    'auth.loginHint': 'Avval ro\'yxatdan o\'tganmisiz? Shu emailni kiriting.',
    'auth.error': 'Iltimos, to\'liq ism va to\'g\'ri email kiriting.',
    'auth.success': 'Profil saqlandi. Natija yuklanmoqda...',
    'auth.notFound': 'Hisob topilmadi. Avval ro\'yxatdan o\'ting.',
    'auth.welcome': 'Qaytib kelganingizdan xursandmiz! Natijalar yuklanmoqda...',
    'auth.signup': 'Ro\'yxatdan o\'tish',
    'auth.signin': 'Kirish',
    'auth.signupHint': 'Oldin kirganmisiz? Yuqorida rejimni almashtiring.',
    'auth.password': 'Parol',
    'auth.passwordConfirm': 'Parolni tasdiqlang',
    'auth.passwordMismatch': 'Parollar mos emas.',
    'auth.wrongPassword': 'Email yoki parol noto\'g\'ri.',
    'auth.submit': 'Davom etish',
    'auth.exists': 'Bu email bilan hisob mavjud. Iltimos, kirish rejimini tanlang.',
    
    // Profile
    'profile.title': 'Profil',
    'profile.subtitle': 'Saqlangan test maʼlumotlaringiz',
    'profile.email': 'Email',
    'profile.memberSince': 'Aʼzo bo\'lgan sana',
    'profile.lastResult': 'So\'nggi natija',
    'profile.noResult': 'Hali testni yakunlamagansiz.',
    'profile.loading': 'Profil yuklanmoqda...',
    'profile.edit': 'Profilni tahrirlash',
    'profile.save': 'O\'zgarishlarni saqlash',
    'profile.cancel': 'Bekor qilish',
    'profile.logout': 'Chiqish',
    'profile.saved': 'Profil yangilandi',
    'profile.invalid': 'Iltimos, to\'liq ism va to\'g\'ri email va telefon kiriting.',
    'profile.phone': 'Telefon raqami',
    
    // Categories
    'category.genius': 'Daho',
    'category.gifted': 'Iste\'dodli',
    'category.aboveAverage': 'O\'rtachadan Yuqori',
    'category.average': 'O\'rtacha',
    'category.belowAverage': 'O\'rtachadan Past',
    
    // IQ Descriptions
    'iq.genius.desc': 'Ajoyib intellektual qobiliyat. Aholining eng yuqori 0.1% qismi.',
    'iq.gifted.desc': 'Yuqori darajadagi intellekt. Aholining eng yuqori 2% qismi.',
    'iq.aboveAverage.desc': 'O\'rtachadan yuqori intellekt. Aholining eng yuqori 25% qismi.',
    'iq.average.desc': 'O\'rtacha intellekt. Aholining o\'rtadagi 50% qismi.',
    'iq.belowAverage.desc': 'O\'rtachadan past intellekt. Qo\'shimcha rivojlanish tavsiya etiladi.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [isHydrated, setIsHydrated] = useState(false);
  
  useEffect(() => {
    const stored = localStorage.getItem('nowiq_language') as Language;
    if (stored && (stored === 'en' || stored === 'uz')) {
      setLanguageState(stored);
    }
    setIsHydrated(true);
  }, []);
  
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('nowiq_language', lang);
  };
  
  const t = (key: string): string => {
    return translations[language][key] || key;
  };
  
  // Prevent hydration mismatch
  if (!isHydrated) {
    return (
      <LanguageContext.Provider value={{ language: 'en', setLanguage, t: (key) => translations['en'][key] || key }}>
        {children}
      </LanguageContext.Provider>
    );
  }
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
