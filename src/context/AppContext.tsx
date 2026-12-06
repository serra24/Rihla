import React, { createContext, useContext, useEffect, useState } from 'react';
import { STAYS } from '../data/stays';
import { translations } from '../i18n/translations';
import type {
  BookingRecord,
  ChatMessage,
  Currency,
  Direction,
  Language,
  PortalView,
  ReviewItem,
  Stay,
  Theme,
  UserAccount,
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
    guestName: 'Layla Al-Saud',
    guestEmail: 'layla@example.com',
    paymentMethod: 'card',
    status: 'confirmed',
    createdAt: '2026-12-01T10:00:00Z',
  },
];

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    stayId: 'alula-sandstone-villa',
    author: 'Amira K.',
    rating: 5,
    comment: 'Waking up to the red canyon walls glowing at sunrise was unforgettable.',
    date: '2026-11-12',
  },
  {
    id: 'rev-2',
    stayId: 'santorini-caldera-loft',
    author: 'Daniel M.',
    rating: 5,
    comment: 'The sculpted plaster interiors and private plunge pool feel like a gallery.',
    date: '2026-10-28',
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
  user: UserAccount | null;
  signIn: (account: Omit<UserAccount, 'id' | 'avatar'>) => void;
  signOut: () => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  stays: Stay[];
  addStay: (stay: Stay) => void;
  toggleStayAvailability: (stayId: string) => void;
  wishlist: string[];
  toggleWishlist: (stayId: string) => void;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'code' | 'createdAt' | 'status'>) => BookingRecord;
  updateBooking: (bookingId: string, updates: Partial<BookingRecord>) => void;
  toggleBookingStatus: (bookingId: string) => void;
  reviews: ReviewItem[];
  addReview: (stayId: string, rating: number, comment: string) => void;
  messages: ChatMessage[];
  sendMessage: (stayId: string, text: string, hostReplyText: string) => void;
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
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('rihla_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [stays, setStays] = useState<Stay[]>(() => {
    try {
      const saved = localStorage.getItem('rihla_stays');
      return saved ? JSON.parse(saved) : STAYS.map((s) => ({ ...s, available: true }));
    } catch {
      return STAYS.map((s) => ({ ...s, available: true }));
    }
  });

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

  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem('rihla_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('rihla_messages');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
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
    if (user) localStorage.setItem('rihla_user', JSON.stringify(user));
    else localStorage.removeItem('rihla_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('rihla_stays', JSON.stringify(stays));
  }, [stays]);

  useEffect(() => {
    localStorage.setItem('rihla_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('rihla_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('rihla_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('rihla_messages', JSON.stringify(messages));
  }, [messages]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const signIn = (account: Omit<UserAccount, 'id' | 'avatar'>) => {
    const newUser: UserAccount = {
      ...account,
      id: `usr-${Date.now()}`,
      avatar:
        account.role === 'host'
          ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
          : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    };
    setUser(newUser);
    setAuthModalOpen(false);
    if (account.role === 'host') {
      setActiveView('dashboard');
    }
    showToast(translations[lang].auth.signedInToast);
  };

  const signOut = () => {
    setUser(null);
    if (activeView === 'dashboard' || activeView === 'trips') setActiveView('explore');
    showToast(translations[lang].auth.signedOutToast);
  };

  const addStay = (stay: Stay) => {
    setStays((prev) => [{ ...stay, available: true }, ...prev]);
  };

  const toggleStayAvailability = (stayId: string) => {
    setStays((prev) =>
      prev.map((s) => (s.id === stayId ? { ...s, available: s.available === false } : s))
    );
  };

  const toggleWishlist = (stayId: string) => {
    if (!user) {
      showToast(translations[lang].auth.requireSignInFav);
      setAuthModalOpen(true);
      return;
    }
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

  const updateBooking = (bookingId: string, updates: Partial<BookingRecord>) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, ...updates } : b))
    );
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

  const addReview = (stayId: string, rating: number, comment: string) => {
    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      stayId,
      author: user?.name || (lang === 'ar' ? 'ضيف رحلة' : 'Rihla Guest'),
      rating,
      comment,
      date: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [newRev, ...prev]);
    showToast(translations[lang].reviews.postedToast);
  };

  const sendMessage = (stayId: string, text: string, hostReplyText: string) => {
    const guestMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      stayId,
      sender: 'guest',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, guestMsg]);

    window.setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        stayId,
        sender: 'host',
        text: hostReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 650);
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
        user,
        signIn,
        signOut,
        authModalOpen,
        setAuthModalOpen,
        stays,
        addStay,
        toggleStayAvailability,
        wishlist,
        toggleWishlist,
        bookings,
        addBooking,
        updateBooking,
        toggleBookingStatus,
        reviews,
        addReview,
        messages,
        sendMessage,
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
