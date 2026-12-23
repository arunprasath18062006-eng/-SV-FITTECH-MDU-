import { HEADER_COPY, IMAGES, NAV_ITEMS, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  activeSection: string;
  scrollProgress: number;
  isScrolled: boolean;
  onNavigate: (sectionId: string) => void;
}

export function Header({
  lang,
  onChangeLang,
  activeSection,
  scrollProgress,
  isScrolled,
  onNavigate,
}: HeaderProps) {
  return (
    <header
      id="site-header"
      className={`fixed top-0 inset-x-0 z-50 bg-gradient-to-r from-obsidian via-[#141D18] to-obsidian backdrop-blur-md border-b border-obsidian-border transition-all duration-card-hover ${
        isScrolled ? 'shadow-2xl' : ''
      }`}
    >
      <div
        id="scroll-progress"
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-r from-champagne via-champagne-soft to-champagne transition-[width] duration-75 ease-out"
        style={{ width: `${scrollProgress.toFixed(2)}%` }}
      />

      {/* Top Tier: Full-Width Bold Brand Logo & Name + CTA */}
      <div className="max-w-7xl mx-auto px-gutter-sm sm:px-gutter-md lg:px-gutter-xl py-2 lg:py-1.5 flex items-center justify-between gap-gutter-sm sm:gap-gutter-md lg:gap-gutter-lg">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex-1 min-w-0 flex items-center gap-gutter-sm sm:gap-gutter-md lg:gap-gutter-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-md group"
          aria-label="SV FITCOUPLE MDU Home"
        >
          <SafeImage
            src={IMAGES.logo}
            loading="eager"
            decoding="async"
            alt="SV FITCOUPLE MDU Stronger Together Logo"
            hideFallbackLabel
            fallbackIcon="fitness_center"
            className="w-16 h-16 sm:w-20 sm:h-20 lg:w-32 lg:h-32 rounded-full object-contain bg-obsidian border-2 lg:border-[3px] border-champagne shadow-[0_0_24px_rgba(229,199,107,0.5)] shrink-0 transition-transform duration-card-hover group-hover:scale-105"
          />
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <span className="font-cinzel text-[18px] sm:text-headline-md lg:text-[48px] leading-tight lg:leading-none font-black tracking-[0.02em] lg:tracking-[0.04em] uppercase lg:whitespace-nowrap bg-gradient-to-r from-pure-white via-champagne-soft to-champagne bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(229,199,107,0.35)]">
              SV FITCOUPLE MDU
            </span>
            <div className="flex items-center gap-gutter-md mt-0.5 lg:mt-1">
              <span className="font-display text-[9px] sm:text-label-md lg:text-title-md font-bold tracking-[0.06em] sm:tracking-[0.14em] lg:tracking-[0.22em] uppercase leading-tight lg:whitespace-nowrap text-champagne">
                {HEADER_COPY.subtitle.fitness[lang]}{' '}
                <span className="text-ivory/60 mx-0.5 sm:mx-1" aria-hidden="true">
                  |
                </span>{' '}
                <span className="text-ivory">{HEADER_COPY.subtitle.nutrition[lang]}</span>{' '}
                <span className="text-ivory/60 mx-0.5 sm:mx-1" aria-hidden="true">
                  |
                </span>{' '}
                {HEADER_COPY.subtitle.transformation[lang]}
              </span>
              <span
                aria-hidden="true"
                className="hidden lg:block h-[2px] flex-1 rounded-full bg-gradient-to-r from-champagne/90 via-champagne/40 to-transparent"
              />
            </div>
          </div>
        </a>

        {/* Right Language Switcher + CTA */}
        <div className="flex items-center justify-end gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center rounded-full bg-obsidian-card border border-champagne/40 p-0.5 sm:p-1 shadow-md"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-label text-[11px] sm:text-label-md font-bold whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                lang === 'en'
                  ? 'bg-champagne text-obsidian'
                  : 'text-ivory hover:text-champagne'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ta')}
              aria-pressed={lang === 'ta'}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-label text-[11px] sm:text-label-md font-bold whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne ${
                lang === 'ta'
                  ? 'bg-champagne text-obsidian'
                  : 'text-ivory hover:text-champagne'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-champagne text-obsidian px-gutter-md lg:px-gutter-lg py-2.5 lg:py-3 font-label text-label-md lg:text-body-md font-bold tracking-wide whitespace-nowrap shrink-0 shadow-lg transition-transform duration-state-change hover:bg-champagne-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <span className="font-bold">{HEADER_COPY.cta[lang]}</span>
          </a>
        </div>
      </div>

      {/* Bottom Tier: Balanced Navigation Bar */}
      <div className="block border-t border-obsidian-border/70 bg-obsidian/95">
        <nav
          aria-label="Primary navigation"
          className="max-w-6xl mx-auto px-gutter-sm sm:px-gutter-lg lg:px-gutter-xl py-2 sm:py-2.5 lg:py-3 flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-x-4 gap-y-1.5 sm:gap-x-6 lg:gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`font-label text-[12px] sm:text-label-lg lg:text-title-md font-bold border-b-2 pb-0.5 lg:pb-1 whitespace-nowrap shrink-0 transition-colors duration-state-change hover:text-champagne ${
                  isActive
                    ? 'text-champagne border-champagne'
                    : 'text-ivory/90 border-transparent'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
