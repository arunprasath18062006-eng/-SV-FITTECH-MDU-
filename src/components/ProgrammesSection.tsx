import { IMAGES, PROGRAMMES_COPY, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface ProgrammesSectionProps {
  lang: Lang;
  onSelectProgramme: (topicValue: string) => void;
}

export function ProgrammesSection({ lang, onSelectProgramme }: ProgrammesSectionProps) {
  return (
    <section
      id="programmes"
      className="scroll-mt-28 lg:scroll-mt-52 relative bg-[#1B4326] text-ivory py-section-sm md:py-section-lg overflow-hidden"
    >
      <SafeImage
        src={IMAGES.programmesBg}
        hideFallbackLabel
        fallbackClassName="bg-[#1B4326]"
        alt="Botanical green leaves and forest stone background"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#16381F]/70 via-[#1B4326]/55 to-[#122D1A]/75"
      />
      <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl flex flex-col gap-gutter-2xl">
        <div className="max-w-4xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg font-extrabold uppercase tracking-widest text-champagne">
            {PROGRAMMES_COPY.kicker[lang]}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md font-extrabold text-ivory text-balance">
            {PROGRAMMES_COPY.headline[lang]}
          </h2>
          <p className="font-body text-body-lg font-bold text-champagne-soft text-pretty">
            {PROGRAMMES_COPY.description[lang]}
          </p>
        </div>

        {/* 12 Programme Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PROGRAMMES_COPY.items.map((prog) => (
            <a
              key={prog.id}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onSelectProgramme(prog.topicValue);
              }}
              className="group h-full bg-pure-white rounded-lg border border-ivory-border hover:border-champagne-dark/50 overflow-hidden flex flex-col transition-transform duration-card-hover hover:-translate-y-1 shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-ivory-warm">
                <SafeImage
                  src={prog.image}
                  alt={prog.alt}
                  fallbackClassName="bg-gradient-to-br from-emerald-deep to-[#1B4326]"
                  className="w-full h-full object-cover transition-transform duration-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg flex items-start justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-obsidian font-extrabold">
                    {prog.title[lang]}
                  </h3>
                  <p className="font-body text-body-md text-charcoal font-bold">
                    {prog.desc[lang]}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-title-lg text-emerald-deep shrink-0 transition-transform duration-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
