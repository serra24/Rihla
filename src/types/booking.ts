export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';
export type Theme = 'light' | 'dark';
export type Currency = 'USD' | 'SAR' | 'EUR';
export type PortalView = 'explore' | 'map' | 'experiences' | 'trips' | 'dashboard';
export type UserRole = 'guest' | 'host';

export type StayCategory =
  | 'all'
  | 'desert'
  | 'coastal'
  | 'mountain'
  | 'heritage'
  | 'eco'
  | 'wellness';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface ReviewItem {
  id: string;
  stayId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  stayId: string;
  sender: 'guest' | 'host';
  text: string;
  timestamp: string;
}

export interface Stay {
  id: string;
  category: Exclude<StayCategory, 'all'>;
  title: LocalizedText;
  subtitle: LocalizedText;
  location: LocalizedText;
  country: LocalizedText;
  pricePerNight: number; // Base USD
  rating: number;
  reviewCount: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  instantBook: boolean;
  superhost: boolean;
  available?: boolean;
  architecturalStyle: LocalizedText;
  images: string[];
  amenities: Array<{
    id: string;
    label: LocalizedText;
    icon: string;
  }>;
  highlights: LocalizedText[];
  description: LocalizedText;
  host: {
    name: LocalizedText;
    avatar: string;
    joinedYear: number;
    responseRate: string;
  };
  coordinates: {
    x: number; // Percentage 0-100 on stylized map
    y: number; // Percentage 0-100 on stylized map
    lat: number;
    lng: number;
  };
}

export interface Experience {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  location: LocalizedText;
  duration: LocalizedText;
  price: number; // USD
  rating: number;
  reviewCount: number;
  image: string;
  description: LocalizedText;
  included: LocalizedText[];
}

export interface BookingRecord {
  id: string;
  code: string;
  stayId: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  addOnExperienceIds: string[];
  totalUsd: number;
  discountUsd?: number;
  promoCode?: string;
  guestName?: string;
  guestEmail?: string;
  guestPhone?: string;
  specialRequest?: string;
  paymentMethod?: 'card' | 'apple_pay' | 'arrival';
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}
