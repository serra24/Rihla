import React, { useState } from 'react';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Stay } from '../types/booking';
import { StayCard } from './StayCard';

interface SplitMapViewProps {
  stays: Stay[];
  onSelectStay: (stay: Stay) => void;
}

export const SplitMapView: React.FC<SplitMapViewProps> = ({ stays, onSelectStay }) => {
  const { lang, t, formatPrice } = useApp();
  const [activeId, setActiveId] = useState<string>(stays[0]?.id ?? '');

  const activeStay = stays.find((s) => s.id === activeId) ?? stays[0] ?? null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Scrollable Stays List */}
        <div className="space-y-4 lg:col-span-6 lg:max-h-[720px] lg:overflow-y-auto lg:pe-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {stays.map((stay) => (
              <div
                key={stay.id}
                onMouseEnter={() => setActiveId(stay.id)}
              >
                <StayCard
                  stay={stay}
                  onSelect={onSelectStay}
                  highlighted={stay.id === activeId}
                  compact
                />
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Stylized Map */}
        <div className="lg:col-span-6">
          <div className="sticky top-24 overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-lg">
            {/* Map Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-5 py-3.5 backdrop-blur-md">
              <div className="text-start">
                <h2 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                  {t.map.title}
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">{t.map.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--ink-secondary)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {t.map.zoomHint}
              </span>
            </div>

            {/* Map Canvas */}
            <div className="relative h-[520px] w-full overflow-hidden bg-[#ebe4d8] dark:bg-[#191816] sm:h-[620px]">
              {/* Topographic contour lines SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 600"
                className="h-full w-full opacity-40 dark:opacity-20"
                preserveAspectRatio="none"
              >
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                      className="text-[var(--ink-muted)]"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#grid)" />
                <path
                  d="M-50,180 C150,110 260,260 440,200 C610,145 710,250 860,170"
                  fill="none"
                  stroke="#c86d51"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M-40,360 C180,310 310,430 520,340 C670,275 760,390 860,330"
                  fill="none"
                  stroke="#4a5d4e"
                  strokeWidth="1.5"
                />
                <circle cx="480" cy="280" r="140" fill="none" stroke="currentColor" strokeWidth="0.7" />
                <circle cx="480" cy="280" r="220" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </svg>

              {/* Price Pin Markers */}
              {stays.map((stay) => {
                const isSelected = stay.id === activeStay?.id;
                return (
                  <button
                    key={stay.id}
                    type="button"
                    onClick={() => setActiveId(stay.id)}
                    style={{
                      left: `${stay.coordinates.x}%`,
                      top: `${stay.coordinates.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1.5 text-xs font-bold shadow-md transition-all duration-200 ${
                      isSelected
                        ? 'z-20 scale-115 bg-[var(--accent-terracotta)] text-white ring-4 ring-[var(--accent-terracotta)]/25'
                        : 'z-10 bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:z-20 hover:scale-105'
                    }`}
                  >
                    {formatPrice(stay.pricePerNight)}
                  </button>
                );
              })}

              {/* Floating Selected Stay Card */}
              {activeStay && (
                <div className="absolute inset-x-4 bottom-4 z-30 animate-fade-up rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-3 shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={activeStay.images[0]}
                      alt={activeStay.title[lang]}
                      className="h-20 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1 text-start">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1 truncate text-[11px] font-medium text-[var(--accent-terracotta)]">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {activeStay.location[lang]}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)]">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {activeStay.rating}
                        </span>
                      </div>
                      <h3 className="mt-0.5 truncate font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                        {activeStay.title[lang]}
                      </h3>
                      <div className="mt-2 flex items-center justify-between">
                        <div>
                          <span className="text-sm font-bold text-[var(--ink-primary)]">
                            {formatPrice(activeStay.pricePerNight)}
                          </span>
                          <span className="ms-1 text-xs text-[var(--ink-muted)]">
                            {t.card.perNight}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectStay(activeStay)}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--ink-primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bg-canvas)] transition hover:opacity-90"
                        >
                          <span>{t.map.openStay}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
