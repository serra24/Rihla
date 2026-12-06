import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import type {
  BookingRecord,
  Currency,
  Direction,
  Language,
  PortalView,
  Theme,
} from '../types/booking';

const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  SAR: { symbol: 'SAR ', rate: 3.75 },
  EUR: { symbol: '€', rate: 0.92 },
};

const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk-seed-1',
    code: 'RHL-8492',
    stayId: 'alula-sandstone-villa',
    checkIn: '2026-12-18',
    checkOut: '2026-12-21',
    nights: 3,
    guests: 2,
    addOnExperienceIds: ['exp-stargazing'],
    totalUsd: 1715,
    status: 'confirmed',
    createdAt: '2026-12-01T10:00:00Z',
  },
];

interface AppContextValue {
  lang: Language;
  dir: Direction;
  isRTL: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (typeof translations)['en'] | (typeof translations)['ar'];
  theme: Theme;
  toggleTheme: () => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (usdAmount: number) => string;
  activeView: PortalView;
  setActiveView: (view: PortalView) => void;
  wishlist: string[];
  toggleWishlist: (stayId: string) => void;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'code' | 'createdAt' | 'status'>) => BookingRecord;
  toggleBookingStatus: (bookingId: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('rihla_lang');
    return saved === 'ar' ? 'ar' : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('rihla_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    const saved = localStorage.getItem('rihla_currency') as Currency | null;
    return saved && CURRENCY_RATES[saved] ? saved : 'USD';
  });

  const [activeView, setActiveView] = useState<PortalView>('explore');

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('rihla_wishlist');
      return saved ? JSON.parse(saved) : ['santorini-caldera-loft', 'siwa-wellness-sanctuary'];
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const saved = localStorage.getItem('rihla_bookings');
      return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    } catch {
      return INITIAL_BOOKINGS;
    }
  });

  const [toast, setToast] = useState<string | null>(null);

  const dir: Direction = lang === 'ar' ? 'rtl' : 'ltr';
  const isRTL = dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem('rihla_lang', lang);
  }, [lang, dir]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('rihla_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('rihla_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('rihla_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('rihla_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const toggleWishlist = (stayId: string) => {
    setWishlist((prev) =>
      prev.includes(stayId) ? prev.filter((id) => id !== stayId) : [...prev, stayId]
    );
  };

  const addBooking = (
    data: Omit<BookingRecord, 'id' | 'code' | 'createdAt' | 'status'>
  ): BookingRecord => {
    const newBooking: BookingRecord = {
      ...data,
      id: `bk-${Date.now()}`,
      code: `RHL-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const toggleBookingStatus = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? { ...b, status: b.status === 'confirmed' ? 'cancelled' : 'confirmed' }
          : b
      )
    );
  };

  const formatPrice = (usdAmount: number) => {
    const { symbol, rate } = CURRENCY_RATES[currency];
    const converted = Math.round(usdAmount * rate);
    return `${symbol}${converted.toLocaleString('en-US')}`;
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        dir,
        isRTL,
        setLang,
        toggleLang,
        t: translations[lang],
        theme,
        toggleTheme,
        currency,
        setCurrency,
        formatPrice,
        activeView,
        setActiveView,
        wishlist,
        toggleWishlist,
        bookings,
        addBooking,
        toggleBookingStatus,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
