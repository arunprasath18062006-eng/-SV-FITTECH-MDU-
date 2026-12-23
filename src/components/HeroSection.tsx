import { HERO_COPY, IMAGES, PILLARS, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Lang;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ lang, onNavigate }: HeroSectionProps) {
  return (
    <>
      <section
        id="home"
        className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center bg-obsidian pt-40 sm:pt-40 lg:pt-52 pb-gutter-2xl lg:pb-36 overflow-hidden"
      >
        {/* Grand Motion Wellness Background */}
        <SafeImage
          src={IMAGES.heroBg}
          loading="eager"
          decoding="async"
          hideFallbackLabel
          alt="SV FITCOUPLE MDU grand fitness, nutrition, and transformation wellness background"
          className="absolute inset-0 w-full h-full object-cover opacity-65 animate-grand-bg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/80 to-obsidian/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-champagne/20 blur-3xl animate-golden-shimmer"
        />

        <div className="relative max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-gutter-2xl w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-center">
          {/* Hero Left Copy */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md sm:gap-gutter-lg">
            <div className="animate-hero-in inline-flex items-center gap-gutter-sm self-start rounded-full border border-champagne/40 bg-obsidian-card/85 backdrop-blur-sm px-3.5 sm:px-4 py-1.5 shadow-sm max-w-full">
              <span className="w-2 h-2 rounded-full bg-champagne shrink-0" aria-hidden="true" />
              <span className="font-label text-[10px] sm:text-label-md font-bold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-champagne">
                {HERO_COPY.kicker[lang]}
              </span>
            </div>

            <h1 className="animate-hero-in animate-hero-delay-1 font-cinzel text-[32px] leading-[1.12] sm:text-[48px] lg:text-[60px] lg:leading-[1.08] font-black tracking-[0.02em] text-ivory text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              {HERO_COPY.headlineStart[lang]}{' '}
              <span className="block sm:inline font-playfair italic font-extrabold bg-gradient-to-r from-pure-white via-champagne-soft to-champagne bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(229,199,107,0.35)]">
                {HERO_COPY.headlineAccent[lang]}
              </span>{' '}
              {HERO_COPY.headlineEnd[lang]}
            </h1>

            <div className="animate-hero-in animate-hero-delay-2 flex flex-col gap-gutter-md max-w-xl border-l-2 border-champagne/75 pl-gutter-md">
              <p className="font-display text-body-md sm:text-body-lg md:text-title-lg font-semibold text-ivory/95 text-pretty leading-relaxed">
                {HERO_COPY.description[lang]}
              </p>
            </div>

            <div className="animate-hero-in animate-hero-delay-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-gradient-to-r from-champagne via-champagne-soft to-champagne text-obsidian px-gutter-md sm:px-gutter-xl py-gutter-md font-label text-label-md sm:text-label-lg font-extrabold tracking-wide shadow-[0_8px_28px_rgba(229,199,107,0.32)] transition-transform duration-state-change hover:brightness-105 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <span className="font-extrabold">{HERO_COPY.primaryCta[lang]}</span>
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  arrow_outward
                </span>
              </a>

              <a
                href="#programmes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('programmes');
                }}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-obsidian-card/85 backdrop-blur-sm text-ivory border-2 border-champagne/60 px-gutter-md sm:px-gutter-xl py-gutter-md font-label text-label-md sm:text-label-lg font-bold tracking-wide transition-transform duration-state-change hover:border-champagne hover:text-champagne hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              >
                <span className="font-bold">{HERO_COPY.secondaryCta[lang]}</span>
              </a>
            </div>

            <p className="animate-hero-in animate-hero-delay-3 font-playfair italic text-body-md font-semibold text-champagne-soft flex items-center gap-gutter-sm pt-1">
              <span className="material-symbols-outlined text-title-md text-champagne shrink-0" aria-hidden="true">
                spa
              </span>
              <span>{HERO_COPY.motto[lang]}</span>
            </p>
          </div>

          {/* Hero Right: Authentic Framed Portrait of Seetha & Vinoth */}
          <div className="lg:col-span-5 relative animate-hero-in animate-hero-delay-2">
            <div className="relative rounded-xl overflow-hidden border border-champagne/40 bg-obsidian-card aspect-[3/4] shadow-2xl">
              <SafeImage
                src={IMAGES.heroPortrait}
                loading="eager"
                decoding="async"
                alt="Seetha and Vinoth, Personal Wellness Coaches at SV FITCOUPLE MDU"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian/90 to-transparent"
              />
            </div>

            {/* Floating Luxury Coach Badge */}
            <div className="mt-gutter-md sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-6 bg-obsidian-card rounded-lg border border-champagne/50 p-gutter-lg max-w-xs shadow-xl animate-float-slow animate-glow-pulse">
              <div className="flex items-center gap-gutter-sm mb-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-champagne" aria-hidden="true" />
                <span className="font-label text-label-md uppercase tracking-widest text-champagne">
                  {HERO_COPY.badgeLabel[lang]}
                </span>
              </div>
              <p className="font-headline text-title-lg text-ivory">{HERO_COPY.badgeNames[lang]}</p>
              <p className="font-body text-body-sm text-muted-light">{HERO_COPY.badgeTagline[lang]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Three-Pillar Band: FITNESS | NUTRITION | TRANSFORMATION */}
      <section
        aria-label="Core Wellness Pillars"
        className="bg-emerald-deep text-ivory border-y border-champagne/30 py-gutter-xl"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg divide-y md:divide-y-0 md:divide-x divide-champagne/25">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.icon}
              className={`flex items-center gap-gutter-md ${
                idx === 0
                  ? 'pt-gutter-sm md:pt-0 md:pr-gutter-lg'
                  : idx === 1
                    ? 'pt-gutter-md md:pt-0 md:px-gutter-lg'
                    : 'pt-gutter-md md:pt-0 md:pl-gutter-lg'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-obsidian-card border border-champagne/40 text-champagne flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {pillar.icon}
                </span>
              </div>
              <div>
                <p className="font-headline text-title-md text-champagne tracking-wide">
                  {pillar.title[lang]}
                </p>
                <p className="font-body text-body-sm text-ivory">{pillar.desc[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
