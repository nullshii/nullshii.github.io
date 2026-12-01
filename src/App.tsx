import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import type { Locale } from './i18n/locales';
import { ui } from './i18n/ui';

export function App({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-black"
      >
        {t.skipToContent}
      </a>
      <Header locale={locale} t={t} />
      <main id="main" className="mx-auto max-w-5xl px-4 sm:px-6">
        <Hero locale={locale} t={t} />
        <About locale={locale} t={t} />
        <Experience locale={locale} t={t} />
        <Projects locale={locale} t={t} />
        <Skills locale={locale} t={t} />
        <Education locale={locale} t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
