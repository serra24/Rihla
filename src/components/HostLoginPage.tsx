import React, { useState } from 'react';
import { ArrowLeft, Globe, Lock, Mail, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HostLoginPageProps {
  onBackToSite: () => void;
}

export const HostLoginPage: React.FC<HostLoginPageProps> = ({ onBackToSite }) => {
  const { signIn, lang, toggleLang, theme, toggleTheme, t, user, signOut } = useApp();
  const [email, setEmail] = useState('host@rihla.travel');
  const [password, setPassword] = useState('demo1234');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void signIn({
      name: lang === 'ar' ? 'طارق المضيف' : 'Tariq Host',
      email: email.trim(),
      password,
      role: 'host',
      isSignUp: false,
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Top Utility Bar */}
      <header className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-4">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{lang === 'ar' ? 'العودة إلى بوابة رحلة' : 'Back to Rihla Portal'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </div>
      </header>

      {/* Centered Host Auth Card */}
      <main className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-md rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--ink-primary)] text-[var(--bg-canvas)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="text-start">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-terracotta)]">
                {t.dashboard.eyebrow}
              </p>
              <h1 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                {lang === 'ar' ? 'دخول لوحة تحكم المضيف' : 'Host Studio Sign In'}
              </h1>
            </div>
          </div>

          {user && user.role !== 'host' && (
            <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-start text-xs text-amber-700 dark:text-amber-300">
              {lang === 'ar'
                ? `أنت مسجل حالياً كمسافر (${user.email}). سجّل الخروج أو استخدم حساب المضيف للدخول.`
                : `You are currently signed in as a guest (${user.email}). Sign in with a host account below to access the studio.`}
              <button
                type="button"
                onClick={signOut}
                className="ms-2 font-bold underline"
              >
                {t.auth.signOut}
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-start">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.auth.emailLabel}
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
                <Mail className="h-4 w-4 text-[var(--ink-muted)]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-sm text-[var(--ink-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                {t.auth.passwordLabel}
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5">
                <Lock className="h-4 w-4 text-[var(--ink-muted)]" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent text-sm text-[var(--ink-primary)] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[var(--accent-terracotta)] py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--accent-terracotta-hover)]"
            >
              {t.auth.signIn}
            </button>
          </form>

          <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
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
              className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--bg-elevated)]"
            >
              {t.auth.demoHost}
            </button>
          </div>
        </div>
      </main>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-4 text-center text-xs text-[var(--ink-muted)]">
        {t.footer.note} · {t.footer.rights}
      </footer>
    </div>
  );
};
