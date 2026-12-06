import React, { useState } from 'react';
import {
  BarChart3,
  Building2,
  CalendarCheck,
  DollarSign,
  PlusCircle,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Stay, StayCategory } from '../types/booking';

export const DashboardView: React.FC = () => {
  const {
    lang,
    t,
    formatPrice,
    stays,
    addStay,
    toggleStayAvailability,
    bookings,
    toggleBookingStatus,
    showToast,
    user,
  } = useApp();

  const [tab, setTab] = useState<'overview' | 'listings' | 'bookings' | 'add'>('overview');

  // Add Stay form state
  const [titleEn, setTitleEn] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [locationEn, setLocationEn] = useState('');
  const [locationAr, setLocationAr] = useState('');
  const [countryEn, setCountryEn] = useState('');
  const [countryAr, setCountryAr] = useState('');
  const [category, setCategory] = useState<Exclude<StayCategory, 'all'>>('desert');
  const [pricePerNight, setPricePerNight] = useState(350);
  const [maxGuests, setMaxGuests] = useState(4);

  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const totalRevenueUsd = confirmedBookings.reduce((sum, b) => sum + b.totalUsd, 0);
  const avgRating =
    stays.reduce((sum, s) => sum + s.rating, 0) / (stays.length || 1);

  const handlePublishStay = (e: React.FormEvent) => {
    e.preventDefault();
    const newStay: Stay = {
      id: `stay-${Date.now()}`,
      category,
      title: { en: titleEn || 'New Architectural Villa', ar: titleAr || 'فيلا معمارية جديدة' },
      subtitle: {
        en: 'Newly curated sanctuary added via Host Studio',
        ar: 'ملاذ معماري مضاف حديثاً عبر استوديو المضيف',
      },
      location: { en: locationEn || 'AlUla', ar: locationAr || 'العلا' },
      country: { en: countryEn || 'Saudi Arabia', ar: countryAr || 'المملكة العربية السعودية' },
      pricePerNight,
      rating: 5.0,
      reviewCount: 1,
      maxGuests,
      bedrooms: Math.max(1, Math.floor(maxGuests / 2)),
      beds: Math.max(1, Math.floor(maxGuests / 2)),
      baths: 2,
      instantBook: true,
      superhost: true,
      available: true,
      architecturalStyle: { en: 'Modern Organic', ar: 'عمارة عضوية حديثة' },
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
      ],
      amenities: [
        { id: 'pool', label: { en: 'Private Plunge Pool', ar: 'مسبح خاص' }, icon: 'waves' },
        { id: 'wifi', label: { en: 'High-Speed Wi-Fi', ar: 'إنترنت فائق السرعة' }, icon: 'wifi' },
      ],
      highlights: [
        {
          en: 'Designed with natural local stone and passive solar shading.',
          ar: 'مصمم بالحجر المحلي الطبيعي والتظليل الشمسي.',
        },
      ],
      description: {
        en: 'A freshly published architectural retreat ready for slow-travel guests.',
        ar: 'ملاذ معماري منشور حديثاً لاستقبال ضيوف السفر الهادئ.',
      },
      host: {
        name: { en: user?.name || 'Rihla Host', ar: user?.name || 'مضيف رحلة' },
        avatar:
          user?.avatar ||
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        joinedYear: 2026,
        responseRate: '100%',
      },
      coordinates: { x: 55, y: 50, lat: 26.6, lng: 37.9 },
    };

    addStay(newStay);
    showToast(t.dashboard.publishedToast);
    setTitleEn('');
    setTitleAr('');
    setLocationEn('');
    setLocationAr('');
    setCountryEn('');
    setCountryAr('');
    setTab('listings');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="text-start">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-terracotta)]">
            {t.dashboard.eyebrow}
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
            {t.dashboard.title}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{t.dashboard.subtitle}</p>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          {[
            { id: 'overview', label: t.dashboard.tabOverview, icon: <BarChart3 className="h-3.5 w-3.5" /> },
            { id: 'listings', label: `${t.dashboard.tabListings} (${stays.length})`, icon: <Building2 className="h-3.5 w-3.5" /> },
            { id: 'bookings', label: `${t.dashboard.tabBookings} (${bookings.length})`, icon: <CalendarCheck className="h-3.5 w-3.5" /> },
            { id: 'add', label: t.dashboard.tabAddStay, icon: <PlusCircle className="h-3.5 w-3.5" /> },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                tab === item.id
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: t.dashboard.kpiRevenue,
            value: formatPrice(totalRevenueUsd),
            icon: <DollarSign className="h-5 w-5 text-emerald-500" />,
            badge: '+14%',
          },
          {
            label: t.dashboard.kpiBookings,
            value: confirmedBookings.length,
            icon: <CalendarCheck className="h-5 w-5 text-[var(--accent-terracotta)]" />,
            badge: `${bookings.length} total`,
          },
          {
            label: t.dashboard.kpiOccupancy,
            value: '84%',
            icon: <TrendingUp className="h-5 w-5 text-[var(--accent-sage)]" />,
            badge: 'Peak season',
          },
          {
            label: t.dashboard.kpiRating,
            value: avgRating.toFixed(2),
            icon: <Star className="h-5 w-5 fill-amber-400 text-amber-400" />,
            badge: 'Superhost',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-start shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--bg-elevated)]">
                {kpi.icon}
              </span>
              <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                {kpi.badge}
              </span>
            </div>
            <p className="mt-4 text-2xl font-bold text-[var(--ink-primary)]">{kpi.value}</p>
            <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-start lg:col-span-7">
            <h2 className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
              {t.dashboard.recentActivity}
            </h2>
            <div className="mt-5 space-y-4">
              {stays.slice(0, 5).map((stay, idx) => {
                const pct = Math.max(35, 92 - idx * 12);
                return (
                  <div key={stay.id}>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[var(--ink-primary)]">{stay.location[lang]}</span>
                      <span className="text-[var(--ink-secondary)]">
                        {formatPrice(stay.pricePerNight * (idx + 3))}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-terracotta)] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-start lg:col-span-5">
            <h2 className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
              {t.dashboard.tabBookings}
            </h2>
            <div className="mt-4 space-y-3">
              {bookings.slice(0, 4).map((bk) => {
                const stay = stays.find((s) => s.id === bk.stayId);
                return (
                  <div
                    key={bk.id}
                    className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[var(--ink-primary)]">
                        {bk.guestName || 'Guest'} · {bk.code}
                      </p>
                      <p className="truncate text-[11px] text-[var(--ink-muted)]">
                        {stay?.title[lang]} ({bk.checkIn})
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[var(--accent-terracotta)]">
                      {formatPrice(bk.totalUsd)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'listings' && (
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {stays.map((stay) => {
            const isAvail = stay.available !== false;
            return (
              <div
                key={stay.id}
                className="flex items-center justify-between gap-4 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-start"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={stay.images[0]}
                    alt={stay.title[lang]}
                    className="h-16 w-20 rounded-2xl object-cover"
                  />
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[var(--ink-primary)]">
                      {stay.title[lang]}
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)]">
                      {stay.location[lang]} · {formatPrice(stay.pricePerNight)} {t.card.perNight}
                    </p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        isAvail
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {isAvail ? t.dashboard.availabilityLabel : t.dashboard.pausedLabel}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleStayAvailability(stay.id)}
                  className="shrink-0 rounded-full border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
                >
                  {t.dashboard.toggleAvail}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'bookings' && (
        <div className="mt-8 space-y-3">
          {bookings.map((bk) => {
            const stay = stays.find((s) => s.id === bk.stayId);
            const isConfirmed = bk.status === 'confirmed';
            return (
              <div
                key={bk.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-start"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-terracotta)]">
                      {bk.code}
                    </span>
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {bk.guestName || 'Guest'}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isConfirmed
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-rose-500/15 text-rose-600'
                      }`}
                    >
                      {isConfirmed ? t.trips.confirmed : t.trips.cancelled}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {stay?.title[lang]} · {bk.checkIn} → {bk.checkOut} · {bk.guests}{' '}
                    {t.card.guests}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[var(--ink-primary)]">
                    {formatPrice(bk.totalUsd)}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookingStatus(bk.id)}
                    className="rounded-full border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    {isConfirmed ? t.trips.cancelBtn : t.trips.restoreBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'add' && (
        <form
          onSubmit={handlePublishStay}
          className="mt-8 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-start"
        >
          <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
            {t.dashboard.addStayTitle}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.dashboard.titleEn}
              </label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="Sands Obsidian Villa"
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.dashboard.titleAr}
              </label>
              <input
                type="text"
                required
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder="فيلا الرمال السوداء"
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.dashboard.locationEn}
              </label>
              <input
                type="text"
                required
                value={locationEn}
                onChange={(e) => setLocationEn(e.target.value)}
                placeholder="AlUla Oasis"
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.dashboard.locationAr}
              </label>
              <input
                type="text"
                required
                value={locationAr}
                onChange={(e) => setLocationAr(e.target.value)}
                placeholder="واحة العلا"
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.dashboard.countryEn}
              </label>
              <input
                type="text"
                required
                value={countryEn}
                onChange={(e) => setCountryEn(e.target.value)}
                placeholder="Saudi Arabia"
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.dashboard.countryAr}
              </label>
              <input
                type="text"
                required
                value={countryAr}
                onChange={(e) => setCountryAr(e.target.value)}
                placeholder="المملكة العربية السعودية"
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.dashboard.category}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Exclude<StayCategory, 'all'>)}
                className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
              >
                <option value="desert">{t.categories.desert}</option>
                <option value="coastal">{t.categories.coastal}</option>
                <option value="mountain">{t.categories.mountain}</option>
                <option value="heritage">{t.categories.heritage}</option>
                <option value="eco">{t.categories.eco}</option>
                <option value="wellness">{t.categories.wellness}</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                  {t.dashboard.priceNight}
                </label>
                <input
                  type="number"
                  min={50}
                  value={pricePerNight}
                  onChange={(e) => setPricePerNight(Number(e.target.value))}
                  className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                  {t.dashboard.maxGuests}
                </label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={maxGuests}
                  onChange={(e) => setMaxGuests(Number(e.target.value))}
                  className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--ink-primary)] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 rounded-full bg-[var(--accent-terracotta)] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--accent-terracotta-hover)]"
          >
            {t.dashboard.publishBtn}
          </button>
        </form>
      )}
    </section>
  );
};
