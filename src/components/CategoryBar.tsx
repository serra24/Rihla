import React from 'react';
import {
  Award,
  Building2,
  Compass,
  Heart,
  Leaf,
  Mountain,
  Sparkles,
  Sun,
  Waves,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { StayCategory } from '../types/booking';

export type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

interface CategoryBarProps {
  selectedCategory: StayCategory;
  setSelectedCategory: (cat: StayCategory) => void;
  instantOnly: boolean;
  setInstantOnly: (val: boolean) => void;
  superhostOnly: boolean;
  setSuperhostOnly: (val: boolean) => void;
  savedOnly: boolean;
  setSavedOnly: (val: boolean) => void;
  sortBy: SortOption;
  setSortBy: (val: SortOption) => void;
  totalResults: number;
}

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  setSelectedCategory,
  instantOnly,
  setInstantOnly,
  superhostOnly,
  setSuperhostOnly,
  savedOnly,
  setSavedOnly,
  sortBy,
  setSortBy,
  totalResults,
}) => {
  const { t, user } = useApp();

  const categories: Array<{ id: StayCategory; label: string; icon: React.ReactNode }> = [
    { id: 'all', label: t.categories.all, icon: <Compass className="h-4 w-4" /> },
    { id: 'desert', label: t.categories.desert, icon: <Sun className="h-4 w-4" /> },
    { id: 'coastal', label: t.categories.coastal, icon: <Waves className="h-4 w-4" /> },
    { id: 'mountain', label: t.categories.mountain, icon: <Mountain className="h-4 w-4" /> },
    { id: 'heritage', label: t.categories.heritage, icon: <Building2 className="h-4 w-4" /> },
    { id: 'eco', label: t.categories.eco, icon: <Leaf className="h-4 w-4" /> },
    { id: 'wellness', label: t.categories.wellness, icon: <Sparkles className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      {/* Category Pills */}
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-3">
        {categories.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                active
                  ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Quick Toggles & Sort */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="me-2 text-xs font-medium text-[var(--ink-muted)]">
            <strong className="font-semibold text-[var(--ink-primary)]">{totalResults}</strong>{' '}
            {t.filters.resultsCount}
          </span>

          <button
            type="button"
            onClick={() => setInstantOnly(!instantOnly)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              instantOnly
                ? 'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{t.filters.instantBook}</span>
          </button>

          <button
            type="button"
            onClick={() => setSuperhostOnly(!superhostOnly)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              superhostOnly
                ? 'border-[var(--accent-sage)] bg-[var(--accent-sage)]/15 text-[var(--accent-sage)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>{t.filters.superhost}</span>
          </button>

          {user && (
            <button
              type="button"
              onClick={() => setSavedOnly(!savedOnly)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                savedOnly
                  ? 'border-rose-500 bg-rose-500/10 text-rose-500'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>{t.filters.savedOnly}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs font-medium text-[var(--ink-muted)]">
            {t.filters.sortBy}:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] outline-none transition hover:border-[var(--ink-muted)]"
          >
            <option value="featured">{t.filters.sortFeatured}</option>
            <option value="price-low">{t.filters.sortPriceLow}</option>
            <option value="price-high">{t.filters.sortPriceHigh}</option>
            <option value="rating">{t.filters.sortRating}</option>
          </select>
        </div>
      </div>
    </div>
  );
};
