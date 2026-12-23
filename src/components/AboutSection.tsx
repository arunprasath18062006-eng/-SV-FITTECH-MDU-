import { ABOUT_COPY, IMAGES, type Lang } from '../data/content';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  lang: Lang;
  onNavigate: (sectionId: string) => void;
}

export function AboutSection({ lang, onNavigate }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-28 lg:scroll-mt-52 relative bg-sage-light text-charcoal py-section-sm md:py-section-lg overflow-hidden"
    >
      <SafeImage
        src={IMAGES.aboutBg}
        hideFallbackLabel
        fallbackClassName="bg-sage-light"
        alt="Healthy Lifestyle fitness and nutrition background"
        className="absolute inset-0 w-full h-full object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-sage-light/70 via-sage-light/55 to-[#D6EBDC]/60"
      />

      <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
        {/* Left Authentic Photo */}
        <div className="lg:col-span-5">
          <div className="rounded-xl overflow-hidden border-2 border-emerald-deep/25 bg-pure-white aspect-[3/4] shadow-2xl">
            <SafeImage
              src={IMAGES.aboutPortrait}
              alt="Personal Wellness Coaches Seetha and Vinoth at SV FITCOUPLE MDU"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right Editorial Story */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg bg-sage-light/85 backdrop-blur-sm rounded-xl p-gutter-lg md:p-gutter-xl border border-sage-border/70 shadow-sm">
          <span className="font-label text-label-lg font-extrabold uppercase tracking-widest text-emerald-deep">
            {ABOUT_COPY.kicker[lang]}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md font-extrabold text-charcoal text-balance">
            {ABOUT_COPY.headline[lang]}
          </h2>

          <div className="flex flex-col gap-gutter-md w-full">
            {lang === 'en' ? (
              <>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  Welcome to <strong className="font-extrabold text-emerald-deep">SV FITCOUPLE MDU</strong>, where every wellness journey begins with understanding, care and personal attention.
                </p>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  Led by <strong className="font-extrabold text-emerald-deep">Seetha and Vinoth</strong>, our approach is built around a simple belief: a healthier lifestyle starts with the choices we make every day.
                </p>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  We help individuals become more aware of their wellness needs through body wellness evaluation, nutrition guidance, fitness awareness and practical lifestyle support.
                </p>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  Whether you are beginning your wellness journey or looking to improve your everyday habits, we are here to guide you one step at a time.
                </p>
              </>
            ) : (
              <>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  வரவேற்கிறோம் <strong className="font-extrabold text-emerald-deep">SV FITCOUPLE MDU</strong> — ஒவ்வொரு ஆரோக்கியப் பயணமும் புரிதல், அக்கறை மற்றும் தனிப்பட்ட கவனத்துடன் தொடங்குகிறது.
                </p>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  வழிநடத்துவது <strong className="font-extrabold text-emerald-deep">சீதா மற்றும் வினோத்</strong>, எங்கள் அணுகுமுறை ஒரு எளிய நம்பிக்கையை அடிப்படையாகக் கொண்டது: ஆரோக்கியமான வாழ்க்கை முறை நாம் தினமும் எடுக்கும் முடிவுகளில் இருந்து தொடங்குகிறது.
                </p>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  உடல்நல மதிப்பீடு, ஊட்டச்சத்து வழிகாட்டுதல், உடற்பயிற்சி விழிப்புணர்வு மற்றும் நடைமுறை வாழ்க்கை ஆதரவு மூலம் ஒவ்வொருவரும் தங்கள் ஆரோக்கியத் தேவைகளை உணர உதவுகிறோம்.
                </p>
                <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
                  நீங்கள் உங்கள் ஆரோக்கியப் பயணத்தைத் தொடங்கினாலும் அல்லது தினசரி பழக்கங்களை மேம்படுத்த விரும்பினாலும், ஒவ்வொரு அடியிலும் உங்களுக்கு வழிகாட்ட நாங்கள் இருக்கிறோம்.
                </p>
              </>
            )}
          </div>

          <blockquote className="bg-pure-white/90 rounded-lg border-2 border-emerald-deep/25 p-gutter-lg shadow-sm">
            <p className="font-headline text-headline-sm font-extrabold text-emerald-deep text-pretty">
              {ABOUT_COPY.quote[lang]}
            </p>
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {ABOUT_COPY.coaches.map((coach) => (
              <div
                key={coach.name.en}
                className="bg-pure-white/95 rounded-md border border-sage-border p-gutter-md flex items-center gap-gutter-md shadow-sm"
              >
                <div className="w-11 h-11 rounded-full bg-emerald-deep text-champagne flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    person
                  </span>
                </div>
                <div>
                  <p className="font-headline text-title-lg font-extrabold text-charcoal">
                    {coach.name[lang]}
                  </p>
                  <p className="font-body text-body-md font-bold text-emerald-deep">
                    {coach.role[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-gutter-xs">
            <a
              href="#coaching"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('coaching');
              }}
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-emerald-deep text-ivory px-gutter-md sm:px-gutter-xl py-gutter-md font-label text-label-md sm:text-label-lg font-bold whitespace-nowrap transition-transform duration-state-change hover:bg-emerald-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-deep"
            >
              <span className="font-bold">{ABOUT_COPY.cta[lang]}</span>
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
