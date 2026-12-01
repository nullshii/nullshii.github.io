// Interface strings (navigation, headings, buttons). Content lives in src/content/.
// AZ/RU strings are drafts — TODO(review).
import type { Locale } from './locales';

export interface UiStrings {
  skipToContent: string;
  navLabel: string;
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
  };
  hero: { contact: string; availableFor: string };
  experience: { heading: string; present: string };
  projects: {
    heading: string;
    featured: string;
    other: string;
    source: string;
    telegram: string;
    closedSource: string;
    screenshotPlaceholder: string;
    architecture: string;
  };
  skills: { heading: string };
  education: { heading: string; languages: string };
  contact: { heading: string; intro: string; email: string; linkedin: string };
  theme: { label: string; light: string; dark: string; system: string };
  language: { label: string };
  footer: { builtWith: string; ciAlt: string };
  meta: { title: string; description: string };
}

export const ui: Record<Locale, UiStrings> = {
  en: {
    skipToContent: 'Skip to content',
    navLabel: 'Main',
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },
    hero: { contact: 'Contact', availableFor: 'Availability' },
    experience: { heading: 'Experience', present: 'present' },
    projects: {
      heading: 'Projects',
      featured: 'Featured',
      other: 'Other projects',
      source: 'Source',
      telegram: 'Open bot',
      closedSource: 'Closed source',
      screenshotPlaceholder: 'Screenshot coming soon',
      architecture: 'Architecture',
    },
    skills: { heading: 'Skills' },
    education: { heading: 'Education & Languages', languages: 'Languages' },
    contact: {
      heading: 'Contact',
      intro: 'Email or LinkedIn — both reach me directly.',
      email: 'Email',
      linkedin: 'LinkedIn',
    },
    theme: { label: 'Theme', light: 'Light', dark: 'Dark', system: 'System' },
    language: { label: 'Language' },
    footer: {
      builtWith:
        'Built with Vite, React, TypeScript, Tailwind · tested with Vitest + Playwright · deployed via GitHub Actions',
      ciAlt: 'CI status',
    },
    meta: {
      title: 'Fuad Mammadov — Software Engineer',
      description:
        'Software Engineer working in Python, Java, TypeScript and PostgreSQL. Test-driven development, QA automation and DevOps. Open to remote roles, UTC+4.',
    },
  },
  az: {
    skipToContent: 'Məzmuna keç',
    navLabel: 'Əsas',
    nav: {
      about: 'Haqqımda',
      experience: 'Təcrübə',
      projects: 'Layihələr',
      skills: 'Bacarıqlar',
      education: 'Təhsil',
      contact: 'Əlaqə',
    },
    hero: { contact: 'Əlaqə', availableFor: 'Mövcudluq' },
    experience: { heading: 'Təcrübə', present: 'indiyədək' },
    projects: {
      heading: 'Layihələr',
      featured: 'Seçilmiş',
      other: 'Digər layihələr',
      source: 'Mənbə kodu',
      telegram: 'Bota keç',
      closedSource: 'Qapalı mənbə',
      screenshotPlaceholder: 'Ekran görüntüsü tezliklə',
      architecture: 'Arxitektura',
    },
    skills: { heading: 'Bacarıqlar' },
    education: { heading: 'Təhsil və dillər', languages: 'Dillər' },
    contact: {
      heading: 'Əlaqə',
      intro: 'E-poçt və ya LinkedIn — hər ikisi birbaşa mənə çatır.',
      email: 'E-poçt',
      linkedin: 'LinkedIn',
    },
    theme: { label: 'Mövzu', light: 'İşıqlı', dark: 'Qaranlıq', system: 'Sistem' },
    language: { label: 'Dil' },
    footer: {
      builtWith:
        'Vite, React, TypeScript, Tailwind ilə hazırlanıb · Vitest + Playwright ilə test edilib · GitHub Actions ilə yerləşdirilib',
      ciAlt: 'CI statusu',
    },
    meta: {
      title: 'Fuad Mammadov — Proqram Mühəndisi',
      description:
        'Python, Java, TypeScript və PostgreSQL ilə işləyən proqram mühəndisi. Test-Driven Development, QA avtomatlaşdırması və DevOps. Uzaqdan iş təkliflərinə açığam, UTC+4.',
    },
  },
  ru: {
    skipToContent: 'Перейти к содержимому',
    navLabel: 'Основная',
    nav: {
      about: 'Обо мне',
      experience: 'Опыт',
      projects: 'Проекты',
      skills: 'Навыки',
      education: 'Образование',
      contact: 'Контакты',
    },
    hero: { contact: 'Связаться', availableFor: 'Доступность' },
    experience: { heading: 'Опыт', present: 'по наст. время' },
    projects: {
      heading: 'Проекты',
      featured: 'Избранное',
      other: 'Другие проекты',
      source: 'Исходный код',
      telegram: 'Открыть бота',
      closedSource: 'Закрытый код',
      screenshotPlaceholder: 'Скриншот скоро появится',
      architecture: 'Архитектура',
    },
    skills: { heading: 'Навыки' },
    education: { heading: 'Образование и языки', languages: 'Языки' },
    contact: {
      heading: 'Контакты',
      intro: 'Почта или LinkedIn — оба способа доходят до меня напрямую.',
      email: 'Почта',
      linkedin: 'LinkedIn',
    },
    theme: { label: 'Тема', light: 'Светлая', dark: 'Тёмная', system: 'Системная' },
    language: { label: 'Язык' },
    footer: {
      builtWith:
        'Сделано на Vite, React, TypeScript, Tailwind · протестировано Vitest + Playwright · развёрнуто через GitHub Actions',
      ciAlt: 'Статус CI',
    },
    meta: {
      title: 'Fuad Mammadov — инженер-программист',
      description:
        'Инженер-программист: Python, Java, TypeScript, PostgreSQL. Разработка через тестирование, автоматизация QA и DevOps. Открыт к удалённой работе, UTC+4.',
    },
  },
};
