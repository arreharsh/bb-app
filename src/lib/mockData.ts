import { Artist, Salon, Service, Review } from './types';

// 🔥 SAFE INDEX HELPER
const getSafe = (arr: string[], idx: number) =>
  arr[idx % arr.length];

// ─── Unsplash fallbacks (ONLY MOCK for now) 
const UNSPLASH_ARTIST_COVERS = [
  'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1596704017254-9b121068fb08?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=400&fit=crop',
];

const UNSPLASH_ARTIST_AVATARS = [
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&h=200&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=200&h=200&fit=crop&crop=face',
];

const UNSPLASH_SALON_IMAGES = [
  'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1560066984-138daaa4e4e5?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=800&h=400&fit=crop',
];

// ─── MOCK IMAGE HELPERS (NO SUPABASE) ─────────────────────────────
function artistCover(idx: number) {
  return getSafe(UNSPLASH_ARTIST_COVERS, idx);
}

function artistAvatar(idx: number) {
  return getSafe(UNSPLASH_ARTIST_AVATARS, idx);
}

function salonImage(idx: number) {
  return getSafe(UNSPLASH_SALON_IMAGES, idx);
}

// ─── Reviews factory ──────────────────────────────────────────────────────────
const reviewComments = [
  'Absolutely stunning work! My makeup lasted all day and I received so many compliments.',
  'Very professional and skilled. The end result was exactly what I had envisioned.',
  'Amazing experience! She made me feel so comfortable and gorgeous.',
  'Outstanding talent. Worth every penny and more. Will definitely book again!',
  'The best beauty artist I have ever worked with. Highly recommended!',
  'Incredible attention to detail. My hair looked flawless for the entire event.',
  'Stunning transformation! I felt like a queen. Absolutely loved it.',
  'Super professional and friendly. The nail art was intricate and beautiful.',
];

const makeReviews = (names: string[], ratings: number[]): Review[] =>
  names.map((name, i) => ({
    id: `r-${i}`,
    author: name,
    rating: ratings[i],
    comment: reviewComments[i % reviewComments.length],
    date: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0],
  }));

// ─── Artists ──────────────────────────────────────────────────────────────────
// Mumbai base coordinates: 19.0760 N, 72.8777 E
export const mockArtists: Artist[] = [
  {
    id: 'a1',
    name: 'Priya Sharma',
    avatar: artistAvatar(0),
    coverImage: artistCover(0),
    bio: 'Celebrity makeup artist with 8+ years experience. Specialising in bridal, editorial and glam looks.',
    categories: ['Makeup', 'Skincare'],
    rating: 4.9,
    totalReviews: 214,
    experience: '8 years',
    latitude: 19.076,
    longitude: 72.8777,
    travel_radius_km: 8,
    priceRange: '₹1,500 – ₹5,000',
    tags: ['Bridal', 'Editorial', 'Party Glam'],
    isVerified: true,
    isFeatured: true,
    services: [
      { id: 's1', name: 'Bridal Makeup', description: 'Full bridal glam with airbrush finish', price: 5000, duration: 120, category: 'Makeup' },
      { id: 's2', name: 'Party Makeup', description: 'Elegant glam look for parties and events', price: 2500, duration: 60, category: 'Makeup' },
      { id: 's3', name: 'Skincare Facial', description: 'Deep cleansing and hydration facial', price: 1800, duration: 60, category: 'Skincare' },
    ],
    reviews: makeReviews(['Meera K', 'Anjali S', 'Riya P', 'Nisha M'], [5, 5, 4, 5]),
  },
  {
    id: 'a2',
    name: 'Zoya Khan',
    avatar: artistAvatar(1),
    coverImage: artistCover(1),
    bio: 'Master hair stylist trained in London and Paris. Creator of bespoke hairstyles for weddings and fashion shoots.',
    categories: ['Hair'],
    rating: 4.8,
    totalReviews: 178,
    experience: '10 years',
    latitude: 19.09,
    longitude: 72.865,
    travel_radius_km: 12,
    priceRange: '₹1,000 – ₹4,500',
    tags: ['Bridal Hair', 'Coloring', 'Keratin'],
    isVerified: true,
    isFeatured: true,
    services: [
      { id: 's4', name: 'Bridal Hair', description: 'Elegant bridal updo with florals', price: 4500, duration: 90, category: 'Hair' },
      { id: 's5', name: 'Hair Color', description: 'Global or highlights with premium colors', price: 3000, duration: 120, category: 'Hair' },
      { id: 's6', name: 'Blowout and Style', description: 'Professional blowout with styling', price: 1200, duration: 45, category: 'Hair' },
    ],
    reviews: makeReviews(['Fatima A', 'Preeti D', 'Sana R', 'Pooja L'], [5, 5, 4, 5]),
  },
  {
    id: 'a3',
    name: 'Aisha Mehta',
    avatar: artistAvatar(2),
    coverImage: artistCover(2),
    bio: 'Nail artist specialising in intricate nail art designs. Known for 3D art, ombre, and chrome finishes.',
    categories: ['Nails'],
    rating: 4.7,
    totalReviews: 302,
    experience: '5 years',
    latitude: 19.055,
    longitude: 72.89,
    travel_radius_km: 6,
    priceRange: '₹800 – ₹3,000',
    tags: ['Nail Art', '3D Nails', 'Gel', 'Chrome'],
    isVerified: true,
    isFeatured: false,
    services: [
      { id: 's7', name: 'Gel Manicure', description: 'Long-lasting gel color with nail prep', price: 1200, duration: 60, category: 'Nails' },
      { id: 's8', name: 'Nail Art', description: 'Custom intricate nail art designs', price: 2000, duration: 90, category: 'Nails' },
      { id: 's9', name: 'Chrome Ombre', description: 'Stunning chrome ombre effect', price: 2500, duration: 75, category: 'Nails' },
    ],
    reviews: makeReviews(['Tanya B', 'Kavya N', 'Simran J', 'Rita O'], [5, 4, 5, 5]),
  },
  {
    id: 'a4',
    name: 'Neha Patel',
    avatar: artistAvatar(3),
    coverImage: artistCover(3,),
    bio: 'Lash and brow specialist with a passion for enhancing natural beauty. Certified in microblading and lash lifting.',
    categories: ['Lashes', 'Brows'],
    rating: 4.9,
    totalReviews: 156,
    experience: '6 years',
    latitude: 19.035,
    longitude: 72.855,
    travel_radius_km: 5,
    priceRange: '₹1,200 – ₹4,000',
    tags: ['Lash Lift', 'Microblading', 'Lamination'],
    isVerified: true,
    isFeatured: true,
    services: [
      { id: 's10', name: 'Lash Lift and Tint', description: 'Lift, curl and tint your natural lashes', price: 2000, duration: 60, category: 'Lashes' },
      { id: 's11', name: 'Classic Lash Extensions', description: 'Individual silk lash extensions', price: 3500, duration: 90, category: 'Lashes' },
      { id: 's12', name: 'Brow Microblading', description: 'Semi-permanent brow perfection', price: 4000, duration: 120, category: 'Brows' },
    ],
    reviews: makeReviews(['Divya R', 'Ananya K', 'Shreya M', 'Priti N'], [5, 5, 5, 4]),
  },
  {
    id: 'a5',
    name: 'Kiran Dass',
    avatar: artistAvatar(4),
    coverImage: artistCover(4),
    bio: 'Skincare expert and facialist. Combines traditional Ayurvedic techniques with modern skincare science.',
    categories: ['Skincare', 'Makeup'],
    rating: 4.6,
    totalReviews: 89,
    experience: '7 years',
    latitude: 19.12,
    longitude: 72.91,
    travel_radius_km: 15,
    priceRange: '₹1,500 – ₹6,000',
    tags: ['Skincare', 'Ayurvedic', 'Anti-aging'],
    isVerified: false,
    isFeatured: false,
    services: [
      { id: 's13', name: 'HydraFacial', description: 'Deep cleansing hydralift facial', price: 3500, duration: 75, category: 'Skincare' },
      { id: 's14', name: 'Brightening Facial', description: 'Vitamin C and kojic acid brightening', price: 2000, duration: 60, category: 'Skincare' },
      { id: 's15', name: 'Airbrush Makeup', description: 'Flawless airbrush foundation finish', price: 2500, duration: 60, category: 'Makeup' },
    ],
    reviews: makeReviews(['Meena T', 'Sarita K', 'Renu V', 'Gita S'], [4, 5, 4, 5]),
  },
];

// ─── Salons ───────────────────────────────────────────────────────────────────
export const mockSalons: Salon[] = [
  {
    id: 'sal1',
    name: 'Luxe Beauty Lounge',
    image: salonImage(0),
    coverImage: salonImage(0),
    description: "Mumbai's most premium beauty destination. Offering cutting-edge beauty treatments in a luxurious setting.",
    address: '123 Bandra West, Mumbai 400050',
    categories: ['Makeup', 'Hair', 'Nails', 'Skincare'],
    rating: 4.8,
    totalReviews: 512,
    latitude: 19.0607,
    longitude: 72.8362,
    openingHours: '10:00 AM – 8:00 PM',
    priceRange: '₹1,500 – ₹8,000',
    tags: ['Luxury', 'Bridal', 'Full Service'],
    isVerified: true,
    isFeatured: true,
    services: [
      { id: 'ss1', name: 'Signature Facial', description: 'Our hero treatment for glowing skin', price: 3500, duration: 75, category: 'Skincare' },
      { id: 'ss2', name: 'Bridal Package', description: 'Complete bridal hair and makeup', price: 12000, duration: 240, category: 'Makeup' },
      { id: 'ss3', name: 'Hair Color and Style', description: 'Full color with expert styling', price: 4500, duration: 150, category: 'Hair' },
      { id: 'ss4', name: 'Luxury Mani-Pedi', description: 'Premium nail care package', price: 2500, duration: 90, category: 'Nails' },
    ],
    reviews: makeReviews(['Nisha G', 'Priya K', 'Anjali M', 'Riya D'], [5, 5, 4, 5]),
  },
  {
    id: 'sal2',
    name: 'Blush and Bloom',
    image: salonImage(1),
    coverImage: salonImage(1),
    description: 'A chic, feminine salon specialising in natural beauty enhancement. Known for our signature glow treatments.',
    address: '45 Juhu Tara Road, Juhu, Mumbai 400049',
    categories: ['Makeup', 'Skincare', 'Brows', 'Lashes'],
    rating: 4.7,
    totalReviews: 328,
    latitude: 19.1075,
    longitude: 72.8264,
    openingHours: '9:00 AM – 9:00 PM',
    priceRange: '₹1,000 – ₹5,000',
    tags: ['Natural Beauty', 'Glow', 'Trending'],
    isVerified: true,
    isFeatured: true,
    services: [
      { id: 'ss5', name: 'Glass Skin Facial', description: 'Korean-inspired glass skin treatment', price: 2800, duration: 60, category: 'Skincare' },
      { id: 'ss6', name: 'Lash Extensions', description: 'Volume lash set with consultation', price: 3500, duration: 90, category: 'Lashes' },
      { id: 'ss7', name: 'Brow Lamination', description: 'Fluffy, defined brow look', price: 1500, duration: 45, category: 'Brows' },
    ],
    reviews: makeReviews(['Leena P', 'Smriti V', 'Tanisha B', 'Komal A'], [5, 4, 5, 5]),
  },
  {
    id: 'sal3',
    name: 'The Nail Studio',
    image: salonImage(2),
    coverImage: salonImage(2),
    description: "Mumbai's trendiest nail studio. Featuring over 200 shades and the latest nail art techniques.",
    address: '789 Linking Road, Santacruz West, Mumbai 400054',
    categories: ['Nails'],
    rating: 4.9,
    totalReviews: 445,
    latitude: 19.083,
    longitude: 72.8306,
    openingHours: '11:00 AM – 9:00 PM',
    priceRange: '₹800 – ₹4,000',
    tags: ['Nail Art', 'Gel', 'Trendy', 'Extensions'],
    isVerified: true,
    isFeatured: false,
    services: [
      { id: 'ss8', name: 'Classic Manicure', description: 'Shape, buff, and polish', price: 800, duration: 45, category: 'Nails' },
      { id: 'ss9', name: 'Gel Extensions', description: 'Strong, beautiful gel extensions', price: 2800, duration: 90, category: 'Nails' },
      { id: 'ss10', name: 'Nail Art Session', description: 'Custom nail art by our artists', price: 1500, duration: 60, category: 'Nails' },
    ],
    reviews: makeReviews(['Deepa S', 'Richa G', 'Maya J', 'Sara T'], [5, 5, 5, 4]),
  },
  {
    id: 'sal4',
    name: 'Glow Republic',
    image: salonImage(3),
    coverImage: salonImage(3),
    description: 'Tech-meets-beauty skincare clinic. We use the latest devices and medical-grade products.',
    address: '12 Andheri East, Mumbai 400069',
    categories: ['Skincare', 'Makeup'],
    rating: 4.6,
    totalReviews: 223,
    latitude: 19.1136,
    longitude: 72.8697,
    openingHours: '10:00 AM – 7:00 PM',
    priceRange: '₹2,000 – ₹10,000',
    tags: ['Skincare', 'Advanced', 'Medical Grade'],
    isVerified: true,
    isFeatured: false,
    services: [
      { id: 'ss11', name: 'HydraFacial MD', description: 'Medical-grade hydrafacial treatment', price: 5000, duration: 90, category: 'Skincare' },
      { id: 'ss12', name: 'LED Light Therapy', description: 'Full face LED anti-aging therapy', price: 3000, duration: 45, category: 'Skincare' },
    ],
    reviews: makeReviews(['Poonam R', 'Asha Y', 'Kavita P', 'Usha M'], [4, 5, 4, 4]),
  },
  {
    id: 'sal5',
    name: 'Velvet Touch Salon',
    image: salonImage(4),
    coverImage: salonImage(4),
    description: 'A cozy neighbourhood salon offering high-quality services at affordable prices.',
    address: '56 Dadar Circle, Dadar, Mumbai 400014',
    categories: ['Hair', 'Makeup', 'Nails'],
    rating: 4.4,
    totalReviews: 187,
    latitude: 19.018,
    longitude: 72.8497,
    openingHours: '9:00 AM – 8:30 PM',
    priceRange: '₹500 – ₹3,000',
    tags: ['Affordable', 'Neighbourhood', 'All-rounder'],
    isVerified: false,
    isFeatured: false,
    services: [
      { id: 'ss13', name: 'Haircut and Style', description: 'Fresh cut with blow-dry styling', price: 700, duration: 45, category: 'Hair' },
      { id: 'ss14', name: 'Everyday Makeup', description: 'Natural, polished daytime look', price: 1200, duration: 45, category: 'Makeup' },
      { id: 'ss15', name: 'Pedicure', description: 'Relaxing foot spa and polish', price: 800, duration: 45, category: 'Nails' },
    ],
    reviews: makeReviews(['Geeta P', 'Anita T', 'Sunita N', 'Rekha D'], [4, 4, 5, 4]),
  },
];

// ─── Static config ────────────────────────────────────────────────────────────
// User default location: Bandra West, Mumbai
export const defaultUserLocation = {
  latitude: 19.076,
  longitude: 72.8777,
  address: 'Bandra West, Mumbai',
  city: 'Mumbai',
};

export const categories = [
  { id: 'makeup',   label: 'Makeup',   color: 'bg-primary-100 text-primary-600'   },
  { id: 'hair',     label: 'Hair',     color: 'bg-rose-100 text-rose-600'   },
  { id: 'nails',    label: 'Nails',    color: 'bg-fuchsia-100 text-fuchsia-600' },
  { id: 'skincare', label: 'Skincare', color: 'bg-violet-100 text-violet-600' },
  { id: 'lashes',   label: 'Lashes',   color: 'bg-purple-100 text-purple-600' },
  { id: 'brows',    label: 'Brows',    color: 'bg-indigo-100 text-indigo-600' },
];

export const timeSlots = [
  { time: '09:00', label: '9:00 AM',   available: true  },
  { time: '09:30', label: '9:30 AM',   available: true  },
  { time: '10:00', label: '10:00 AM',  available: false },
  { time: '10:30', label: '10:30 AM',  available: true  },
  { time: '11:00', label: '11:00 AM',  available: true  },
  { time: '11:30', label: '11:30 AM',  available: true  },
  { time: '12:00', label: '12:00 PM',  available: false },
  { time: '12:30', label: '12:30 PM',  available: false },
  { time: '13:00', label: '1:00 PM',   available: true  },
  { time: '13:30', label: '1:30 PM',   available: true  },
  { time: '14:00', label: '2:00 PM',   available: true  },
  { time: '14:30', label: '2:30 PM',   available: true  },
  { time: '15:00', label: '3:00 PM',   available: false },
  { time: '15:30', label: '3:30 PM',   available: true  },
  { time: '16:00', label: '4:00 PM',   available: true  },
  { time: '16:30', label: '4:30 PM',   available: true  },
  { time: '17:00', label: '5:00 PM',   available: true  },
  { time: '17:30', label: '5:30 PM',   available: false },
  { time: '18:00', label: '6:00 PM',   available: true  },
  { time: '18:30', label: '6:30 PM',   available: true  },
];

export const pastBookings = [
  {
    id: 'bk1',
    providerName: 'Priya Sharma',
    providerImage: artistAvatar(0),
    providerType: 'artist' as const,
    service: { name: 'Bridal Makeup', price: 5000, duration: 120, id: 's1', category: 'Makeup' as const, description: '' },
    date: '2026-03-10',
    time: '09:00 AM',
    status: 'completed' as const,
    total: 5000,
    providerId: 'a1',
  },
  {
    id: 'bk2',
    providerName: 'Luxe Beauty Lounge',
    providerImage: salonImage(0,),
    providerType: 'salon' as const,
    service: { name: 'Signature Facial', price: 3500, duration: 75, id: 'ss1', category: 'Skincare' as const, description: '' },
    date: '2026-02-28',
    time: '11:00 AM',
    status: 'completed' as const,
    total: 3500,
    providerId: 'sal1',
  },
  {
    id: 'bk3',
    providerName: 'Aisha Mehta',
    providerImage: artistAvatar(2),
    providerType: 'artist' as const,
    service: { name: 'Gel Manicure', price: 1200, duration: 60, id: 's7', category: 'Nails' as const, description: '' },
    date: '2026-03-18',
    time: '2:00 PM',
    status: 'confirmed' as const,
    total: 1200,
    providerId: 'a3',
  },
];

export const mockOffers = [
  {
    id: "Get 30% off on bridal packages with code BRIDE30",
    image_url:
      "/offer1.svg",
  },
  {
    id: "Get 20% off on your first booking with code NEW20",
    image_url:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=400&fit=crop",
  },
  {
    id: "Get 15% off on spa packages with code SPA15",
    image_url:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&h=400&fit=crop",
  },
  {
    id: "o4",
    image_url:
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&h=400&fit=crop",
  },
];