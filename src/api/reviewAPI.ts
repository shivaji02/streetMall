import { apiService } from './apiService';
import { ENDPOINTS } from '../constants';
import { Review, ApiResponse, RatingBreakdown } from '../types';

// Development mode for testing
const DEV_MODE = true;

// Sample reviews data
const SAMPLE_REVIEWS: Review[] = [
  {
    id: '1',
    merchantId: '1',
    userId: 'user1',
    userName: 'John Doe',
    rating: 5,
    comment: 'Great service and quality products!',
    timestamp: new Date().toISOString(),
  },
  {
    id: '2',
    merchantId: '1',
    userId: 'user2',
    userName: 'Jane Smith',
    rating: 4,
    comment: 'Good experience overall, would recommend.',
    timestamp: new Date().toISOString(),
  },
  {
    id: '3',
    merchantId: '1',
    userId: 'user3',
    userName: 'Mike Johnson',
    rating: 3,
    comment: 'Average service, could be better.',
    timestamp: new Date().toISOString(),
  },
];

export class ReviewAPI {
  static async getReviews(merchantId: string, cursor?: string): Promise<ApiResponse<Review[]>> {
    try {
      console.log(`Fetching reviews for merchant ${merchantId}`);
      
      if (DEV_MODE) {
        console.log('Development mode: Using sample reviews');
        await new Promise<void>(resolve => setTimeout(resolve, 300));
        return {
          success: true,
          data: SAMPLE_REVIEWS,
          message: 'Sample reviews loaded successfully',
        };
      }
      
      const url = ENDPOINTS.MERCHANT_REVIEWS.replace(':merchantId', merchantId);
      const params: any = {};
      
      if (cursor) params.cursor = cursor;
      
      const response = await apiService.get<Review[]>(url, params);
      console.log(`Reviews API response:`, response);
      
      return response;
    } catch (error) {
      console.error('Error fetching reviews:', error);
      return {
        success: false,
        data: [],
        error: error instanceof Error ? error.message : 'Failed to fetch reviews',
      };
    }
  }

  static async submitReview(
    merchantId: string,
    rating: number,
    comment: string
  ): Promise<ApiResponse<Review>> {
    try {
      console.log(`📝 Submitting review for merchant ${merchantId}:`, { rating, comment });
      const url = ENDPOINTS.SUBMIT_REVIEW.replace(':merchantId', merchantId);
      const response = await apiService.post<Review>(url, {
        rating,
        comment,
      });
      console.log(`✅ Submit review API response:`, response);
      
      return response;
    } catch (error) {
      console.error('❌ Error submitting review:', error);
      return {
        success: false,
        data: {} as Review,
        error: error instanceof Error ? error.message : 'Failed to submit review',
      };
    }
  }

  static async updateReview(
    reviewId: string,
    rating: number,
    comment: string
  ): Promise<ApiResponse<Review>> {
    try {
      console.log(`✏️ Updating review ${reviewId}:`, { rating, comment });
      const url = ENDPOINTS.UPDATE_REVIEW.replace(':reviewId', reviewId);
      const response = await apiService.put<Review>(url, {
        rating,
        comment,
      });
      console.log(`✅ Update review API response:`, response);
      
      return response;
    } catch (error) {
      console.error('❌ Error updating review:', error);
      return {
        success: false,
        data: {} as Review,
        error: error instanceof Error ? error.message : 'Failed to update review',
      };
    }
  }

  static async deleteReview(reviewId: string): Promise<ApiResponse<void>> {
    try {
      console.log(`🗑️ Deleting review ${reviewId}`);
      const url = ENDPOINTS.DELETE_REVIEW.replace(':reviewId', reviewId);
      const response = await apiService.delete<void>(url);
      console.log(`✅ Delete review API response:`, response);
      
      return response;
    } catch (error) {
      console.error('❌ Error deleting review:', error);
      return {
        success: false,
        data: undefined as any,
        error: error instanceof Error ? error.message : 'Failed to delete review',
      };
    }
  }

  static async likeReview(merchantId: string, reviewId: string): Promise<ApiResponse<void>> {
    try {
      console.log(`👍 Liking review ${reviewId} for merchant ${merchantId}`);
      const url = ENDPOINTS.LIKE_REVIEW
        .replace(':merchantId', merchantId)
        .replace(':reviewId', reviewId);
      const response = await apiService.post<void>(url);
      console.log(`✅ Like review API response:`, response);
      
      return response;
    } catch (error) {
      console.error('❌ Error liking review:', error);
      return {
        success: false,
        data: undefined as any,
        error: error instanceof Error ? error.message : 'Failed to like review',
      };
    }
  }

  static async getRatingBreakdown(merchantId: string): Promise<ApiResponse<RatingBreakdown>> {
    try {
      console.log(`📊 Fetching rating breakdown for merchant ${merchantId}`);
      const url = `/v1/app/merchants/${merchantId}/rating-breakdown`;
      const response = await apiService.get<RatingBreakdown>(url);
      console.log(`✅ Rating breakdown API response:`, response);
      
      return response;
    } catch (error) {
      console.error('❌ Error fetching rating breakdown:', error);
      return {
        success: false,
        data: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
        error: error instanceof Error ? error.message : 'Failed to fetch rating breakdown',
      };
    }
  }
}
