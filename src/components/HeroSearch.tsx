import React from 'react';
import { Calendar, MapPin, Minus, Plus, RotateCcw, Search, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HeroSearchProps {
  query: string;
  setQuery: (val: string) => void;
  checkIn: string;
  setCheckIn: (val: string) => void;
  checkOut: string;
  setCheckOut: (val: string) => void;
  guests: number;
  setGuests: (val: number) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  query,
  setQuery,
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  guests,
  setGuests,
  onReset,
  hasActiveFilters,
}) => {
  const { t } = useApp();

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] pb-10 pt-8 sm:pt-12">
      {/* Subtle organic radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[var(--accent-terracotta)]/10 blur-3xl rtl:translate-x-1/2"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
            {t.hero.eyebrow}
          </p>
          <h1 className="font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {t.hero.subtitle}
          </p>
        </div>

        {/* Floating Pill Search Bar */}
        <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 shadow-lg shadow-black/[0.04] dark:shadow-black/30 lg:rounded-full">
          <div className="grid grid-cols-1 items-center gap-2 lg:grid-cols-12 lg:gap-0">
            {/* Destination */}
            <div className="flex items-center gap-3 rounded-2xl px-4 py-2.5 lg:col-span-4 lg:rounded-full lg:border-e lg:border-[var(--border-hairline)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
              <div className="min-w-0 flex-1 text-start">
                <label
                  htmlFor="search-destination"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  {t.search.where}
                </label>
                <input
                  id="search-destination"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.search.wherePlaceholder}
                  className="w-full bg-transparent text-sm font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
              </div>
            </div>

            {/* Check-in */}
            <div className="flex items-center gap-3 rounded-2xl px-4 py-2.5 lg:col-span-2 lg:rounded-none lg:border-e lg:border-[var(--border-hairline)]">
              <Calendar className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              <div className="min-w-0 flex-1 text-start">
                <label
                  htmlFor="search-checkin"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  {t.search.checkIn}
                </label>
                <input
                  id="search-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-xs font-medium text-[var(--ink-primary)] focus:outline-none"
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="flex items-center gap-3 rounded-2xl px-4 py-2.5 lg:col-span-2 lg:rounded-none lg:border-e lg:border-[var(--border-hairline)]">
              <Calendar className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              <div className="min-w-0 flex-1 text-start">
                <label
                  htmlFor="search-checkout"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  {t.search.checkOut}
                </label>
                <input
                  id="search-checkout"
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-xs font-medium text-[var(--ink-primary)] focus:outline-none"
                />
              </div>
            </div>

            {/* Guests & CTA */}
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 lg:col-span-4 lg:ps-4">
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
                <div className="text-start">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    {t.search.guests}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[4.5rem] text-center text-xs font-semibold text-[var(--ink-primary)]">
                      {guests} {guests === 1 ? t.search.guestSingular : t.search.guestPlural}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests(Math.min(8, guests + 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={onReset}
                    title={t.search.clearBtn}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <a
                  href="#stays-results"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-terracotta)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-terracotta-hover)]"
                >
                  <Search className="h-4 w-4" />
                  <span>{t.search.searchBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
