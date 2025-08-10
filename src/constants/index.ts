// App Configuration Constants
// Design system is now in /theme folder

export const API_BASE_URL = 'https://admin.api.kittymagic.in';
export const AUTH_BASE_URL = 'https://auth.api.kittymagic.in';

export const ENDPOINTS = {
  // Auth endpoints
  AUTH_LOGIN: '/v1/auth/login',
  AUTH_VERIFY_OTP: '/v1/auth/verify-otp',
  AUTH_REFRESH_TOKEN: '/v1/auth/refresh-token',
  AUTH_UPDATE_USER: '/v1/users',
  
  // Merchant endpoints
  MERCHANTS: '/v1/app/merchants',
  MERCHANT_DETAIL: '/v1/app/merchants/:merchantId',
  MERCHANT_SEARCH: '/v1/app/merchants/search',
  MERCHANT_OUTLETS: '/v1/app/merchants/:merchantId/outlets',
  MERCHANT_COUPONS: '/v1/app/merchants/:merchantId/coupons',
  MERCHANT_REVIEWS: '/v1/app/merchants/:merchantId/reviews',
  
  // Review endpoints
  SUBMIT_REVIEW: '/v1/app/merchants/:merchantId/reviews',
  UPDATE_REVIEW: '/v1/app/reviews/:reviewId',
  DELETE_REVIEW: '/v1/app/reviews/:reviewId',
  LIKE_REVIEW: '/v1/app/merchants/:merchantId/reviews/:reviewId/like',
  
  // Coupon endpoints  
  ALL_COUPONS: '/v1/app/coupons',
  COUPON_DETAIL: '/v1/app/coupons/:couponId',
} as const;

export const DEEP_LINK_PREFIXES = [
  'kittymagic://',
  'https://kittymagic.app',
] as const;

export const SCREEN_NAMES = {
  MERCHANT_LIST: 'MerchantList',
  MERCHANT_DETAIL: 'MerchantDetail',
  REVIEWS: 'Reviews',
  ADD_REVIEW: 'AddReview',
  EDIT_REVIEW: 'EditReview',
  COUPONS: 'Coupons',
  ERROR_SCREEN: 'ErrorScreen',
  LOGIN: 'Login',
  FIREBASE_TEST: 'FirebaseTest',
  ICON_DEMO: 'IconDemo',
  THEME_SHOWCASE: 'ThemeShowcase',
} as const;

export const NOTIFICATION_TYPES = {
  MERCHANT: 'merchant',
  REVIEW: 'review',
  COUPON: 'coupon',
} as const;

export const STORAGE_KEYS = {
  USER_LOCATION: 'userLocation',
  FCM_TOKEN: 'fcmToken',
  USER_DATA: 'userData',
} as const;
