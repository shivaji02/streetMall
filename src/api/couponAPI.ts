import { apiService } from './apiService';
import { ENDPOINTS } from '../constants';
import { Coupon, ApiResponse } from '../types';

// Development mode for testing
const DEV_MODE = true;

// Sample coupons data
const SAMPLE_COUPONS: Coupon[] = [
  {
    id: '1',
    merchantId: '1',
    merchantName: 'Sample Store',
    title: '20% Off Everything',
    description: 'Get 20% off on all items in store',
    discountText: '20% OFF',
    promoCode: 'SAVE20',
    expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    isExpiringSoon: false,
  },
  {
    id: '2',
    merchantId: '1',
    merchantName: 'Sample Store',
    title: 'Free Delivery',
    description: 'Free delivery on orders above $50',
    discountText: 'FREE DELIVERY',
    promoCode: 'FREEDEL',
    expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    isExpiringSoon: true,
  },
];

export class CouponAPI {
  static async getCoupons(
    merchantId: string,
    limit?: number,
    cursor?: string
  ): Promise<ApiResponse<Coupon[]>> {
    try {
      console.log(`Fetching coupons for merchant ${merchantId}`);
      
      if (DEV_MODE) {
        console.log('Development mode: Using sample coupons');
        await new Promise<void>(resolve => setTimeout(resolve, 300));
        return {
          success: true,
          data: SAMPLE_COUPONS,
          message: 'Sample coupons loaded successfully',
        };
      }
      
      const url = ENDPOINTS.MERCHANT_COUPONS.replace(':merchantId', merchantId);
      console.log(`Coupon API URL: ${url}`);
      
      const params: any = {};
      
      if (limit) params.limit = limit;
      if (cursor) params.cursor = cursor;
      
      const response = await apiService.get<Coupon[]>(url, params);
      console.log(`Coupon API response:`, response);
      
      return response;
    } catch (error) {
      console.error('Error fetching coupons:', error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch coupons',
      };
    }
  }

  static async getAllCoupons(): Promise<ApiResponse<Coupon[]>> {
    try {
      console.log('Fetching all coupons');
      
      if (DEV_MODE) {
        console.log('Development mode: Using sample coupons');
        await new Promise<void>(resolve => setTimeout(resolve, 300));
        return {
          success: true,
          data: SAMPLE_COUPONS,
          message: 'Sample coupons loaded successfully',
        };
      }
      
      const response = await apiService.get<Coupon[]>(ENDPOINTS.ALL_COUPONS);
      console.log(`All coupons API response:`, response);
      
      return response;
    } catch (error) {
      console.error('Error fetching all coupons:', error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch all coupons',
      };
    }
  }

  static async getCouponById(couponId: string): Promise<ApiResponse<Coupon>> {
    try {
      console.log(`🎟️ Fetching coupon ${couponId}`);
      const url = ENDPOINTS.COUPON_DETAIL.replace(':couponId', couponId);
      const response = await apiService.get<Coupon>(url);
      console.log(`✅ Coupon detail API response:`, response);
      
      return response;
    } catch (error) {
      console.error(`❌ Error fetching coupon ${couponId}:`, error);
      return {
        success: false,
        data: {} as Coupon,
        error: error instanceof Error ? error.message : 'Failed to fetch coupon',
      };
    }
  }
}
