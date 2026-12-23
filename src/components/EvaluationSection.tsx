import { EVALUATION_COPY, IMAGES, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface EvaluationSectionProps {
  lang: Lang;
  onBookEvaluation: () => void;
}

export function EvaluationSection({ lang, onBookEvaluation }: EvaluationSectionProps) {
  return (
    <section
      id="evaluation"
      className="scroll-mt-28 lg:scroll-mt-52 relative bg-[#74C043] text-obsidian py-section-sm md:py-section-lg border-y border-[#579E2E] overflow-hidden"
    >
      <SafeImage
        src={IMAGES.greenSymbolsBg}
        hideFallbackLabel
        fallbackClassName="bg-[#74C043]"
        alt="Body composition and wellness symbols background"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#74C043]/60 via-[#68B439]/55 to-[#579E2E]/65"
      />
      <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl flex flex-col gap-gutter-2xl">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-md font-bold uppercase tracking-widest text-emerald-deep">
            {EVALUATION_COPY.kicker[lang]}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg font-bold text-obsidian text-balance">
            {EVALUATION_COPY.headline[lang]}
          </h2>
          <p className="font-body text-body-md font-bold text-obsidian max-w-prose text-pretty">
            {EVALUATION_COPY.description[lang]}
          </p>
        </div>

        {/* 9 Assessment Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {EVALUATION_COPY.items.map((item) => (
            <article
              key={item.number}
              className="group relative overflow-hidden h-full bg-gradient-to-br from-[#F2FBEB]/95 via-[#E4F5D7]/92 to-[#D4EEBF]/95 backdrop-blur-sm rounded-xl border-2 border-[#3E841D]/35 hover:border-emerald-deep p-gutter-xl flex flex-col gap-gutter-md transition-all duration-card-hover hover:-translate-y-1.5 shadow-lg"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#5CB83C] via-[#2E6F1A] to-[#5CB83C]"
              />
              <header className="flex items-center justify-between gap-gutter-md">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#3E841D] to-emerald-deep text-champagne-soft flex items-center justify-center shadow-md border border-[#5CB83C]/50">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#D4EEBF] border border-[#3E841D]/40 font-label text-label-md font-bold text-emerald-deep tabular-nums">
                  {item.number}
                </span>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm font-bold text-obsidian tracking-tight">
                  {item.title[lang]}
                </h3>
                <p className="font-body text-body-md font-bold text-emerald-deep">
                  {item.desc[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onBookEvaluation();
            }}
            className="shrink-0 inline-flex items-center justify-center gap-gutter-sm rounded-full bg-obsidian text-champagne px-gutter-sm sm:px-gutter-xl py-gutter-md font-label text-label-lg font-bold transition-transform duration-state-change hover:bg-emerald-deep hover:text-ivory hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian shadow-lg"
          >
            <span className="font-bold">{EVALUATION_COPY.cta[lang]}</span>
          </a>
          <p className="font-body text-body-sm font-bold text-obsidian">
            {EVALUATION_COPY.disclaimer[lang]}
          </p>
        </div>
      </div>
    </section>
  );
}
