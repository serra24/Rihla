import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, SearchX } from 'lucide-react';
import { AuthModal } from './components/AuthModal';
import { CategoryBar, type SortOption } from './components/CategoryBar';
import { DashboardView } from './components/DashboardView';
import { ExperiencesView } from './components/ExperiencesView';
import { HeroSearch } from './components/HeroSearch';
import { HostLoginPage } from './components/HostLoginPage';
import { Navbar } from './components/Navbar';
import { SplitMapView } from './components/SplitMapView';
import { StayCard } from './components/StayCard';
import { StayDetailPage } from './components/StayDetailPage';
import { TripsView } from './components/TripsView';
import { AppProvider, useApp } from './context/AppContext';
import type { Stay, StayCategory } from './types/booking';

const isHostPath = (path: string) =>
  path === '/host' || path.startsWith('/host/') || path === '/admin';

const PortalShell: React.FC = () => {
  const { t, activeView, stays, wishlist, toast, user } = useApp();
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setPathname(path);
  };

  const [query, setQuery] = useState('');
  const [checkIn, setCheckIn] = useState('2026-12-18');
  const [checkOut, setCheckOut] = useState('2026-12-21');
  const [guests, setGuests] = useState(2);

  const [selectedCategory, setSelectedCategory] = useState<StayCategory>('all');
  const [instantOnly, setInstantOnly] = useState(false);
  const [superhostOnly, setSuperhostOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [selectedStay, setSelectedStay] = useState<Stay | null>(null);

  useEffect(() => {
    setSelectedStay(null);
  }, [activeView]);

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedCategory !== 'all' ||
    instantOnly ||
    superhostOnly ||
    savedOnly ||
    guests > 2;

  const resetFilters = () => {
    setQuery('');
    setGuests(2);
    setSelectedCategory('all');
    setInstantOnly(false);
    setSuperhostOnly(false);
    setSavedOnly(false);
    setSortBy('featured');
  };

  const filteredStays = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = stays.filter((stay) => {
      if (stay.available === false) return false;
      if (selectedCategory !== 'all' && stay.category !== selectedCategory) return false;
      if (instantOnly && !stay.instantBook) return false;
      if (superhostOnly && !stay.superhost) return false;
      if (savedOnly && user && !wishlist.includes(stay.id)) return false;
      if (stay.maxGuests < guests) return false;

      if (q) {
        const haystack = [
          stay.title.en,
          stay.title.ar,
          stay.location.en,
          stay.location.ar,
          stay.country.en,
          stay.country.ar,
          stay.architecturalStyle.en,
          stay.architecturalStyle.ar,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'price-low') return [...list].sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sortBy === 'price-high') return [...list].sort((a, b) => b.pricePerNight - a.pricePerNight);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [stays, query, selectedCategory, instantOnly, superhostOnly, savedOnly, user, wishlist, guests, sortBy]);

  if (isHostPath(pathname)) {
    return (
      <>
        {user?.role === 'host' ? (
          <DashboardView onBackToSite={() => navigateTo('/')} />
        ) : (
          <HostLoginPage onBackToSite={() => navigateTo('/')} />
        )}
        {toast && (
          <div className="fixed bottom-6 start-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-3 text-xs font-semibold text-[var(--bg-canvas)] shadow-xl rtl:translate-x-1/2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors">
      <Navbar />

      <main className="flex-1">
        {selectedStay ? (
          <StayDetailPage
            key={selectedStay.id}
            stay={selectedStay}
            onBack={() => setSelectedStay(null)}
            defaultCheckIn={checkIn}
            defaultCheckOut={checkOut}
            defaultGuests={guests}
          />
        ) : (
          <>
            {(activeView === 'explore' || activeView === 'map') && (
              <>
                <HeroSearch
                  query={query}
                  setQuery={setQuery}
                  checkIn={checkIn}
                  setCheckIn={setCheckIn}
                  checkOut={checkOut}
                  setCheckOut={setCheckOut}
                  guests={guests}
                  setGuests={setGuests}
                  onReset={resetFilters}
                  hasActiveFilters={hasActiveFilters}
                />

                <CategoryBar
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  instantOnly={instantOnly}
                  setInstantOnly={setInstantOnly}
                  superhostOnly={superhostOnly}
                  setSuperhostOnly={setSuperhostOnly}
                  savedOnly={savedOnly}
                  setSavedOnly={setSavedOnly}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                  totalResults={filteredStays.length}
                />
              </>
            )}

            {activeView === 'explore' && (
              <section id="stays-results" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {filteredStays.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center">
                    <SearchX className="mx-auto h-10 w-10 text-[var(--ink-muted)]" />
                    <h3 className="mt-4 font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                      {t.filters.noResultsTitle}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                      {t.filters.noResultsDesc}
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-5 rounded-full bg-[var(--accent-terracotta)] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      {t.search.clearBtn}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredStays.map((stay) => (
                      <StayCard key={stay.id} stay={stay} onSelect={setSelectedStay} />
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeView === 'map' && (
              <SplitMapView stays={filteredStays} onSelectStay={setSelectedStay} />
            )}

            {activeView === 'experiences' && <ExperiencesView />}

            {activeView === 'trips' && user && <TripsView onSelectStay={setSelectedStay} />}
          </>
        )}
      </main>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:px-6 lg:px-8">
          <p className="font-medium text-[var(--ink-secondary)]">{t.footer.note}</p>
          <p>{t.footer.rights}</p>
        </div>
      </footer>

      <AuthModal />

      {toast && (
        <div className="fixed bottom-6 start-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-3 text-xs font-semibold text-[var(--bg-canvas)] shadow-xl rtl:translate-x-1/2">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <PortalShell />
    </AppProvider>
  );
}

export default App;
