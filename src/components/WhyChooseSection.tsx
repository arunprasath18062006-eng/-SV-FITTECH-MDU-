import { EMOTIONAL_COPY, IMAGES, WHY_CHOOSE_COPY, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface WhyChooseSectionProps {
  lang: Lang;
}

export function WhyChooseSection({ lang }: WhyChooseSectionProps) {
  return (
    <>
      {/* 10. Why Choose SV FITCOUPLE MDU */}
      <section className="bg-ivory-warm py-section-sm md:py-section-lg border-t border-ivory-border">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl flex flex-col gap-gutter-2xl">
          <div className="max-w-4xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md font-extrabold text-obsidian text-balance">
              {WHY_CHOOSE_COPY.headline[lang]}
            </h2>
            <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
              {WHY_CHOOSE_COPY.description[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {WHY_CHOOSE_COPY.items.map((item) => (
              <article
                key={item.title.en}
                className="h-full bg-pure-white rounded-lg border border-ivory-border p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div
                  className={`w-12 h-12 rounded-md text-champagne flex items-center justify-center ${item.bgClass}`}
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-headline text-title-lg font-extrabold text-obsidian">
                  {item.title[lang]}
                </h3>
                <p className="font-body text-body-md font-bold text-charcoal">{item.desc[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Emotional Lifestyle Section */}
      <section className="relative min-h-[540px] flex items-center py-section-lg overflow-hidden bg-obsidian">
        <SafeImage
          src={IMAGES.lifestyleEmotional}
          hideFallbackLabel
          fallbackClassName="bg-obsidian"
          alt="Happy Indian couple enjoying an active healthy morning walk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-obsidian/75" />

        <div className="relative max-w-5xl mx-auto px-gutter-lg md:px-gutter-2xl text-center flex flex-col items-center gap-gutter-lg text-ivory">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-ivory text-balance">
            {EMOTIONAL_COPY.headline[lang]}
          </h2>
          <p className="font-headline text-headline-md text-champagne">
            {EMOTIONAL_COPY.subheadline[lang]}
          </p>
          <p className="font-body text-body-lg text-ivory max-w-2xl text-pretty">
            {EMOTIONAL_COPY.body[lang]}
          </p>
          <div className="pt-gutter-sm flex flex-col items-center gap-gutter-xs">
            <span className="font-display text-title-md tracking-wider text-champagne">
              SV FITCOUPLE MDU
            </span>
            <span className="font-body text-body-sm text-muted-light">
              {EMOTIONAL_COPY.tagline[lang]}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
