import { COACHING_COPY, IMAGES, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface CoachingSectionProps {
  lang: Lang;
  onConnect: () => void;
}

export function CoachingSection({ lang, onConnect }: CoachingSectionProps) {
  return (
    <section
      id="coaching"
      className="scroll-mt-28 lg:scroll-mt-52 relative bg-[#381A0E] text-ivory py-section-sm md:py-section-lg overflow-hidden"
    >
      <SafeImage
        src={IMAGES.coachingBg}
        hideFallbackLabel
        fallbackClassName="bg-[#381A0E]"
        alt="Royal golden mandala framed by tropical green leaves background"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1D3B16]/75 via-[#381A0E]/65 to-[#1D3B16]/80"
      />
      <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl flex flex-col gap-gutter-2xl">
        <div className="max-w-4xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg font-extrabold uppercase tracking-widest text-champagne">
            {COACHING_COPY.kicker[lang]}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md font-extrabold text-ivory text-balance">
            {COACHING_COPY.headline[lang]}
          </h2>
          <p className="font-body text-body-lg font-bold text-champagne-soft text-pretty">
            {COACHING_COPY.description[lang]}
          </p>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 rounded-xl overflow-hidden border-2 border-champagne/40 aspect-[4/3] shadow-xl">
            <SafeImage
              src={IMAGES.coachingCounselling}
              alt="Seetha providing personal wellness counselling"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            {COACHING_COPY.row1.map((card) => (
              <article
                key={card.kicker.en}
                className="bg-pure-white/95 backdrop-blur-sm rounded-lg border-2 border-champagne/40 p-gutter-xl flex flex-col gap-gutter-sm shadow-lg"
              >
                <span className={`font-label text-label-lg font-extrabold tabular-nums ${card.colorClass}`}>
                  {card.kicker[lang]}
                </span>
                <h3 className="font-headline text-headline-sm font-extrabold text-obsidian">
                  {card.title[lang]}
                </h3>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  {card.desc[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-gutter-lg">
            {COACHING_COPY.row2.map((card) => (
              <article
                key={card.kicker.en}
                className="bg-pure-white/95 backdrop-blur-sm rounded-lg border-2 border-champagne/40 p-gutter-xl flex flex-col gap-gutter-sm shadow-lg"
              >
                <span className={`font-label text-label-lg font-extrabold tabular-nums ${card.colorClass}`}>
                  {card.kicker[lang]}
                </span>
                <h3 className="font-headline text-headline-sm font-extrabold text-obsidian">
                  {card.title[lang]}
                </h3>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  {card.desc[lang]}
                </p>
              </article>
            ))}
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 rounded-xl overflow-hidden border-2 border-champagne/40 aspect-[3/4] max-w-lg mx-auto w-full shadow-xl bg-pure-white">
            <SafeImage
              src={IMAGES.coachingLifestyle}
              alt="Seetha and Vinoth — The art of becoming that couple fitness and nutrition lifestyle"
              className="w-full h-full object-contain object-center"
            />
          </div>
        </div>

        {/* Quote & CTA Banner */}
        <div className="bg-[#162D18]/95 text-ivory rounded-xl border-2 border-champagne/60 p-gutter-xl md:p-gutter-2xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg shadow-xl">
          <p className="font-headline text-headline-sm font-bold text-ivory text-pretty">
            {COACHING_COPY.quote[lang]}
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onConnect();
            }}
            className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm shrink-0 rounded-full bg-champagne text-obsidian px-gutter-sm sm:px-gutter-xl py-gutter-md font-label text-label-lg font-bold transition-transform duration-state-change hover:bg-champagne-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              spa
            </span>
            <span className="font-bold">{COACHING_COPY.cta[lang]}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
