import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  Coffee,
  Compass,
  CreditCard,
  Flame,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Mountain,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Tag,
  Waves,
  Wifi,
  Wind,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EXPERIENCES } from '../data/stays';
import type { Stay } from '../types/booking';

interface StayDetailPageProps {
  stay: Stay;
  onBack: () => void;
  defaultCheckIn: string;
  defaultCheckOut: string;
  defaultGuests: number;
}

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  waves: <Waves className="h-4 w-4" />,
  sparkles: <Sparkles className="h-4 w-4" />,
  wifi: <Wifi className="h-4 w-4" />,
  coffee: <Coffee className="h-4 w-4" />,
  sun: <Sun className="h-4 w-4" />,
  compass: <Compass className="h-4 w-4" />,
  flame: <Flame className="h-4 w-4" />,
  mountain: <Mountain className="h-4 w-4" />,
  wind: <Wind className="h-4 w-4" />,
};

export const StayDetailPage: React.FC<StayDetailPageProps> = ({
  stay,
  onBack,
  defaultCheckIn,
  defaultCheckOut,
  defaultGuests,
}) => {
  const {
    lang,
    t,
    formatPrice,
    wishlist,
    toggleWishlist,
    addBooking,
    showToast,
    setActiveView,
    user,
    setAuthModalOpen,
    reviews,
    addReview,
    messages,
    sendMessage,
  } = useApp();

  const [checkIn, setCheckIn] = useState(defaultCheckIn || '2026-12-18');
  const [checkOut, setCheckOut] = useState(defaultCheckOut || '2026-12-21');
  const [guests, setGuests] = useState(Math.min(defaultGuests || 2, stay.maxGuests));
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  // Checkout step state
  const [checkoutStep, setCheckoutStep] = useState<'summary' | 'checkout'>('summary');
  const [guestName, setGuestName] = useState(user?.name ?? '');
  const [guestEmail, setGuestEmail] = useState(user?.email ?? '');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'arrival'>('card');

  // Reviews state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Messaging state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stay.id]);

  // Sync user fields if user signs in while on this page
  useEffect(() => {
    if (user) {
      if (!guestName) setGuestName(user.name);
      if (!guestEmail) setGuestEmail(user.email);
    }
  }, [user, guestName, guestEmail]);

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const isSaved = Boolean(user) && wishlist.includes(stay.id);
  const accommodationUsd = stay.pricePerNight * nights;
  const addOnsUsd = selectedAddOns.reduce((sum, id) => {
    const exp = EXPERIENCES.find((e) => e.id === id);
    return sum + (exp ? exp.price * guests : 0);
  }, 0);
  const serviceFeeUsd = Math.round((accommodationUsd + addOnsUsd) * 0.08);
  const discountUsd =
    appliedPromo === 'RIHLA10' ? Math.round((accommodationUsd + addOnsUsd) * 0.1) : 0;
  const totalUsd = Math.max(0, accommodationUsd + addOnsUsd + serviceFeeUsd - discountUsd);

  const stayReviews = reviews.filter((r) => r.stayId === stay.id);
  const stayMessages = messages.filter((m) => m.stayId === stay.id);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'RIHLA10') {
      setAppliedPromo('RIHLA10');
      showToast(t.checkout.promoApplied);
    } else {
      showToast(t.checkout.promoInvalid);
    }
  };

  const handleProceedToCheckout = () => {
    if (!user) {
      showToast(t.auth.requireSignInBook);
      setAuthModalOpen(true);
      return;
    }
    setCheckoutStep('checkout');
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast(t.auth.requireSignInBook);
      setAuthModalOpen(true);
      return;
    }
    addBooking({
      stayId: stay.id,
      checkIn,
      checkOut,
      nights,
      guests,
      addOnExperienceIds: selectedAddOns,
      totalUsd,
      discountUsd,
      promoCode: appliedPromo ?? undefined,
      guestName: guestName.trim() || user.name,
      guestEmail: guestEmail.trim() || user.email,
      guestPhone: guestPhone.trim() || undefined,
      specialRequest: specialRequest.trim() || undefined,
      paymentMethod,
    });
    showToast(t.detail.bookingSuccess);
    onBack();
    setActiveView('trips');
  };

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast(t.reviews.signInHint);
      setAuthModalOpen(true);
      return;
    }
    if (!reviewComment.trim()) return;
    addReview(stay.id, reviewRating, reviewComment.trim());
    setReviewComment('');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast(t.auth.requireSignInBook);
      setAuthModalOpen(true);
      return;
    }
    if (!chatInput.trim()) return;
    const reply =
      lang === 'ar'
        ? `أهلاً بك! يسعدني استضافتك في ${stay.title.ar}. سنتواصل معك لترتيب كافة التفاصيل.`
        : `Welcome! I'd be delighted to host you at ${stay.title.en}. Everything can be arranged prior to your arrival.`;
    sendMessage(stay.id, chatInput.trim(), reply);
    setChatInput('');
  };

  return (
    <article className="mx-auto max-w-7xl animate-fade-up px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Breadcrumb & Actions */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs transition hover:bg-[var(--bg-elevated)]"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          <span>{t.detail.backToStays}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(stay.id)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] shadow-2xs transition hover:bg-[var(--bg-elevated)]"
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
          <span>{t.filters.savedOnly}</span>
        </button>
      </div>

      {/* Title Header */}
      <div className="mb-6 text-start">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--accent-terracotta)]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {stay.location[lang]}, {stay.country[lang]}
          </span>
          <span className="text-[var(--ink-muted)]">·</span>
          <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[var(--ink-secondary)]">
            {stay.architecturalStyle[lang]}
          </span>
        </div>
        <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--ink-primary)] sm:text-5xl">
          {stay.title[lang]}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-secondary)] sm:text-base">
          {stay.subtitle[lang]}
        </p>
      </div>

      {/* Full-Width Architectural Gallery */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 sm:grid-rows-2">
        <div className="overflow-hidden rounded-3xl sm:col-span-2 sm:row-span-2">
          <img
            src={stay.images[0]}
            alt={stay.title[lang]}
            className="h-72 w-full object-cover sm:h-[420px]"
          />
        </div>
        <div className="overflow-hidden rounded-3xl sm:col-span-2">
          <img
            src={stay.images[1] ?? stay.images[0]}
            alt={stay.title[lang]}
            className="h-52 w-full object-cover sm:h-[204px]"
          />
        </div>
        <div className="overflow-hidden rounded-3xl sm:col-span-2">
          <img
            src={stay.images[2] ?? stay.images[0]}
            alt={stay.title[lang]}
            className="h-52 w-full object-cover sm:h-[204px]"
          />
        </div>
      </div>

      {/* Main 2-column Content */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Details */}
        <div className="space-y-8 text-start lg:col-span-7">
          {/* Host & Message CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
            <div className="flex items-center gap-3.5">
              <img
                src={stay.host.avatar}
                alt={stay.host.name[lang]}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-[var(--border-hairline)]"
              />
              <div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  {t.detail.hostedBy} {stay.host.name[lang]}
                </p>
                <p className="text-xs text-[var(--ink-muted)]">
                  {t.detail.memberSince} {stay.host.joinedYear} · {t.detail.responseRate}:{' '}
                  {stay.host.responseRate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setChatOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.messaging.btnLabel}</span>
              </button>

              <div className="flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold shadow-2xs ring-1 ring-[var(--border-hairline)]">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>{stay.rating}</span>
                <span className="text-[var(--ink-muted)]">
                  ({stay.reviewCount} {t.card.reviews})
                </span>
              </div>
            </div>
          </div>

          {/* Host Concierge Chat Drawer */}
          {chatOpen && (
            <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {t.messaging.title} · {stay.host.name[lang]}
                  </p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                    ● {t.messaging.online}
                  </p>
                </div>
              </div>
              <div className="my-3 max-h-44 space-y-2 overflow-y-auto">
                {stayMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'guest' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs ${
                        msg.sender === 'guest'
                          ? 'bg-[var(--accent-terracotta)] text-white'
                          : 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <span className="mt-1 block text-[9px] opacity-70">{msg.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t.messaging.placeholder}
                  className="flex-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-xs text-[var(--ink-primary)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)]"
                >
                  <Send className="h-3 w-3 rtl:-scale-x-100" />
                  <span>{t.messaging.send}</span>
                </button>
              </form>
            </div>
          )}

          {/* Capacity Pills */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: t.detail.guests, value: stay.maxGuests },
              { label: t.detail.bedrooms, value: stay.bedrooms },
              { label: t.detail.beds, value: stay.beds },
              { label: t.detail.baths, value: stay.baths },
            ].map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-center"
              >
                <p className="text-xl font-bold text-[var(--ink-primary)]">{spec.value}</p>
                <p className="text-[11px] font-medium text-[var(--ink-muted)]">{spec.label}</p>
              </div>
            ))}
          </div>

          {/* Architectural Story */}
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {t.detail.aboutTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {stay.description[lang]}
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {t.detail.highlightsTitle}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {stay.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 text-sm text-[var(--ink-secondary)]"
                >
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {t.detail.amenitiesTitle}
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {stay.amenities.map((amenity) => (
                <div
                  key={amenity.id}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--ink-primary)]"
                >
                  <span className="text-[var(--accent-sage)]">
                    {AMENITY_ICONS[amenity.icon] ?? <Sparkles className="h-4 w-4" />}
                  </span>
                  <span>{amenity.label[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Optional Experience Add-ons */}
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {t.detail.addOnsTitle}
            </h2>
            <div className="mt-3 space-y-2.5">
              {EXPERIENCES.slice(0, 3).map((exp) => {
                const checked = selectedAddOns.includes(exp.id);
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => toggleAddOn(exp.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition ${
                      checked
                        ? 'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)]/8'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--ink-muted)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={exp.image}
                        alt={exp.title[lang]}
                        className="h-14 w-14 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[var(--ink-primary)]">
                          {exp.title[lang]}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)]">
                          {exp.duration[lang]} · {formatPrice(exp.price)} {t.experiences.perPerson}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                        checked
                          ? 'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)] text-white'
                          : 'border-[var(--border-hairline)]'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guest Reviews */}
          <div className="border-t border-[var(--border-hairline)] pt-6">
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
              {t.reviews.title} ({stayReviews.length})
            </h2>

            <div className="mt-4 space-y-3">
              {stayReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[var(--ink-primary)]">
                      {rev.author}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      {rev.rating}.0
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {rev.comment}
                  </p>
                  <p className="mt-1 text-[10px] text-[var(--ink-muted)]">{rev.date}</p>
                </div>
              ))}
            </div>

            {/* Add Review Form */}
            <form
              onSubmit={handlePostReview}
              className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  {t.reviews.writeTitle}
                </p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-0.5"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          star <= reviewRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-[var(--ink-muted)]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-2.5 flex gap-2">
                <input
                  type="text"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder={t.reviews.placeholder}
                  className="flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--ink-primary)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-[var(--bg-canvas)]"
                >
                  {t.reviews.submitBtn}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Sticky Booking & Checkout Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-lg">
            <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-4">
              <div>
                <span className="text-2xl font-bold text-[var(--ink-primary)]">
                  {formatPrice(stay.pricePerNight)}
                </span>
                <span className="ms-1 text-xs text-[var(--ink-muted)]">{t.card.perNight}</span>
              </div>
              <span className="text-xs font-semibold text-[var(--accent-sage)]">
                {checkoutStep === 'summary' ? t.detail.bookingCardTitle : t.checkout.title}
              </span>
            </div>

            {checkoutStep === 'summary' ? (
              <>
                <div className="mt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-start">
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        {t.detail.checkIn}
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1 w-full bg-transparent text-xs font-semibold text-[var(--ink-primary)] focus:outline-none"
                      />
                    </div>
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-start">
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        {t.detail.checkOut}
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1 w-full bg-transparent text-xs font-semibold text-[var(--ink-primary)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">
                      {t.detail.guestsLabel}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGuests(Math.max(1, guests - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-[var(--ink-primary)]">
                        {guests}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests(Math.min(stay.maxGuests, guests + 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex flex-1 items-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2">
                    <Tag className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={t.checkout.promoCode}
                      className="w-full bg-transparent text-xs text-[var(--ink-primary)] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    {t.checkout.applyPromo}
                  </button>
                </div>

                {/* Price Breakdown */}
                <div className="mt-5 space-y-2.5 border-t border-[var(--border-hairline)] pt-4 text-sm">
                  <div className="flex items-center justify-between text-[var(--ink-secondary)]">
                    <span>
                      {t.detail.staySubtotal} ({nights} {t.detail.nightsLabel})
                    </span>
                    <span className="font-medium text-[var(--ink-primary)]">
                      {formatPrice(accommodationUsd)}
                    </span>
                  </div>

                  {addOnsUsd > 0 && (
                    <div className="flex items-center justify-between text-[var(--ink-secondary)]">
                      <span>{t.detail.addOnsSubtotal}</span>
                      <span className="font-medium text-[var(--ink-primary)]">
                        {formatPrice(addOnsUsd)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[var(--ink-secondary)]">
                    <span>{t.detail.serviceFee}</span>
                    <span className="font-medium text-[var(--ink-primary)]">
                      {formatPrice(serviceFeeUsd)}
                    </span>
                  </div>

                  {discountUsd > 0 && (
                    <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
                      <span>{t.checkout.discount} (RIHLA10)</span>
                      <span>-{formatPrice(discountUsd)}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-base font-bold text-[var(--ink-primary)]">
                    <span>{t.detail.total}</span>
                    <span>{formatPrice(totalUsd)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="mt-5 w-full rounded-full bg-[var(--accent-terracotta)] py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--accent-terracotta-hover)]"
                >
                  {user ? t.checkout.continueBtn : `${t.auth.signIn} · ${t.checkout.continueBtn}`}
                </button>
              </>
            ) : (
              <form onSubmit={handleConfirmBooking} className="mt-4 space-y-3 text-start">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('summary')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                  <span>{t.checkout.backBtn}</span>
                </button>

                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={t.checkout.fullName}
                  className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder={t.checkout.email}
                  className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)] focus:outline-none"
                />
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder={t.checkout.phone}
                  className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--ink-primary)] focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder={t.checkout.specialPlaceholder}
                  className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs text-[var(--ink-primary)] focus:outline-none"
                />

                <div>
                  <p className="mb-1.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                    {t.checkout.paymentMethod}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'card', label: t.checkout.payCard },
                      { id: 'apple_pay', label: t.checkout.payApple },
                      { id: 'arrival', label: t.checkout.payArrival },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() =>
                          setPaymentMethod(pm.id as 'card' | 'apple_pay' | 'arrival')
                        }
                        className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-2 text-center text-[10px] font-semibold transition ${
                          paymentMethod === pm.id
                            ? 'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>{pm.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-sm font-bold text-[var(--ink-primary)]">
                  <span>{t.detail.total}</span>
                  <span>{formatPrice(totalUsd)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[var(--accent-terracotta)] py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--accent-terracotta-hover)]"
                >
                  {t.checkout.confirmPayBtn}
                </button>
              </form>
            )}

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-[var(--ink-muted)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
              <span>{t.detail.instantConfirmNote}</span>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};
