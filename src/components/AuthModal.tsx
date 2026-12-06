import React, { useState } from 'react';
import { Building2, Lock, Mail, Sparkles, User, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { UserRole } from '../types/booking';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen, signIn, t, lang } = useApp();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('guest');

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void signIn({
      name:
        name.trim() ||
        (email.split('@')[0] || (lang === 'ar' ? 'مسافر رحلة' : 'Rihla Traveler')),
      email: email.trim() || 'layla@rihla.travel',
      password: password || 'demo1234',
      role,
      isSignUp: mode === 'signup',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="text-start">
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {t.auth.welcomeBack}
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">{t.auth.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`rounded-full py-2 text-xs font-semibold transition ${
              mode === 'signin'
                ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            {t.auth.signIn}
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`rounded-full py-2 text-xs font-semibold transition ${
              mode === 'signup'
                ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            {t.auth.signUp}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-start">
          {mode === 'signup' && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.auth.nameLabel}
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
                <User className="h-4 w-4 text-[var(--ink-muted)]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Israa Lotfy"
                  className="w-full bg-transparent text-sm text-[var(--ink-primary)] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
              {t.auth.emailLabel}
            </label>
            <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
              <Mail className="h-4 w-4 text-[var(--ink-muted)]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@rihla.travel"
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
              {t.auth.passwordLabel}
            </label>
            <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
              <Lock className="h-4 w-4 text-[var(--ink-muted)]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] focus:outline-none"
              />
            </div>
          </div>

          {/* Role Selection */}
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]">
              {t.auth.roleLabel}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('guest')}
                className={`flex items-center justify-center gap-2 rounded-2xl border py-2.5 text-xs font-semibold transition ${
                  role === 'guest'
                    ? 'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t.auth.guestRole}
              </button>
              <button
                type="button"
                onClick={() => setRole('host')}
                className={`flex items-center justify-center gap-2 rounded-2xl border py-2.5 text-xs font-semibold transition ${
                  role === 'host'
                    ? 'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                {t.auth.hostRole}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[var(--accent-terracotta)] py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--accent-terracotta-hover)]"
          >
            {mode === 'signin' ? t.auth.signIn : t.auth.signUp}
          </button>
        </form>

        {/* Quick Demo Logins */}
        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[var(--border-hairline)] pt-4">
          <button
            type="button"
            onClick={() =>
              void signIn({
                name: lang === 'ar' ? 'ليلى المسافرة' : 'Layla Traveler',
                email: 'layla@rihla.travel',
                password: 'demo1234',
                role: 'guest',
              })
            }
            className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 text-[11px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
          >
            {t.auth.demoGuest}
          </button>
          <button
            type="button"
            onClick={() =>
              void signIn({
                name: lang === 'ar' ? 'طارق المضيف' : 'Tariq Host',
                email: 'host@rihla.travel',
                password: 'demo1234',
                role: 'host',
              })
            }
            className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 text-[11px] font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
          >
            {t.auth.demoHost}
          </button>
        </div>
      </div>
    </div>
  );
};
