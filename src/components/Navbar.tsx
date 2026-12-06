import React from 'react';
import {
  Compass,
  Globe,
  LayoutDashboard,
  LogOut,
  Luggage,
  Map as MapIcon,
  Moon,
  Sparkles,
  Sun,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Currency, PortalView } from '../types/booking';

export const Navbar: React.FC = () => {
  const {
    lang,
    toggleLang,
    t,
    theme,
    toggleTheme,
    currency,
    setCurrency,
    activeView,
    setActiveView,
    bookings,
    user,
    signOut,
    setAuthModalOpen,
  } = useApp();

  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;

  const navItems: Array<{
    id: PortalView;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    { id: 'explore', label: t.nav.explore, icon: <Compass className="h-4 w-4" /> },
    { id: 'map', label: t.nav.map, icon: <MapIcon className="h-4 w-4" /> },
    { id: 'experiences', label: t.nav.experiences, icon: <Sparkles className="h-4 w-4" /> },
    ...(user
      ? [
          {
            id: 'trips' as PortalView,
            label: t.nav.trips,
            icon: <Luggage className="h-4 w-4" />,
            badge: confirmedCount > 0 ? confirmedCount : undefined,
          },
        ]
      : []),
    ...(user?.role === 'host'
      ? [
          {
            id: 'dashboard' as PortalView,
            label: t.nav.dashboard,
            icon: <LayoutDashboard className="h-4 w-4" />,
          },
        ]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/85 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => setActiveView('explore')}
          className="group flex items-center gap-3 text-start focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-sm transition-transform group-hover:scale-105">
            <span className="font-editorial text-xl font-bold leading-none">
              {lang === 'ar' ? 'ر' : 'R'}
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-editorial text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                {t.brandName}
              </span>
              <span className="hidden rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)] sm:inline-block">
                {lang === 'ar' ? 'RTL' : 'LTR'}
              </span>
            </div>
            <p className="hidden text-xs text-[var(--ink-muted)] sm:block">{t.brandTagline}</p>
          </div>
        </button>

        {/* Center View Switcher (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 shadow-xs md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)] shadow-xs'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                      isActive
                        ? 'bg-[var(--accent-terracotta)] text-white'
                        : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Currency */}
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="hidden rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] outline-none transition hover:border-[var(--ink-muted)] sm:block"
          >
            <option value="USD">USD ($)</option>
            <option value="SAR">SAR (ر.س)</option>
            <option value="EUR">EUR (€)</option>
          </select>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Language & Direction Switcher */}
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs transition hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)]"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* Auth / User Pill */}
          {user ? (
            <div className="flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 ps-2.5">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-6 w-6 rounded-full object-cover"
              />
              <span className="hidden max-w-[90px] truncate text-xs font-semibold text-[var(--ink-primary)] lg:inline">
                {user.name}
              </span>
              <button
                type="button"
                onClick={signOut}
                title={t.auth.signOut}
                className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-muted)] transition hover:bg-[var(--bg-elevated)] hover:text-rose-500"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--bg-canvas)] transition hover:opacity-90"
            >
              <UserIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.auth.signIn}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Bottom-style Nav Strip */}
      <div className="flex items-center justify-around border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1.5 md:hidden">
        {navItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveView(item.id)}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                isActive
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-[var(--accent-terracotta)] px-1.5 text-[10px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};
