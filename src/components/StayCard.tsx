import React, { useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Heart, MapPin, Star, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Stay } from '../types/booking';

interface StayCardProps {
  stay: Stay;
  onSelect: (stay: Stay) => void;
  highlighted?: boolean;
  compact?: boolean;
}

export const StayCard: React.FC<StayCardProps> = ({
  stay,
  onSelect,
  highlighted = false,
  compact = false,
}) => {
  const { lang, t, formatPrice, wishlist, toggleWishlist, user } = useApp();
  const [imgIndex, setImgIndex] = useState(0);
  const isSaved = Boolean(user) && wishlist.includes(stay.id);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev + 1) % stay.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev - 1 + stay.images.length) % stay.images.length);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(stay.id);
  };

  return (
    <article
      onClick={() => onSelect(stay)}
      className={`group cursor-pointer overflow-hidden rounded-3xl border bg-[var(--bg-surface)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.06] dark:hover:shadow-black/40 ${
        highlighted
          ? 'border-[var(--accent-terracotta)] ring-2 ring-[var(--accent-terracotta)]/30'
          : 'border-[var(--border-hairline)]'
      }`}
    >
      {/* Image Carousel */}
      <div className={`relative overflow-hidden bg-[var(--bg-elevated)] ${compact ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <img
          src={stay.images[imgIndex]}
          alt={stay.title[lang]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {stay.superhost && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-neutral-900 shadow-xs backdrop-blur-md">
                <Award className="h-3 w-3 text-[var(--accent-sage)]" />
                {t.card.superhost}
              </span>
            )}
            {stay.instantBook && (
              <span className="inline-flex items-center gap-1 rounded-full bg-neutral-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                <Zap className="h-3 w-3 text-amber-400" />
                {t.card.instant}
              </span>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle wishlist"
            onClick={handleWishlist}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition hover:scale-110 hover:bg-black/50"
          >
            <Heart
              className={`h-4 w-4 transition ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-white'}`}
            />
          </button>
        </div>

        {/* Carousel Prev/Next Controls */}
        {stay.images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={prevImage}
              className="absolute start-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 shadow-md transition group-hover:opacity-100 hover:bg-white rtl:rotate-180"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={nextImage}
              className="absolute end-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 shadow-md transition group-hover:opacity-100 hover:bg-white rtl:rotate-180"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-2.5 start-1/2 flex -translate-x-1/2 items-center gap-1.5 rtl:translate-x-1/2">
              {stay.images.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === imgIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 text-start">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-xs font-medium text-[var(--accent-terracotta)]">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {stay.location[lang]}, {stay.country[lang]}
              </span>
            </div>
            <h3 className="mt-1 truncate font-editorial text-xl font-semibold text-[var(--ink-primary)]">
              {stay.title[lang]}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-elevated)] px-2 py-1 text-xs font-semibold text-[var(--ink-primary)]">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{stay.rating.toFixed(2)}</span>
          </div>
        </div>

        <p className="mt-1 line-clamp-1 text-xs text-[var(--ink-secondary)]">
          {stay.subtitle[lang]}
        </p>

        {/* Architectural Tag & Capacity */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[var(--ink-muted)]">
          <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-0.5 font-medium text-[var(--ink-secondary)]">
            {stay.architecturalStyle[lang]}
          </span>
          <span>
            · {t.card.upTo} {stay.maxGuests} {t.card.guests}
          </span>
          <span>
            · {stay.bedrooms} {t.card.bedrooms}
          </span>
        </div>

        {/* Footer Price */}
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
          <div>
            <span className="text-base font-bold text-[var(--ink-primary)]">
              {formatPrice(stay.pricePerNight)}
            </span>
            <span className="ms-1 text-xs text-[var(--ink-muted)]">{t.card.perNight}</span>
          </div>

          <span className="text-xs font-semibold text-[var(--accent-terracotta)] transition group-hover:underline">
            {t.card.viewDetails}
          </span>
        </div>
      </div>
    </article>
  );
};
