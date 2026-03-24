export type Category = 'Makeup' | 'Hair' | 'Nails' | 'Skincare' | 'Lashes' | 'Brows';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: Category;
}

export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  coverImage: string;
  bio: string;
  categories: Category[];
  services: Service[];
  reviews: Review[];
  rating: number;
  totalReviews: number;
  experience: string;
  latitude: number;
  longitude: number;
  travel_radius_km: number;
  priceRange: string;
  tags: string[];
  isVerified: boolean;
  isFeatured: boolean;
}

export interface Salon {
  id: string;
  name: string;
  image: string;
  coverImage: string;
  description: string;
  address: string;
  categories: Category[];
  services: Service[];
  reviews: Review[];
  rating: number;
  totalReviews: number;
  latitude: number;
  longitude: number;
  openingHours: string;
  priceRange: string;
  tags: string[];
  isVerified: boolean;
  isFeatured: boolean;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
}

export interface FilterState {
  distanceRange: number; // in km, max distance
  priceMin: number;
  priceMax: number;
  minRating: number;
  categories: Category[];
  sortBy: 'nearest' | 'top_rated' | 'price_low' | 'price_high';
}

export interface BookingSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  providerImage: string;
  providerType: 'artist' | 'salon';
  service: Service;
  date: string;
  time: string;
  address?: string; // for artist home service
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  total: number;
}

export interface TimeSlot {
  time: string;
  label: string;
  available: boolean;
}
