import { type FormEvent, useEffect, useState } from 'react';
import { CONTACT_COPY, CONTACT_INFO, TOPIC_OPTIONS, type Lang } from '../data/content';

interface ContactSectionProps {
  lang: Lang;
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
}

interface FormSubmissionSummary {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  topic: string;
  message: string;
}

export function ContactSection({ lang, selectedTopic, onTopicChange }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormSubmissionSummary | null>(null);

  useEffect(() => {
    setErrorMsg(null);
  }, [lang]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsPhone = phone.replace(/\D/g, '');
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMsg(CONTACT_COPY.form.errors.nameRequired[lang]);
      return;
    }
    if (digitsPhone.length < 10) {
      setErrorMsg(CONTACT_COPY.form.errors.phoneInvalid[lang]);
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(CONTACT_COPY.form.errors.emailInvalid[lang]);
      return;
    }

    setErrorMsg(null);
    setSubmittedData({
      fullName: trimmedName,
      phone: digitsPhone,
      email: trimmedEmail,
      preferredDate,
      topic: selectedTopic,
      message: message.trim(),
    });
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setMessage('');
  };

  const whatsappFollowupHref = submittedData
    ? `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
        `Hi SV FITCOUPLE MDU! I am ${submittedData.fullName} (${submittedData.phone}). I would like to know about: ${submittedData.topic}.${
          submittedData.preferredDate ? ` Preferred Date: ${submittedData.preferredDate}.` : ''
        }${submittedData.message ? ` Message: ${submittedData.message}` : ''}`,
      )}`
    : CONTACT_INFO.whatsappUrl;

  return (
    <section
      id="contact"
      className="scroll-mt-28 lg:scroll-mt-52 bg-ivory py-section-sm md:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-2xl flex flex-col gap-gutter-2xl">
        <div className="max-w-4xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-lg font-extrabold uppercase tracking-widest text-champagne-dark">
            {CONTACT_COPY.kicker[lang]}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md font-extrabold text-obsidian text-balance">
            {CONTACT_COPY.headline[lang]}
          </h2>
          <p className="font-body text-body-lg font-bold text-charcoal text-pretty">
            {CONTACT_COPY.description[lang]}
          </p>
        </div>

        {/* Three Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full bg-pure-white rounded-lg border border-ivory-border p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <div className="w-11 h-11 rounded-md bg-emerald-deep text-champagne flex items-center justify-center mb-gutter-xs">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
              </div>
              <h3 className="font-headline text-headline-sm font-extrabold text-obsidian">
                {CONTACT_COPY.cards.call.title[lang]}
              </h3>
              <p className="font-body text-body-md font-bold text-charcoal">
                {CONTACT_COPY.cards.call.desc[lang]}
              </p>
            </header>
            <footer className="flex flex-col gap-gutter-xs tabular-nums">
              <a
                href={`tel:+91${CONTACT_INFO.phone1}`}
                className="font-label text-title-md font-extrabold text-emerald-deep hover:text-champagne-dark"
              >
                {CONTACT_INFO.phone1}
              </a>
              <a
                href={`tel:+91${CONTACT_INFO.phone2}`}
                className="font-label text-title-md font-extrabold text-emerald-deep hover:text-champagne-dark"
              >
                {CONTACT_INFO.phone2}
              </a>
            </footer>
          </article>

          <article className="h-full bg-pure-white rounded-lg border border-ivory-border p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <div className="w-11 h-11 rounded-md bg-emerald-deep text-champagne flex items-center justify-center mb-gutter-xs">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
              </div>
              <h3 className="font-headline text-headline-sm font-extrabold text-obsidian">
                {CONTACT_COPY.cards.whatsapp.title[lang]}
              </h3>
              <p className="font-body text-body-md font-bold text-charcoal">
                {CONTACT_COPY.cards.whatsapp.desc[lang]}
              </p>
            </header>
            <footer>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-title-md font-extrabold text-emerald-deep hover:text-champagne-dark"
              >
                <span className="font-extrabold">{CONTACT_COPY.cards.whatsapp.action[lang]}</span>
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </footer>
          </article>

          <article className="h-full md:col-span-2 lg:col-span-1 bg-pure-white rounded-lg border border-ivory-border p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <div className="w-11 h-11 rounded-md bg-obsidian text-champagne flex items-center justify-center mb-gutter-xs">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  photo_camera
                </span>
              </div>
              <h3 className="font-headline text-headline-sm font-extrabold text-obsidian">
                {CONTACT_COPY.cards.follow.title[lang]}
              </h3>
              <p className="font-body text-body-md font-bold text-charcoal">
                {CONTACT_COPY.cards.follow.desc[lang]}
              </p>
            </header>
            <footer>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-title-md font-extrabold text-champagne-dark hover:text-emerald-deep break-all"
              >
                <span className="font-extrabold">{CONTACT_INFO.instagramHandle}</span>
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </footer>
          </article>
        </div>

        {/* Full-Width Luxury Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-12 bg-pure-white rounded-xl border-2 border-ivory-border p-gutter-xl md:p-gutter-2xl shadow-md">
            <form
              id="wellness-enquiry-form"
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-gutter-lg"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-body-md font-extrabold text-obsidian">
                    {CONTACT_COPY.form.fullName[lang]}
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={CONTACT_COPY.form.fullNamePlaceholder[lang]}
                    className="w-full rounded border-2 border-ivory-border bg-ivory px-gutter-md py-gutter-md font-body text-body-md font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-body-md font-extrabold text-obsidian">
                    {CONTACT_COPY.form.phone[lang]}
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={CONTACT_COPY.form.phonePlaceholder[lang]}
                    className="w-full rounded border-2 border-ivory-border bg-ivory px-gutter-md py-gutter-md font-body text-body-md font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none tabular-nums"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-body-md font-extrabold text-obsidian">
                    {CONTACT_COPY.form.email[lang]}
                  </span>
                  <input
                    type="email"
                    name="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={CONTACT_COPY.form.emailPlaceholder[lang]}
                    className="w-full rounded border-2 border-ivory-border bg-ivory px-gutter-md py-gutter-md font-body text-body-md font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-body-md font-extrabold text-obsidian">
                    {CONTACT_COPY.form.preferredDate[lang]}
                  </span>
                  <input
                    type="date"
                    name="preferredDate"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded border-2 border-ivory-border bg-ivory px-gutter-md py-gutter-md font-body text-body-md font-bold text-obsidian focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-body-md font-extrabold text-obsidian">
                  {CONTACT_COPY.form.topic[lang]}
                </span>
                <select
                  name="topic"
                  value={selectedTopic}
                  onChange={(e) => onTopicChange(e.target.value)}
                  className="w-full rounded border-2 border-ivory-border bg-ivory px-gutter-md py-gutter-md font-body text-body-md font-bold text-obsidian focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                >
                  {TOPIC_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-body-md font-extrabold text-obsidian">
                  {CONTACT_COPY.form.message[lang]}
                </span>
                <textarea
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={CONTACT_COPY.form.messagePlaceholder[lang]}
                  className="w-full rounded border-2 border-ivory-border bg-ivory px-gutter-md py-gutter-md font-body text-body-md font-bold text-obsidian placeholder:text-charcoal/55 placeholder:font-medium focus:border-emerald-deep focus:ring-2 focus:ring-emerald-deep focus:outline-none"
                />
              </label>

              {errorMsg && (
                <div
                  role="alert"
                  className="bg-red-50 text-red-900 rounded-md border border-red-200 p-gutter-md flex items-center gap-gutter-sm"
                >
                  <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                    error
                  </span>
                  <p className="font-body text-body-md font-bold">{errorMsg}</p>
                </div>
              )}

              <div className="flex flex-col gap-gutter-md">
                <button
                  type="submit"
                  className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-gutter-sm rounded-full bg-obsidian text-champagne px-gutter-xl py-gutter-md font-label text-label-lg font-extrabold tracking-wide transition-transform duration-state-change hover:bg-emerald-deep hover:text-ivory hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian shadow-md"
                >
                  <span className="font-extrabold">{CONTACT_COPY.form.submit[lang]}</span>
                </button>

                {submittedData && (
                  <div
                    role="status"
                    className="bg-ivory-warm text-emerald-deep rounded-md border border-champagne-dark/40 p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                  >
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <p className="font-body text-body-md font-bold">
                        {CONTACT_COPY.form.success[lang]}
                      </p>
                    </div>
                    <a
                      href={whatsappFollowupHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-gutter-xs shrink-0 rounded-full bg-emerald-deep text-ivory px-gutter-lg py-2 font-label text-label-md font-bold whitespace-nowrap hover:bg-emerald-hover transition-colors duration-state-change"
                    >
                      <span>{CONTACT_COPY.form.whatsappFollowup[lang]}</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_outward
                      </span>
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
