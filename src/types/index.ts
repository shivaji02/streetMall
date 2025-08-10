// Core Types for Street Mall App

export interface Merchant {
  id: string;
  name: string;
  description: string;
  category: string;
  address: string;
  phone: string;
  website?: string;
  imageUrl?: string;
  image?: string; // For backward compatibility with sample data
  images?: string[]; // For multiple images
  averageRating: number;
  totalReviews: number;
  location: {
    latitude: number;
    longitude: number;
  };
  slug: string;
  outlets?: Outlet[];
}

export interface Outlet {
  id: string;
  name: string;
  address: string;
  phone: string;
  location: {
    latitude: number;
    longitude: number;
  };
}

export interface Coupon {
  id: string;
  merchantId: string;
  merchantName: string;
  title: string;
  description: string;
  discountText: string;
  promoCode: string;
  expiryDate: string;
  isExpiringSoon: boolean;
}

export interface Review {
  id: string;
  merchantId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  timestamp: string;
  replies?: ReviewReply[];
}

export interface ReviewReply {
  id: string;
  reviewId: string;
  userId: string;
  userName: string;
  comment: string;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface RatingBreakdown {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface SearchFilters {
  query?: string;
  category?: string;
  location?: Location;
  radius?: number;
}

// Navigation Types
export type RootStackParamList = {
  MerchantList: undefined;
  MerchantDetail: { merchantId: string };
  Reviews: { merchantId: string };
  AddReview: { merchantId: string };
  EditReview: { reviewId: string };
  Coupons: { merchantId: string };
  ErrorScreen: { message: string };
  Login: undefined;
  FirebaseTest: undefined;
  IconDemo: undefined;
  ThemeShowcase: undefined;
};

// Push Notification Types
export interface PushNotification {
  title: string;
  body: string;
  data?: {
    type: 'merchant' | 'review' | 'coupon';
    merchantId?: string;
    reviewId?: string;
    couponId?: string;
    slug?: string;
  };
}
