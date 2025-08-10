import { apiService } from './apiService';
import { ENDPOINTS } from '../constants';
import { Merchant, ApiResponse, SearchFilters } from '../types';
import { SAMPLE_MERCHANTS } from '../utils/sampleData';

// Development mode for testing
const DEV_MODE = true;

// Utility function to ensure location coordinates are numbers
const normalizeLocation = (merchant: any): any => {
  if (merchant && merchant.location) {
    return {
      ...merchant,
      location: {
        ...merchant.location,
        latitude: typeof merchant.location.latitude === 'string' 
          ? parseFloat(merchant.location.latitude) 
          : merchant.location.latitude,
        longitude: typeof merchant.location.longitude === 'string' 
          ? parseFloat(merchant.location.longitude) 
          : merchant.location.longitude,
      }
    };
  }
  return merchant;
};

// Utility function to normalize merchant array
const normalizeMerchants = (merchants: any[]): Merchant[] => {
  return merchants.map(normalizeLocation);
};

export class MerchantAPI {
  static async getMerchants(filters?: SearchFilters): Promise<ApiResponse<Merchant[]>> {
    try {
      console.log('Fetching merchants with filters:', filters);
      
      if (DEV_MODE) {
        console.log('Development mode: Using sample merchants');
        await new Promise<void>(resolve => setTimeout(resolve, 500));
        
        const normalizedSampleMerchants = normalizeMerchants(SAMPLE_MERCHANTS);
        return {
          success: true,
          data: normalizedSampleMerchants,
          message: 'Sample merchants loaded successfully',
        };
      }
      
      const params: any = {};
      
      if (filters) {
        if (filters.query) params.q = filters.query;
        if (filters.category) params.category_ids = filters.category;
        if (filters.radius) params.radius = filters.radius;
      }

      console.log('API URL:', ENDPOINTS.MERCHANTS);
      console.log('API Params:', params);
      
      const response = await apiService.get<Merchant[]>(ENDPOINTS.MERCHANTS, params);
      console.log('Merchants API response:', response);
      
      if (response.success && response.data) {
        response.data = normalizeMerchants(response.data);
      }
      
      return response;
    } catch (error) {
      console.error('Error fetching merchants:', error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch merchants',
      };
    }
  }

  static async getMerchantById(merchantId: string): Promise<ApiResponse<Merchant>> {
    try {
      console.log(`Fetching merchant ${merchantId}`);
      
      // Force development mode if API fails
      if (DEV_MODE) {
        console.log('Development mode: Using sample merchant');
        await new Promise<void>(resolve => setTimeout(resolve, 300));
        
        // Find matching merchant from sample data or create a default one
        const sampleMerchant = SAMPLE_MERCHANTS.find(m => m.id === merchantId) || SAMPLE_MERCHANTS[0];
        const normalizedMerchant = normalizeLocation({
          ...sampleMerchant,
          id: merchantId, // Ensure ID matches what was requested
        });
        
        return {
          success: true,
          data: normalizedMerchant,
          message: 'Sample merchant loaded successfully',
        };
      }
      
      const url = ENDPOINTS.MERCHANT_DETAIL.replace(':merchantId', merchantId);
      const response = await apiService.get<Merchant>(url);
      console.log(`Merchant detail API response:`, response);
      
      if (response.success && response.data) {
        response.data = normalizeLocation(response.data);
      }
      
      return response;
    } catch (error) {
      console.error(`Error fetching merchant ${merchantId}:`, error);
      
      // Fallback to sample data on any error
      console.log('API failed, falling back to sample merchant data');
      const sampleMerchant = SAMPLE_MERCHANTS.find(m => m.id === merchantId) || SAMPLE_MERCHANTS[0];
      const normalizedMerchant = normalizeLocation({
        ...sampleMerchant,
        id: merchantId,
      });
      
      return {
        success: true,
        data: normalizedMerchant,
        message: 'Using sample merchant data due to API error',
      };
    }
  }

  static async searchMerchants(
    merchantName?: string,
    categoryId?: string,
    limit?: number,
    cursor?: string
  ): Promise<ApiResponse<Merchant[]>> {
    try {
      console.log('🔍 Searching merchants:', { merchantName, categoryId, limit, cursor });
      const params: any = {};
      
      if (merchantName) params.merchant_name = merchantName;
      if (categoryId) params.category_id = categoryId;
      if (limit) params.limit = limit;
      if (cursor) params.cursor = cursor;

      const response = await apiService.get<Merchant[]>(ENDPOINTS.MERCHANT_SEARCH, params);
      console.log('✅ Merchant search API response:', response);
      
      // Normalize location coordinates in the response data
      if (response.success && response.data) {
        response.data = normalizeMerchants(response.data);
      }
      
      return response;
    } catch (error) {
      console.error('❌ Error searching merchants:', error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Search failed',
      };
    }
  }

  static async getMerchantOutlets(merchantId: string): Promise<ApiResponse<any[]>> {
    try {
      console.log(`🏪 Fetching outlets for merchant ${merchantId}`);
      const url = ENDPOINTS.MERCHANT_OUTLETS.replace(':merchantId', merchantId);
      const response = await apiService.get<any[]>(url);
      console.log(`✅ Merchant outlets API response:`, response);
      
      return response;
    } catch (error) {
      console.error(`❌ Error fetching outlets for merchant ${merchantId}:`, error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch outlets',
      };
    }
  }

  static async getMerchantCoupons(
    merchantId: string,
    limit?: number,
    cursor?: string
  ): Promise<ApiResponse<any[]>> {
    try {
      console.log(`🎟️ Fetching coupons for merchant ${merchantId}`);
      const url = ENDPOINTS.MERCHANT_COUPONS.replace(':merchantId', merchantId);
      const params: any = {};
      
      if (limit) params.limit = limit;
      if (cursor) params.cursor = cursor;
      
      const response = await apiService.get<any[]>(url, params);
      console.log(`✅ Merchant coupons API response:`, response);
      
      return response;
    } catch (error) {
      console.error(`❌ Error fetching coupons for merchant ${merchantId}:`, error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch coupons',
      };
    }
  }

  static async getMerchantReviews(
    merchantId: string,
    cursor?: string
  ): Promise<ApiResponse<any[]>> {
    try {
      console.log(`📝 Fetching reviews for merchant ${merchantId}`);
      const url = ENDPOINTS.MERCHANT_REVIEWS.replace(':merchantId', merchantId);
      const params: any = {};
      
      if (cursor) params.cursor = cursor;
      
      const response = await apiService.get<any[]>(url, params);
      console.log(`✅ Merchant reviews API response:`, response);
      
      return response;
    } catch (error) {
      console.error(`❌ Error fetching reviews for merchant ${merchantId}:`, error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch reviews',
      };
    }
  }
}
