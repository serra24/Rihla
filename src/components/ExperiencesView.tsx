import React from 'react';
import { Clock, MapPin, Sparkles, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EXPERIENCES } from '../data/stays';

export const ExperiencesView: React.FC = () => {
  const { lang, t, formatPrice, showToast, user, setAuthModalOpen } = useApp();

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl text-start">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
          {t.experiences.eyebrow}
        </p>
        <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
          {t.experiences.title}
        </h1>
        <p className="mt-2 text-sm text-[var(--ink-secondary)] sm:text-base">
          {t.experiences.subtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-all hover:-translate-y-1 hover:shadow-xl sm:flex-row"
          >
            <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-auto sm:w-52">
              <img
                src={exp.image}
                alt={exp.title[lang]}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute start-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                {exp.category[lang]}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 text-start">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                    {exp.location[lang]}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-[var(--ink-primary)]">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {exp.rating}
                  </span>
                </div>

                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                  {exp.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {exp.description[lang]}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 font-medium text-[var(--ink-secondary)]">
                    <Clock className="h-3 w-3" />
                    {exp.duration[lang]}
                  </span>
                  {exp.included.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] px-2.5 py-1"
                    >
                      <Sparkles className="h-3 w-3 text-[var(--accent-sage)]" />
                      {item[lang]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                <div>
                  <span className="text-lg font-bold text-[var(--ink-primary)]">
                    {formatPrice(exp.price)}
                  </span>
                  <span className="ms-1 text-xs text-[var(--ink-muted)]">
                    {t.experiences.perPerson}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!user) {
                      showToast(t.auth.requireSignInBook);
                      setAuthModalOpen(true);
                      return;
                    }
                    showToast(t.experiences.bookedToast);
                  }}
                  className="rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition hover:bg-[var(--accent-terracotta)] hover:text-white"
                >
                  {t.experiences.quickBook}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
