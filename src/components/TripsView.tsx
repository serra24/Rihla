import React, { useState } from 'react';
import { Calendar, CheckCircle2, Heart, Luggage, MapPin, QrCode, Users, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EXPERIENCES, STAYS } from '../data/stays';
import type { Stay } from '../types/booking';
import { StayCard } from './StayCard';

interface TripsViewProps {
  onSelectStay: (stay: Stay) => void;
}

export const TripsView: React.FC<TripsViewProps> = ({ onSelectStay }) => {
  const {
    lang,
    t,
    formatPrice,
    bookings,
    toggleBookingStatus,
    wishlist,
    setActiveView,
  } = useApp();

  const [tab, setTab] = useState<'bookings' | 'wishlist'>('bookings');
  const savedStays = STAYS.filter((s) => wishlist.includes(s.id));

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="text-start">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
            {t.trips.eyebrow}
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            {t.trips.title}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{t.trips.subtitle}</p>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setTab('bookings')}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === 'bookings'
                ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            <Luggage className="h-3.5 w-3.5" />
            <span>
              {t.trips.upcomingTab} ({bookings.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab('wishlist')}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === 'wishlist'
                ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            <Heart className="h-3.5 w-3.5" />
            <span>
              {t.trips.wishlistTab} ({savedStays.length})
            </span>
          </button>
        </div>
      </div>

      {tab === 'bookings' ? (
        bookings.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center">
            <Luggage className="mx-auto h-10 w-10 text-[var(--ink-muted)]" />
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {t.trips.emptyTrips}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{t.trips.emptyTripsDesc}</p>
            <button
              type="button"
              onClick={() => setActiveView('explore')}
              className="mt-5 rounded-full bg-[var(--accent-terracotta)] px-6 py-2.5 text-xs font-semibold text-white"
            >
              {t.trips.exploreNow}
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {bookings.map((bk) => {
              const stay = STAYS.find((s) => s.id === bk.stayId);
              if (!stay) return null;
              const isConfirmed = bk.status === 'confirmed';
              const addOnExps = EXPERIENCES.filter((e) =>
                bk.addOnExperienceIds.includes(e.id)
              );

              return (
                <article
                  key={bk.id}
                  className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-sm"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="h-52 lg:col-span-4 lg:h-auto">
                      <img
                        src={stay.images[0]}
                        alt={stay.title[lang]}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-between p-5 text-start lg:col-span-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              isConfirmed
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {isConfirmed ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <XCircle className="h-3.5 w-3.5" />
                            )}
                            {isConfirmed ? t.trips.confirmed : t.trips.cancelled}
                          </span>
                          <span className="text-xs font-medium text-[var(--ink-muted)]">
                            {stay.location[lang]}, {stay.country[lang]}
                          </span>
                        </div>

                        <h3
                          onClick={() => onSelectStay(stay)}
                          className="mt-2 cursor-pointer font-editorial text-2xl font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-terracotta)]"
                        >
                          {stay.title[lang]}
                        </h3>

                        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--ink-secondary)]">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                            {bk.checkIn} → {bk.checkOut} ({bk.nights} {t.detail.nightsLabel})
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                            {bk.guests} {t.card.guests}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                            {stay.architecturalStyle[lang]}
                          </span>
                        </div>

                        {addOnExps.length > 0 && (
                          <div className="mt-4">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                              {t.trips.addOnsIncluded}
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {addOnExps.map((exp) => (
                                <span
                                  key={exp.id}
                                  className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-primary)]"
                                >
                                  {exp.title[lang]}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
                        <span className="text-lg font-bold text-[var(--ink-primary)]">
                          {formatPrice(bk.totalUsd)}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleBookingStatus(bk.id)}
                          className="rounded-full border border-[var(--border-hairline)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] transition hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                        >
                          {isConfirmed ? t.trips.cancelBtn : t.trips.restoreBtn}
                        </button>
                      </div>
                    </div>

                    {/* Digital Pass Stub */}
                    <div className="flex flex-col items-center justify-center border-t border-dashed border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-6 text-center lg:col-span-3 lg:border-s lg:border-t-0">
                      <div className="rounded-2xl bg-white p-3 text-neutral-900 shadow-xs">
                        <QrCode className="h-16 w-16" />
                      </div>
                      <p className="mt-3 text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-muted)]">
                        {t.trips.bookingCode}
                      </p>
                      <p className="mt-0.5 font-mono text-base font-bold tracking-wider text-[var(--ink-primary)]">
                        {bk.code}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : savedStays.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-[var(--ink-muted)]" />
          <h3 className="mt-4 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
            {t.trips.emptyWishlist}
          </h3>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{t.trips.emptyWishlistDesc}</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedStays.map((stay) => (
            <StayCard key={stay.id} stay={stay} onSelect={onSelectStay} />
          ))}
        </div>
      )}
    </section>
  );
};
