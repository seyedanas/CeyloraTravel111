import { ReviewCategory, ReviewItem } from '../types/travel';

export const REVIEW_STORAGE_KEY = 'ceylora_traveler_reviews_v1';
export const HELPFUL_STORAGE_KEY = 'ceylora_helpful_reviews_v1';

export const REVIEW_CATEGORIES: ReviewCategory[] = [
  'Hotels & Villas',
  'Wildlife Safaris',
  'Ella & Highlands',
  'Cultural Tours',
  'Beach & Coastal',
  'Kitulgala Adventures',
  'Private Transport',
];

export const EXPERIENCE_SUGGESTIONS: Record<ReviewCategory, string[]> = {
  'Hotels & Villas': [
    'Cape Weligama',
    '98 Acres Resort & Spa',
    'Water Garden Sigiriya',
    'The Kingsbury Colombo',
    'DoubleTree by Hilton Weerawila',
  ],
  'Wildlife Safaris': [
    'Yala National Park Leopard Safari',
    'Minneriya Elephant Gathering',
    'Wilpattu National Park Safari',
    'Udawalawe National Park',
  ],
  'Ella & Highlands': [
    'Kandy to Ella Scenic Blue Train',
    'Nine Arch Bridge & Little Adam’s Peak',
    'Nuwara Eliya Tea Estates',
    'Horton Plains & World’s End',
  ],
  'Cultural Tours': [
    'Sigiriya Rock Fortress',
    'Temple of the Sacred Tooth Relic, Kandy',
    'Galle Dutch Fort Heritage Walk',
    'Ancient City of Polonnaruwa',
  ],
  'Beach & Coastal': [
    'Mirissa Whale Watching',
    'Unawatuna & Thalpe Reefs',
    'Pasikudah Bay',
    'Hiriketiya Surfing Retreat',
  ],
  'Kitulgala Adventures': [
    'Kelani River White-Water Rafting',
    'Kitulgala Waterfall Rappelling & Canyoning',
    'Makandawa Rainforest Trekking',
  ],
  'Private Transport': [
    'Airport Chauffeur Transfer (BIA)',
    'Multi-Day Private Chauffeur Tour',
    'Toyota KDH High-Roof Van Hire',
    'Luxury Coach Group Transfer',
  ],
};

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-seed-1',
    reviewerName: 'Hannah & Oliver Bennett',
    reviewerLocation: 'London, United Kingdom',
    rating: 5,
    serviceRating: 5,
    valueRating: 5,
    experienceRating: 5,
    category: 'Hotels & Villas',
    experienceName: 'Cape Weligama',
    travelDate: '2026-10',
    travelerType: 'Couple',
    title: 'Unforgettable honeymoon stay & seamless private concierge',
    comment:
      'Ceylora Travels arranged our entire 10-day Sri Lanka itinerary, and staying at Cape Weligama was pure magic. From the crescent clifftop infinity pool at sunset to our private chauffeur who knew every hidden spice garden along the coast, every single detail felt effortless and thoughtfully curated.',
    wouldRecommend: true,
    photos: [],
    createdAt: '2026-10-18T09:30:00.000Z',
    helpfulCount: 19,
    verified: true,
  },
  {
    id: 'rev-seed-2',
    reviewerName: 'Marcus Lindqvist',
    reviewerLocation: 'Stockholm, Sweden',
    rating: 5,
    serviceRating: 5,
    valueRating: 5,
    experienceRating: 5,
    category: 'Wildlife Safaris',
    experienceName: 'Yala National Park Leopard Safari',
    travelDate: '2026-10',
    travelerType: 'Friends',
    title: 'Spotted two leopards within our first hour in Yala!',
    comment:
      'Our tracker and naturalist guide picked us up before dawn in a comfortable 4x4 safari cruiser stocked with fresh fruit and hot Ceylon tea. We watched a leopard cross right in front of our jeep and saw a huge herd of elephants by the lagoon. Truly a bucket-list wildlife encounter.',
    wouldRecommend: true,
    photos: [],
    createdAt: '2026-10-12T14:15:00.000Z',
    helpfulCount: 14,
    verified: true,
  },
  {
    id: 'rev-seed-3',
    reviewerName: 'Priya & Arjun Nair',
    reviewerLocation: 'Singapore',
    rating: 5,
    serviceRating: 5,
    valueRating: 4,
    experienceRating: 5,
    category: 'Ella & Highlands',
    experienceName: 'Kandy to Ella Scenic Blue Train',
    travelDate: '2026-09',
    travelerType: 'Family',
    title: 'Stress-free train tickets and breathtaking hill country views',
    comment:
      'Traveling with two kids can be hectic, but Ceylora secured our first-class observation seats on the Ella train while our chauffeur drove our luggage straight to our hillside resort. Walking across Nine Arch Bridge at sunrise was the highlight of our family holiday.',
    wouldRecommend: true,
    photos: [],
    createdAt: '2026-09-28T11:45:00.000Z',
    helpfulCount: 11,
    verified: true,
  },
  {
    id: 'rev-seed-4',
    reviewerName: 'Elena Rossi',
    reviewerLocation: 'Milan, Italy',
    rating: 5,
    serviceRating: 5,
    valueRating: 5,
    experienceRating: 5,
    category: 'Kitulgala Adventures',
    experienceName: 'Kelani River White-Water Rafting',
    travelDate: '2026-09',
    travelerType: 'Friends',
    title: 'Adrenaline-packed rapids with top-notch safety equipment',
    comment:
      'The Kelani River rapids surrounded by lush Makandawa rainforest were unreal! Our river guides were professional, funny, and super attentive to safety. Followed it up with waterfall canyoning and an authentic rice-and-curry lunch overlooking the river.',
    wouldRecommend: true,
    photos: [],
    createdAt: '2026-09-14T16:20:00.000Z',
    helpfulCount: 9,
    verified: true,
  },
  {
    id: 'rev-seed-5',
    reviewerName: 'David & Claire Mitchell',
    reviewerLocation: 'Melbourne, Australia',
    rating: 4,
    serviceRating: 5,
    valueRating: 4,
    experienceRating: 5,
    category: 'Private Transport',
    experienceName: 'Multi-Day Private Chauffeur Tour',
    travelDate: '2026-08',
    travelerType: 'Couple',
    title: 'Spotless Toyota KDH van and an extraordinary local driver',
    comment:
      'Having a dedicated English-speaking chauffeur for our entire loop from Colombo to Sigiriya, Kandy, Ella, and Galle made all the difference. The van was immaculate with strong A/C and chilled water every morning. Only wish we had booked two more nights on the south coast!',
    wouldRecommend: true,
    photos: [],
    createdAt: '2026-08-29T08:10:00.000Z',
    helpfulCount: 7,
    verified: true,
  },
];

export function loadStoredReviews(): ReviewItem[] {
  try {
    const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_REVIEWS;
  } catch {
    return INITIAL_REVIEWS;
  }
}

export function saveStoredReviews(reviews: ReviewItem[]): void {
  try {
    localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Fallback: if photos exceeded quota, persist reviews without heavy base64 images
    try {
      const compact = reviews.map((r) => ({ ...r, photos: r.photos.slice(0, 1) }));
      localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
}

export function loadHelpfulIds(): string[] {
  try {
    const raw = localStorage.getItem(HELPFUL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHelpfulIds(ids: string[]): void {
  try {
    localStorage.setItem(HELPFUL_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}
