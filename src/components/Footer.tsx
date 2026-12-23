import { CONTACT_INFO, EMOTIONAL_COPY, FOOTER_COPY, HERO_COPY, NAV_ITEMS, type Lang } from '../data/content';

interface FooterProps {
  lang: Lang;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-obsidian text-ivory border-t border-champagne/30 py-section-sm">
      <div className="w-full px-gutter-md sm:px-gutter-lg md:px-gutter-2xl flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-display text-headline-sm lg:text-headline-lg font-extrabold text-champagne tracking-wide">
                SV FITCOUPLE MDU
              </span>
              <span className="font-body text-body-md lg:text-body-lg font-bold text-ivory">
                {EMOTIONAL_COPY.tagline[lang]}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg lg:text-headline-sm font-extrabold text-ivory">
                {HERO_COPY.badgeNames[lang]}
              </span>
              <span className="font-body text-body-md font-bold text-ivory/85">
                {lang === 'en' ? 'Personal Wellness Coaches' : 'தனிநபர் ஆரோக்கியப் பயிற்சியாளர்கள்'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-lg font-extrabold uppercase tracking-widest text-champagne">
              {FOOTER_COPY.quickLinks[lang]}
            </h3>
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-gutter-lg sm:gap-x-gutter-xl gap-y-gutter-sm"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="font-body text-body-sm sm:text-body-md font-bold text-ivory hover:text-champagne transition-colors duration-state-change"
                >
                  {item.label[lang]}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-2 lg:col-span-3 flex flex-col gap-gutter-lg lg:items-end lg:text-right">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-label text-label-lg font-extrabold uppercase tracking-widest text-champagne">
                {FOOTER_COPY.followUs[lang]}
              </h3>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md font-bold text-ivory hover:text-champagne transition-colors duration-state-change break-all"
              >
                {FOOTER_COPY.instagram[lang]}
              </a>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-label text-label-lg font-extrabold uppercase tracking-widest text-champagne">
                {FOOTER_COPY.contact[lang]}
              </h3>
              <div className="flex flex-wrap lg:justify-end gap-gutter-md tabular-nums">
                <a
                  href={`tel:+91${CONTACT_INFO.phone1}`}
                  className="font-body text-title-md font-extrabold text-ivory hover:text-champagne"
                >
                  {CONTACT_INFO.phone1}
                </a>
                <a
                  href={`tel:+91${CONTACT_INFO.phone2}`}
                  className="font-body text-title-md font-extrabold text-ivory hover:text-champagne"
                >
                  {CONTACT_INFO.phone2}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-obsidian-border pt-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <p className="font-body text-body-sm sm:text-body-md font-bold text-ivory/90">
              {FOOTER_COPY.copyright[lang]}
            </p>
            <p className="font-body text-body-sm text-muted-light">
              {FOOTER_COPY.disclaimer[lang]}
            </p>
          </div>
          <p className="font-body text-body-sm sm:text-body-md font-bold text-ivory/90 lg:text-right">
            Created, Designed, and Developed By:{' '}
            <span className="text-champagne font-extrabold">C.ArunPrasath</span> B.Sc (DS) and
            Master Full Stack
          </p>
        </div>
      </div>
    </footer>
  );
}
