import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CoachingSection } from './components/CoachingSection';
import { ContactSection } from './components/ContactSection';
import { EvaluationSection } from './components/EvaluationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgrammesSection } from './components/ProgrammesSection';
import { WellnessLivingSection } from './components/WellnessLivingSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { PAGE_TITLES, TOPIC_OPTIONS, type Lang } from './data/content';

const SECTION_IDS = ['home', 'about', 'evaluation', 'programmes', 'coaching', 'contact'] as const;
const LANG_STORAGE_KEY = 'sv_fitcouple_lang';

function getInitialLang(): Lang {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPIC_OPTIONS[0].value);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = PAGE_TITLES[lang];
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  useEffect(() => {
    const updateScrollUI = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        setScrollProgress(pct);
      } else {
        setScrollProgress(0);
      }
      setIsScrolled(scrollTop > 24);
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI, { passive: true });
    updateScrollUI();
    return () => {
      window.removeEventListener('scroll', updateScrollUI);
      window.removeEventListener('resize', updateScrollUI);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    sections.forEach((sec) => navObserver.observe(sec));
    return () => navObserver.disconnect();
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (
      prefersReducedMotion ||
      !('IntersectionObserver' in window) ||
      typeof Element.prototype.animate !== 'function'
    ) {
      return;
    }

    const motionTargets = Array.from(
      document.querySelectorAll(
        'main section:not(#home) h2, main section:not(#home) article, main section:not(#home) form, footer .grid > div',
      ),
    );
    const animatedSet = new WeakSet<Element>();
    let staggerIndex = 0;
    let staggerResetTimer: ReturnType<typeof setTimeout> | undefined;

    const motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || animatedSet.has(entry.target)) return;
          animatedSet.add(entry.target);
          motionObserver.unobserve(entry.target);

          const rect = entry.target.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96 && (window.scrollY || 0) > 20) {
            const delay = Math.min(staggerIndex * 55, 330);
            staggerIndex += 1;
            if (staggerResetTimer) clearTimeout(staggerResetTimer);
            staggerResetTimer = setTimeout(() => {
              staggerIndex = 0;
            }, 180);

            entry.target.animate(
              [
                { opacity: 0.15, transform: 'translateY(26px) scale(0.985)' },
                { opacity: 1, transform: 'translateY(0) scale(1)' },
              ],
              {
                duration: 620,
                delay,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'both',
              },
            );
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    motionTargets.forEach((el) => motionObserver.observe(el));
    return () => {
      motionObserver.disconnect();
      if (staggerResetTimer) clearTimeout(staggerResetTimer);
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const header = document.getElementById('site-header');
    const headerHeight = header ? header.offsetHeight : 0;
    const targetTop =
      sectionId === 'home'
        ? 0
        : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
    if ((SECTION_IDS as readonly string[]).includes(sectionId)) {
      setActiveSection(sectionId);
    }
  }, []);

  const handleSelectTopicAndScroll = useCallback(
    (topicValue: string) => {
      setSelectedTopic(topicValue);
      handleNavigate('contact');
    },
    [handleNavigate],
  );

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-body">
      <Header
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        isScrolled={isScrolled}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection lang={lang} onNavigate={handleNavigate} />
        <AboutSection lang={lang} onNavigate={handleNavigate} />
        <EvaluationSection
          lang={lang}
          onBookEvaluation={() => handleSelectTopicAndScroll('Free Wellness Evaluation')}
        />
        <ProgrammesSection lang={lang} onSelectProgramme={handleSelectTopicAndScroll} />
        <WellnessLivingSection lang={lang} />
        <CoachingSection
          lang={lang}
          onConnect={() => handleSelectTopicAndScroll('Personal Wellness Coaching')}
        />
        <WhyChooseSection lang={lang} />
        <ContactSection
          lang={lang}
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
        />
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
