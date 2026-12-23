import { IMAGES, WELLNESS_LIVING_COPY, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface WellnessLivingSectionProps {
  lang: Lang;
}

export function WellnessLivingSection({ lang }: WellnessLivingSectionProps) {
  return (
    <section className="relative bg-[#74C043] text-obsidian py-section-sm md:py-section-lg border-y border-[#579E2E] overflow-hidden">
      <SafeImage
        src={IMAGES.greenSymbolsBg}
        hideFallbackLabel
        fallbackClassName="bg-[#74C043]"
        alt="Fresh leaf green wellness and nutrition symbols background"
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#74C043]/65 via-[#68B439]/55 to-[#579E2E]/70"
      />
      <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl flex flex-col gap-gutter-2xl">
        <div className="max-w-4xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg font-extrabold uppercase tracking-widest text-emerald-deep">
            {WELLNESS_LIVING_COPY.kicker[lang]}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md font-extrabold text-obsidian text-balance">
            {WELLNESS_LIVING_COPY.headline[lang]}
          </h2>
          <p className="font-body text-body-lg font-bold text-obsidian text-pretty">
            {WELLNESS_LIVING_COPY.description[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
          {WELLNESS_LIVING_COPY.items.map((item) => (
            <div
              key={item.label.en}
              className="bg-gradient-to-br from-[#F2FBEB]/95 via-[#E4F5D7]/92 to-[#D4EEBF]/95 backdrop-blur-sm rounded-lg border-2 border-[#3E841D]/35 hover:border-emerald-deep p-gutter-lg flex items-center gap-gutter-md shadow-md transition-all duration-card-hover hover:-translate-y-0.5"
            >
              <span
                className={`material-symbols-outlined text-headline-sm shrink-0 ${
                  item.accent === 'deep' ? 'text-emerald-deep' : 'text-[#2E6F1A]'
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-headline text-title-lg font-extrabold text-obsidian">
                {item.label[lang]}
              </span>
            </div>
          ))}

          <div className="sm:col-span-2 bg-obsidian text-ivory border-2 border-[#3E841D]/50 rounded-lg p-gutter-lg flex items-center gap-gutter-md shadow-lg">
            <span
              className="material-symbols-outlined text-headline-sm text-champagne shrink-0"
              aria-hidden="true"
            >
              spa
            </span>
            <p className="font-headline text-headline-sm font-extrabold text-pretty">
              {WELLNESS_LIVING_COPY.quote[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
